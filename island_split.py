#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# island_split.py
# Python 3.8+，仅使用标准库。

import argparse
import hashlib
import json
import os
import re
import tempfile
from pathlib import Path

BOOK_COUNT = 100
MARKER = '__ISLAND_MANIFEST__'


def fail(message):
    raise SystemExit('构建失败：' + message)


def read_utf8(path):
    if not path.is_file():
        fail('文件不存在：' + str(path))
    return path.read_bytes().decode('utf-8-sig')


def atomic_write(path, content):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = None
    try:
        with tempfile.NamedTemporaryFile(
            mode='wb', dir=str(path.parent), delete=False
        ) as f:
            tmp = Path(f.name)
            f.write(content)
            f.flush()
            os.fsync(f.fileno())
        os.chmod(tmp, 0o644)
        os.replace(str(tmp), str(path))
    finally:
        if tmp is not None and tmp.exists():
            tmp.unlink()


def skip_space(text, pos):
    while pos < len(text) and text[pos].isspace():
        pos += 1
    return pos


def reject_constant(value):
    raise ValueError('不允许非标准 JSON 常量：' + value)


def extract_data(html):
    # 只匹配普通经典脚本开头的 const DATA = [。
    # 不使用正则匹配整个数组，避免误判嵌套数组和字符串。
    pattern = re.compile(
        r'(?i:<script\s*>)\s*const\s+DATA\s*=\s*(?=\[)'
    )
    matches = list(pattern.finditer(html))
    if len(matches) != 1:
        fail('预期恰好一个 <script>const DATA=[...]，实际找到 ' + str(len(matches)) + ' 个。请确认输入是原始单文件。')

    match = matches[0]
    array_start = match.end()
    decoder = json.JSONDecoder(parse_constant=reject_constant)
    pos = skip_space(html, array_start + 1)
    books = []
    chunks = []

    try:
        while pos < len(html) and html[pos] != ']':
            start = pos
            book, pos = decoder.raw_decode(html, pos)
            if not isinstance(book, dict):
                fail('第 ' + str(len(books) + 1) + ' 本不是 JSON 对象')

            # 直接保留原始 JSON 对象的 UTF-8 字节。
            # 不重新序列化，避免数字、转义字符等发生变化。
            chunks.append(html[start:pos].encode('utf-8'))
            books.append(book)
            pos = skip_space(html, pos)

            if pos >= len(html):
                fail('DATA 数组意外结束')
            if html[pos] == ']':
                break
            if html[pos] != ',':
                fail('DATA 数组元素之间缺少逗号')
            pos = skip_space(html, pos + 1)
            if pos >= len(html) or html[pos] == ']':
                fail('DATA 存在非标准 JSON 尾逗号')

        if pos >= len(html) or html[pos] != ']':
            fail('找不到 DATA 数组结束符')

        array_end = pos + 1
        original = json.loads(
            html[array_start:array_end], parse_constant=reject_constant
        )
        if original != books:
            fail('逐本解析结果与完整数组不一致')
    except ValueError as exc:
        fail('DATA 不是合法 JSON：' + str(exc))

    if len(books) != BOOK_COUNT:
        fail('预期 100 本，实际 ' + str(len(books)) + ' 本')

    pos = skip_space(html, array_end)
    if pos >= len(html) or html[pos] != ';':
        fail('DATA 数组后未找到分号')

    # 4-script 结构适配：DATA 后还有 SIXDATA 数据脚本与应用脚本。
    close_data = re.compile(r'</script\s*>', re.I).search(html, pos + 1)
    if not close_data:
        fail('DATA 脚本后找不到 </script>')

    six_pat = re.compile(r'(?i:<script\s*>)\s*const\s+SIXDATA\s*=\s*(?=\{)')
    six_matches = list(six_pat.finditer(html, close_data.end()))
    if len(six_matches) != 1:
        fail('预期恰好一个 <script>const SIXDATA={...}，实际找到 ' + str(len(six_matches)) + ' 个')
    six_match = six_matches[0]
    six_start = six_match.end()
    try:
        six_obj, six_pos = decoder.raw_decode(html, six_start)
    except ValueError as exc:
        fail('SIXDATA 不是合法 JSON：' + str(exc))
    six_end = skip_space(html, six_pos)
    if six_end >= len(html) or html[six_end] != ';':
        fail('SIXDATA 后未找到分号')
    close_six = re.compile(r'</script\s*>', re.I).search(html, six_end + 1)
    if not close_six:
        fail('SIXDATA 脚本后找不到 </script>')

    # 应用脚本：SIXDATA 之后的下一个 <script> 到其 </script>。
    open_app = re.compile(r'<script(?![^>]*\bsrc=)[^>]*>', re.I).search(html, close_six.end())
    if not open_app:
        fail('SIXDATA 后找不到应用 <script>')
    app_start = open_app.end()
    close_app = re.compile(r'</script\s*>', re.I).search(html, app_start)
    if not close_app:
        fail('找不到原应用脚本的结束标签')

    app_js = html[app_start:close_app.start()]
    if not app_js.strip():
        fail('原应用 JS 为空，请检查脚本结构')

    # SIXDATA 保留为独立数据块，由 build_shell 内联回壳。
    six_block = html[six_match.start():close_six.end()]

    prefix = html[:match.start()]
    suffix = html[close_app.end():]
    return prefix, app_js, suffix, books, chunks, six_block


