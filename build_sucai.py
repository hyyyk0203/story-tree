# -*- coding: utf-8 -*-
# 素材检索页构建件：从quanshu.html全书卡聚合五库 → sucai.html
# 用法：python3 build_sucai.py（全书卡任何改动后重跑）· 构建件随扫榜仓库/tmp/story-tree
import re, html, json, collections, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
s = open('quanshu.html').read()
cards = re.findall(r'data-bid="((?:YC|DY|HR)-\d+)"(.*?)(?=data-bid="|</body>)', s, re.S)
data = {}
for bid, card in cards:
    d = {}
    nm = re.search(r'letter-spacing:1px">' + re.escape(bid) + r'</span><span[^>]*>([^<]+)</span>', card)
    d['name'] = nm.group(1) if nm else '?'
    m = re.search(r'核心账单.{0,260}?<b style="color:#c9a961">([^<]+)</b>——([^<]+)</div>', card, re.S)
    d['acc'] = (m.group(1), html.unescape(m.group(2))) if m else ('', '')
    m2 = re.search(r'起承转合各一拍.{0,200}?font-size:13.5px">([^<]+)</b>', card, re.S)
    d['sell'] = m2.group(1) if m2 else ''
    seg = card[card.find('起承转合各一拍'):card.find('流量词')]
    d['beats'] = [html.unescape(x) for x in re.findall(r'<span style="color:#c9a961">[起承转合]</span>([^<]+)', seg)]
    words = []
    for mm in re.finditer(r'<span class="rn"[^>]*>([^<]+)</span>.*?<span style="color:#c9a961">([^<]+)</span>[—-]+([^<]+)</div>', card, re.S):
        words.append((mm.group(1), mm.group(2), mm.group(3).strip()))
    d['words'] = words
    pics = []
    pk = card.find('流量画面')
    if pk > 0:
        for mm in re.finditer(r'<span style="color:#c9a961">([^<]+)</span>[—-]+([^<]{4,80})</div>', card[pk:]):
            pics.append((mm.group(1), mm.group(2).strip()))
    d['pics'] = pics
    chain = []
    for mm in re.finditer(r'<span class="rn">拍(\d+)</span><span class="rz">([^<（]+)（([^）]*)）</span><span class="rz">([^<]*)</span></div><div class="rt2">(.*?)</div></div>', card, re.S):
        txt = html.unescape(re.sub(r'<[^>]+>', '', mm.group(5))).strip()
        chain.append((mm.group(2), mm.group(3), mm.group(4), txt))
    d['chain'] = chain
    data[bid] = d
json.dump(data, open('sucai_data.json', 'w'), ensure_ascii=False, indent=1)

E = html.escape
sell_lib = collections.defaultdict(list); acc_lib = collections.defaultdict(list)
for bid, d in data.items():
    if d['sell']: sell_lib[d['sell']].append((bid, d))
    if d['acc'][0]: acc_lib[d['acc'][0]].append((bid, d))
def hook(t):
    m = re.match(r'(性|暴力|悬念|猎奇|爽|机制|死亡)', t)
    return m.group(1) if m else '其他'
word_lib = collections.defaultdict(lambda: collections.defaultdict(list))
for bid, d in data.items():
    for w, tag, txt in d['words']:
        word_lib[hook(tag)][w].append((tag, txt, d['name'], bid))
pic_lib = collections.defaultdict(list)
for bid, d in data.items():
    for t, txt in d['pics']:
        pic_lib[t].append((txt, d['name'], bid))
chain_lib = collections.defaultdict(list)
for bid, d in data.items():
    for ge, pt, pt2, txt in d['chain']:
        chain_lib[ge].append((pt, pt2, txt, d['name'], bid))

