// island_loader.js
// 本文件由 island_split.py 注入 HTML，不作为外部 JS 请求。
// 保持全局经典脚本的 const DATA 语义。
const DATA = [];

(() => {
  'use strict';

  // 构建阶段自动替换为每本书的字节数和 SHA-256。
  const MANIFEST = __ISLAND_MANIFEST__;
  const TOTAL = MANIFEST.length;
  const CONCURRENCY = 3;
  const TIMEOUT_MS = 15000;
  const BACKOFF_MS = [800, 1600, 3200];
  const CACHE_NAME = 'story-tree-island-books-v1';

  // true：跳过失败书籍，先启动可用部分。
  // false：必须全部 100 本成功才启动原应用。
  const ALLOW_PARTIAL = true;

  const slots = new Array(TOTAL);
  const errors = new Map();
  let cache = null;
  let running = false;
  let appStarted = false;
  let status = document.getElementById('load-status');

  if (!status) {
    status = document.createElement('div');
    status.id = 'load-status';
    document.body.appendChild(status);
  }

  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  Object.assign(status.style, {
    position: 'fixed',
    top: '12px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: '2147483647',
    padding: '10px 16px',
    maxWidth: 'calc(100vw - 32px)',
    boxSizing: 'border-box',
    borderRadius: '10px',
    background: '#243248',
    color: '#fff',
    boxShadow: '0 3px 14px rgba(0,0,0,.2)',
    fontSize: '14px',
    lineHeight: '1.5',
    textAlign: 'center',
    overflowWrap: 'anywhere'
  });

  function show(text, isError = false) {
    status.hidden = false;
    status.style.display = 'block';
    status.style.background = isError ? '#96372e' : '#243248';
    status.textContent = text;
  }

  function hide() {
    status.hidden = true;
    status.style.display = 'none';
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function bookName(index) {
    return 'b' + String(index + 1).padStart(3, '0') + '.json';
  }

  function bookURL(index) {
    return new URL('./data/' + bookName(index), location.href).href;
  }

  async function digest(buffer) {
    const result = await crypto.subtle.digest('SHA-256', buffer);
    return Array.from(new Uint8Array(result), b =>
      b.toString(16).padStart(2, '0')
    ).join('');
  }

  async function validate(buffer, index) {
    const meta = MANIFEST[index];
    if (buffer.byteLength !== meta.n) {
      throw new Error('长度异常：' + buffer.byteLength + '/' + meta.n);
    }
    const actualHash = await digest(buffer);
    if (actualHash !== meta.h) {
      throw new Error('SHA-256 不匹配，可能是缓存旧版本');
    }
    const text = new TextDecoder('utf-8', { fatal: true }).decode(buffer);
    const book = JSON.parse(text);
    if (!book || typeof book !== 'object' || Array.isArray(book)) {
      throw new Error('书籍 JSON 结构错误');
    }
    return book;
  }

  async function openCache() {
    try {
      if ('caches' in window) {
        cache = await caches.open(CACHE_NAME);
      }
    } catch (error) {
      console.warn('[island] 持久缓存不可用，继续使用网络', error);
      cache = null;
    }
  }

  async function readCache(index) {
    if (!cache) return null;
    const key = bookURL(index);
    try {
      const response = await cache.match(key);
      if (!response) return null;
      const buffer = await response.arrayBuffer();
      return await validate(buffer, index);
    } catch (error) {
      console.warn('[island] 缓存无效：' + bookName(index), error);
      try { await cache.delete(key); } catch (_) {}
      return null;
    }
  }

  async function writeCache(index, buffer) {
    if (!cache) return;
    try {
      await cache.put(bookURL(index), new Response(buffer, {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8' }
      }));
    } catch (error) {
      // 缓存失败不能使已经完整下载的数据失效。
      console.warn('[island] 缓存写入失败：' + bookName(index), error);
    }
  }

  async function fetchOnce(index, attempt) {
    const url = new URL(bookURL(index));
    url.searchParams.set('v', MANIFEST[index].h.slice(0, 16));
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let buffer;
    try {
      const response = await fetch(url.href, {
        method: 'GET',
        signal: controller.signal,
        cache: attempt === 0 ? 'default' : 'no-store',
        credentials: 'same-origin'
      });
      if (response.status !== 200) {
        throw new Error('HTTP ' + response.status);
      }
      // 超时覆盖响应头及整个响应体，不在收到响应头时提前清除。
      buffer = await response.arrayBuffer();
    } finally {
      clearTimeout(timer);
    }

    const book = await validate(buffer, index);
    await writeCache(index, buffer);
    return book;
  }

  async function loadOne(index) {
    const cached = await readCache(index);
    if (cached !== null) return cached;

    let lastError;
    for (let attempt = 0; attempt <= BACKOFF_MS.length; attempt++) {
      try {
        return await fetchOnce(index, attempt);
      } catch (error) {
        lastError = error;
        console.warn(
          '[island] ' + bookName(index) +
          ' 第 ' + (attempt + 1) + '/4 次请求失败',
          error
        );
        if (attempt < BACKOFF_MS.length) {
          const jitter = Math.floor(Math.random() * 401);
          await sleep(BACKOFF_MS[attempt] + jitter);
        }
      }
    }
    throw lastError;
  }

  function startApp() {
    if (appStarted) return;
    const source = document.getElementById('island-app-source');
    if (!source) throw new Error('原应用脚本不存在');

    // 只按原始下标顺序组装，不按网络完成顺序组装。
    DATA.length = 0;
    for (let i = 0; i < TOTAL; i++) {
      if (slots[i] !== undefined) DATA.push(slots[i]);
    }

    if (DATA.length === 0) {
      throw new Error('没有可启动的书籍数据');
    }

    // 通过经典脚本执行原应用，保留全局函数及内联 onclick 的可见性。
    // 不使用 eval，也不把原应用包进异步函数作用域。
    const script = document.createElement('script');
    script.id = 'island-app-runtime';
    script.textContent = source.textContent;
    appStarted = true;
    document.body.appendChild(script);

    console.info('[island] 原应用已启动，DATA.length =', DATA.length);
  }

  function showFailures() {
    const failed = Array.from(errors.keys()).sort((a, b) => a - b);
    show('', true);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = failed.length + '本加载失败（点击重试）';
    button.title = failed.map(bookName).join('、');
    Object.assign(button.style, {
      color: '#fff',
      background: 'transparent',
      border: '0',
      cursor: 'pointer',
      font: 'inherit',
      textDecoration: 'underline',
      padding: '0'
    });
    button.addEventListener('click', () => {
      if (running) return;
      button.disabled = true;
      if (appStarted) {
        // 部分数据已经交给原应用。不能直接补插 DATA，
        // 否则目录下标、搜索结果和当前书籍可能错位。
        // 重新启动页面，并优先复用已校验的本地分片。
        show('正在恢复已加载的数据并重试…');
        location.reload();
      } else {
        // 原应用尚未启动，可以直接在当前页面重试失败片。
        run(failed).catch(fatal);
      }
    });
    status.appendChild(button);
    console.table(failed.map(index => ({
      file: bookName(index),
      error: String(errors.get(index))
    })));
  }

  async function run(indices) {
    if (running) return;
    running = true;
    let cursor = 0;
    let done = TOTAL - indices.length;

    function progress() {
      show('数据加载中 ' + done + '/' + TOTAL);
    }

    progress();

    async function worker() {
      while (true) {
        const pos = cursor++;
        if (pos >= indices.length) return;
        const index = indices[pos];
        try {
          slots[index] = await loadOne(index);
          errors.delete(index);
        } catch (error) {
          errors.set(index, error);
          console.error('[island] 重试耗尽：' + bookName(index), error);
        } finally {
          done++;
          progress();
        }
      }
    }

    try {
      const count = Math.min(CONCURRENCY, indices.length);
      await Promise.all(Array.from({ length: count }, () => worker()));
    } finally {
      running = false;
    }

    const successCount = slots.filter(book => book !== undefined).length;
    if (errors.size === 0 && successCount === TOTAL) {
      show('数据加载完成 ' + TOTAL + '/' + TOTAL);
      startApp();
      hide();
      return;
    }

    if (ALLOW_PARTIAL && successCount > 0) {
      startApp();
    }
    showFailures();
  }

  function fatal(error) {
    running = false;
    console.error('[island] 启动失败', error);
    show('页面启动失败：' + error.message, true);
  }

  async function boot() {
    show('数据加载中 0/' + TOTAL);
    if (location.protocol === 'file:') {
      throw new Error('拆片版需要 HTTP 服务，请使用离线单文件或 localhost');
    }
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error('请使用 HTTPS 或 localhost 访问，以便校验数据完整性');
    }
    if (TOTAL !== 100) {
      throw new Error('数据清单数量异常：' + TOTAL);
    }
    await openCache();
    await run(Array.from({ length: TOTAL }, (_, i) => i));
  }

  boot().catch(fatal);
})();