def make_manifest(chunks):
    return [
        {
            'n': len(raw),
            'h': hashlib.sha256(raw).hexdigest()
        }
        for raw in chunks
    ]


def build_shell(prefix, app_js, suffix, loader, manifest, six_block):
    if loader.count(MARKER) != 1:
        fail('加载器必须包含且只包含一个 ' + MARKER)
    if re.search(r'</script\s*>', loader, re.I):
        fail('加载器包含会提前结束脚本的标签')
    if 'island-app-source' in prefix + suffix:
        fail('页面已存在 island-app-source 标识，请检查是否重复构建')

    manifest_json = json.dumps(manifest, separators=(',', ':'))
    loader = loader.replace(MARKER, manifest_json)
    nl = chr(10)
    shell = (
        prefix
        + '<script id=island-app-source type=text/plain>'
        + app_js
        + '</script>' + nl
        + '<script>' + nl
        + loader + nl
        + '</script>' + nl
        + six_block
        + suffix
    )
    return shell.encode('utf-8')


def verify_files(data_dir, books, manifest):
    restored = []
    for i, meta in enumerate(manifest, 1):
        path = data_dir / ('b%03d.json' % i)
        raw = path.read_bytes()
        if len(raw) != meta['n']:
            fail('字节数校验失败：' + str(path))
        if hashlib.sha256(raw).hexdigest() != meta['h']:
            fail('SHA-256 校验失败：' + str(path))
        restored.append(json.loads(raw.decode('utf-8')))
    if restored != books:
        fail('分片重组后与原始 DATA 不一致')


def main():
    parser = argparse.ArgumentParser(
        description='将原始 island.html 拆为 HTML 壳和 100 个 JSON 文件'
    )
    parser.add_argument('--source', default='island.html')
    parser.add_argument('--out', default='island.html')
    parser.add_argument(
        '--loader',
        default=str(Path(__file__).resolve().with_name('island_loader.js'))
    )
    parser.add_argument('--check-only', action='store_true')
    args = parser.parse_args()

    source = Path(args.source).resolve()
    output = Path(args.out).resolve()
    loader_path = Path(args.loader).resolve()
    data_dir = output.parent / 'data'

    if output == loader_path or output == Path(__file__).resolve():
        fail('输出路径不能覆盖构建工具')

    html = read_utf8(source)
    loader = read_utf8(loader_path)
    prefix, app_js, suffix, books, chunks, six_block = extract_data(html)
    manifest = make_manifest(chunks)
    shell = build_shell(prefix, app_js, suffix, loader, manifest, six_block)

    # 写入前先进行内存级一致性验证。
    restored = [json.loads(raw.decode('utf-8')) for raw in chunks]
    if restored != books:
        fail('内存重组验证失败')

    sizes = [len(raw) for raw in chunks]
    largest = sizes.index(max(sizes)) + 1
    print('原始 HTML：%d 字节' % source.stat().st_size)
    print('HTML 壳：%d 字节' % len(shell))
    print('应用 JS 保留：%d 字节' % len(app_js.encode('utf-8')))
    print('分片数量：%d' % len(chunks))
    print('数据总量：%d 字节' % sum(sizes))
    print('平均分片：%.2f KiB' % (sum(sizes) / len(sizes) / 1024))
    print('最大分片：b%03d.json，%.2f KiB' % (largest, max(sizes) / 1024))
    print('最小分片：%.2f KiB' % (min(sizes) / 1024))
    print('超过 64 KiB：%d 本' % sum(x > 65536 for x in sizes))
    print('原始 DATA 与重组 DATA 深度一致：PASS')

    if args.check_only:
        print('仅检查模式，未写入任何文件。')
        return

    if source == output:
        backup = source.with_name(source.stem + '.full.html')
        if backup.exists():
            if backup.read_bytes() != source.read_bytes():
                fail('已有不同内容的备份：' + str(backup) + '。请指定独立源文件或使用 --out island-v2.html')
        else:
            atomic_write(backup, source.read_bytes())
        print('原始单文件备份：' + str(backup))

    # 先写数据、校验，再替换 HTML 入口。
    # data/b001.json 至 b100.json 为本工具管理的输出文件。
    for i, raw in enumerate(chunks, 1):
        atomic_write(data_dir / ('b%03d.json' % i), raw)

    verify_files(data_dir, books, manifest)
    print('磁盘分片逐本校验及重组：PASS')

    atomic_write(output, shell)
    if output.read_bytes() != shell:
        fail('HTML 壳写入校验失败')

    print('入口文件：' + str(output))
    print('分片目录：' + str(data_dir))
    print('构建完成。请通过 HTTP 服务进行浏览器测试。')


if __name__ == '__main__':
    main()