CSS = '''<meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<style>
body{background:#15130f;color:#e8dcc2;font-family:Georgia,"Songti SC","SimSun",serif;margin:0;padding:0 16px 60px;max-width:900px;margin:0 auto}
h1{font-size:19px;color:#c9a961;text-align:center;letter-spacing:3px;margin:28px 0 4px}
.sub{text-align:center;color:#8a7d63;font-size:11px;letter-spacing:1px;margin-bottom:18px}
.nav{position:sticky;top:0;background:#15130fee;backdrop-filter:blur(6px);z-index:9;display:flex;gap:6px;justify-content:center;padding:10px 0;border-bottom:1px solid rgba(201,169,97,.25);flex-wrap:wrap}
.nav a{color:#c9a961;text-decoration:none;font-size:12.5px;padding:4px 10px;border:1px solid rgba(201,169,97,.35);border-radius:3px;letter-spacing:1px}
.nav a:hover{background:rgba(201,169,97,.12)}
h2{font-size:15px;color:#c9a961;letter-spacing:2px;margin:38px 0 4px;padding-bottom:6px;border-bottom:1px solid rgba(201,169,97,.35)}
.h2n{color:#8a7d63;font-size:11px;letter-spacing:0;font-weight:400}
.cat{margin:14px 0;border:1px solid rgba(201,169,97,.22);border-radius:4px}
.cat>.ct{padding:9px 14px;cursor:pointer;user-select:none}
.cat>.ct b{color:#c9a961;font-size:14px;letter-spacing:1px}
.cat>.ct .n{color:#8a7d63;font-size:11px;margin-left:8px}
.cat>.cb{display:none;padding:2px 14px 12px;border-top:1px dashed rgba(201,169,97,.2)}
.cat.open>.cb{display:block}
.book{padding:8px 0;border-bottom:1px dotted rgba(201,169,97,.15)}
.book:last-child{border-bottom:none}
.bt{color:#e8dcc2;font-size:13px}
.bt em{font-style:normal;color:#c9a961;font-size:11px;margin-right:6px}
.beats{color:#b8ab8f;font-size:12px;line-height:1.8;margin-top:3px}
.beats i{font-style:normal;color:#c9a961}
.w{padding:7px 0;border-bottom:1px dotted rgba(201,169,97,.15);font-size:12.5px;line-height:1.75}
.w:last-child{border-bottom:none}
.w b{color:#d8cba8;font-size:13px}
.w .tag{color:#c9a961;font-size:11px}
.w .src,.p .src,.c .src{color:#8a7d63;font-size:11px}
.p{padding:7px 0;border-bottom:1px dotted rgba(201,169,97,.15);font-size:12.5px;line-height:1.75;color:#d8cba8}
.c{padding:7px 0;border-bottom:1px dotted rgba(201,169,97,.15);font-size:12.5px;line-height:1.75}
.c b{color:#c9a961;font-size:11.5px}
</style>'''
def book_block(bid, d, with_acc=False):
    beats = '<br>'.join(f'<i>{b[0]}</i> {E(b[1:])}' for b in d['beats'])
    h = f'<div class=book><div class=bt><em>{bid}</em>{E(d["name"])}</div>'
    if with_acc:
        h += f'<div class=beats style="margin-top:2px"><i>账单</i> {E(d["acc"][1])}</div>'
    h += f'<div class=beats>{beats}</div></div>'
    return h
h = [CSS, '<h1>素材检索 · 五库</h1><div class=sub>导语全书卡聚合 · 类目为纲 · 锚句为底 · 写作时翻查参考</div>']
h.append('<div class=nav><a href="#s1">①卖点库</a><a href="#s2">②账单库</a><a href="#s3">③流量词库</a><a href="#s4">④画面库</a><a href="#s5">⑤账格方式库</a><a href="quanshu.html">←全书卡</a></div>')
h.append('<h2 id=s1>故事卖点库 <span class=h2n>定故事先看这里 · 同类清算写法并排比</span></h2>')
for cat in sorted(sell_lib, key=lambda c: -len(sell_lib[c])):
    bs = sell_lib[cat]
    h.append(f'<div class=cat><div class=ct onclick="this.parentNode.classList.toggle(\'open\')"><b>{E(cat)}</b><span class=n>{len(bs)}本 · 点击展开</span></div><div class=cb>')
    for bid, d in sorted(bs):
        h.append(book_block(bid, d))
    h.append('</div></div>')
