/* lib.js */
(function () {
  'use strict';

  const STYLE_ID = 'lbk-module-style';
  const TITLE = '例文<em>库</em>';
  const HISTORY_KEY = 'lib-history';
  const volumes = new Map();
  const pending = new Map();
  const excerpts = new WeakMap();
  const cacheKeys = Object.create(null);
  let generation = 0;
  let disposeView = null;
  let focusOnList = false;
  let quoteIndex = 0;
  let memoryHistory = [];

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
.lbk-root{
  --lbk-bg:#171916;
  --lbk-paper:#20231F;
  --lbk-ink:#E7E4DA;
  --lbk-dim:#A5A69B;
  --lbk-line:#373B34;
  --lbk-red:#E17A62;
  --lbk-soft:#292D28;
  --lbk-serif:'Source Han Serif SC','Noto Serif SC','Songti SC',STSong,SimSun,serif;
  --lbk-sans:'Source Han Sans SC','Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif;
  --lbk-mono:'IBM Plex Mono',Consolas,monospace;
  --lbk-gap:48px;
  --lbk-top:112px;
  display:block;
  position:relative;
  width:100%;
  max-width:1192px;
  min-width:0;
  margin:0 auto;
  padding:0;
  color:var(--lbk-ink);
  background:var(--lbk-bg);
  font:14px/1.6 var(--lbk-sans);
  text-align:left;
  letter-spacing:normal;
  color-scheme:dark;
  container-name:lbk;
  container-type:inline-size;
}
body.light .lbk-root{
  --lbk-bg:#F4F1EA;
  --lbk-paper:#FAF8F3;
  --lbk-ink:#252722;
  --lbk-dim:#6C6E65;
  --lbk-line:#D8D4C9;
  --lbk-red:#B84B36;
  --lbk-soft:#EAE6DC;
  color-scheme:light;
}
.lbk-root,.lbk-root *,.lbk-root *::before,.lbk-root *::after{box-sizing:border-box}
.lbk-root [hidden]{display:none!important}
.lbk-root button,.lbk-root input,.lbk-root textarea{
  margin:0;padding:0;border:0;border-radius:0;box-shadow:none;
  background:none;color:inherit;font:inherit;letter-spacing:inherit;
}
.lbk-root button{cursor:pointer;text-align:inherit;appearance:none}
.lbk-root button:disabled{cursor:wait;opacity:.65}
.lbk-root a{color:inherit;text-decoration:none;cursor:pointer}
.lbk-root button:hover,.lbk-root a:hover{color:var(--lbk-red)}
.lbk-root button:focus-visible,.lbk-root a:focus-visible,.lbk-root textarea:focus-visible{
  outline:1px solid var(--lbk-red);outline-offset:4px;
}
.lbk-root svg{display:block;fill:none;stroke:currentColor;stroke-width:1.25;vertical-align:middle}
.lbk-root h1,.lbk-root h2,.lbk-root h3,.lbk-root p,.lbk-root blockquote{margin:0}
.lbk-root .lbk-mono,.lbk-root time{font-family:var(--lbk-mono);font-weight:400}
.lbk-root .lbk-muted,.lbk-root small{color:var(--lbk-dim);font:13px/21px var(--lbk-sans)}
.lbk-root .lbk-red{color:var(--lbk-red)}
.lbk-root .lbk-layout{
  display:grid;grid-template-columns:176px minmax(0,680px) 240px;
  gap:var(--lbk-gap);align-items:start;justify-content:center;
  width:100%;padding:64px 0 96px;
}
.lbk-root .lbk-main{display:block;min-width:0;width:100%;margin:0;padding:0;overflow-wrap:anywhere}
.lbk-root .lbk-nav,.lbk-root .lbk-aside{position:sticky;top:var(--lbk-top);min-width:0;align-self:start}
.lbk-root .lbk-nav{
  display:block;max-height:calc(100vh - 140px);overflow:auto;
  margin:0;padding:0;background:none;color:var(--lbk-dim);
  font:13px/21px var(--lbk-sans);scrollbar-width:thin;scrollbar-color:var(--lbk-line) transparent;
}
.lbk-root .lbk-label{
  display:flex;align-items:center;gap:12px;margin:0 0 24px;
  font:12px/20px var(--lbk-sans);letter-spacing:2px;color:var(--lbk-dim);
}
.lbk-root .lbk-label::after{content:'';height:1px;flex:1;background:var(--lbk-line)}
.lbk-root .lbk-toc{
  display:flex;gap:12px;align-items:baseline;width:100%;min-width:0;
  padding:10px 0 10px 12px;border-left:1px solid var(--lbk-line);
  color:var(--lbk-dim);text-align:left;font:13px/21px var(--lbk-sans);
}
.lbk-root .lbk-toc.lbk-active{color:var(--lbk-red);border-left:2px solid var(--lbk-red);padding-left:11px}
.lbk-root .lbk-toc .lbk-mono{flex:none;font-size:11px}
.lbk-root .lbk-toc .lbk-toc-text{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.lbk-root .lbk-toc small{margin-left:auto;flex:none;font:11px var(--lbk-mono);color:inherit}
.lbk-root .lbk-subnav{margin-top:40px}
.lbk-root .lbk-nav-return{margin-bottom:20px}
.lbk-root .lbk-mobile{display:none;color:var(--lbk-dim);font:13px/21px var(--lbk-sans)}
.lbk-root .lbk-headrow{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:4px 0 18px}
.lbk-root .lbk-headsub{color:var(--lbk-dim);font:13px/21px var(--lbk-sans)}
.lbk-root .lbk-headrow .lbk-mobile{margin-bottom:0}
.lbk-root .lbk-kicker{margin:0 0 12px;font:12px/20px var(--lbk-mono);letter-spacing:1.5px;color:var(--lbk-dim)}
.lbk-root .lbk-search{
  display:flex;align-items:center;gap:16px;width:100%;margin:0;
  padding:14px 16px;background:var(--lbk-paper);border-bottom:1px solid var(--lbk-ink);
}
.lbk-root .lbk-search:focus-within{border-color:var(--lbk-red)}
.lbk-root .lbk-search svg{flex:none;width:20px;height:20px;color:var(--lbk-dim)}
.lbk-root .lbk-search input{
  display:block;flex:1;min-width:0;width:100%;height:auto;outline:none;
  font:16px/28px var(--lbk-serif);color:var(--lbk-ink);caret-color:var(--lbk-red);
}
.lbk-root .lbk-search input::placeholder{color:var(--lbk-dim);opacity:1}
.lbk-root .lbk-search kbd{
  flex:none;padding:3px 7px;border:1px solid var(--lbk-line);border-radius:0;
  background:none;box-shadow:none;font:11px var(--lbk-mono);color:var(--lbk-dim);
}
.lbk-root .lbk-caption{
  display:flex;justify-content:space-between;align-items:center;gap:12px;
  padding:16px 0 28px;color:var(--lbk-dim);font:12px/20px var(--lbk-sans);
}
.lbk-root .lbk-caption button{flex:none}
.lbk-root .lbk-listhead,.lbk-root .lbk-entry{
  display:grid;grid-template-columns:36px minmax(0,1fr) 76px 68px 24px;
  align-items:center;gap:12px;width:100%;
}
.lbk-root .lbk-listhead{
  border-top:1px solid var(--lbk-line);padding:12px 0;
  font:12px/20px var(--lbk-sans);color:var(--lbk-dim);
}
.lbk-root .lbk-entry{
  position:relative;border-top:1px solid var(--lbk-line);padding:24px 0;
  text-align:left;transition:background-color .16s ease;
}
.lbk-root .lbk-entry:last-child{border-bottom:1px solid var(--lbk-line)}
.lbk-root .lbk-entry .lbk-idx{font:12px/20px var(--lbk-mono);color:var(--lbk-dim)}
.lbk-root .lbk-entry .lbk-bookinfo{display:block;min-width:0}
.lbk-root .lbk-entry .lbk-booklink{display:block;color:var(--lbk-ink)}
.lbk-root .lbk-entry .lbk-booklink::after{content:'';position:absolute;inset:0;z-index:1}
.lbk-root .lbk-entry strong{display:block;font:500 20px/30px var(--lbk-serif);overflow-wrap:anywhere}
.lbk-root .lbk-entry .lbk-excerpt{
  display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;
  margin-top:6px;color:var(--lbk-dim);font:13px/21px var(--lbk-serif);
}
.lbk-root .lbk-entry .lbk-preview{
  position:relative;z-index:2;display:inline-block;width:auto;max-width:100%;
  margin-top:6px;color:var(--lbk-dim);font:13px/21px var(--lbk-serif);
}
.lbk-root .lbk-entry .lbk-preview:hover{color:var(--lbk-red)}
.lbk-root .lbk-entry time,.lbk-root .lbk-size{font:12px/20px var(--lbk-mono);color:var(--lbk-dim);overflow-wrap:anywhere}
.lbk-root .lbk-entry .lbk-go{font:13px/21px var(--lbk-sans);color:var(--lbk-dim)}
.lbk-root .lbk-entry:hover,.lbk-root .lbk-entry:focus-within{background:var(--lbk-paper)}
.lbk-root .lbk-entry:hover .lbk-go,.lbk-root .lbk-entry:hover .lbk-idx,
.lbk-root .lbk-entry:focus-within .lbk-go,.lbk-root .lbk-entry:focus-within .lbk-idx{color:var(--lbk-red)}
.lbk-root .lbk-entry.lbk-recent::before{
  content:'';position:absolute;width:2px;left:-14px;top:23px;bottom:23px;background:var(--lbk-red);
}
.lbk-root mark{padding:0;background:transparent;color:var(--lbk-red);border-bottom:1px solid currentColor}
.lbk-root .lbk-aside{display:block;color:var(--lbk-dim);font:13px/21px var(--lbk-sans);overflow-wrap:anywhere}
.lbk-root .lbk-aside blockquote{
  border:0;border-left:1px solid var(--lbk-dim);margin:0;padding:0 0 0 16px;
  background:none;color:var(--lbk-ink);font:17px/30px var(--lbk-serif);
}
.lbk-root .lbk-aside .lbk-source{margin:16px 0 24px;font:13px/21px var(--lbk-serif)}
.lbk-root .lbk-actions,.lbk-root .lbk-end,.lbk-root .lbk-save{
  display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;
}
.lbk-root .lbk-aside-section{margin-top:48px;border-top:1px solid var(--lbk-line);padding-top:20px}
.lbk-root .lbk-aside-section h3{margin:12px 0;color:var(--lbk-ink);font:600 18px/30px var(--lbk-serif)}
.lbk-root .lbk-aside-section p{margin:12px 0 16px;font:13px/21px var(--lbk-sans)}
.lbk-root .lbk-stamp{font:11px/20px var(--lbk-mono);letter-spacing:1px;color:var(--lbk-red)}
.lbk-root .lbk-empty{padding:64px 0;color:var(--lbk-dim);font:17px/30px var(--lbk-serif)}
.lbk-root .lbk-empty button{margin-left:12px}
.lbk-root .lbk-foot{display:flex;gap:20px;margin-top:48px;align-items:center;font:16px/26px var(--lbk-serif)}
.lbk-root .lbk-foot small{flex:none}
.lbk-root .lbk-foot a{flex:none;margin-left:auto;font:13px/21px var(--lbk-sans)}
.lbk-root .lbk-read .lbk-main{position:relative;isolation:isolate}
.lbk-root .lbk-read .lbk-main::before{
  content:'';position:absolute;inset:-24px -24px -48px;background:var(--lbk-paper);z-index:-1;pointer-events:none;
}
.lbk-root .lbk-path{margin-bottom:24px;font:13px/21px var(--lbk-sans);color:var(--lbk-dim)}
.lbk-root .lbk-book-title{margin:0;color:var(--lbk-ink);font:600 40px/52px var(--lbk-serif);letter-spacing:3px}
.lbk-root .lbk-subtitle{margin:16px 0 36px;color:var(--lbk-dim);font:13px/21px var(--lbk-sans)}
.lbk-root .lbk-article{
  color:var(--lbk-ink);font:17px/30px var(--lbk-serif);text-align:left;
  overflow-wrap:anywhere;word-break:normal;white-space:normal;
}
.lbk-root .lbk-article p{margin:0 0 24px;padding:0;color:inherit;font:17px/30px var(--lbk-serif);text-indent:0}
.lbk-root .lbk-article .lbk-lead{font:19px/32px var(--lbk-serif);max-width:600px;margin:36px 0 48px}
.lbk-root .lbk-article .lbk-paragraph{scroll-margin-top:var(--lbk-top)}
.lbk-root .lbk-article .lbk-target{border-left:2px solid var(--lbk-red);padding-left:16px}
.lbk-root .lbk-article h1,.lbk-root .lbk-article h2{margin:64px 0 20px;font:600 26px/36px var(--lbk-serif);color:inherit}
.lbk-root .lbk-article h3,.lbk-root .lbk-article h4,.lbk-root .lbk-article h5,.lbk-root .lbk-article h6{
  margin:40px 0 12px;font:600 20px/30px var(--lbk-serif);color:inherit;
}
.lbk-root .lbk-article blockquote{margin:32px 0;padding:0 0 0 20px;border-left:1px solid var(--lbk-dim);color:var(--lbk-dim)}
.lbk-root .lbk-article hr{margin:40px 0;border:0;border-top:1px solid var(--lbk-line)}
.lbk-root .lbk-article pre{white-space:pre-wrap;overflow-wrap:anywhere;font:15px/26px var(--lbk-mono)}
.lbk-root .lbk-article img{display:block;max-width:100%;height:auto;margin:24px auto}
.lbk-root .lbk-article a{color:var(--lbk-red);text-decoration:underline;text-underline-offset:3px}
.lbk-root .lbk-article table{display:block;max-width:100%;overflow-x:auto;border-collapse:collapse}
.lbk-root .lbk-article td,.lbk-root .lbk-article th{padding:8px;border:1px solid var(--lbk-line)}
.lbk-root .lbk-divider{display:flex;align-items:center;gap:12px;margin:48px 0;color:var(--lbk-dim);font:11px/20px var(--lbk-mono)}
.lbk-root .lbk-divider::after,.lbk-root .lbk-divider::before{content:'';height:1px;flex:1;background:var(--lbk-line)}
.lbk-root .lbk-end{border-top:1px solid var(--lbk-line);padding:24px 0;font:13px/21px var(--lbk-sans)}
.lbk-root .lbk-end a:last-child{text-align:right;margin-left:auto}
.lbk-root .lbk-notebook{margin-top:40px}
.lbk-root .lbk-notebook textarea{
  display:block;width:100%;height:128px;min-height:80px;padding:12px;
  background:var(--lbk-paper);border:1px solid var(--lbk-line);resize:vertical;
  font:14px/24px var(--lbk-serif);color:var(--lbk-ink);
}
.lbk-root .lbk-notebook textarea::placeholder{color:var(--lbk-dim)}
.lbk-root .lbk-save{margin-top:12px;font:12px/20px var(--lbk-sans)}
.lbk-root .lbk-progress{height:2px;background:var(--lbk-line);margin:20px 0 12px;overflow:hidden}
.lbk-root .lbk-progress i{display:block;width:0;height:100%;background:var(--lbk-red)}
.lbk-root .lbk-error{padding:48px 0;color:var(--lbk-dim);font:17px/30px var(--lbk-serif)}
.lbk-root .lbk-error .lbk-actions{margin-top:24px;padding-top:20px;border-top:1px solid var(--lbk-line);font:13px/21px var(--lbk-sans)}
@container lbk (max-width:1191px){
  .lbk-root .lbk-layout{--lbk-gap:32px;grid-template-columns:minmax(144px,176px) minmax(0,680px) minmax(190px,232px)}
  .lbk-root .lbk-read .lbk-main::before{inset:-20px -16px -36px}
}
@container lbk (max-width:1020px){
  .lbk-root .lbk-layout{grid-template-columns:176px minmax(0,680px)}
  .lbk-root .lbk-aside{position:static;grid-column:2;margin-top:20px}
  .lbk-root .lbk-read .lbk-aside{border-top:1px solid var(--lbk-line);padding-top:24px}
  .lbk-root .lbk-notebook{margin-top:24px}
}
@container lbk (max-width:760px){
  .lbk-root .lbk-layout{display:block;max-width:680px;margin:auto;padding:28px 0 64px}
  .lbk-root .lbk-mobile{display:block;margin-bottom:24px}
  .lbk-root .lbk-nav{display:none;position:static;background:var(--lbk-paper);padding:20px;margin:0 0 32px;max-height:60vh}
  .lbk-root .lbk-nav.lbk-open{display:block}
  .lbk-root .lbk-aside{margin-top:56px}
  .lbk-root .lbk-book-title{font-size:30px;line-height:40px;letter-spacing:2px}
  .lbk-root .lbk-entry,.lbk-root .lbk-listhead{grid-template-columns:24px minmax(0,1fr) 53px 18px;gap:8px}
  .lbk-root .lbk-entry time,.lbk-root .lbk-listhead .lbk-date-head{display:none}
  .lbk-root .lbk-entry{padding:20px 0}
  .lbk-root .lbk-entry strong{font-size:17px;line-height:28px}
  .lbk-root .lbk-entry .lbk-excerpt,.lbk-root .lbk-entry .lbk-preview{font-size:12px}
  .lbk-root .lbk-entry.lbk-recent::before{left:-8px}
  .lbk-root .lbk-read .lbk-main::before{inset:-12px -8px -24px}
  .lbk-root .lbk-foot{flex-wrap:wrap;gap:12px}
  .lbk-root .lbk-subtitle{margin-bottom:28px}
  .lbk-root .lbk-search{padding:12px;gap:12px}
  .lbk-root .lbk-kicker{font-size:11px}
  .lbk-root .lbk-search kbd{display:none}
  .lbk-root .lbk-article .lbk-lead{margin:28px 0 36px}
}
@supports not (container-type:inline-size){
  .lbk-root .lbk-layout{--lbk-gap:32px;grid-template-columns:150px minmax(0,1fr) 200px}
  @media(max-width:1100px){
    .lbk-root .lbk-layout{grid-template-columns:160px minmax(0,1fr)}
    .lbk-root .lbk-aside{position:static;grid-column:2;margin-top:24px}
  }
  @media(max-width:820px){
    .lbk-root .lbk-layout{display:block;padding:28px 0 64px}
    .lbk-root .lbk-mobile{display:block;margin-bottom:24px}
    .lbk-root .lbk-nav{display:none;position:static;background:var(--lbk-paper);padding:20px;margin-bottom:32px}
    .lbk-root .lbk-nav.lbk-open{display:block}
    .lbk-root .lbk-aside{margin-top:56px}
    .lbk-root .lbk-entry,.lbk-root .lbk-listhead{grid-template-columns:24px minmax(0,1fr) 53px 18px;gap:8px}
    .lbk-root .lbk-entry time,.lbk-root .lbk-listhead .lbk-date-head,.lbk-root .lbk-search kbd{display:none}
    .lbk-root .lbk-entry strong{font-size:17px}
    .lbk-root .lbk-book-title{font-size:30px;line-height:40px}
    .lbk-root .lbk-read .lbk-main::before{inset:-12px -8px -24px}
  }
}
    `;
    document.head.appendChild(style);
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function button(cls, text, handler) {
    const node = el('button', cls, text);
    node.type = 'button';
    node.addEventListener('click', handler);
    return node;
  }

  function link(cls, text, path) {
    const node = el('a', cls, text);
    node.setAttribute('href', path);
    node.addEventListener('click', function (ev) {
      if (ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      go(path);
    });
    return node;
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\x22/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function sizeText(k) {
    if (k === undefined || k === null || k === '') return '?';
    const n = Number(k);
    return Number.isFinite(n) ? n.toFixed(2) : String(k);
  }

  function getLocal(key) {
    try { return localStorage.getItem(key); }
    catch (e) { return null; }
  }

  function setLocal(key, value) {
    try {
      localStorage.setItem(key, value);
      return localStorage.getItem(key) === value;
    } catch (e) { return false; }
  }

  function recent() {
    try {
      const raw = getLocal(HISTORY_KEY);
      if (raw !== null) {
        const data = JSON.parse(raw);
        if (Array.isArray(data)) {
          const saved = data.filter(t => typeof t === 'string');
          return Array.from(new Set(memoryHistory.concat(saved))).slice(0, 8);
        }
      }
    } catch (e) { /* 使用本次会话记录 */ }
    return memoryHistory.slice();
  }

  function remember(title) {
    memoryHistory = [title].concat(recent().filter(t => t !== title)).slice(0, 8);
    setLocal(HISTORY_KEY, JSON.stringify(memoryHistory));
  }

  function getIndex(index) {
    if (index && Array.isArray(index.lib)) return index;
    return typeof IX !== 'undefined' && IX ? IX : {};
  }

  function monthInfo(date) {
    const value = String(date || '').trim();
    const match = value.match(/^(?:(\d{4})[.\-/年])?(\d{1,2})(?:[.\-/月]|$)/);
    if (!match) return null;
    const month = Number(match[2]);
    if (month < 1 || month > 12) return null;
    const names = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
    return {
      key: (match[1] || '') + '-' + pad(month),
      label: (match[1] ? match[1] + '年' : '') + names[month - 1]
    };
  }

  function makeGroups(books, history) {
    const groups = [{key: 'all', label: '全部例文', count: books.length}];
    const months = new Map();
    books.forEach(b => {
      b.month = monthInfo(b.d);
      if (!b.month) return;
      if (!months.has(b.month.key)) {
        const group = {key: b.month.key, label: b.month.label, count: 0};
        months.set(group.key, group);
        groups.push(group);
      }
      months.get(b.month.key).count++;
    });
    groups.push({key: 'recent', label: '最近读过', count: books.filter(b => history.includes(b.t)).length});
    return groups;
  }

  function beginView() {
    generation++;
    if (disposeView) disposeView();
    disposeView = null;
    injectStyle();
    return generation;
  }

  function frame(container, reading, token) {
    const root = el('div', 'lbk-root');
    const layout = el('div', 'lbk-layout' + (reading ? ' lbk-read' : ''));
    const nav = el('nav', 'lbk-nav');
    const main = el('div', 'lbk-main');
    const aside = el('aside', 'lbk-aside');
    const navTitle = reading ? '例文定位' : '书目索引';
    nav.id = 'lbk-toc-' + token;
    nav.setAttribute('aria-label', navTitle);
    aside.setAttribute('aria-label', reading ? '阅读辅助' : '页边摘录');
    const mobile = button('lbk-mobile', '☰　' + navTitle + '　⌄', function () {
      const open = nav.classList.toggle('lbk-open');
      mobile.setAttribute('aria-expanded', String(open));
      mobile.textContent = '☰　' + navTitle + (open ? '　⌃' : '　⌄');
    });
    mobile.setAttribute('aria-expanded', 'false');
    mobile.setAttribute('aria-controls', nav.id);
    layout.append(mobile, nav, main, aside);
    root.appendChild(layout);
    container.textContent = '';
    container.appendChild(root);
    const removers = [];
    let disposed = false;
    function closeNav() {
      nav.classList.remove('lbk-open');
      mobile.setAttribute('aria-expanded', 'false');
      mobile.textContent = '☰　' + navTitle + '　⌄';
    }
    function alive() {
      return !disposed && generation === token && root.isConnected;
    }
    function listen(target, type, fn, options) {
      target.addEventListener(type, fn, options);
      removers.push(() => target.removeEventListener(type, fn, options));
    }
    function dispose() {
      if (disposed) return;
      disposed = true;
      removers.splice(0).forEach(fn => fn());
    }
    if (typeof MutationObserver !== 'undefined') {
      const observer = new MutationObserver(() => {
        if (!root.isConnected) dispose();
      });
      observer.observe(document.documentElement, {childList: true, subtree: true});
      removers.push(() => observer.disconnect());
    }
    disposeView = dispose;
    return {root, layout, main, nav, aside, mobile, closeNav, alive, listen, removers};
  }

  function bindSearchShortcut(view, input) {
    view.listen(document, 'keydown', function (ev) {
      if (!view.alive() || !view.root.getClientRects().length) return;
      if (ev.key !== '/' || ev.ctrlKey || ev.altKey || ev.metaKey || ev.isComposing) return;
      const target = ev.target;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      ev.preventDefault();
      if (input) {
        input.focus();
        input.scrollIntoView({block: 'center'});
      } else {
        focusOnList = true;
        go('#/lib');
      }
    });
  }

  function bookKey(b) {
    return String(b.m.f) + '\u0000' + String(b.t);
  }

  function selectBook(data, b) {
    const entries = Array.isArray(data) ? data : data && Array.isArray(data.books) ? data.books : null;
    if (!entries) return data && typeof data === 'object' ? data : null;
    const match = entries.find(item => item && String(item.title || item.t || '') === String(b.t));
    if (match) return match;
    const localIndex = (b.m.books || []).findIndex(item => item && item.t === b.t);
    const candidate = entries[localIndex];
    if (candidate && !candidate.title && !candidate.t) return candidate;
    if (entries.length === 1 && (b.m.books || []).length === 1) return entries[0];
    return null;
  }

  function hasBody(d) {
    return !!d && typeof d.body === 'string' && d.body.trim().length > 0;
  }

  function cachedBook(module, gi, b) {
    if (cacheKeys[gi] === bookKey(b) && hasBody(module.cache[gi])) return module.cache[gi];
    const raw = volumes.get(b.m.f);
    const d = raw ? selectBook(raw, b) : null;
    if (hasBody(d)) {
      module.cache[gi] = d;
      cacheKeys[gi] = bookKey(b);
      return d;
    }
    return null;
  }

  async function loadBook(module, gi, b) {
    let d = cachedBook(module, gi, b);
    if (d) return d;
    const file = b.m.f;
    if (!file) return null;
    try {
      if (!pending.has(file)) {
        const request = (async function () {
          const raw = await decJSON('j/data/lib/' + b.m.f);
          if (raw) volumes.set(file, raw);
          return raw;
        })();
        pending.set(file, request);
      }
      const request = pending.get(file);
      let raw;
      try { raw = await request; }
      finally { if (pending.get(file) === request) pending.delete(file); }
      d = selectBook(raw, b);
      if (!hasBody(d)) {
        volumes.delete(file);
        delete module.cache[gi];
        delete cacheKeys[gi];
        return null;
      }
      module.cache[gi] = d;
      cacheKeys[gi] = bookKey(b);
      return d;
    } catch (e) {
      return null;
    }
  }

  function firstSentence(value) {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    const match = text.match(/^.*?[。！？!?](?:[”’」』】》])?/);
    const sentence = match ? match[0] : text;
    return sentence.length > 140 ? sentence.slice(0, 140) + '…' : sentence;
  }

  function getExcerpt(module, b) {
    const supplied = b.excerpt || b.first || b.firstSentence || b.lead;
    if (typeof supplied === 'string' && supplied.trim()) return firstSentence(supplied);
    const d = cachedBook(module, b.gi, b);
    if (!d) return '';
    if (excerpts.has(d)) return excerpts.get(d);
    const template = document.createElement('template');
    template.innerHTML = d.body;
    template.content.querySelectorAll('script,style,iframe,object,embed,template').forEach(n => n.remove());
    const paragraph = Array.from(template.content.querySelectorAll('p')).find(p => p.textContent.trim());
    const text = firstSentence(paragraph ? paragraph.textContent : template.content.textContent);
    excerpts.set(d, text);
    return text;
  }

  function titleNode(title, keyword) {
    const strong = el('strong');
    const value = String(title || '未题名');
    const lower = value.toLowerCase();
    strong.appendChild(document.createTextNode('《'));
    let start = 0;
    if (keyword) {
      let pos = lower.indexOf(keyword);
      while (pos >= 0) {
        strong.appendChild(document.createTextNode(value.slice(start, pos)));
        strong.appendChild(el('mark', '', value.slice(pos, pos + keyword.length)));
        start = pos + keyword.length;
        pos = lower.indexOf(keyword, start);
      }
    }
    strong.appendChild(document.createTextNode(value.slice(start) + '》'));
    return strong;
  }

  function renderList(module, view, books, libs, initialQuery, index, initialGroup) {
    const {main, nav, aside} = view;
    const history = recent();
    const groups = makeGroups(books, history);
    let selected = groups.some(g => g.key === initialGroup) ? initialGroup : 'all';
    let query = String(initialQuery || '');
    let quoteSerial = 0;
    let visibleRows = new Map();
    let composing = false;
    const navButtons = new Map();
    const recentBook = books.find(b => b.t === history[0]);

    main.innerHTML = `
      <label class='lbk-search'>
        <svg viewBox='0 0 20 20' aria-hidden='true'><circle cx='8' cy='8' r='6'></circle><path d='m12.5 12.5 5 5'></path></svg>
        <input id='libq' class='lbk-query' type='search' placeholder='搜索书名关键词…' aria-label='搜索书名' autocomplete='off' enterkeyhint='search'>
        <kbd aria-hidden='true'>/</kbd>
      </label>
      <div class='lbk-caption'>
        <span class='lbk-count' role='status' aria-live='polite'></span>
        <button type='button' class='lbk-clear'>清除筛选 ×</button>
      </div>
      <div class='lbk-rows'></div>
      <div class='lbk-footer'></div>
    `;
    const input = main.querySelector('.lbk-query');
    const count = main.querySelector('.lbk-count');
    const clear = main.querySelector('.lbk-clear');
    const rows = main.querySelector('.lbk-rows');
    const footer = main.querySelector('.lbk-footer');
    input.value = query;

    function reset() {
      selected = 'all';
      query = '';
      input.value = '';
      view.closeNav();
      renderRows();
      input.focus();
    }

    function choose(key) {
      selected = key;
      view.closeNav();
      renderRows();
      const top = view.root.getBoundingClientRect().top;
      if (top < 0) view.root.scrollIntoView({block: 'start'});
    }

    nav.appendChild(el('div', 'lbk-label', '书目索引'));
    groups.forEach((group, i) => {
      const item = button('lbk-toc', '', () => choose(group.key));
      item.append(
        el('span', 'lbk-mono', pad(i + 1)),
        el('span', 'lbk-toc-text', group.label),
        el('small', '', pad(group.count))
      );
      navButtons.set(group.key, item);
      nav.appendChild(item);
    });
    nav.appendChild(el('div', 'lbk-label lbk-subnav', '入藏记录'));
    const record = el('div', 'lbk-muted', '共 ' + libs.length + ' 册，' + books.length + ' 篇例文');
    const latest = books.find(b => b.d);
    if (latest) {
      record.append(
        document.createElement('br'),
        document.createTextNode('最近收录　'),
        el('span', 'lbk-mono', latest.d)
      );
    }
    nav.appendChild(record);

    function insertExcerpt(slot, b) {
      slot.textContent = '';
      const text = getExcerpt(module, b);
      if (text) {
        const line = el('span', 'lbk-excerpt', text);
        line.title = text;
        slot.appendChild(line);
        return;
      }
      const readFirst = button('lbk-preview', '查看首句 ↗', async function () {
        readFirst.disabled = true;
        readFirst.textContent = '正在读取…';
        const d = await loadBook(module, b.gi, b);
        if (!view.alive() || !slot.isConnected) return;
        if (!d) {
          readFirst.disabled = false;
          readFirst.textContent = '首句读取失败 · 重试';
          return;
        }
        const text = getExcerpt(module, b);
        if (text) insertExcerpt(slot, b);
        else slot.textContent = '本篇暂无可显示的首句';
        if (quoteIndex === b.gi) renderQuote(false);
      });
      readFirst.setAttribute('aria-label', '查看《' + b.t + '》首句');
      slot.appendChild(readFirst);
    }

    function renderRows() {
      const kw = query.trim().toLowerCase();
      const hits = books.filter(b => {
        const match = selected === 'all' ||
          (selected === 'recent' && history.includes(b.t)) ||
          (b.month && b.month.key === selected);
        return match && (!kw || String(b.t || '').toLowerCase().includes(kw));
      });
      const group = groups.find(g => g.key === selected) || groups[0];
      navButtons.forEach((node, key) => {
        node.classList.toggle('lbk-active', key === selected);
        node.setAttribute('aria-pressed', String(key === selected));
      });
      count.textContent = kw ? '命中 ' + hits.length + ' / ' + books.length + ' 篇' : group.label + '　·　' + hits.length + ' 篇';
      clear.hidden = !kw && selected === 'all';
      rows.textContent = '';
      visibleRows = new Map();
      if (!books.length) {
        rows.appendChild(el('div', 'lbk-empty', '例文库暂未入藏——册子入藏后此处即现'));
        return;
      }
      if (!hits.length) {
        const message = selected === 'recent' && !kw ? '还没有阅读记录。' : '无命中书目。';
        const empty = el('div', 'lbk-empty', message);
        empty.appendChild(button('lbk-red', '查看全部', reset));
        rows.appendChild(empty);
        return;
      }
      const fragment = document.createDocumentFragment();
      const head = el('div', 'lbk-listhead');
      head.innerHTML = `<span>序</span><span>书名 / 首句</span><span class='lbk-date-head'>入库</span><span>千字</span><span></span>`;
      fragment.appendChild(head);
      hits.forEach(b => {
        const row = el('div', 'lbk-entry' + (recentBook && recentBook.gi === b.gi ? ' lbk-recent' : ''));
        const info = el('div', 'lbk-bookinfo');
        const open = link('lbk-booklink', '', '#/lib/' + b.gi);
        open.appendChild(titleNode(b.t, kw));
        const slot = el('div', 'lbk-excerpt-slot');
        insertExcerpt(slot, b);
        visibleRows.set(b.gi, slot);
        info.append(open, slot);
        const size = el('span', 'lbk-size', sizeText(b.k));
        size.setAttribute('aria-label', '约 ' + sizeText(b.k) + ' 千字');
        row.append(
          el('span', 'lbk-idx', pad(b.gi + 1)),
          info,
          el('time', '', b.d || '—'),
          size,
          el('span', 'lbk-go', '读')
        );
        fragment.appendChild(row);
      });
      rows.appendChild(fragment);
    }

    if (recentBook) {
      const foot = el('div', 'lbk-foot');
      foot.append(
        el('small', '', '最近读过'),
        el('span', '', '《' + recentBook.t + '》'),
        link('', '继续阅读 →', '#/lib/' + recentBook.gi)
      );
      footer.appendChild(foot);
    }

    const quoteArea = el('div', 'lbk-quote-area');
    aside.appendChild(quoteArea);
    const guide = el('div', 'lbk-aside-section');
    guide.innerHTML = `
      <span class='lbk-stamp'>读法 / 01</span>
      <h3>先读，再拆解</h3>
      <p>第一次读完，不急着标记。合上例文，试着用一句话复述故事。</p>
      <p>第二次再看，作者把真正的转折放在了哪一段。</p>
    `;
    aside.appendChild(guide);

    function renderQuote(load) {
      const serial = ++quoteSerial;
      quoteArea.textContent = '';
      quoteArea.appendChild(el('div', 'lbk-label', '页边摘录'));
      if (!books.length) {
        quoteArea.appendChild(el('div', 'lbk-muted', '例文入藏后，即可在这里阅读摘录。'));
        return;
      }
      quoteIndex = ((quoteIndex % books.length) + books.length) % books.length;
      const b = books[quoteIndex];
      const quote = el('blockquote', 'lbk-quote');
      const text = getExcerpt(module, b);
      quoteArea.append(quote, el('div', 'lbk-source', '——《' + b.t + '》'));
      const actions = el('div', 'lbk-actions');
      actions.appendChild(link('lbk-red', '读例文 →', '#/lib/' + b.gi));
      if (books.length > 1) {
        actions.appendChild(button('', '换一则 ↻', function () {
          quoteIndex = (quoteIndex + 1) % books.length;
          renderQuote(true);
        }));
      }
      quoteArea.appendChild(actions);
      if (text) {
        quote.textContent = text;
        return;
      }
      const expand = button('lbk-red', '展开首句 →', async function () {
        expand.disabled = true;
        expand.textContent = '正在读取…';
        const d = await loadBook(module, b.gi, b);
        if (!view.alive() || serial !== quoteSerial) return;
        if (!d) {
          expand.disabled = false;
          expand.textContent = '读取失败 · 重试';
          return;
        }
        const line = getExcerpt(module, b);
        quote.textContent = line || '本篇暂无可显示的首句。';
        const slot = visibleRows.get(b.gi);
        if (slot && line) insertExcerpt(slot, b);
      });
      quote.appendChild(expand);
      if (load) expand.click();
    }

    clear.addEventListener('click', reset);
    input.addEventListener('compositionstart', () => { composing = true; });
    input.addEventListener('compositionend', function () {
      composing = false;
      query = input.value;
      renderRows();
    });
    input.addEventListener('input', function () {
      if (composing) return;
      query = input.value;
      renderRows();
    });
    input.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' || ev.isComposing || composing) return;
      ev.preventDefault();
      const value = input.value.trim();
      if (/^\d+$/.test(value)) {
        module.list(value, index, selected);
      } else {
        MOD.lib.route([value], index, selected);
      }
    });
    bindSearchShortcut(view, input);
    renderRows();
    renderQuote(false);
    if (focusOnList) {
      focusOnList = false;
      requestAnimationFrame(function () {
        if (view.alive()) {
          input.focus();
          input.scrollIntoView({block: 'center'});
        }
      });
    }
  }

  function safeURL(value, image) {
    if (!value) return '';
    try {
      const url = new URL(value, document.baseURI);
      if (url.protocol === 'http:' || url.protocol === 'https:') return url.href;
      if (!image && url.protocol === 'mailto:') return url.href;
    } catch (e) { return ''; }
    return '';
  }

  function buildArticle(body) {
    const article = el('div', 'lbk-article');
    const template = document.createElement('template');
    template.innerHTML = String(body || '');
    const allowed = new Set([
      'P', 'DIV', 'SPAN', 'BR', 'HR', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6',
      'STRONG', 'B', 'EM', 'I', 'U', 'S', 'DEL', 'INS', 'SMALL', 'SUB', 'SUP',
      'BLOCKQUOTE', 'Q', 'CITE', 'PRE', 'CODE', 'MARK', 'RUBY', 'RT', 'RP',
      'UL', 'OL', 'LI', 'DL', 'DT', 'DD', 'A', 'IMG', 'FIGURE', 'FIGCAPTION',
      'SECTION', 'ARTICLE', 'TABLE', 'THEAD', 'TBODY', 'TFOOT', 'TR', 'TD', 'TH', 'CAPTION'
    ]);
    const removed = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'LINK', 'META', 'BASE', 'TEMPLATE', 'SVG', 'MATH', 'NOSCRIPT']);
    function copy(source, parent) {
      if (source.nodeType === 3) {
        parent.appendChild(document.createTextNode(source.nodeValue));
        return;
      }
      if (source.nodeType !== 1) return;
      const tag = source.tagName.toUpperCase();
      if (removed.has(tag)) return;
      if (!allowed.has(tag)) {
        Array.from(source.childNodes).forEach(child => copy(child, parent));
        return;
      }
      const target = document.createElement(tag.toLowerCase());
      if (tag === 'A') {
        const href = safeURL(source.getAttribute('href'), false);
        if (href) {
          target.href = href;
          target.target = '_blank';
          target.rel = 'noopener noreferrer';
        }
      }
      if (tag === 'IMG') {
        const src = safeURL(source.getAttribute('src'), true);
        if (!src) return;
        target.src = src;
        target.alt = source.getAttribute('alt') || '';
        target.loading = 'lazy';
      }
      if (tag === 'TD' || tag === 'TH') {
        ['colspan', 'rowspan'].forEach(attr => {
          const n = Number(source.getAttribute(attr));
          if (Number.isInteger(n) && n > 0 && n <= 100) target.setAttribute(attr, String(n));
        });
      }
      if (tag === 'OL' && source.hasAttribute('start')) {
        const start = Number(source.getAttribute('start'));
        if (Number.isInteger(start)) target.start = start;
      }
      Array.from(source.childNodes).forEach(child => copy(child, target));
      parent.appendChild(target);
    }
    if (!template.content.querySelector('*')) {
      const plain = template.content.textContent || '';
      plain.split(/\r?\n+/).forEach(line => {
        if (line.trim()) article.appendChild(el('p', '', line));
      });
    } else {
      Array.from(template.content.childNodes).forEach(child => copy(child, article));
    }
    let paragraphs = Array.from(article.querySelectorAll('p')).filter(p => p.textContent.trim());
    if (!paragraphs.length) {
      paragraphs = Array.from(article.children).filter(n => n.textContent.trim());
    }
    if (!paragraphs.length && article.textContent.trim()) {
      const p = el('p');
      while (article.firstChild) p.appendChild(article.firstChild);
      article.appendChild(p);
      paragraphs = [p];
    }
    paragraphs.forEach((p, i) => {
      p.classList.add('lbk-paragraph');
      p.id = 'lbk-p-' + i;
    });
    return {article, paragraphs};
  }

  function bindProgress(view, paragraphs, buttons, bar, position, progress) {
    let frameId = 0;
    let last = -1;
    const total = paragraphs.length;
    if (!total) {
      position.textContent = '全文';
      bar.style.width = '100%';
      progress.setAttribute('aria-valuenow', '100');
      return;
    }
    function update() {
      frameId = 0;
      if (!view.alive() || !view.root.getClientRects().length) return;
      const threshold = window.innerHeight * 0.45;
      let low = 0;
      let high = total - 1;
      let current = 0;
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (paragraphs[mid].getBoundingClientRect().top < threshold) {
          current = mid;
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }
      const lastRect = paragraphs[total - 1].getBoundingClientRect();
      if (lastRect.bottom <= window.innerHeight && lastRect.top >= 0) current = total - 1;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) current = total - 1;
      if (current === last) return;
      if (last >= 0 && buttons[last]) {
        buttons[last].classList.remove('lbk-active');
        buttons[last].removeAttribute('aria-current');
      }
      const active = buttons[current];
      if (active) {
        active.classList.add('lbk-active');
        active.setAttribute('aria-current', 'location');
        const navRect = view.nav.getBoundingClientRect();
        const itemRect = active.getBoundingClientRect();
        if (navRect.height && (itemRect.top < navRect.top || itemRect.bottom > navRect.bottom)) {
          view.nav.scrollTop += itemRect.top - navRect.top - navRect.height / 2 + itemRect.height / 2;
        }
      }
      last = current;
      const percentage = (current + 1) / total * 100;
      bar.style.width = percentage + '%';
      progress.setAttribute('aria-valuenow', String(Math.round(percentage)));
      position.textContent = pad(current + 1) + ' / ' + pad(total) + ' 段';
    }
    function schedule() {
      if (!frameId) frameId = requestAnimationFrame(update);
    }
    view.listen(window, 'scroll', schedule, {passive: true});
    view.listen(window, 'resize', schedule, {passive: true});
    view.listen(document, 'scroll', schedule, {capture: true, passive: true});
    view.listen(view.root, 'load', schedule, true);
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(schedule);
      observer.observe(view.main);
      view.removers.push(() => observer.disconnect());
    }
    view.removers.push(() => { if (frameId) cancelAnimationFrame(frameId); });
    schedule();
  }

  function renderReader(view, book, b, gi, books) {
    const {main, nav, aside} = view;
    const {article, paragraphs} = buildArticle(book.b);
    const title = book.t || b.t || '未题名';
    const k = book.k == null ? b.k : book.k;
    remember(b.t);
    const path = el('div', 'lbk-path');
    path.appendChild(link('', '例文库', '#/lib'));
    if (b.d) path.appendChild(document.createTextNode('　/　' + b.d + ' 入藏'));
    path.appendChild(document.createTextNode('　/　第 ' + pad(gi + 1) + ' 篇'));
    const subtitle = '在线全文　·　约 ' + (k == null || k === '' ? '?' : k) + ' 千字' +
      (paragraphs.length ? '　·　' + paragraphs.length + ' 段' : '');
    main.append(
      path,
      article,
      el('div', 'lbk-divider', '完')
    );   // 12-17排头压缩:书名大字/副题删除——壳标题区已有(用户令:第一眼要看内容)
    const end = el('div', 'lbk-end');
    end.appendChild(button('', '← 合卷', function () {
      go('#/lib');   // 12-17用户令:站内返回不退出网站
    }));
    const next = books[gi + 1];
    if (next) end.appendChild(link('', '下一篇　' + next.t + ' →', '#/lib/' + (gi + 1)));
    main.appendChild(end);

    // 01-01用户令：例文定位挪到副题行右端（原独占一大格）
    const headrow = el('div', 'lbk-headrow');
    headrow.append(el('span', 'lbk-headsub', subtitle));
    headrow.appendChild(view.mobile);
    view.layout.insertBefore(headrow, view.layout.firstChild);
    nav.append(
      el('div', 'lbk-label', '例文定位'),
      link('lbk-toc lbk-nav-return', '←　返回书目', '#/lib')
    );
    const buttons = [];
    let target = null;
    const fragment = document.createDocumentFragment();
    paragraphs.forEach((p, i) => {
      const text = p.textContent.replace(/\s+/g, ' ').trim();
      const item = button('lbk-toc', '', function () {
        view.closeNav();
        if (target) target.classList.remove('lbk-target');
        target = p;
        p.classList.add('lbk-target');
        p.scrollIntoView({block: 'start'});
      });
      item.title = text.slice(0, 100);
      item.setAttribute('aria-label', '第 ' + (i + 1) + ' 段：' + text.slice(0, 30));
      item.append(
        el('span', 'lbk-mono', pad(i + 1)),
        el('span', 'lbk-toc-text', text.slice(0, 7) + (text.length > 7 ? '…' : ''))
      );
      buttons.push(item);
      fragment.appendChild(item);
    });
    nav.appendChild(fragment);

    aside.innerHTML = `
      <div class='lbk-label'>阅读位置</div>
      <div class='lbk-progress' role='progressbar' aria-label='阅读进度' aria-valuemin='0' aria-valuemax='100' aria-valuenow='0'><i></i></div>
      <div class='lbk-position lbk-mono'></div>
      <div class='lbk-aside-section'>
        <span class='lbk-stamp'>旁批 / 01</span>
        <h3>叙事的第一处变化</h3>
        <p>从哪一句开始，你对故事的预期改变了？</p>
      </div>
      <div class='lbk-notebook'>
        <div class='lbk-label'>我的边注</div>
        <textarea class='lbk-memo' placeholder='写下一句阅读发现…' aria-label='阅读边注'></textarea>
        <div class='lbk-save'>
          <span class='lbk-saved' role='status' aria-live='polite'>仅保存在本机</span>
          <button type='button' class='lbk-red lbk-save-note'>保存边注</button>
        </div>
      </div>
    `;
    const noteKey = 'lib-note:' + b.t;
    const memo = aside.querySelector('.lbk-memo');
    const saved = aside.querySelector('.lbk-saved');
    const saveButton = aside.querySelector('.lbk-save-note');
    memo.value = getLocal(noteKey) || '';
    function saveNote() {
      saved.textContent = setLocal(noteKey, memo.value) ? '已保存' : '本机存储不可用';
    }
    memo.addEventListener('input', () => { saved.textContent = '尚未保存'; });
    memo.addEventListener('keydown', function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') {
        ev.preventDefault();
        saveNote();
      }
    });
    saveButton.addEventListener('click', saveNote);
    const progress = aside.querySelector('.lbk-progress');
    bindProgress(
      view,
      paragraphs,
      buttons,
      progress.querySelector('i'),
      aside.querySelector('.lbk-position'),
      progress
    );
    bindSearchShortcut(view, null);
  }

  function renderFailure(view, gi, index) {
    view.nav.append(
      el('div', 'lbk-label', '例文定位'),
      link('lbk-toc', '←　返回书目', '#/lib')
    );
    const error = el('div', 'lbk-error');
    error.setAttribute('role', 'alert');
    error.appendChild(el('p', '', '正文拉取失败'));
    const actions = el('div', 'lbk-actions');
    const retry = button('lbk-red', '〔 重试 〕', function () {
      retry.disabled = true;
      retry.textContent = '正在重试…';
      MOD.lib.readBook(gi, index);
    });
    actions.append(retry, link('', '返回书目 →', '#/lib'));
    error.appendChild(actions);
    view.main.appendChild(error);
    bindSearchShortcut(view, null);
  }

  MOD.lib = {
    cache: {},

    async route(parts, IX, group) {
      if (parts.length && /^\d+$/.test(parts[0]) && parts[0].indexOf('.') < 0) {
        return this.readBook(+parts[0], IX);
      }
      this.list(parts[0] || '', IX, group);
    },

    list(q, index, group) {
      const currentIndex = getIndex(index);
      const libs = (currentIndex && currentIndex.lib) || [];
      const books = this.flat(currentIndex);
      books.forEach((b, gi) => { b.gi = gi; });
      const token = beginView();
      const subtitle = books.length + '本 · 按入库时间倒序 · 书名搜索' +
        (q ? ' · 「' + escapeHTML(q) + '」' : '');
      showSection(TITLE, subtitle, (L, V) => {
        if (token !== generation) return;
        L.style.display = 'block';
        V.style.display = 'none';
        V.textContent = '';
        const view = frame(L, false, token);
        renderList(this, view, books, libs, q, currentIndex, group || 'all');
      });
    },

    flat(index) {
      const currentIndex = getIndex(index);
      const books = [];
      ((currentIndex && currentIndex.lib) || []).forEach(m => {
        (m.books || []).forEach(b => books.push(Object.assign({m}, b)));
      });
      return books;
    },

    async readBook(gi, index) {
      const currentIndex = getIndex(index);
      const books = this.flat(currentIndex);
      const b = books[gi];
      if (!b) {
        toast('书目不存在');
        return;
      }
      const token = beginView();
      const routeHash = window.location.hash;
      let d = cachedBook(this, gi, b);
      if (!d) {
        try { d = await loadBook(this, gi, b); }
        catch (e) { d = null; }
      }
      if (token !== generation || window.location.hash !== routeHash) return;
      const book = d ? {t: d.title, k: d.kchars, b: d.body} : null;
      const title = TITLE + ' · ' + escapeHTML(String(b.t || ''));
      showSection(title, '', (L, V) => {
        if (token !== generation) return;
        L.style.display = 'none';
        V.style.display = 'block';
        L.textContent = '';
        const view = frame(V, true, token);
        if (!book) {
          renderFailure(view, gi, currentIndex);
          return;
        }
        renderReader(view, book, b, gi, books);
      });
    }
  };
})();
