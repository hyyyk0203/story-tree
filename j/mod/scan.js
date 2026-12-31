// scan.js
/* 每日扫榜模块（真站 v2 · 档案式视觉重渲染层）
   IX.scan = [{f:'S01.enc', date:'11.27', ev:true, nb:12, t:'标题'}]
   一晚一册、旧册永不改；所有路由使用原始 IX.scan 索引。 */
MOD.scan = (function () {
  'use strict';

  const STYLE_ID = 'sck-module-style';
  const LAST_KEY = 'scan-last';
  const MONTH_NAMES = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  const WEEK_NAMES = '日一二三四五六';
  let renderVersion = 0;
  let disposeView = null;

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
.sck-root {
  --sck-bg: #171916;
  --sck-paper: #20231f;
  --sck-ink: #e7e4da;
  --sck-dim: #a5a69b;
  --sck-line: #373b34;
  --sck-red: #e17a62;
  --sck-soft: #292d28;
  --sck-grain: rgba(255,255,255,.018);
  --sck-serif: 'Source Han Serif SC','Noto Serif SC','Songti SC',STSong,SimSun,serif;
  --sck-sans: 'Source Han Sans SC','Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif;
  --sck-mono: 'IBM Plex Mono',Consolas,monospace;
  --sck-gap: 48px;
  --sck-top: 112px;
  position: relative;
  width: 100%;
  min-width: 0;
  max-width: 1192px;
  margin: 0 auto;
  padding: 0;
  color: var(--sck-ink);
  font: 14px/1.6 var(--sck-sans);
  text-align: left;
  letter-spacing: normal;
  color-scheme: dark;
  -webkit-font-smoothing: antialiased;
}
body.light .sck-root {
  --sck-bg: #f4f1ea;
  --sck-paper: #faf8f3;
  --sck-ink: #252722;
  --sck-dim: #6c6e65;
  --sck-line: #d8d4c9;
  --sck-red: #b84b36;
  --sck-soft: #eae6dc;
  --sck-grain: rgba(91,72,38,.022);
  color-scheme: light;
}
.sck-root, .sck-root *, .sck-root *::before, .sck-root *::after {
  box-sizing: border-box;
}
.sck-root [hidden] { display: none !important; }
.sck-root button, .sck-root input {
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: none;
  box-shadow: none;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-transform: none;
}
.sck-root button { cursor: pointer; }
.sck-root button:disabled { cursor: default; opacity: .28; }
.sck-root button:not(:disabled):hover, .sck-root a:hover { color: var(--sck-red); }
.sck-root a { color: inherit; text-decoration: none; }
.sck-root button:focus-visible, .sck-root a:focus-visible, .sck-root input:focus-visible {
  outline: 1px solid var(--sck-red);
  outline-offset: 4px;
}
.sck-root h1, .sck-root h2, .sck-root h3, .sck-root p { margin: 0; }
.sck-root small, .sck-muted { color: var(--sck-dim); font: 13px/21px var(--sck-sans); }
.sck-mono, .sck-root time, .sck-num { font-family: var(--sck-mono); font-weight: 400; }
.sck-root .sck-red { color: var(--sck-red); }
.sck-layout {
  display: grid;
  grid-template-columns: 176px minmax(0,680px) 240px;
  gap: var(--sck-gap);
  align-items: start;
  justify-content: center;
  padding: 32px 0 96px;
}
.sck-main { min-width: 0; width: 100%; }
.sck-nav, .sck-aside { position: sticky; top: var(--sck-top); min-width: 0; }
.sck-nav {
  max-height: calc(100vh - 140px);
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--sck-line) transparent;
  font: 13px/21px var(--sck-sans);
}
.sck-aside { font: 13px/21px var(--sck-sans); color: var(--sck-dim); }
.sck-label {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 24px;
  color: var(--sck-dim);
  font: 12px/20px var(--sck-sans);
  letter-spacing: 2px;
}
.sck-label::after { content: ''; flex: 1; height: 1px; background: var(--sck-line); }
.sck-year { margin: 20px 0 12px; color: var(--sck-dim); font: 12px/20px var(--sck-mono); }
.sck-root .sck-toc {
  display: flex;
  align-items: baseline;
  gap: 12px;
  width: 100%;
  padding: 9px 4px 9px 12px;
  border-left: 1px solid var(--sck-line);
  color: var(--sck-dim);
  text-align: left;
  font: 13px/21px var(--sck-sans);
}
.sck-root .sck-toc.sck-active {
  padding-left: 11px;
  border-left: 2px solid var(--sck-red);
  color: var(--sck-red);
}
.sck-toc .sck-mono { flex: 0 0 auto; font-size: 11px; }
.sck-toc .sck-toc-text { min-width: 0; overflow-wrap: anywhere; }
.sck-toc small { margin-left: auto; white-space: nowrap; font: 11px/18px var(--sck-mono); }
.sck-toc.sck-active small { color: inherit; }
.sck-subnav { margin-top: 40px; }
.sck-root .sck-mobile { display: none; }
.sck-kicker {
  margin: 0 0 12px;
  color: var(--sck-dim);
  font: 12px/20px var(--sck-mono);
  letter-spacing: 1.5px;
}
.sck-tools { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 28px; }
.sck-tools .sck-kicker { margin: 0; }
.sck-search {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 196px;
  min-width: 0;
  padding: 5px 0;
  border-bottom: 1px solid var(--sck-line);
  color: var(--sck-dim);
}
.sck-search:focus-within { border-color: var(--sck-red); color: var(--sck-ink); }
.sck-search svg { width: 17px; height: 17px; flex: 0 0 17px; fill: none; stroke: currentColor; stroke-width: 1.25; }
.sck-root .sck-search input {
  width: 100%;
  min-width: 0;
  height: 24px;
  outline: none;
  color: var(--sck-ink);
  font: 13px/24px var(--sck-sans);
}
.sck-search input::placeholder { color: var(--sck-dim); opacity: 1; }
.sck-rule {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  padding-top: 12px;
  border-top: 1px solid var(--sck-ink);
  color: var(--sck-dim);
  font: 12px/20px var(--sck-sans);
}
.sck-rule .sck-mono { font-size: 12px; }
.sck-group, .sck-content section, .sck-content h2, .sck-content h3, .sck-entry {
  scroll-margin-top: calc(var(--sck-top) + 20px);
}
.sck-root .sck-month {
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin: 40px 0 12px;
  color: var(--sck-ink);
  font: 600 26px/36px var(--sck-serif);
  letter-spacing: 1px;
}
.sck-month span { color: var(--sck-dim); font: 12px/20px var(--sck-mono); letter-spacing: normal; }
.sck-root .sck-entry {
  position: relative;
  display: grid;
  grid-template-columns: 92px minmax(0,1fr) 72px 20px;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 24px 0;
  border-top: 1px solid var(--sck-line);
  color: var(--sck-ink);
  text-align: left;
  transition: color .18s ease, background-color .18s ease;
}
.sck-entry:last-child { border-bottom: 1px solid var(--sck-line); }
.sck-entry.sck-first::before {
  content: '';
  position: absolute;
  top: 24px;
  bottom: 24px;
  left: -16px;
  width: 2px;
  background: var(--sck-red);
}
.sck-entry time { display: block; font-size: 21px; line-height: 30px; letter-spacing: -1px; white-space: nowrap; }
.sck-entry small { display: block; margin-top: 4px; font-size: 12px; line-height: 21px; }
.sck-entry strong { display: block; font: 500 19px/30px var(--sck-serif); overflow-wrap: anywhere; }
.sck-entry .sck-num { text-align: right; font-size: 15px; white-space: nowrap; }
.sck-entry .sck-num small { display: inline; margin-left: 4px; }
.sck-entry .sck-arrow { color: var(--sck-dim); font-size: 18px; transition: transform .18s ease, color .18s ease; }
.sck-root .sck-entry:hover, .sck-root .sck-entry:focus-visible {
  color: var(--sck-red);
  background-color: var(--sck-paper);
  background-image: repeating-linear-gradient(0deg,transparent 0,transparent 3px,var(--sck-grain) 4px);
}
.sck-entry:hover .sck-arrow { color: var(--sck-red); transform: translateX(3px); }
.sck-entry .sck-new { display: inline-block; margin-left: 12px; color: var(--sck-red); white-space: nowrap; }
.sck-resume {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 56px;
  padding-top: 20px;
  border-top: 1px solid var(--sck-line);
  font: 16px/26px var(--sck-serif);
}
.sck-resume small { flex: 0 0 auto; }
.sck-resume .sck-resume-title { min-width: 0; overflow-wrap: anywhere; }
.sck-root .sck-resume-link { flex: 0 0 auto; margin-left: auto; font: 13px/21px var(--sck-sans); }
.sck-calhead { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
.sck-calhead strong { color: var(--sck-ink); font: 500 17px/26px var(--sck-mono); }
.sck-calhead button { padding: 4px 8px; font-size: 16px; }
.sck-calendar {
  display: grid;
  grid-template-columns: repeat(7,minmax(0,1fr));
  gap: 8px 0;
  text-align: center;
  font: 12px/25px var(--sck-mono);
}
.sck-calendar span { opacity: .55; }
.sck-calendar .sck-weekday { opacity: 1; color: var(--sck-dim); font-family: var(--sck-sans); }
.sck-calendar button { position: relative; min-width: 0; min-height: 25px; color: var(--sck-ink); }
.sck-calendar button::after {
  content: '';
  position: absolute;
  left: calc(50% - 1.5px);
  bottom: -2px;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: currentColor;
}
.sck-calendar .sck-today { color: var(--sck-red); }
.sck-note { margin-top: 40px; padding-top: 16px; border-top: 1px solid var(--sck-line); }
.sck-note b { display: block; margin: 8px 0; color: var(--sck-ink); font: 500 13px/21px var(--sck-sans); }
.sck-note p { margin-top: 8px; }
.sck-stamp { color: var(--sck-red); font: 11px/20px var(--sck-mono); letter-spacing: 1px; }
.sck-empty { padding: 48px 0; color: var(--sck-dim); font: 14px/26px var(--sck-sans); }
.sck-empty .sck-reset { margin-left: 12px; color: var(--sck-red); }
.sck-read .sck-main {
  position: relative;
  isolation: isolate;
  padding: 0;
  color: var(--sck-ink);
}
.sck-read .sck-main::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: -24px -24px -48px;
  pointer-events: none;
  background-color: var(--sck-paper);
  background-image: repeating-linear-gradient(0deg,transparent 0,transparent 3px,var(--sck-grain) 4px);
}
.sck-path { margin: 0 0 24px; color: var(--sck-dim); font: 13px/21px var(--sck-sans); overflow-wrap: anywhere; }
.sck-root .sck-back { display: inline-block; }
.sck-root .sck-title {
  margin: 0;
  color: var(--sck-ink);
  font: 600 40px/52px var(--sck-serif);
  letter-spacing: 3px;
  overflow-wrap: anywhere;
}
.sck-title .sck-title-meta { margin-left: 16px; color: var(--sck-dim); font: 12px/20px var(--sck-mono); letter-spacing: normal; vertical-align: middle; }
.sck-subtitle { margin: 16px 0 40px; color: var(--sck-dim); font: 13px/21px var(--sck-sans); }
.sck-lead { max-width: 600px; margin: 32px 0 48px; color: var(--sck-ink); font: 19px/32px var(--sck-serif); }
.sck-content { min-width: 0; }
.sck-content section { position: relative; }
.sck-content h2 {
  margin: 0 0 20px;
  color: var(--sck-ink);
  font: 600 26px/36px var(--sck-serif);
  letter-spacing: 1px;
}
.sck-content h2 > .sck-mono { margin-right: 16px; color: var(--sck-red); font-size: 14px; }
.sck-content p { margin: 0 0 24px; color: var(--sck-ink); font: 17px/30px var(--sck-serif); }
.sck-content blockquote {
  margin: 20px 0 24px;
  padding: 16px 20px;
  border-left: 1px solid var(--sck-dim);
  background-color: var(--sck-soft);
  color: var(--sck-ink);
  font: 17px/30px var(--sck-serif);
}
.sck-content .sck-sidenote {
  position: absolute;
  top: 4px;
  left: calc(100% + var(--sck-gap));
  width: 240px;
  padding-top: 12px;
  border-top: 1px solid var(--sck-line);
  color: var(--sck-dim);
  font: 13px/21px var(--sck-sans);
  text-align: left;
}
.sck-sidenote .sck-stamp { display: block; }
.sck-sidenote b { display: block; margin: 8px 0; color: var(--sck-ink); font: 500 13px/21px var(--sck-sans); }
.sck-content .sck-prompt { margin-top: 12px; }
.sck-root h3 {
  margin: 40px 0 12px;
  color: var(--sck-ink);
  font: 600 20px/30px var(--sck-serif);
}
.sck-end {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 24px;
  margin-top: 64px;
  padding-top: 24px;
  border-top: 1px solid var(--sck-line);
  color: var(--sck-ink);
  font: 14px/24px var(--sck-sans);
}
.sck-end .sck-prev { text-align: right; overflow-wrap: anywhere; }
.sck-note, .sck-note-p {
  color: var(--sck-ink);
  font: 17px/30px var(--sck-serif);
}
.sck-note-p { margin-bottom: 24px; }
.sck-root .sck-endcap {
  display: inline-block;
  margin-top: 32px;
  padding: 6px 4px;
  color: var(--sck-ink);
  font: 16px/28px var(--sck-serif);
  letter-spacing: 2px;
}
.sck-root .sck-endcap:hover { color: var(--sck-red); }
.sck-loading { padding: 32px 0; color: var(--sck-dim); font: 13px/23px var(--sck-sans); }
.sck-root .sck-retry { color: var(--sck-red); }
@media (max-width:1335px) {
  .sck-root { --sck-gap: 32px; padding-left: 20px; padding-right: 20px; }
  .sck-layout { grid-template-columns: minmax(144px,176px) minmax(0,680px) minmax(190px,232px); }
  .sck-content .sck-sidenote { width: 190px; }
}
@media (max-width:1100px) {
  .sck-layout { grid-template-columns: 176px minmax(0,680px); }
  .sck-aside { position: static; grid-column: 2; margin-top: 20px; }
  .sck-calendar, .sck-calhead { max-width: 260px; }
  .sck-content .sck-sidenote {
    position: static;
    width: auto;
    margin: 20px 0 32px;
    padding: 12px 16px;
    border-top: 0;
    border-left: 1px solid var(--sck-red);
    background-color: var(--sck-bg);
  }
  .sck-read .sck-aside { display: none; }
}
@media (max-width:820px) {
  .sck-root { padding-left: 20px; padding-right: 20px; }
  .sck-layout { display: block; padding-top: 16px; padding-bottom: 64px; }
  .sck-root .sck-mobile {
    display: block;
    margin: 0 0 24px;
    color: var(--sck-dim);
    font: 13px/23px var(--sck-sans);
  }
  .sck-nav {
    display: none;
    position: static;
    max-height: none;
    margin: 0 0 32px;
    padding: 20px;
    overflow: visible;
    background-color: var(--sck-paper);
    background-image: repeating-linear-gradient(0deg,transparent 0,transparent 3px,var(--sck-grain) 4px);
  }
  .sck-nav.sck-open { display: block; }
  .sck-aside { margin-top: 56px; }
  .sck-tools { align-items: flex-start; flex-wrap: wrap; gap: 12px; }
  .sck-search { width: 100%; max-width: 260px; }
  .sck-root .sck-title { font-size: 30px; line-height: 40px; letter-spacing: 2px; }
  .sck-subtitle { margin-bottom: 32px; }
  .sck-month { margin-top: 32px; }
  .sck-month { font-size: 20px; line-height: 30px; }
  .sck-entry { grid-template-columns: 60px minmax(0,1fr) 40px; gap: 12px; padding: 20px 0; }
  .sck-entry strong { font-size: 17px; line-height: 26px; }
  .sck-entry time { font-size: 17px; }
  .sck-entry .sck-arrow { display: none; }
  .sck-entry .sck-num { font-size: 13px; }
  .sck-entry.sck-first::before { left: -10px; }
  .sck-new { display: block; margin-left: 0; font-size: 11px; }
  .sck-root .sck-main::before { inset: -12px -12px -24px; }
  .sck-resume { flex-wrap: wrap; }
  .sck-root .sck-resume-link { margin-left: 0; }
  .sck-kicker { font-size: 11px; }
  .sck-content h2 { font-size: 22px; line-height: 32px; }
  .sck-lead { font-size: 18px; line-height: 30px; }
  .sck-content p, .sck-content blockquote { font-size: 16px; line-height: 29px; }
  .sck-end { align-items: flex-start; flex-direction: column; }
  .sck-end .sck-prev { text-align: left; }
}
@media (max-width:390px) {
  .sck-search { max-width: none; }
  .sck-entry { grid-template-columns: 54px minmax(0,1fr) 34px; gap: 8px; }
  .sck-entry strong { font-size: 16px; }
  .sck-title-meta { display: block; margin-top: 8px; }
}
@media (prefers-reduced-motion:reduce) {
  .sck-entry, .sck-entry .sck-arrow { transition: none; }
}
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  function getStore(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  function setStore(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad2(n) {
    return String(n < 0 ? -n : n).padStart(2, '0');
  }

  function parseDate(dateText) {
    const match = String(dateText || '').trim().match(/^(\d{1,2})[.\-/](\d{1,2})$/);
    if (!match) return null;
    const month = +match[1];
    const day = +match[2];
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    return { month: month, day: day };
  }

  function isLeapYear(year) {
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  }

  function daysInMonth(month, year) {
    const limits = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return limits[month - 1] || 30;
  }

  function weekdayOf(year, month, day) {
    const d = new Date(year, month - 1, day);
    return d.getDay();
  }

  function requestFrame(fn) {
    if (typeof requestAnimationFrame === 'function') return requestAnimationFrame(fn);
    return setTimeout(fn, 16);
  }

  function cancelFrame(handle) {
    if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(handle);
    else clearTimeout(handle);
  }

  function scrollToTop() {
    try { window.scrollTo(0, 0); } catch (_) {}
  }

  function pickContainer(L, V) {
    const host = L;
    if (!host) return null;
    host.style.display = 'block';
    if (V && V !== host) V.style.display = 'block';
    const root = document.createElement('div');
    root.className = 'sck-root sck-list';
    host.textContent = '';
    host.appendChild(root);
    return root;
  }

  function pickReadingContainer(L, V) {
    const host = (V && V !== document.body) ? V : L;
    if (!host) return null;
    if (L && L !== host) L.style.display = 'none';
    host.style.display = 'block';
    const root = document.createElement('div');
    root.className = 'sck-root sck-read';
    host.textContent = '';
    host.appendChild(root);
    return root;
  }

  function cleanup() {
    if (typeof disposeView === 'function') {
      try { disposeView(); } catch (_) {}
    }
    disposeView = null;
  }

  function bindHashLinks(root) {
    const stop = (event) => event.stopPropagation();
    root.addEventListener('click', (event) => {
      const link = event.target && event.target.closest ? event.target.closest('a[href^="#/scan"]') : null;
      if (link) event.stopPropagation();
    });
    root.addEventListener('mousedown', (event) => {
      const link = event.target && event.target.closest ? event.target.closest('a[href^="#/scan"]') : null;
      if (link) stop(event);
    });
  }

  function resolveScanIndex(issueNo) {
    const scans = (typeof IX !== 'undefined' && IX && Array.isArray(IX.scan)) ? IX.scan : [];
    return scans[issueNo] ? issueNo : -1;
  }

  function list() {
    cleanup();
    const version = ++renderVersion;
    const scans = (typeof IX !== 'undefined' && IX && Array.isArray(IX.scan)) ? IX.scan : [];
    const sectionTitle = '每日<em>扫榜</em>';
    const sectionSub = '每晚 23:33 更新 · 按日期归档 · 最新在最上';

    showSection(sectionTitle, sectionSub, (L, V) => {
      injectStyle();
      const root = pickContainer(L, V);
      if (!root) return;

      if (!scans.length) {
        const empty = document.createElement('div');
        empty.className = 'sck-root';
        empty.innerHTML = '<div class="sck-empty">扫榜暂未入藏——每晚扫完扔一册，此处即现</div>';
        root.appendChild(empty);
        return;
      }

      const items = scans.map((s, i) => ({ s: s, i: i }));

      const maxMonth = items.reduce((max, it) => {
        const p = parseDate(it.s.date);
        return p ? Math.max(max, p.month) : max;
      }, 1);

      const state = {
        query: '',
        eventFilter: '',
        month: maxMonth
      };

      root.innerHTML = ''
        + '<button class="sck-mobile" type="button" aria-controls="sck-nav" aria-expanded="false">☰　卷目索引　⌄</button>'
        + '<div class="sck-layout">'
        + '  <nav id="sck-nav" class="sck-nav" aria-label="扫榜目录"></nav>'
        + '  <main class="sck-main">'
        + '    <div class="sck-tools">'
        + '      <label class="sck-search">'
        + '        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="8" r="6"></circle><path d="m12.5 12.5 5 5"></path></svg>'
        + '        <input type="search" aria-label="搜索日期或主题" placeholder="日期或主题" autocomplete="off" spellcheck="false">'
        + '      </label>'
        + '    </div>'
        + '    <div class="sck-rule" data-role="rule"></div>'
        + '    <div class="sck-groups" data-role="groups"></div>'
        + '    <div class="sck-resume-slot" data-role="resume"></div>'
        + '  </main>'
        + '  <aside id="sck-aside" class="sck-aside" aria-label="按日查阅"></aside>'
        + '</div>';

      const navEl = root.querySelector('#sck-nav');
      const asideEl = root.querySelector('#sck-aside');
      const groupsEl = root.querySelector('[data-role="groups"]');
      const ruleEl = root.querySelector('[data-role="rule"]');
      const resumeEl = root.querySelector('[data-role="resume"]');
      const inputEl = root.querySelector('.sck-search input');
      const mobileBtn = root.querySelector('.sck-mobile');

      bindHashLinks(root);

      function matches(item) {
        const s = item.s;
        const haystack = String(s.date || '') + String(s.t || '') + (s.ev ? '晚场扫当天' : '早场扫前一天');
        const q = state.query.trim();
        if (q && haystack.indexOf(q) < 0) return false;
        if (state.eventFilter === '晚场' && !s.ev) return false;
        if (state.eventFilter === '早场' && s.ev) return false;
        return true;
      }

      function filtered() {
        return items.filter(matches);
      }

      function renderNav(hits) {
        const months = [];
        hits.forEach((it) => {
          const p = parseDate(it.s.date);
          if (p && months.indexOf(p.month) < 0) months.push(p.month);
        });
        months.sort((a, b) => b - a);

        let html = '<div class="sck-label">归档目录</div>';
        months.forEach((m) => {
          const count = hits.filter((it) => {
            const p = parseDate(it.s.date);
            return p && p.month === m;
          }).length;
          html += '<button type="button" class="sck-toc" data-jump="sck-m' + m + '">'
            + '<span class="sck-mono">' + pad2(m) + '</span>'
            + '<span class="sck-toc-text">' + escapeHtml(MONTH_NAMES[m - 1] || (m + '月')) + '</span>'
            + '<small>' + count + ' 册</small></button>';
        });
        html += '<div class="sck-subnav">'
          + '<div class="sck-label">场次检索</div>'
          + '<button type="button" class="sck-toc' + (state.eventFilter === '' ? ' sck-active' : '') + '" data-event="">'
          + '<span class="sck-toc-text">全部场次</span></button>'
          + '<button type="button" class="sck-toc' + (state.eventFilter === '晚场' ? ' sck-active' : '') + '" data-event="晚场">'
          + '<span class="sck-toc-text">晚场 · 扫当天</span></button>'
          + '<button type="button" class="sck-toc' + (state.eventFilter === '早场' ? ' sck-active' : '') + '" data-event="早场">'
          + '<span class="sck-toc-text">早场 · 扫前一天</span></button>'
          + '</div>';
        navEl.innerHTML = html;
      }

      function renderList() {
        const hits = filtered();
        renderNav(hits);

        ruleEl.innerHTML = '<span>' + (state.query.trim() ? '检索结果' : '全部归档') + '</span>'
          + '<span class="sck-mono">' + pad2(hits.length) + ' 册　/　'
          + hits.reduce((n, it) => n + (+it.s.nb || 0), 0) + ' 本导语</span>';

        if (!hits.length) {
          groupsEl.innerHTML = '<div class="sck-empty">没有找到这一期。'
            + '<button type="button" class="sck-reset" data-reset>查看全部归档</button></div>';
          resumeEl.innerHTML = '';
          return;
        }

        const byMonth = {};
        hits.forEach((it) => {
          const p = parseDate(it.s.date);
          const key = p ? p.month : 0;
          if (!byMonth[key]) byMonth[key] = [];
          byMonth[key].push(it);
        });

        const monthKeys = Object.keys(byMonth).map(Number).sort((a, b) => b - a);
        let html = '';
        monthKeys.forEach((m) => {
          const label = m ? (MONTH_NAMES[m - 1] || (m + '月')) : '未标日期';
          html += '<section class="sck-group" id="sck-m' + m + '">'
            + '<h2 class="sck-month">' + escapeHtml(label)
            + '<span>2026 / ' + pad2(m) + '</span></h2>';
          byMonth[m].forEach((it) => {
            const s = it.s;
            const idx = it.i;
            const p = parseDate(s.date);
            const week = p ? '星期' + WEEK_NAMES[weekdayOf(2026, p.month, p.day)] : '';
            html += '<a class="sck-entry' + (idx === 0 ? ' sck-first' : '') + '" href="#/scan/' + idx + '">'
              + '<div>'
              + '  <time>' + escapeHtml(s.date || '') + '</time>'
              + '  <small>' + escapeHtml(week) + '</small>'
              + '</div>'
              + '<div>'
              + '  <strong>' + escapeHtml(s.t || '') + '</strong>'
              + '  <small>' + (s.ev ? '晚场 · 扫当天' : '早场 · 扫前一天')
              + (idx === 0 ? '<span class="sck-new sck-red">最新一期</span>' : '') + '</small>'
              + '</div>'
              + '<div class="sck-num">' + pad2(+s.nb || 0) + '<small>本</small></div>'
              + '<span class="sck-arrow" aria-hidden="true">→</span>'
              + '</a>';
          });
          html += '</section>';
        });
        groupsEl.innerHTML = html;

        const resumable = items.length ? (() => {
          const lastFile = getStore(LAST_KEY);
          if (!lastFile) return -1;
          return files().findIndex((it) => String(it.s.f || '') === lastFile);
        })() : -1;
        if (resumable >= 0 && !state.query.trim() && !state.eventFilter) {
          const rs = items[resumable].s;
          resumeEl.innerHTML = '<div class="sck-resume">'
            + '<small>最近读过</small>'
            + '<span class="sck-resume-title">' + escapeHtml(rs.date || '') + ' · ' + escapeHtml(rs.t || '') + '</span>'
            + '<a class="sck-resume-link" href="#/scan/' + resumable + '">继续阅读 →</a>'
            + '</div>';
        } else {
          resumeEl.innerHTML = '';
        }
      }

      function files() {
        return items;
      }

      function renderCalendar() {
        const m = state.month;
        const total = daysInMonth(m, 2026);
        const firstWeekday = weekdayOf(2026, m, 1);
        const offset = (firstWeekday + 6) % 7;

        let cells = '';
        for (let i = 0; i < 7; i++) {
          cells += '<span class="sck-weekday">' + WEEK_NAMES[(i + 1) % 7] + '</span>';
        }
        for (let i = 0; i < offset; i++) cells += '<i aria-hidden="true"></i>';

        const latestIndex = items.length ? items[0].i : -1;
        for (let d = 1; d <= total; d++) {
          const needle = pad2(m) + '.' + pad2(d);
          const alt = pad2(m) + '/' + pad2(d);
          let found = -1;
          for (let k = 0; k < items.length; k++) {
            const ds = String(items[k].s.date || '').replace(/^(\d)\./, '0$1.');
            if (ds === needle || ds === alt) { found = items[k].i; break; }
          }
          if (found < 0) cells += '<span>' + d + '</span>';
          else cells += '<button type="button" class="' + (found === latestIndex ? 'sck-today' : '')
            + '" data-issue="' + found + '" aria-label="' + m + '月' + d + '日，打开这一期">' + d + '</button>';
        }

        asideEl.innerHTML = '<div class="sck-label">按日查阅</div>'
          + '<div class="sck-calhead">'
          + '<strong>2026 / ' + pad2(m) + '</strong>'
          + '<div>'
          + '<button type="button" data-cal="prev" aria-label="上一月"' + (m <= 1 ? ' disabled' : '') + '>←</button>'
          + '<button type="button" data-cal="next" aria-label="下一月"' + (m >= 12 ? ' disabled' : '') + '>→</button>'
          + '</div></div>'
          + '<div class="sck-calendar">' + cells + '</div>'
          + '<div class="sck-note">'
          + '<span class="sck-stamp">注 / 01</span>'
          + '<b>如何读一册扫榜？</b>'
          + '<p>先读导语，不看旁批。记下让你想继续读的那个词，再回头对照。</p>'
          + '<p>日期下方的小点表示当日有卷可读。</p>'
          + '</div>';
      }

      function closeMobile() {
        if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
        navEl.classList.remove('sck-open');
      }

      mobileBtn.addEventListener('click', () => {
        const opened = navEl.classList.toggle('sck-open');
        mobileBtn.setAttribute('aria-expanded', opened ? 'true' : 'false');
      });

      navEl.addEventListener('click', (event) => {
        const target = event.target.closest ? event.target.closest('button') : null;
        if (!target) return;
        if (target.hasAttribute('data-jump')) {
          const id = target.getAttribute('data-jump');
          if (id) {
            const el = root.querySelector('#' + id);
            if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' });
          }
          closeMobile();
        } else if (target.hasAttribute('data-event')) {
          state.eventFilter = target.getAttribute('data-event') || '';
          if (inputEl && state.eventFilter) inputEl.value = '';
          renderList();
          renderCalendar();
          closeMobile();
        }
      });

      groupsEl.addEventListener('click', (event) => {
        const target = event.target.closest ? event.target.closest('[data-reset]') : null;
        if (!target) return;
        state.query = '';
        state.eventFilter = '';
        if (inputEl) inputEl.value = '';
        renderList();
        renderCalendar();
      });

      asideEl.addEventListener('click', (event) => {
        const btn = event.target.closest ? event.target.closest('button') : null;
        if (!btn) return;
        if (btn.hasAttribute('data-cal')) {
          const dir = btn.getAttribute('data-cal');
          if (dir === 'prev' && state.month > 1) state.month--;
          else if (dir === 'next' && state.month < 12) state.month++;
          renderCalendar();
        } else if (btn.hasAttribute('data-issue')) {
          const idx = +btn.getAttribute('data-issue');
          const ok = resolveScanIndex(idx);
          if (ok >= 0) go('#/scan/' + idx);
        }
      });

      if (inputEl) {
        inputEl.addEventListener('input', () => {
          state.query = inputEl.value || '';
          renderList();
        });
        inputEl.addEventListener('keydown', (event) => {
          if (event.key === 'Escape') {
            inputEl.value = '';
            state.query = '';
            renderList();
          }
        });
      }

      let spyFrame = 0;
      function spy() {
        if (version !== renderVersion) return;
        const nodes = [].slice.call(root.querySelectorAll('[data-spy-id]'));
        if (!nodes.length) return;
        let current = nodes[0];
        nodes.forEach((node) => {
          const target = root.querySelector('#' + node.getAttribute('data-spy-id'));
          if (target && target.getBoundingClientRect().top < 200) current = node;
        });
        nodes.forEach((node) => node.classList.toggle('sck-active', node === current));
      }
      function onScroll() {
        if (version !== renderVersion) return;
        if (spyFrame) return;
        spyFrame = requestFrame(() => {
          spyFrame = 0;
          spy();
        });
      }

      renderList();
      renderCalendar();
      window.addEventListener('scroll', onScroll, { passive: true });
      disposeView = () => window.removeEventListener('scroll', onScroll);
      spy();
    });
  }

  function detail(i) {
    cleanup();
    const version = ++renderVersion;
    const scans = (typeof IX !== 'undefined' && IX && Array.isArray(IX.scan)) ? IX.scan : [];
    const s = scans[i];
    if (!s) { toast('期号不存在'); return; }
    const num = +i;

    const sectionTitle = '每日<em>扫榜</em> · ' + escapeHtml(s.date || '');
    const sectionSub = (s.ev ? '晚场·扫当天 · ' : '早场 · ') + (s.nb || 0) + '本导语';

    showSection(sectionTitle, sectionSub, (L, V) => {
      injectStyle();
      const root = pickReadingContainer(L, V);
      if (!root) return;

      setStore(LAST_KEY, s.f);

      const prevIndex = num + 1 < scans.length ? num + 1 : -1;
      const nextIndex = num - 1 >= 0 ? num - 1 : -1;

      root.innerHTML = ''
        + '<div class="sck-path"><a class="sck-back" href="#/scan">每日扫榜</a>　/　2026.' + escapeHtml(s.date || '')
        + '　/　' + (s.ev ? '晚场' : '早场') + '</div>'
        + '<h1 class="sck-title">' + escapeHtml(s.t || s.date || ('第 ' + num + ' 期'))
        + '<span class="sck-title-meta">' + pad2(+s.nb || 0) + ' 本导语</span></h1>'
        + '<div class="sck-subtitle">' + (+s.nb || 0) + ' 本导语　·　约 ' + ((+s.nb || 0) + 1) + ' 分钟　·　'
        + (s.ev ? '扫当天' : '扫前一天') + '</div>'
        + '<div class="sck-reading" data-role="reading"><div class="sck-loading">正在展开这一期纸页……</div></div>'
        + '<div class="sck-end">'
        + '  <a class="sck-back" href="#/scan">← 合卷</a>'
        + (prevIndex >= 0 ? '  <a class="sck-prev" href="#/scan/' + prevIndex + '">前一期　' + escapeHtml(scans[prevIndex].date || '') + ' →</a>' : '')
        + '</div>';

      bindHashLinks(root);

      const mount = root.querySelector('[data-role="reading"]');
      let alive = true;
      disposeView = () => { alive = false; };

      const cached = this && this.cache ? this.cache[i] : undefined;
      const cachedBody = cached && typeof cached === 'object' && typeof cached.b === 'string'
        ? cached.b
        : (typeof cached === 'string' ? cached : null);

      if (cachedBody != null) {
        paint(cachedBody);
        return;
      }

      decJSON('j/data/scan/' + s.f).then((body) => {
        if (!alive || version !== renderVersion) return;
        if (body && this && this.cache) this.cache[i] = body;
        const html = (body && typeof body === 'object' && typeof body.b === 'string') ? body.b : '';
        paint(html);
      }).catch(() => {
        if (!alive || version !== renderVersion) return;
        paintError();
      });

      function stripTitleNums(html) {
        // 2027-01-01 作者令：导语标题行首的序号前缀（"1. 《书名》"）属无意义编号——渲染层剔除，只留完整导语标题。enc数据字节永不重写。
        return String(html).replace(/(<div class="bt serif">)\s*\d+\s*[\.、．]\s*/g, '$1');
      }

      function paint(bodyHtml) {
        if (!alive) return;
        if (bodyHtml == null || bodyHtml === '') { paintError(); return; }
        bodyHtml = stripTitleNums(bodyHtml);
        mount.innerHTML = '<article class="sck-content">' + bodyHtml + '</article>'
          + '<div class="sck-end"><a class="sck-back" href="#/scan">← 合卷</a>'
          + (prevIndex >= 0 ? '<a class="sck-prev" href="#/scan/' + prevIndex + '">前一期　' + escapeHtml(scans[prevIndex].date || '') + ' →</a>' : '')
          + '</div>';
        const firstQuote = mount.querySelector('blockquote');
        if (firstQuote) {
          const lead = document.createElement('div');
          lead.className = 'sck-lead';
          lead.textContent = firstQuote.textContent || '';
          const article = mount.querySelector('.sck-content');
          if (article) article.parentNode.insertBefore(lead, article);
        }
      }

      function paintError() {
        if (!alive) return;
        mount.innerHTML = ''
          + '<div class="sck-note-p">该期拉取失败</div>'
          + '<button type="button" class="sck-endcap" data-retry>〔 重试 〕</button>'
          + '<div class="sck-end"><a class="sck-back" href="#/scan">← 合卷</a></div>';
        const retry = mount.querySelector('[data-retry]');
        if (retry) {
          retry.addEventListener('click', () => {
            if (this && this.cache && Object.prototype.hasOwnProperty.call(this.cache, i)) {
              try { delete this.cache[i]; } catch (_) {}
            }
            detail(i);
          });
        }
      }
    });
  }

  return {
    cache: {},
    lastRoute: '',
    route(parts, IX){
      if(parts.length && /^\d+$/.test(parts[0])) return this.detail(+parts[0]);
      this.list();
    },
    list(){
      list();
    },
    detail(i){
      detail(i);
    }
  };
})();