h.append('<h2 id=s2>核心账单库 <span class=h2n>定账先看这里 · 同类欠账结构并排比</span></h2>')
for cat in sorted(acc_lib, key=lambda c: -len(acc_lib[c])):
    bs = acc_lib[cat]
    h.append(f'<div class=cat><div class=ct onclick="this.parentNode.classList.toggle(\'open\')"><b>{E(cat)}</b><span class=n>{len(bs)}本 · 点击展开</span></div><div class=cb>')
    for bid, d in sorted(bs):
        h.append(book_block(bid, d, with_acc=True))
    h.append('</div></div>')
h.append('<h2 id=s3>流量词库 <span class=h2n>俗词 · 原文具体说法 · 按人性钩分类</span></h2>')
for hk in ['性', '暴力', '悬念', '猎奇', '爽', '机制', '死亡', '其他']:
    if hk not in word_lib: continue
    words = word_lib[hk]
    h.append(f'<div class=cat><div class=ct onclick="this.parentNode.classList.toggle(\'open\')"><b>{hk} · {len(words)}词</b><span class=n>点击展开</span></div><div class=cb>')
    for w in sorted(words, key=lambda w: -len(words[w])):
        uses = words[w]
        ex = '；'.join(f'{E(t)}' for _, t, _, _ in uses[:2])
        srcs = '、'.join(sorted(set(n for _, _, n, _ in uses))[:3])
        h.append(f'<div class=w><b>{E(w)}</b> <span class=tag>{E(uses[0][0])}</span><br>{ex}<br><span class=src>出处：{E(srcs)}{"等" if len(uses) > 2 else ""}</span></div>')
    h.append('</div></div>')
h.append('<h2 id=s4>画面库 <span class=h2n>冲突型/满足型 · 画面+原句锚</span></h2>')
for t in sorted(pic_lib, key=lambda t: -len(pic_lib[t])):
    ps = pic_lib[t]
    h.append(f'<div class=cat><div class=ct onclick="this.parentNode.classList.toggle(\'open\')"><b>{E(t)} · {len(ps)}画面</b><span class=n>点击展开</span></div><div class=cb>')
    for txt, name, bid in ps:
        h.append(f'<div class=p>{E(txt)}<br><span class=src>出处：{bid} {E(name)}</span></div>')
    h.append('</div></div>')
h.append('<h2 id=s5>账格方式库 <span class=h2n>十四格各一格 · 同格不同做法并排比</span></h2>')
for ge in sorted(chain_lib, key=lambda g: -len(chain_lib[g])):
    cs = chain_lib[ge]
    h.append(f'<div class=cat><div class=ct onclick="this.parentNode.classList.toggle(\'open\')"><b>{E(ge)} · {len(cs)}种做法</b><span class=n>点击展开</span></div><div class=cb>')
    for pt, pt2, txt, name, bid in cs:
        tag = f'{pt}·{pt2}' if pt2 and pt2 != pt else pt
        h.append(f'<div class=c><b>{E(tag)}</b> {E(txt)}<br><span class=src>出处：{bid} {E(name)}</span></div>')
    h.append('</div></div>')
open('sucai.html', 'w').write('\n'.join(h))
print('sucai.html 重建完成:', os.path.getsize('sucai.html') // 1024, 'KB | 本数:', len(data),
      '| 词锚:', sum(len(d["words"]) for d in data.values()),
      '| 画面:', sum(len(d["pics"]) for d in data.values()),
      '| 账链:', sum(len(d["chain"]) for d in data.values()))
