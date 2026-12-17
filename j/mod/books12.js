/* books12.js */
/* 典籍书库模块 v12 · 真站视觉装配版
   索引：j/data/bk/bookix.enc?v=2
   内容：j/data/bk/<文件>.enc，一书一文件
   阅读：TXT 行流 / PDF 原生内嵌 / EPUB 全屏分页
   记录：bkp:<id> 阅读进度 / bkt:<id> 阅读标签 */
(function () {
  'use strict';

  const STYLE_ID = 'bkk-style-v12';
  const LAST_KEY = 'bkk:last';
  const LIBS = Object.create(null);
  let activeView = null;

  function installStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
.bkk-root{
  --bkk-bg:#171916;
  --bkk-paper:#20231f;
  --bkk-ink:#e7e4da;
  --bkk-dim:#a5a69b;
  --bkk-line:#373b34;
  --bkk-red:#e17a62;
  --bkk-soft:#292d28;
  --bkk-spine:#343b32;
  --bkk-cover:#292e27;
  --bkk-shadow:rgba(0,0,0,.25);
  --bkk-grain:rgba(255,255,255,.012);
  --bkk-serif:'Source Han Serif SC','Noto Serif SC','Songti SC',STSong,SimSun,serif;
  --bkk-sans:'Source Han Sans SC','Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif;
  --bkk-mono:'IBM Plex Mono',Consolas,monospace;
  --bkk-gap:48px;
  --bkk-top:112px;
  color-scheme:dark;
  color:var(--bkk-ink);
  background-color:var(--bkk-bg);
  font:14px/1.6 var(--bkk-sans);
  letter-spacing:normal;
  text-align:left;
  width:100%;
  min-width:0;
  position:relative;
  isolation:isolate;
  -webkit-font-smoothing:antialiased;
}
body.light .bkk-root{
  --bkk-bg:#f4f1ea;
  --bkk-paper:#faf8f3;
  --bkk-ink:#252722;
  --bkk-dim:#6c6e65;
  --bkk-line:#d8d4c9;
  --bkk-red:#b84b36;
  --bkk-soft:#eae6dc;
  --bkk-spine:#d2cbbc;
  --bkk-cover:#ebe6d9;
  --bkk-shadow:rgba(60,47,26,.12);
  --bkk-grain:rgba(87,66,31,.018);
  color-scheme:light;
}
.bkk-root,.bkk-root *,.bkk-root *::before,.bkk-root *::after{box-sizing:border-box}
.bkk-root [hidden]{display:none!important}
.bkk-root .bkk-btn{
  appearance:none;
  display:inline-flex;
  align-items:center;
  justify-content:flex-start;
  background:none;
  border:0;
  border-radius:0;
  box-shadow:none;
  padding:0;
  margin:0;
  color:inherit;
  font:inherit;
  letter-spacing:inherit;
  text-align:left;
  cursor:pointer;
  text-decoration:none;
  min-width:0;
  -webkit-tap-highlight-color:transparent;
}
.bkk-root .bkk-btn:hover,.bkk-root .bkk-link:hover{color:var(--bkk-red)}
.bkk-root .bkk-btn:focus-visible,.bkk-root .bkk-link:focus-visible,.bkk-root .bkk-input:focus-visible,.bkk-root .bkk-seek:focus-visible{outline:1px solid var(--bkk-red);outline-offset:4px}
.bkk-root .bkk-btn:disabled{opacity:.45;cursor:default}
.bkk-root .bkk-red{color:var(--bkk-red)}
.bkk-root .bkk-mono{font-family:var(--bkk-mono);font-weight:400;font-variant-numeric:tabular-nums}
.bkk-root .bkk-muted{font:13px/21px var(--bkk-sans);color:var(--bkk-dim)}
.bkk-root .bkk-link{color:var(--bkk-red);text-decoration:none;cursor:pointer}
.bkk-root .bkk-layout{
  width:min(1192px,100%);
  margin:0 auto;
  display:grid;
  grid-template-columns:176px minmax(0,680px) 240px;
  gap:var(--bkk-gap);
  align-items:start;
  justify-content:center;
  padding:48px 0 96px;
}
.bkk-root .bkk-nav,.bkk-root .bkk-aside{position:sticky;top:var(--bkk-top);min-width:0}
.bkk-root .bkk-nav{font-size:13px;max-height:calc(100vh - 140px);overflow:auto;scrollbar-width:thin}
.bkk-root .bkk-main{min-width:0;width:100%}
.bkk-root .bkk-aside{font:13px/21px var(--bkk-sans);color:var(--bkk-dim);overflow-wrap:anywhere}
.bkk-root .bkk-label{display:flex;align-items:center;gap:12px;font:12px/20px var(--bkk-sans);letter-spacing:2px;color:var(--bkk-dim);margin:0 0 24px}
.bkk-root .bkk-label::after{content:'';height:1px;background:var(--bkk-line);flex:1}
.bkk-root .bkk-subnav{margin-top:40px}
.bkk-root .bkk-toc{display:flex;gap:12px;align-items:baseline;width:100%;padding:10px 0 10px 12px;border-left:1px solid var(--bkk-line);color:var(--bkk-dim);font:13px/21px var(--bkk-sans);overflow-wrap:anywhere}
.bkk-root .bkk-toc.bkk-active{border-left:2px solid var(--bkk-red);padding-left:11px;color:var(--bkk-red)}
.bkk-root .bkk-toc .bkk-mono{font-size:11px;flex-shrink:0}
.bkk-root .bkk-toc-count{margin-left:auto;padding-right:4px;font:11px var(--bkk-mono)}
.bkk-root .bkk-mobile{display:none;font-size:13px;color:var(--bkk-dim);margin-bottom:24px}
.bkk-root .bkk-search{display:flex;align-items:center;gap:10px;color:var(--bkk-dim);border-bottom:1px solid var(--bkk-line);margin:0 0 32px;padding:6px 0}
.bkk-root .bkk-search:focus-within{border-color:var(--bkk-red)}
.bkk-root .bkk-search-icon{width:17px;height:17px;flex:0 0 17px;fill:none;stroke:currentColor;stroke-width:1.3}
.bkk-root .bkk-input{appearance:none;width:100%;min-width:0;flex:1;margin:0;padding:3px 0;border:0;border-radius:0;outline:0!important;background:none;box-shadow:none;color:var(--bkk-ink);font:13px/22px var(--bkk-sans)}
.bkk-root .bkk-input::placeholder{color:var(--bkk-dim);opacity:.85}
.bkk-root .bkk-search-clear{font-size:12px;white-space:nowrap}
.bkk-root .bkk-rule,.bkk-root .bkk-row{display:flex;justify-content:space-between;align-items:center;gap:12px}
.bkk-root .bkk-rule{border-top:1px solid var(--bkk-ink);padding-top:12px;color:var(--bkk-dim);font:12px/20px var(--bkk-sans);flex-wrap:wrap}
.bkk-root .bkk-kicker{font:12px/20px var(--bkk-mono);letter-spacing:1.5px;color:var(--bkk-dim);margin-bottom:12px}
.bkk-root .bkk-group{display:flex;align-items:baseline;gap:16px;margin:48px 0 20px;color:var(--bkk-ink);font:600 26px/36px var(--bkk-serif);letter-spacing:1px;overflow-wrap:anywhere}
.bkk-root .bkk-group .bkk-mono{font-size:13px;color:var(--bkk-dim);letter-spacing:0}
.bkk-root .bkk-group-note{margin-left:auto;font:12px/20px var(--bkk-sans);color:var(--bkk-dim);letter-spacing:0}
.bkk-root .bkk-section,.bkk-root .bkk-paragraph,.bkk-root .bkk-chapter{scroll-margin-top:var(--bkk-top)}
.bkk-root .bkk-entry{
  position:relative;
  display:grid;
  grid-template-columns:54px minmax(0,1fr) 100px 16px;
  align-items:center;
  gap:16px;
  padding:24px 0;
  width:100%;
  border-top:1px solid var(--bkk-line);
  color:var(--bkk-ink);
  transition:background-color .18s ease;
}
.bkk-root .bkk-entry:last-child{border-bottom:1px solid var(--bkk-line)}
.bkk-root .bkk-entry:hover,.bkk-root .bkk-entry:focus-visible{background:var(--bkk-paper);color:var(--bkk-ink)}
.bkk-root .bkk-entry.bkk-current::before{content:'';position:absolute;top:24px;bottom:24px;left:-12px;width:2px;background:var(--bkk-red)}
.bkk-root .bkk-cover{
  position:relative;
  display:flex;
  justify-content:center;
  align-items:center;
  width:50px;
  height:78px;
  padding:7px 4px 7px 9px;
  overflow:hidden;
  border:1px solid var(--bkk-line);
  border-radius:1px 3px 3px 1px;
  background-color:var(--bkk-cover);
  background-image:repeating-linear-gradient(0deg,var(--bkk-grain) 0 1px,transparent 1px 4px),linear-gradient(90deg,var(--bkk-spine) 0 5px,transparent 5px);
  box-shadow:2px 3px 5px var(--bkk-shadow),inset -2px 0 0 var(--bkk-paper);
  transition:transform .18s ease;
}
.bkk-root .bkk-entry:hover .bkk-cover{transform:translateY(-2px)}
.bkk-root .bkk-cover::before{content:'';position:absolute;left:6px;top:0;bottom:0;border-left:1px solid var(--bkk-line)}
.bkk-root .bkk-cover::after{content:'';position:absolute;right:5px;bottom:5px;width:5px;height:5px;border:1px solid var(--bkk-red);opacity:.8}
.bkk-root .bkk-cover-name{writing-mode:vertical-rl;text-orientation:upright;white-space:nowrap;overflow:hidden;max-height:64px;letter-spacing:2px;color:var(--bkk-ink);font:500 12px/18px var(--bkk-serif)}
.bkk-root .bkk-cover.bkk-long .bkk-cover-name{font-size:10px;letter-spacing:1px;max-height:66px}
.bkk-root .bkk-entry-body{min-width:0;display:block}
.bkk-root .bkk-name{display:flex;align-items:baseline;gap:5px 14px;flex-wrap:wrap}
.bkk-root .bkk-name-text{font:500 20px/30px var(--bkk-serif);color:var(--bkk-ink);overflow-wrap:anywhere}
.bkk-root .bkk-author{font:12px/21px var(--bkk-sans);color:var(--bkk-dim)}
.bkk-root .bkk-idx{font:11px var(--bkk-mono);color:var(--bkk-dim);margin-right:4px}
.bkk-root .bkk-desc{display:block;font:14px/24px var(--bkk-serif);color:var(--bkk-dim);margin-top:8px;overflow-wrap:anywhere}
.bkk-root .bkk-meter{display:block;height:2px;background:var(--bkk-line);margin:10px 0 8px;overflow:hidden}
.bkk-root .bkk-fill{display:block;height:100%;background:var(--bkk-dim);transition:width .2s ease}
.bkk-root .bkk-current .bkk-fill,.bkk-root .bkk-continue .bkk-fill{background:var(--bkk-red)}
.bkk-root .bkk-progress{display:block;font:11px/18px var(--bkk-mono);color:var(--bkk-dim);min-width:0}
.bkk-root .bkk-progress .bkk-row{gap:5px;flex-wrap:wrap}
.bkk-root .bkk-percent{font:11px/18px var(--bkk-sans);white-space:nowrap}
.bkk-root .bkk-arrow{font:18px/24px var(--bkk-sans);color:var(--bkk-dim)}
.bkk-root .bkk-entry:hover .bkk-arrow{color:var(--bkk-red)}
.bkk-root .bkk-continue-title{margin:0 0 8px;color:var(--bkk-ink);font:600 20px/30px var(--bkk-serif)}
.bkk-root .bkk-continue .bkk-meter{margin:20px 0 12px}
.bkk-root .bkk-continue .bkk-progress{margin-top:16px}
.bkk-root .bkk-continue-link{display:inline-flex;margin-top:24px;color:var(--bkk-red)}
.bkk-root .bkk-note{margin-top:48px;border-top:1px solid var(--bkk-line);padding-top:20px}
.bkk-root .bkk-stamp{font:11px/20px var(--bkk-mono);letter-spacing:1px;color:var(--bkk-red)}
.bkk-root .bkk-note-text{margin:12px 0 0;color:var(--bkk-dim);font:13px/22px var(--bkk-sans)}
.bkk-root .bkk-note-title{display:block;margin-top:12px;color:var(--bkk-ink);font:500 14px/24px var(--bkk-sans)}
.bkk-root .bkk-empty{padding:48px 0;color:var(--bkk-dim);font:14px/26px var(--bkk-sans);overflow-wrap:anywhere}
.bkk-root .bkk-empty .bkk-btn{margin-left:12px}
.bkk-root .bkk-status{width:min(680px,100%);margin:auto;padding:64px 20px;text-align:center;color:var(--bkk-dim);font:14px/28px var(--bkk-sans)}
.bkk-root .bkk-status .bkk-btn{margin:16px 12px 0;color:var(--bkk-red)}
.bkk-root .bkk-foot{margin-top:56px;padding-top:20px;border-top:1px solid var(--bkk-line);color:var(--bkk-dim);font:12px/21px var(--bkk-sans)}
.bkk-root .bkk-read-main{position:relative;isolation:isolate;padding:0 2px}
.bkk-root .bkk-read-main::before{content:'';position:absolute;inset:-24px -24px -48px;background-color:var(--bkk-paper);background-image:repeating-linear-gradient(0deg,var(--bkk-grain) 0 1px,transparent 1px 5px);z-index:-1}
.bkk-root .bkk-path{display:flex;align-items:center;gap:12px;flex-wrap:wrap;font:13px/22px var(--bkk-sans);color:var(--bkk-dim);margin-bottom:24px}
.bkk-root .bkk-book-title{margin:0;color:var(--bkk-ink);font:600 40px/52px var(--bkk-serif);letter-spacing:3px;overflow-wrap:anywhere}
.bkk-root .bkk-subtitle{margin:16px 0 40px;color:var(--bkk-dim);font:13px/22px var(--bkk-sans)}
.bkk-root .bkk-article{color:var(--bkk-ink);overflow-wrap:anywhere}
.bkk-root .bkk-paragraph{margin:0 0 24px;padding:0;font:17px/30px var(--bkk-serif);color:var(--bkk-ink);white-space:pre-wrap;word-break:normal;overflow-wrap:anywhere;text-align:justify}
.bkk-root .bkk-paragraph.bkk-lead{font-size:19px;line-height:32px;max-width:600px}
.bkk-root .bkk-chapter{font:600 26px/36px var(--bkk-serif);margin:64px 0 20px;color:var(--bkk-ink);overflow-wrap:anywhere}
.bkk-root .bkk-chapter:first-child{margin-top:40px}
.bkk-root .bkk-chapter .bkk-mono{font-size:13px;color:var(--bkk-red);margin-right:16px}
.bkk-root .bkk-end{border-top:1px solid var(--bkk-line);padding-top:24px;margin-top:64px;display:flex;justify-content:space-between;align-items:center;gap:16px;font:13px/22px var(--bkk-sans)}
.bkk-root .bkk-tag{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--bkk-line);font:13px/21px var(--bkk-sans)}
.bkk-root .bkk-tag-name{flex:1;overflow-wrap:anywhere}
.bkk-root .bkk-tag-delete{flex-shrink:0;color:var(--bkk-red);font-size:12px}
.bkk-root .bkk-tags-empty{margin:16px 0 0;color:var(--bkk-dim);font:13px/21px var(--bkk-sans)}
.bkk-root .bkk-pdf-wrap{max-width:1100px;margin:auto;padding:24px 0 48px}
.bkk-root .bkk-pdf-tools{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:16px 0;border-top:1px solid var(--bkk-line);font:13px/22px var(--bkk-sans);color:var(--bkk-dim)}
.bkk-root .bkk-pdf-frame{display:block;width:100%;height:calc(100vh - 190px);height:calc(100dvh - 190px);min-height:440px;background:var(--bkk-paper);border:1px solid var(--bkk-line)}
.bkk-root .bkk-pdf-name{font:500 18px/26px var(--bkk-serif);color:var(--bkk-ink);overflow-wrap:anywhere}
.bkk-root.bkk-reader{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;width:100%;height:100%;max-width:none;margin:0;padding:0;background:var(--bkk-bg);overflow:hidden;isolation:isolate}
.bkk-root .bkk-stage{position:relative;flex:1;min-height:0;overflow:hidden;background:var(--bkk-paper)}
.bkk-root .bkk-epub-box{position:absolute;inset:0;width:min(100%,800px);height:100%;margin:auto;overflow:hidden;background:var(--bkk-paper)}
.bkk-root .bkk-epub-box iframe{border:0!important;background:var(--bkk-paper)}
.bkk-root .bkk-zones{position:absolute;inset:0;display:flex;z-index:10;touch-action:manipulation}
.bkk-root .bkk-zone{display:block;flex:1;height:100%;width:33.333333%;border:0;background:transparent;outline-offset:-4px;cursor:pointer;user-select:none;-webkit-user-select:none}
.bkk-root .bkk-zone:focus-visible{outline-offset:-4px}
.bkk-root .bkk-readerbar{display:flex;align-items:center;gap:24px;padding:0 max(20px,calc((100% - 1000px)/2));padding-top:env(safe-area-inset-top,0px);min-height:calc(64px + env(safe-area-inset-top,0px));border-bottom:1px solid var(--bkk-line);background:var(--bkk-bg);font:13px/20px var(--bkk-sans);color:var(--bkk-ink);position:absolute;top:0;left:0;right:0;z-index:20;box-shadow:0 3px 10px var(--bkk-shadow)}
.bkk-root .bkk-readerbar .bkk-btn{white-space:nowrap;flex-shrink:0;min-height:40px}
.bkk-root .bkk-reader-title{font:500 17px/26px var(--bkk-serif);margin-right:auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bkk-root .bkk-readerfoot{position:absolute;bottom:0;left:0;right:0;z-index:20;background:var(--bkk-bg);border-top:1px solid var(--bkk-line);padding:16px 24px calc(16px + env(safe-area-inset-bottom,0px));font:12px/20px var(--bkk-sans);color:var(--bkk-dim);box-shadow:0 -3px 10px var(--bkk-shadow)}
.bkk-root .bkk-readerfoot-inner{max-width:680px;margin:auto}
.bkk-root .bkk-readerfoot .bkk-btn{font-size:14px;white-space:nowrap;min-height:26px}
.bkk-root .bkk-seek{display:block;width:100%;height:12px;margin:12px 0;padding:0;accent-color:var(--bkk-red);cursor:pointer;background:none;box-shadow:none;border:0}
.bkk-root .bkk-panel{position:absolute;z-index:22;top:calc(64px + env(safe-area-inset-top,0px));right:max(20px,calc((100% - 1000px)/2));width:min(320px,calc(100% - 40px));max-height:60vh;overflow:auto;background:var(--bkk-paper);border:1px solid var(--bkk-line);padding:24px;box-shadow:0 8px 24px var(--bkk-shadow);font:13px/21px var(--bkk-sans)}
.bkk-root .bkk-panel .bkk-label{margin-bottom:16px}
.bkk-root .bkk-panel .bkk-toc{margin:4px 0}
.bkk-root .bkk-panel .bkk-panel-close{margin-left:auto;color:var(--bkk-dim);font-size:12px}
.bkk-root .bkk-reader-tip{flex-shrink:0;text-align:center;padding:8px 10px calc(12px + env(safe-area-inset-bottom,0px));font:11px/20px var(--bkk-sans);color:var(--bkk-dim);letter-spacing:1px;background:var(--bkk-bg)}
.bkk-root .bkk-reader-error{position:absolute;inset:0;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:var(--bkk-paper);color:var(--bkk-dim);font:14px/26px var(--bkk-sans);text-align:center}
.bkk-root.bkk-medium{--bkk-gap:32px}
.bkk-root.bkk-medium .bkk-layout{grid-template-columns:minmax(144px,176px) minmax(0,680px) minmax(190px,232px)}
.bkk-root.bkk-double .bkk-layout{width:min(888px,100%);grid-template-columns:176px minmax(0,680px)}
.bkk-root.bkk-double .bkk-aside{position:static;grid-column:2;margin-top:20px}
.bkk-root.bkk-double .bkk-continue{max-width:360px}
.bkk-root.bkk-small .bkk-layout{display:block;width:min(680px,100%);padding:28px 0 64px}
.bkk-root.bkk-small .bkk-mobile{display:inline-flex}
.bkk-root.bkk-small .bkk-nav{display:none;position:static;background:var(--bkk-paper);padding:20px;margin:0 0 32px;max-height:60vh}
.bkk-root.bkk-small .bkk-nav.bkk-open{display:block}
.bkk-root.bkk-small .bkk-aside{position:static;margin-top:56px}
.bkk-root.bkk-small .bkk-group{margin-top:40px;gap:12px;font-size:23px;line-height:34px}
.bkk-root.bkk-small .bkk-group-note{display:none}
.bkk-root.bkk-small .bkk-entry{grid-template-columns:42px minmax(0,1fr) 66px;gap:12px;padding:20px 0}
.bkk-root.bkk-small .bkk-entry.bkk-current::before{left:-7px;top:20px;bottom:20px}
.bkk-root.bkk-small .bkk-arrow{display:none}
.bkk-root.bkk-small .bkk-cover{width:40px;height:67px;padding:5px 3px 5px 7px}
.bkk-root.bkk-small .bkk-cover-name{font-size:10.5px;letter-spacing:1px;max-height:56px}
.bkk-root.bkk-small .bkk-cover.bkk-long .bkk-cover-name{font-size:9px;letter-spacing:0;max-height:56px}
.bkk-root.bkk-small .bkk-name{gap:4px 12px}
.bkk-root.bkk-small .bkk-name-text{font-size:18px;line-height:27px}
.bkk-root.bkk-small .bkk-desc{font-size:13px;line-height:22px}
.bkk-root.bkk-small .bkk-idx{display:none}
.bkk-root.bkk-small .bkk-progress .bkk-row{gap:0 5px}
.bkk-root.bkk-small .bkk-read-main::before{inset:-12px -10px -24px}
.bkk-root.bkk-small .bkk-book-title{font-size:30px;line-height:40px;letter-spacing:2px}
.bkk-root.bkk-small .bkk-subtitle{margin-bottom:32px}
.bkk-root.bkk-small .bkk-kicker{font-size:11px}
.bkk-root.bkk-small .bkk-chapter{font-size:23px;line-height:34px;margin-top:48px}
.bkk-root.bkk-small .bkk-paragraph{font-size:17px;line-height:31px;margin-bottom:22px}
.bkk-root.bkk-small .bkk-paragraph.bkk-lead{font-size:18px;line-height:32px}
.bkk-root.bkk-small .bkk-pdf-frame{min-height:360px;height:calc(100vh - 160px);height:calc(100dvh - 160px)}
@media(max-width:820px){
  .bkk-root .bkk-readerbar{gap:14px;min-height:calc(56px + env(safe-area-inset-top,0px));font-size:12px}
  .bkk-root .bkk-reader-title{font-size:15px}
  .bkk-root .bkk-panel{top:calc(56px + env(safe-area-inset-top,0px));padding:20px}
  .bkk-root .bkk-readerfoot{padding:12px 20px calc(12px + env(safe-area-inset-bottom,0px))}
  .bkk-root .bkk-reader-tip{font-size:10.5px;letter-spacing:.5px}
}
@media(max-width:390px){
  .bkk-root .bkk-readerbar{gap:10px;padding-left:14px;padding-right:14px}
  .bkk-root .bkk-readerfoot{padding-left:14px;padding-right:14px}
  .bkk-root.bkk-small .bkk-entry{grid-template-columns:37px minmax(0,1fr) 58px;gap:9px}
  .bkk-root.bkk-small .bkk-cover{width:35px;height:62px}
  .bkk-root.bkk-small .bkk-name-text{font-size:17px}
  .bkk-root.bkk-small .bkk-progress{font-size:10px}
  .bkk-root.bkk-small .bkk-percent{font-size:10px}
}
@media(prefers-reduced-motion:reduce){
  .bkk-root .bkk-entry,.bkk-root .bkk-cover,.bkk-root .bkk-fill{transition:none}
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

  function btn(text, fn, cls) {
    const node = el('button', 'bkk-btn' + (cls ? ' ' + cls : ''), text);
    node.type = 'button';
    node.onclick = fn;
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function esc(value) {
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

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, Number(n) || 0));
  }

  function getStore(key) {
    try { return localStorage.getItem(key); }
    catch (e) { return null; }
  }

  function setStore(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (e) {
      return false;
    }
  }

  function getJSON(key, fallback) {
    try {
      const value = JSON.parse(getStore(key) || 'null');
      return value == null ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }

  function remember(id, progress) {
    setStore('bkp:' + id, JSON.stringify(progress));
    setStore(LAST_KEY, String(id));
  }

  function getTags(id) {
    const tags = getJSON('bkt:' + id, []);
    return Array.isArray(tags) ? tags.filter(t => t && typeof t === 'object') : [];
  }

  function saveTags(id, tags) {
    const ok = setStore('bkt:' + id, JSON.stringify(tags));
    if (!ok) toast('标签保存失败·请检查本机存储空间');
    return ok;
  }

  function formatOf(b) {
    return String(b.格式 || 'txt').trim().toLowerCase();
  }

  function bookId(b, index) {
    return b.id || (index + 1);
  }

  function bookName(b) {
    return String(b.名 || '未命名典籍');
  }

  function openBook(id) {
    go('#/books/' + id);
  }

  function backShelf() {
    go('#/books');
  }

  function closeBook(view) {
    view.end();
    if (history.length > 1) history.back();
    else backShelf();
  }

  function beginView() {
    installStyle();
    if (activeView) activeView.end();
    const old = document.getElementById('bkov');
    if (old) {
      old.remove();
      window.__epr = null;
    }
    const hash = location.hash;
    const cleanups = [];
    let closed = false;
    const view = {
      valid() {
        return !closed && activeView === view && location.hash === hash;
      },
      add(fn) {
        if (closed) {
          try { fn(); } catch (e) {}
        } else cleanups.push(fn);
        return fn;
      },
      on(target, type, fn, options) {
        target.addEventListener(type, fn, options);
        view.add(() => target.removeEventListener(type, fn, options));
      },
      end() {
        if (closed) return;
        closed = true;
        while (cleanups.length) {
          try { cleanups.pop()(); } catch (e) {}
        }
        if (activeView === view) activeView = null;
      }
    };
    activeView = view;
    view.on(window, 'hashchange', () => {
      if (location.hash !== hash) view.end();
    });
    return view;
  }

  function responsive(root, view) {
    const update = () => {
      const width = root.getBoundingClientRect().width || window.innerWidth;
      root.classList.toggle('bkk-medium', width < 1192);
      root.classList.toggle('bkk-double', width < 1040);
      root.classList.toggle('bkk-small', width <= 820);
    };
    update();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(update);
      observer.observe(root);
      view.add(() => observer.disconnect());
    } else {
      view.on(window, 'resize', update);
    }
  }

  function mountRoot(host, view, extra) {
    clear(host);
    const root = el('div', 'bkk-root' + (extra ? ' ' + extra : ''));
    host.appendChild(root);
    responsive(root, view);
    return root;
  }

  function makeLayout(root, read) {
    const layout = el('div', 'bkk-layout');
    const nav = el('nav', 'bkk-nav');
    const main = el('div', 'bkk-main' + (read ? ' bkk-read-main' : ''));
    const aside = el('aside', 'bkk-aside');
    const label = read ? '本书目录' : '书库目录';
    nav.setAttribute('aria-label', label);
    const mobile = btn('☰　' + label + '　⌄', () => {
      const open = nav.classList.toggle('bkk-open');
      mobile.setAttribute('aria-expanded', String(open));
      mobile.textContent = '☰　' + label + (open ? '　⌃' : '　⌄');
    }, 'bkk-mobile');
    mobile.setAttribute('aria-expanded', 'false');
    function closeNav() {
      nav.classList.remove('bkk-open');
      mobile.setAttribute('aria-expanded', 'false');
      mobile.textContent = '☰　' + label + '　⌄';
    }
    layout.append(mobile, nav, main, aside);
    root.appendChild(layout);
    return { layout, nav, main, aside, mobile, closeNav };
  }

  function labelNode(text, sub) {
    return el('div', 'bkk-label' + (sub ? ' bkk-subnav' : ''), text);
  }

  function tocButton(text, index, count, fn) {
    const node = btn('', fn, 'bkk-toc');
    if (index !== null && index !== undefined) {
      node.appendChild(el('span', 'bkk-mono', pad(index)));
    }
    node.appendChild(el('span', '', text));
    if (count !== null && count !== undefined) {
      node.appendChild(el('span', 'bkk-toc-count', count));
    }
    return node;
  }

  function setActive(node, on) {
    node.classList.toggle('bkk-active', on);
    if (on) node.setAttribute('aria-current', 'true');
    else node.removeAttribute('aria-current');
  }

  function jump(node, closeNav) {
    if (closeNav) closeNav();
    if (node) node.scrollIntoView({ block: 'start', behavior: 'auto' });
  }

  function bindSpy(view, callback) {
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (view.valid()) callback();
      });
    };
    view.on(window, 'scroll', schedule, { passive: true });
    view.on(document, 'scroll', schedule, { passive: true, capture: true });
    view.on(window, 'resize', schedule, { passive: true });
    view.add(() => { if (frame) cancelAnimationFrame(frame); });
    return schedule;
  }

  function currentIndex(nodes, threshold) {
    if (!nodes.length) return -1;
    let lo = 0;
    let hi = nodes.length - 1;
    let best = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const top = nodes[mid].getBoundingClientRect().top;
      if (top <= threshold) {
        best = mid;
        lo = mid + 1;
      } else hi = mid - 1;
    }
    return best;
  }

  function renderMeter(b, progress) {
    const wrap = el('span', 'bkk-progress');
    const row = el('span', 'bkk-row');
    const pct = progress ? Math.round(clamp(progress.pct, 0, 1) * 100) : 0;
    const status = pct ? pct + '%' : (progress && progress.opened ? '已打开' : '未读');
    row.append(
      el('span', 'bkk-mono', formatOf(b).toUpperCase()),
      el('span', 'bkk-percent', status)
    );
    const meter = el('span', 'bkk-meter');
    const fill = el('span', 'bkk-fill');
    fill.style.width = pct + '%';
    meter.setAttribute('role', 'progressbar');
    meter.setAttribute('aria-label', '阅读进度');
    meter.setAttribute('aria-valuemin', '0');
    meter.setAttribute('aria-valuemax', '100');
    meter.setAttribute('aria-valuenow', String(pct));
    meter.appendChild(fill);
    wrap.append(row, meter);
    return wrap;
  }

  function renderStatus(root, message, retry, back) {
    clear(root);
    const status = el('div', 'bkk-status');
    status.setAttribute('role', 'status');
    status.appendChild(el('div', '', message));
    if (retry) status.appendChild(btn('重新尝试', retry, 'bkk-red'));
    if (back) status.appendChild(btn('← 返回书库', backShelf, 'bkk-red'));
    root.appendChild(status);
  }

  function renderTags(host, id, onJump) {
    clear(host);
    const tags = getTags(id);
    if (!tags.length) {
      host.appendChild(el('p', 'bkk-tags-empty', '尚未添加标签'));
      return;
    }
    tags.forEach((tag, index) => {
      const row = el('div', 'bkk-tag');
      const name = btn(tag.n || ('标记' + (index + 1)), () => onJump(tag), 'bkk-tag-name');
      const del = btn('删除', () => {
        const current = getTags(id);
        const position = current.findIndex((item, i) => {
          if (tag.t !== undefined) return item.t === tag.t && item.cfi === tag.cfi;
          return i === index;
        });
        if (position >= 0) current.splice(position, 1);
        if (saveTags(id, current)) renderTags(host, id, onJump);
      }, 'bkk-tag-delete');
      del.setAttribute('aria-label', '删除标签：' + (tag.n || '标记'));
      row.append(name, del);
      host.appendChild(row);
    });
  }

  function loadLib(url) {
    if (LIBS[url]) return LIBS[url];
    LIBS[url] = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        script.remove();
        delete LIBS[url];
        reject(new Error('阅读器依赖加载失败'));
      };
      document.head.appendChild(script);
    });
    return LIBS[url];
  }

  function groupInfo(b) {
    const specified = b.分组 || b.分类 || b.类别;
    if (specified) {
      return { title: String(specified), note: String(b.分组说明 || '') };
    }
    const name = String(b.名 || '').replace(/[《》]/g, '').trim();
    const known = {
      '文心雕龙': ['观察与构思', '从感受抵达文字'],
      '文赋': ['观察与构思', '从感受抵达文字'],
      '人间词话': ['意境与表达', '辨认情与景'],
      '诗品序': ['意境与表达', '辨认情与景'],
      '闲情偶寄': ['结构与人物', '让故事成立'],
      '世说新语': ['结构与人物', '让故事成立']
    };
    if (Object.prototype.hasOwnProperty.call(known, name)) {
      return { title: known[name][0], note: known[name][1] };
    }
    return { title: '典籍藏书', note: '循卷研读，随手标记' };
  }

  function makeGroups(records) {
    const groups = [];
    const map = new Map();
    records.forEach(record => {
      const info = groupInfo(record.b);
      if (!map.has(info.title)) {
        const group = { title: info.title, note: info.note, entries: [] };
        groups.push(group);
        map.set(info.title, group);
      }
      map.get(info.title).entries.push(record);
    });
    return groups;
  }

  function makeCover(b) {
    const name = bookName(b).replace(/[《》]/g, '');
    const chars = Array.from(name);
    const cover = el('span', 'bkk-cover' + (chars.length > 4 ? ' bkk-long' : ''));
    cover.setAttribute('aria-hidden', 'true');
    cover.appendChild(el('span', 'bkk-cover-name', chars.slice(0, 6).join('')));
    return cover;
  }

  function makeEntry(record, last) {
    const b = record.b;
    const id = record.id;
    const entry = btn('', () => openBook(id), 'bkk-entry' + (String(id) === last ? ' bkk-current' : ''));
    entry.setAttribute('aria-label', '阅读《' + bookName(b) + '》');
    const body = el('span', 'bkk-entry-body');
    const name = el('span', 'bkk-name');
    name.appendChild(el('span', 'bkk-idx', pad(record.index + 1)));
    name.appendChild(el('strong', 'bkk-name-text', bookName(b)));
    if (b.作者) name.appendChild(el('span', 'bkk-author', b.作者));
    body.appendChild(name);
    if (b.简介) body.appendChild(el('span', 'bkk-desc', b.简介));
    entry.append(makeCover(b), body, renderMeter(b, record.progress), el('span', 'bkk-arrow', '→'));
    return entry;
  }

  function makeSearch(initial, onChange) {
    const search = el('div', 'bkk-search');
    search.setAttribute('role', 'search');
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'bkk-search-icon');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('aria-hidden', 'true');
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', '8');
    circle.setAttribute('cy', '8');
    circle.setAttribute('r', '6');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'm12.5 12.5 5 5');
    svg.append(circle, path);
    const input = el('input', 'bkk-input');
    input.type = 'search';
    input.autocomplete = 'off';
    input.placeholder = '搜索藏书';
    input.setAttribute('aria-label', '按书名搜索藏书');
    input.value = initial || '';
    const reset = btn('清除', () => {
      input.value = '';
      update();
      input.focus();
    }, 'bkk-search-clear');
    let composing = false;
    function update() {
      reset.hidden = !input.value;
      if (!composing) onChange(input.value.trim());
    }
    input.oncompositionstart = () => { composing = true; };
    input.oncompositionend = () => { composing = false; update(); };
    input.oninput = update;
    input.onkeydown = e => {
      if (e.key === 'Escape' && input.value) {
        e.preventDefault();
        input.value = '';
        update();
      }
      if (e.key === 'Enter' && !composing) update();
    };
    reset.hidden = !input.value;
    search.append(svg, input, reset);
    return { search, input, reset };
  }

  function renderAside(aside, records, last) {
    clear(aside);
    if (!records.length) return;
    const record = records.find(r => String(r.id) === last) || records.find(r => r.progress) || records[0];
    const b = record.b;
    const progress = record.progress;
    const cont = el('div', 'bkk-continue');
    aside.appendChild(labelNode(progress ? '继续阅读' : '开始研读'));
    cont.appendChild(el('h3', 'bkk-continue-title', bookName(b)));
    cont.appendChild(el('div', 'bkk-muted', [b.作者, formatOf(b).toUpperCase()].filter(Boolean).join('　/　')));
    cont.appendChild(renderMeter(b, progress));
    if (progress && formatOf(b) === 'txt' && Number.isFinite(Number(progress.cfi))) {
      const row = el('div', 'bkk-row');
      row.append(el('span', '', '上次读至'), el('span', 'bkk-mono', '第 ' + (Number(progress.cfi) + 1) + ' 段'));
      cont.appendChild(row);
    }
    const tags = getTags(record.id);
    if (tags.length) {
      const row = el('div', 'bkk-row');
      row.append(el('span', '', '阅读标签'), el('span', 'bkk-mono', tags.length + ' 枚'));
      cont.appendChild(row);
    }
    let action = progress ? '从上次位置继续 →' : '打开典籍 →';
    if (formatOf(b) === 'pdf') action = progress ? '重新打开 PDF →' : '打开 PDF →';
    cont.appendChild(btn(action, () => openBook(record.id), 'bkk-continue-link'));
    aside.appendChild(cont);
    const note = el('div', 'bkk-note');
    note.appendChild(el('span', 'bkk-stamp', '研习提示 / 03'));
    const wx = records.find(r => String(r.b.名 || '').includes('文心雕龙'));
    const rj = records.find(r => String(r.b.名 || '').includes('人间词话'));
    if (wx && rj) {
      note.appendChild(el('b', 'bkk-note-title', '把两本书放在一起读。'));
      note.appendChild(el('p', 'bkk-note-text', '读《文心雕龙》的“物色”，再读《人间词话》的“境界”。'));
      note.appendChild(el('p', 'bkk-note-text', '同样是写景，两位作者分别从哪里说起？'));
    } else {
      note.appendChild(el('b', 'bkk-note-title', '从一段文字读起。'));
      note.appendChild(el('p', 'bkk-note-text', '留意作者如何起笔、转折与收束。遇到值得重读的段落，可以在阅读器中添加标签。'));
    }
    aside.appendChild(note);
  }

  function isHeading(line) {
    const text = line.trim();
    if (!text || text.length > 48) return false;
    return /^(第[〇零一二三四五六七八九十百千万两0-9０-９]+[章节回卷部篇集编讲]|卷[〇零一二三四五六七八九十百千万上中下0-9０-９]+|[上中下]卷|序言|前言|引言|自序|绪论|序章|楔子|尾声|后记|附录|跋|目录|chapter\s+[0-9ivxlcdm]+)(?:\s|[：:、.．　]|$|[\u4e00-\u9fff])/i.test(text);
  }

  function applyEpubTheme(contents) {
    const doc = contents && contents.document;
    if (!doc || !doc.documentElement || !doc.head) return;
    const light = document.body.classList.contains('light');
    doc.documentElement.classList.add('bkk-epage');
    let style = doc.getElementById('bkk-epage-style');
    if (!style) {
      style = doc.createElement('style');
      style.id = 'bkk-epage-style';
      doc.head.appendChild(style);
    }
    const paper = light ? '#faf8f3' : '#20231f';
    const ink = light ? '#252722' : '#e7e4da';
    const red = light ? '#b84b36' : '#e17a62';
    style.textContent = `
.bkk-epage,.bkk-epage body{background:${paper}!important;color:${ink}!important;color-scheme:${light ? 'light' : 'dark'}!important}
.bkk-epage body{font-family:'Source Han Serif SC','Noto Serif SC','Songti SC',STSong,SimSun,serif!important;line-height:1.85!important;text-rendering:optimizeLegibility}
.bkk-epage body p,.bkk-epage body div,.bkk-epage body section,.bkk-epage body span,.bkk-epage body li,.bkk-epage body h1,.bkk-epage body h2,.bkk-epage body h3,.bkk-epage body h4,.bkk-epage body h5,.bkk-epage body h6,.bkk-epage body blockquote{color:inherit!important}
.bkk-epage body p{line-height:1.85!important;font-family:inherit!important}
.bkk-epage body a{color:${red}!important;text-decoration:none!important}
.bkk-epage body img,.bkk-epage body svg{max-width:100%!important}
`;
  }

  async function epubReader(module, b, id, buf, progress, view, host) {
    if (!view.valid()) return;
    const ov = el('div', 'bkk-root bkk-reader');
    ov.id = 'bkov';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', '阅读《' + bookName(b) + '》');
    const stage = el('div', 'bkk-stage');
    const box = el('div', 'bkk-epub-box');
    const zones = el('div', 'bkk-zones');
    const bar = el('div', 'bkk-readerbar');
    const foot = el('div', 'bkk-readerfoot');
    const panel = el('div', 'bkk-panel');
    const tip = el('div', 'bkk-reader-tip', '点左侧上一页 · 点右侧下一页 · 点中间工具栏');
    const pctTx = el('span', 'bkk-mono');
    const seek = el('input', 'bkk-seek');
    const oldOverflow = document.body.style.overflow;
    const oldFocus = document.activeElement;
    let book = null;
    let rend = null;
    let toolbar = false;
    let panelType = '';
    let lastCFI = progress && progress.cfi ? progress.cfi : '';
    let lastPct = clamp(progress && progress.pct, 0, 1);
    let currentSpine = 0;
    let ready = false;
    let failed = false;
    let dragging = false;
    let resizeFrame = 0;

    function exit() {
      closeBook(view);
    }

    function showError(message) {
      if (!view.valid() || failed) return;
      failed = true;
      ready = false;
      const error = el('div', 'bkk-reader-error');
      error.appendChild(el('div', '', message));
      error.appendChild(btn('重新尝试', () => {
        view.end();
        module.read(id);
      }, 'bkk-red'));
      error.appendChild(btn('← 退出', exit));
      ov.appendChild(error);
    }

    function closePanel() {
      panel.hidden = true;
      panelType = '';
    }

    function setToolbar(on) {
      toolbar = on;
      bar.hidden = !on;
      foot.hidden = !on;
      if (!on) closePanel();
    }

    function turn(direction) {
      if (!panel.hidden) {
        closePanel();
        return;
      }
      if (!ready || !window.__epr || failed) return;
      try {
        const result = direction < 0 ? window.__epr.prev() : window.__epr.next();
        Promise.resolve(result).catch(() => {
          if (view.valid()) toast('翻页失败·请重试');
        });
      } catch (e) {
        if (view.valid()) toast('翻页失败·请重试');
      }
    }

    function displayTarget(target) {
      if (!ready || !rend || failed) return;
      closePanel();
      try {
        Promise.resolve(rend.display(target)).catch(() => {
          if (view.valid()) toast('阅读位置跳转失败·请重试');
        });
      } catch (e) {
        if (view.valid()) toast('阅读位置跳转失败·请重试');
      }
    }

    function addTag() {
      if (!ready || !lastCFI) {
        toast('当前页正在加载·请稍后再试');
        return;
      }
      const tags = getTags(id);
      if (!tags.some(t => t.cfi === lastCFI)) {
        tags.push({ n: '标记' + (tags.length + 1), cfi: lastCFI, t: Date.now() });
        if (!saveTags(id, tags)) return;
        toast('已打标签·工具栏可跳转');
      } else toast('当前页已有标签');
      openPanel('tags', true);
    }

    function renderChapters(container) {
      const navigation = book && book.navigation;
      const chapters = [];
      function flatten(items, depth) {
        if (!Array.isArray(items)) return;
        items.forEach(item => {
          if (!item) return;
          if (item.href) {
            chapters.push({
              name: String(item.label || item.title || '').trim(),
              href: item.href,
              depth: depth
            });
          }
          if (item.subitems) flatten(item.subitems, depth + 1);
        });
      }
      flatten(navigation && navigation.toc, 0);
      if (!chapters.length) {
        const items = (book && book.spine && book.spine.spineItems) || [];
        items.forEach((item, index) => {
          if (item && item.href) {
            chapters.push({ name: '第 ' + (index + 1) + ' 节', href: item.href, depth: 0 });
          }
        });
      }
      if (!chapters.length) {
        container.appendChild(el('p', 'bkk-tags-empty', '本书暂无可用目录'));
        return;
      }
      const items = (book.spine && book.spine.spineItems) || [];
      const current = items[currentSpine];
      chapters.forEach((chapter, index) => {
        const node = tocButton(chapter.name || ('第 ' + (index + 1) + ' 节'), index + 1, null, () => displayTarget(chapter.href));
        if (chapter.depth) node.style.paddingLeft = (12 + Math.min(chapter.depth, 4) * 12) + 'px';
        if (current && current.href) {
          const href = String(chapter.href).split('#')[0];
          const currentHref = String(current.href).split('#')[0];
          setActive(node, href === currentHref);
        }
        container.appendChild(node);
      });
    }

    function openPanel(type, force) {
      if (!force && !panel.hidden && panelType === type) {
        closePanel();
        return;
      }
      setToolbar(true);
      panelType = type;
      panel.hidden = false;
      clear(panel);
      const header = labelNode(type === 'tags' ? '我的标签' : '卷内目录');
      header.appendChild(btn('关闭', closePanel, 'bkk-panel-close'));
      panel.appendChild(header);
      if (type === 'tags') {
        panel.appendChild(btn('＋ 给当前页打标签', addTag, 'bkk-red'));
        const tags = el('div', 'bkk-tags');
        panel.appendChild(tags);
        renderTags(tags, id, tag => {
          if (tag.cfi) displayTarget(tag.cfi);
          else toast('标签位置无效');
        });
      } else renderChapters(panel);
    }

    function zone(label, fn) {
      const node = btn('', fn, 'bkk-zone');
      node.setAttribute('aria-label', label);
      return node;
    }

    zones.appendChild(zone('上一页', () => turn(-1)));
    zones.appendChild(zone('显示或收起工具栏', () => setToolbar(!toolbar)));
    zones.appendChild(zone('下一页', () => turn(1)));
    const midZ = zones.children[1];
    midZ.onclick = () => {
      if (!panel.hidden) closePanel();
      else setToolbar(!toolbar);
    };

    bar.append(
      btn('← 退出', exit),
      el('strong', 'bkk-reader-title', '《' + bookName(b) + '》'),
      btn('目录', () => openPanel('chapters')),
      btn('标签', () => openPanel('tags'))
    );
    pctTx.textContent = lastPct ? Math.round(lastPct * 100) + '%' : '未读';
    seek.type = 'range';
    seek.min = '0';
    seek.max = '100';
    seek.step = '1';
    seek.value = String(Math.round(lastPct * 100));
    seek.setAttribute('aria-label', '阅读进度');
    seek.oninput = () => {
      dragging = true;
      pctTx.textContent = '拖至 ' + seek.value + '%';
    };
    seek.onchange = () => {
      dragging = false;
      const items = (book && book.spine && book.spine.spineItems) || [];
      if (items.length) {
        const idx = Math.min(Math.floor(Number(seek.value) / 100 * items.length), items.length - 1);
        if (items[idx] && items[idx].href) displayTarget(items[idx].href);
      } else {
        seek.value = String(Math.round(lastPct * 100));
        pctTx.textContent = '已读 ' + Math.max(1, Math.round(lastPct * 100)) + '%';
      }
    };
    const inner = el('div', 'bkk-readerfoot-inner');
    const row1 = el('div', 'bkk-row');
    const row2 = el('div', 'bkk-row');
    row1.append(btn('← 上一页', () => turn(-1)), pctTx, btn('下一页 →', () => turn(1)));
    row2.append(el('span', '', '左右翻页 · 中间收起工具栏'), btn('＋ 标记', addTag, 'bkk-red'));
    inner.append(row1, seek, row2);
    foot.appendChild(inner);
    panel.hidden = true;
    setToolbar(false);
    stage.append(box, zones);
    ov.append(stage, tip, bar, foot, panel);
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    if (host) clear(host);

    view.add(() => {
      ready = false;
      if (resizeFrame) cancelAnimationFrame(resizeFrame);
      if (window.__epr === rend) window.__epr = null;
      try { if (rend && typeof rend.destroy === 'function') rend.destroy(); } catch (e) {}
      try { if (book && typeof book.destroy === 'function') book.destroy(); } catch (e) {}
      ov.remove();
      document.body.style.overflow = oldOverflow;
      if (oldFocus && oldFocus.isConnected && typeof oldFocus.focus === 'function') {
        try { oldFocus.focus({ preventScroll: true }); } catch (e) {}
      }
    });

    view.on(window, 'keydown', e => {
      if (!view.valid()) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        if (!panel.hidden) closePanel();
        else exit();
        return;
      }
      if (e.target && e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        turn(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        turn(1);
      }
    });

    function refreshTheme() {
      if (!view.valid() || !rend) return;
      try {
        const contents = rend.getContents() || [];
        contents.forEach(applyEpubTheme);
      } catch (e) {}
    }

    const themeObserver = new MutationObserver(refreshTheme);
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    view.add(() => themeObserver.disconnect());

    function resizeReader() {
      if (resizeFrame) cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        if (!view.valid() || !rend || !ready) return;
        const width = box.clientWidth;
        const height = box.clientHeight;
        if (width && height) {
          try { rend.resize(width, height); } catch (e) {}
        }
      });
    }

    view.on(window, 'resize', resizeReader, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      const resizeObserver = new ResizeObserver(resizeReader);
      resizeObserver.observe(box);
      view.add(() => resizeObserver.disconnect());
    }

    try {
      book = window.ePub(buf instanceof ArrayBuffer ? buf.slice(0) : buf);
      if (typeof book.on === 'function') {
        book.on('openFailed', () => showError('书文件解析失败·请重试'));
      }
      rend = book.renderTo(box, {
        width: box.clientWidth || Math.min(window.innerWidth, 800),
        height: box.clientHeight || Math.max(200, window.innerHeight - 40),
        flow: 'paginated',
        spread: 'none'
      });
      window.__epr = rend;
      if (rend.hooks && rend.hooks.content) {
        rend.hooks.content.register(contents => {
          if (view.valid()) applyEpubTheme(contents);
        });
      }
      if (rend.themes && typeof rend.themes.fontSize === 'function') {
        rend.themes.fontSize(window.innerWidth <= 820 ? '112.5%' : '118.75%');
      }
      rend.on('rendered', () => {
        if (view.valid()) refreshTheme();
      });
      rend.on('relocated', loc => {
        if (!view.valid() || !loc) return;
        try {
          let pct = Number(loc.percentage) || 0;
          if (!pct && loc.start && book.spine && book.spine.length) {
            pct = (loc.start.index + 0.5) / book.spine.length;
          }
          if (loc.atEnd) pct = 1;
          if (pct < 0.005) pct = 0.005;
          pct = clamp(pct, 0.005, 1);
          currentSpine = loc.start && Number.isFinite(loc.start.index) ? loc.start.index : 0;
          lastCFI = (loc.start && loc.start.cfi) || lastCFI || '';
          lastPct = pct;
          remember(id, { cfi: lastCFI, pct: pct });
          if (!dragging) {
            pctTx.textContent = '已读 ' + Math.max(1, Math.round(pct * 100)) + '%';
            seek.value = String(Math.round(pct * 100));
          }
        } catch (e) {}
      });
      try {
        await rend.display(progress && progress.cfi ? progress.cfi : undefined);
      } catch (e) {
        if (!view.valid()) return;
        if (progress && progress.cfi) await rend.display();
        else throw e;
      }
      if (!view.valid() || failed) return;
      ready = true;
      refreshTheme();
      setStore(LAST_KEY, String(id));
      if (book.loaded && book.loaded.navigation) {
        Promise.resolve(book.loaded.navigation).then(() => {
          if (view.valid() && !panel.hidden && panelType === 'chapters') openPanel('chapters', true);
        }).catch(() => {});
      }
      try { midZ.focus({ preventScroll: true }); } catch (e) {}
    } catch (e) {
      if (view.valid()) showError('阅读器打开失败·请重试');
    }
  }

  MOD.books12 = {
    bix: null,
    files: {},
    indexFailed: false,

    async route(parts, IX) {
      const ovOld = document.getElementById('bkov');
      if (ovOld) {
        ovOld.remove();
        window.__epr = null;
      }
      const view = beginView();
      parts = Array.isArray(parts) ? parts : [];
      if (!this.bix) {
        try {
          this.bix = await decJSON('j/data/bk/bookix.enc?v=2');
          if (!this.bix || !Array.isArray(this.bix.books)) throw new Error('书架索引无效');
          this.indexFailed = false;
        } catch (e) {
          this.bix = { books: [] };
          this.indexFailed = true;
        }
      }
      if (!view.valid()) return;
      if (parts.length && /^\d+$/.test(parts[0])) return this.read(+parts[0], view);
      this.list(parts[0] || '', view);
    },

    prog(id) {
      try {
        const v = JSON.parse(localStorage.getItem('bkp:' + id) || 'null');
        return v || null;
      } catch (e) {
        return null;
      }
    },

    async loadBinary(b) {
      let buf = this.files[b.文件];
      if (!buf || typeof buf === 'string') {
        const eb = new Uint8Array(await fetchAny('j/data/bk/' + b.文件 + '.enc', true));
        buf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: eb.slice(0, 12) }, KEY, eb.slice(12));
        this.files[b.文件] = buf;
      }
      return buf;
    },

    list(q, existingView) {
      const view = existingView || beginView();
      if (!view.valid()) return;
      const bs = (this.bix && this.bix.books) || [];
      q = String(q || '');
      const hits = q ? bs.filter(b => (b.名 || '').includes(q)) : bs;
      showSection('典籍<em>书库</em>', hits.length + '本 · 讲故事的学习典籍' + (q ? ' · 「' + esc(q) + '」' : ''), (L, V) => {
        if (!view.valid()) return;
        L.style.display = '';
        if (V) V.style.display = 'none';
        const root = mountRoot(L, view);
        if (!bs.length) {
          if (this.indexFailed) {
            renderStatus(root, '书架索引拉取失败·请重试', () => {
              this.bix = null;
              this.indexFailed = false;
              this.route(q ? [q] : [], null);
            }, false);
          } else {
            const empty = el('div', 'bkk-status');
            empty.appendChild(el('div', 'bkk-continue-title', '书架已立·待首批藏书'));
            empty.appendChild(el('p', 'bkk-note-text', '—— 把书文件（txt / pdf / epub / docx）发到对话里'));
            empty.appendChild(el('p', 'bkk-note-text', '—— 小影加密入库后这里即亮 ——'));
            root.appendChild(empty);
          }
          return;
        }

        const records = bs.map((b, index) => {
          const id = bookId(b, index);
          return { b, id, index, progress: this.prog(id) };
        });
        const allGroups = makeGroups(records);
        const last = getStore(LAST_KEY) || '';
        const ui = makeLayout(root, false);
        const main = ui.main;
        const nav = ui.nav;
        const results = el('div', 'bkk-results');
        let filter = 0;
        let query = q;
        let sections = [];
        let navItems = [];
        let activeGroup = -1;

        const search = makeSearch(query, value => {
          query = value;
          renderList();
        });
        main.append(search.search, results);
        renderAside(ui.aside, records, last);

        function spy() {
          if (!sections.length || !root.isConnected) return;
          const index = currentIndex(sections, Math.max(120, window.innerHeight * 0.35));
          if (index === activeGroup) return;
          activeGroup = index;
          navItems.forEach((item, i) => setActive(item, i === index));
        }

        const scheduleSpy = bindSpy(view, spy);

        function choose(value) {
          filter = value;
          ui.closeNav();
          renderList();
          jump(main);
        }

        function resetAll() {
          query = '';
          filter = 0;
          search.input.value = '';
          search.reset.hidden = true;
          ui.closeNav();
          if (q && location.hash !== '#/books') {
            backShelf();
            return;
          }
          renderList();
          jump(main);
        }

        function renderList() {
          if (!view.valid()) return;
          clear(nav);
          clear(results);
          sections = [];
          navItems = [];
          activeGroup = -1;
          const matching = records.filter(record => {
            const matchesName = !query || String(record.b.名 || '').includes(query);
            const matchesStatus = !filter || (filter === 1 ? !!record.progress : !record.progress);
            return matchesName && matchesStatus;
          });
          const matchingSet = new Set(matching);
          const groups = allGroups.map((group, index) => ({
            title: group.title,
            note: group.note,
            number: index + 1,
            entries: group.entries.filter(record => matchingSet.has(record))
          }));
          nav.appendChild(labelNode('研习次序'));
          const rule = el('div', 'bkk-rule');
          const summary = el('span', '', (query ? '检索结果' : '藏书目录') + '　·　' + matching.length + ' 本');
          summary.setAttribute('aria-live', 'polite');
          const formats = Array.from(new Set(matching.map(r => formatOf(r.b).toUpperCase())));
          rule.append(summary, el('span', 'bkk-mono', formats.join('　/　')));
          results.appendChild(rule);

          groups.forEach(group => {
            if (!group.entries.length) return;
            const section = el('section', 'bkk-section');
            const heading = el('h2', 'bkk-group');
            heading.append(el('span', 'bkk-mono', pad(group.number)), el('span', '', group.title));
            if (group.note) heading.appendChild(el('small', 'bkk-group-note', group.note));
            section.appendChild(heading);
            const fragment = document.createDocumentFragment();
            group.entries.forEach(record => fragment.appendChild(makeEntry(record, last)));
            section.appendChild(fragment);
            results.appendChild(section);
            const navItem = tocButton(group.title, group.number, group.entries.length, () => jump(section, ui.closeNav));
            nav.appendChild(navItem);
            sections.push(section);
            navItems.push(navItem);
          });

          nav.appendChild(labelNode('阅读状态', true));
          ['全部藏书', '读过的书', '尚未翻开'].forEach((title, index) => {
            const node = tocButton(title, null, null, () => choose(index));
            setActive(node, filter === index);
            nav.appendChild(node);
          });

          if (!matching.length) {
            const empty = el('div', 'bkk-empty', '没有符合条件的藏书。');
            empty.appendChild(btn('查看全部', resetAll, 'bkk-red'));
            results.appendChild(empty);
          }
          results.appendChild(el('div', 'bkk-foot', '典籍研读　/　阅读位置与标签保存在本机'));
          scheduleSpy();
        }

        renderList();
      });
    },

    async read(id, existingView) {
      const view = existingView || beginView();
      if (!view.valid()) return;
      const bs = (this.bix && this.bix.books) || [];
      const b = bs.find(x => x.id === id) || bs.find(x => String(x.id) === String(id)) || bs[id - 1];
      if (!b) return this.list('', view);
      const fmt = formatOf(b);
      const prog = this.prog(id);
      if (fmt === 'epub') {
        showSection('典籍书库 · ' + esc((b.名 || '').slice(0, 16)), '在线阅读 · EPUB', async (L, V) => {
          if (!view.valid()) return;
          L.style.display = 'none';
          V.style.display = 'block';
          const root = mountRoot(V, view);
          renderStatus(root, '正在打开《' + bookName(b) + '》…', null, false);
          let buf = this.files[b.文件];
          if (!buf || typeof buf === 'string') {
            try {
              const eb = new Uint8Array(await fetchAny('j/data/bk/' + b.文件 + '.enc', true));
              buf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: eb.slice(0, 12) }, KEY, eb.slice(12));
              this.files[b.文件] = buf;
            } catch (e) {
              if (!view.valid()) return;
              toast('书文件拉取失败·重试');
              renderStatus(root, '书文件拉取失败', () => this.read(id), true);
              return;
            }
          }
          if (!view.valid()) return;
          try {
            if (!window.JSZip) await loadLib('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js');
            if (!view.valid()) return;
            if (!window.ePub) await loadLib('https://cdn.jsdelivr.net/npm/epubjs@0.3.93/dist/epub.min.js');
            if (!window.JSZip || !window.ePub) throw new Error('阅读器依赖不可用');
          } catch (e) {
            if (!view.valid()) return;
            toast('阅读器加载失败·弱网稍后重试');
            renderStatus(root, '阅读器加载失败·弱网稍后重试', () => this.read(id), true);
            return;
          }
          if (!view.valid()) return;
          await epubReader(this, b, id, buf, prog, view, root);
        });
      } else if (fmt === 'txt') {
        return this.readTxt(b, id, view);
      } else if (fmt === 'pdf') {
        return this.readPdf(b, id, view);
      } else {
        toast(fmt.toUpperCase() + '阅读器建设中·首批该格式书入库时同步上');
        this.list('', view);
      }
    },

    async readTxt(b, id, existingView) {
      const view = existingView || beginView();
      if (!view.valid()) return;
      showSection('典籍书库 · ' + esc((b.名 || '').slice(0, 16)), '在线阅读 · TXT', async (L, V) => {
        if (!view.valid()) return;
        L.style.display = 'none';
        V.style.display = 'block';
        const root = mountRoot(V, view);
        renderStatus(root, '正在展开书卷…', null, false);
        let txt = this.files[b.文件];
        if (!txt || typeof txt !== 'string') {
          try {
            const eb = new Uint8Array(await fetchAny('j/data/bk/' + b.文件 + '.enc', true));
            const dec = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: eb.slice(0, 12) }, KEY, eb.slice(12));
            txt = new TextDecoder().decode(dec);
            this.files[b.文件] = txt;
          } catch (e) {
            if (!view.valid()) return;
            renderStatus(root, '书文件拉取失败', () => this.readTxt(b, id), true);
            return;
          }
        }
        if (!view.valid()) return;
        const lines = txt.split('\n').filter(x => x.trim()).map(x => x.replace(/\r$/, ''));
        if (!lines.length) {
          renderStatus(root, '本书暂无可阅读的正文', () => {
            delete this.files[b.文件];
            this.readTxt(b, id);
          }, true);
          return;
        }
        clear(root);
        const ui = makeLayout(root, true);
        const nav = ui.nav;
        const main = ui.main;
        const aside = ui.aside;
        const article = el('article', 'bkk-article');
        const paragraphs = [];
        const chapters = [];
        const tocNodes = [];
        const oldProgress = this.prog(id);
        let position = oldProgress ? clamp(parseInt(oldProgress.cfi, 10), 0, lines.length - 1) : 0;
        let lastSaved = -1;
        let activeChapter = -1;
        let restoring = true;
        let firstBody = true;
        let saveFrame = 0;

        nav.appendChild(labelNode('本书目录'));
        nav.appendChild(tocButton('←　返回书库', null, null, backShelf));
        const path = el('div', 'bkk-path');
        path.appendChild(btn('典籍书库', backShelf));
        if (b.作者) path.append(el('span', '', '/'), el('span', '', b.作者));
        path.append(el('span', '', '/'), el('span', 'bkk-mono', 'TXT'));
        main.appendChild(path);
        main.appendChild(el('h1', 'bkk-book-title', bookName(b)));
        main.appendChild(el('div', 'bkk-subtitle', [b.作者, '在线研读', lines.length + ' 段'].filter(Boolean).join('　·　')));

        const headings = [];
        lines.forEach((line, index) => {
          if (isHeading(line)) headings.push(index);
        });
        const headingSet = new Set(headings);
        if (headings.length) {
          if (headings[0] !== 0) chapters.push({ index: 0, name: '卷首' });
          headings.forEach(index => chapters.push({ index, name: lines[index].trim() }));
        } else {
          const step = lines.length <= 30 ? lines.length : Math.max(30, Math.ceil(lines.length / 120 / 10) * 10);
          for (let i = 0; i < lines.length; i += step) {
            const end = Math.min(i + step, lines.length);
            chapters.push({ index: i, name: lines.length <= step ? '正文' : '第 ' + (i + 1) + ' — ' + end + ' 段' });
          }
        }

        const fragment = document.createDocumentFragment();
        let headingNumber = 0;
        lines.forEach((line, index) => {
          let node;
          if (headingSet.has(index)) {
            headingNumber += 1;
            node = el('h2', 'bkk-chapter');
            node.append(el('span', 'bkk-mono', pad(headingNumber)), document.createTextNode(line.trim()));
          } else {
            node = el('p', 'bkk-paragraph' + (firstBody ? ' bkk-lead' : ''), line);
            firstBody = false;
          }
          paragraphs.push(node);
          fragment.appendChild(node);
        });
        article.appendChild(fragment);
        main.appendChild(article);

        function goTo(index) {
          index = clamp(Math.floor(Number(index)), 0, paragraphs.length - 1);
          position = index;
          jump(paragraphs[index], ui.closeNav);
          savePosition();
          updateChapter();
        }

        chapters.forEach((chapter, index) => {
          const node = tocButton(chapter.name, index + 1, null, () => goTo(chapter.index));
          nav.appendChild(node);
          tocNodes.push(node);
        });

        aside.appendChild(labelNode('阅读边注'));
        aside.appendChild(el('span', 'bkk-stamp', '选读 / ' + pad(id)));
        if (b.简介) aside.appendChild(el('p', 'bkk-note-text', b.简介));
        const progressBox = el('div', 'bkk-continue');
        const positionText = el('div', 'bkk-note-text');
        aside.append(progressBox, positionText);
        const notes = el('div', 'bkk-note');
        const noteRow = el('div', 'bkk-row');
        const tagList = el('div', 'bkk-tags');
        noteRow.append(el('span', '', '我的标签'), btn('＋ 标记', addTag, 'bkk-red'));
        notes.append(noteRow, tagList);
        aside.appendChild(notes);

        function drawTags() {
          renderTags(tagList, id, tag => {
            const n = Number(tag.cfi);
            if (Number.isInteger(n) && n >= 0 && n < paragraphs.length) goTo(n);
            else toast('标签位置无效');
          });
        }

        function addTag() {
          if (!restoring) updatePosition();
          const tags = getTags(id);
          const cfi = String(position);
          if (tags.some(t => String(t.cfi) === cfi)) {
            toast('当前位置已有标签');
            return;
          }
          const text = lines[position].trim();
          const summary = Array.from(text).slice(0, 18).join('');
          tags.push({
            n: '第 ' + (position + 1) + ' 段 · ' + summary + (Array.from(text).length > 18 ? '…' : ''),
            cfi: cfi,
            t: Date.now()
          });
          if (saveTags(id, tags)) {
            drawTags();
            toast('已标记当前位置');
          }
        }

        function savePosition() {
          if (position === lastSaved || !view.valid()) return;
          lastSaved = position;
          const pct = (position + 1) / lines.length;
          remember(id, { cfi: String(position), pct: pct });
          clear(progressBox);
          progressBox.appendChild(renderMeter(b, { pct: pct }));
          positionText.textContent = '第 ' + (position + 1) + ' 段　/　共 ' + lines.length + ' 段';
        }

        function updateChapter() {
          let index = 0;
          for (let i = 0; i < chapters.length; i += 1) {
            if (chapters[i].index <= position) index = i;
            else break;
          }
          if (activeChapter === index) return;
          activeChapter = index;
          tocNodes.forEach((node, i) => setActive(node, i === index));
          const node = tocNodes[index];
          if (node && nav.clientHeight && nav.scrollHeight > nav.clientHeight) {
            const nr = nav.getBoundingClientRect();
            const tr = node.getBoundingClientRect();
            if (tr.top < nr.top || tr.bottom > nr.bottom) {
              nav.scrollTop += tr.top - nr.top - nav.clientHeight / 3;
            }
          }
        }

        function updatePosition() {
          if (restoring || !view.valid() || !article.isConnected) return;
          const articleRect = article.getBoundingClientRect();
          const viewport = window.innerHeight || document.documentElement.clientHeight;
          if (articleRect.bottom <= viewport + 4 && articleRect.top < viewport * 0.35) {
            position = paragraphs.length - 1;
          } else {
            position = currentIndex(paragraphs, Math.max(120, viewport * 0.35));
          }
          savePosition();
          updateChapter();
        }

        const end = el('div', 'bkk-end');
        end.append(btn('← 合卷', () => closeBook(view)), btn('＋ 标记当前位置', addTag, 'bkk-red'));
        main.appendChild(end);
        drawTags();
        const schedule = bindSpy(view, updatePosition);
        savePosition();
        updateChapter();
        saveFrame = requestAnimationFrame(() => {
          if (!view.valid()) return;
          if (position > 0 && paragraphs[position]) {
            paragraphs[position].scrollIntoView({ block: 'start', behavior: 'auto' });
          }
          saveFrame = requestAnimationFrame(() => {
            restoring = false;
            if (view.valid()) schedule();
          });
        });
        view.add(() => { if (saveFrame) cancelAnimationFrame(saveFrame); });
      });
    },

    async readPdf(b, id, existingView) {
      const view = existingView || beginView();
      if (!view.valid()) return;
      showSection('典籍书库 · ' + esc((b.名 || '').slice(0, 16)), '在线阅读 · PDF', async (L, V) => {
        if (!view.valid()) return;
        L.style.display = 'none';
        V.style.display = 'block';
        const root = mountRoot(V, view);
        renderStatus(root, '正在打开 PDF…', null, false);
        let buf;
        try {
          buf = await this.loadBinary(b);
        } catch (e) {
          if (!view.valid()) return;
          toast('书文件拉取失败·重试');
          renderStatus(root, '书文件拉取失败', () => this.readPdf(b, id), true);
          return;
        }
        if (!view.valid()) return;
        let url;
        try {
          const blob = new Blob([buf], { type: 'application/pdf' });
          url = URL.createObjectURL(blob);
        } catch (e) {
          renderStatus(root, 'PDF 阅读器打开失败', () => this.readPdf(b, id), true);
          return;
        }
        clear(root);
        const wrap = el('div', 'bkk-pdf-wrap');
        const tools = el('div', 'bkk-pdf-tools');
        const name = el('span', 'bkk-pdf-name', '《' + bookName(b) + '》');
        const link = el('a', 'bkk-link', '在新窗口打开 ↗');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        tools.append(btn('← 返回书库', backShelf), name, link);
        const iframe = el('iframe', 'bkk-pdf-frame');
        iframe.title = '《' + bookName(b) + '》PDF 在线阅读';
        iframe.src = url;
        const foot = el('div', 'bkk-pdf-tools');
        foot.append(el('span', '', 'PDF　/　使用浏览器原生阅读器翻页与缩放'), btn('〔 合卷 〕', () => closeBook(view), 'bkk-red'));
        wrap.append(tools, iframe, foot);
        root.appendChild(wrap);
        const oldProgress = this.prog(id);
        remember(id, Object.assign({}, oldProgress || {}, { opened: true }));
        view.add(() => {
          iframe.removeAttribute('src');
          URL.revokeObjectURL(url);
        });
      });
    }
  };
})();
