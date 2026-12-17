/* 体系刊物模块 v2 —— 刊架模式（2026-12-13 改版）
   #/cards = 刊架 · #/cards/1 = 创刊号 · #/cards/2 = 第二期（导语分析体系全标准）
   单文件自包含：两期刊全文内嵌，数据域零新增，无enc依赖 */
MOD.cards = {
  esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); },

  async route(parts){
    if(parts && parts[0] === '1') return this.issue1();
    if(parts && parts[0] === '2') return this.issue2();
    if(parts && parts[0] === '3') return this.issue3();
    if(parts && parts[0] === '4') return this.issue4();
    if(parts && parts[0] === '5') return this.issue5();
    return this.shelf();
  },

  issue1(){
    showSection('体系<em>刊物</em>', '叙事账本体系刊 · 创刊号 · 体系1.0 · 2026-12-13', (L, V) => {
      L.innerHTML = this.paper1();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },

  issue2(){
    showSection('体系<em>刊物</em>', '体系刊物 · 第二期 · 导语分析体系全标准', (L, V) => {
      L.innerHTML = this.paper2();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },

  issue3(){
    showSection('体系<em>刊物</em>', '体系刊物 · 第三期 · 流量池双锚体系', (L, V) => {
      L.innerHTML = this.paper3();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },


  issue4(){
    showSection('体系<em>刊物</em>', '体系刊物 · 第四期 · 心跳模型论+画面论', (L, V) => {
      L.innerHTML = this.paper4();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },

  issue5(){
    showSection('体系<em>刊物</em>', '体系刊物 · 第五期 · 账务模型v2.3定刊（校勘桌）', (L, V) => {
      L.innerHTML = this.paper5();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },
  paper5(){
    return '<style>' + `
.zn5{
  color-scheme:light;
  --paper:#f7f5ef;
  --sheet:#faf8f1;
  --sheet-mid:#efede4;
  --sheet-low:#eae7dc;
  --ink:#242622;
  --text:#383a34;
  --muted:#77786f;
  --quiet:#85857a;
  --line:#d9d8ce;
  --line-strong:#aaa99d;
  --accent:#b53b2e;
  --accent-soft:#d35a46;
  --wash:#eedbd1;
  --graph:#53574e;
  --construction:#9a9d8f;
  --hatch:#a8a99c;
  --shadow:#8b8c7b;
  --header:rgba(247,245,239,.94);
  --grain:.045;
  --serif:'Songti SC','STSong','Noto Serif CJK SC','Source Han Serif SC','Source Han Serif CN','SimSun','PMingLiU',serif;
  --sans:-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif;
  --mono:'SFMono-Regular',Consolas,'Liberation Mono',monospace;
  --kai:'Kaiti SC','STKaiti','KaiTi','Noto Serif CJK SC',serif;
  --max:1320px;
  --head-h:76px;
  --gutter:clamp(28px,6.1vw,104px);
}
.zn5[data-skin='dark']{
  color-scheme:dark;
  --paper:#1d1e1c;
  --sheet:#343630;
  --sheet-mid:#2d2f2a;
  --sheet-low:#292b26;
  --ink:#ede9dc;
  --text:#d2d0c6;
  --muted:#a09f94;
  --quiet:#96988e;
  --line:#3c3e37;
  --line-strong:#62645a;
  --accent:#ec8270;
  --accent-soft:#ef917c;
  --wash:#52342d;
  --graph:#c3c5b7;
  --construction:#7e8376;
  --hatch:#676b5f;
  --shadow:#111210;
  --header:rgba(29,30,28,.94);
  --grain:.035;
}
.zn5 *{box-sizing:border-box}
.zn5{scroll-behavior:smooth;scroll-padding-top:calc(var(--head-h) + 26px);-webkit-text-size-adjust:100%}
.zn5{margin:0;background:var(--paper);color:var(--text);font-family:var(--serif);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.zn5.is-ready,body.is-ready .masthead,body.is-ready .sheet-surface{transition:background-color .35s,color .35s,fill .35s}
.zn5 ::selection{background:var(--wash);color:var(--ink)}
.zn5 a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;cursor:pointer;border:0;background:none;padding:0}
button,a,summary{-webkit-tap-highlight-color:transparent}
button:focus-visible,a:focus-visible,summary:focus-visible{outline:1.5px solid var(--accent);outline-offset:6px}
.zn5 svg{display:block;max-width:100%;overflow:visible}
.zn5 figure, .zn5 p, .zn5 h1, .zn5 h2, .zn5 h3, .zn5 blockquote{margin:0}
.zn5 .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.zn5 .skip{position:fixed;top:10px;left:10px;transform:translateY(-180%);z-index:200;background:var(--ink);color:var(--paper);padding:12px 20px;font:14px var(--sans)}
.zn5 .skip:focus{transform:none}
.zn5 .grain{position:fixed;inset:0;width:100%;height:100%;z-index:100;pointer-events:none;opacity:var(--grain);mix-blend-mode:multiply;overflow:hidden}
.zn5 [data-skin='dark'] .grain{mix-blend-mode:screen}
.zn5 .wrap{width:min(var(--max),calc(100% - var(--gutter)*2));margin-inline:auto}
.zn5 .mono{font-family:var(--mono);font-variant-numeric:tabular-nums}
.zn5 .red{color:var(--accent)}
.zn5 .eyebrow{font:500 11px/1.5 var(--sans);letter-spacing:.18em}
/* 刊头 */
.zn5 .masthead{position:sticky;top:0;z-index:50;background:var(--header);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
.zn5 .mast-inner{height:var(--head-h);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line-strong);position:relative}
.zn5 .brand, .zn5 .brand-title, .zn5 .appearance, .zn5 .theme-switch, .zn5 .edition, .zn5 .mast-end{display:flex;align-items:center}
.zn5 .brand{gap:24px;color:var(--ink)}
.zn5 .brand-title{gap:12px;font-size:21px;font-weight:700;letter-spacing:.11em;white-space:nowrap}
.zn5 .brand-mark{width:35px;height:35px;flex:none}
.zn5 .edition{gap:10px;border-left:1px solid var(--line-strong);padding-left:24px;font:12px var(--sans);letter-spacing:.17em;color:var(--muted);height:15px}
.zn5 .edition .mono{font-size:10px;letter-spacing:.07em}
.zn5 .appearance{gap:16px}
.zn5 #theme-name{font:11px var(--sans);letter-spacing:.11em;color:var(--muted)}
.zn5 .theme-switch{gap:3px}
.theme-switch button{width:34px;height:36px;display:grid;place-items:center;color:var(--quiet);position:relative;transition:color .2s,transform .2s}
.theme-switch button:hover{color:var(--ink);transform:translateY(-2px)}
.zn5 .theme-switch svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round}
.theme-switch button[aria-pressed='true']{color:var(--accent)}
.theme-switch button:after{content:'';width:3px;height:3px;position:absolute;bottom:0;border-radius:50%;background:currentColor;opacity:0;transform:scale(.4);transition:.2s}
.theme-switch button[aria-pressed='true']:after{opacity:1;transform:scale(1)}
.top-progress{position:absolute;left:0;bottom:-1px;background:var(--accent);height:1px;width:100%;transform:scaleX(0);transform-origin:left;opacity:0}
.zn5 .mobile-nav{display:none}
/* 扉页 */
.zn5 .cover{display:grid;grid-template-columns:48% 52%;align-items:center;position:relative;padding:clamp(46px,4.8vw,80px) 0 clamp(48px,5.1vw,84px);border-bottom:1px solid var(--line-strong)}
.zn5 .cover-copy{padding-left:clamp(16px,3.2vw,52px);position:relative;z-index:2;pointer-events:none}
.zn5 .cover-copy a{pointer-events:auto}
.zn5 .issue{display:flex;align-items:center;gap:16px;margin-bottom:clamp(27px,2.8vw,44px)}
.zn5 .issue-label{font:600 14px/1.5 var(--serif);letter-spacing:.26em;color:var(--accent);display:inline-flex;align-items:center;gap:11px}
.zn5 .issue-label:before{content:'';display:block;width:6px;height:6px;background:var(--accent);transform:rotate(45deg)}
.zn5 .issue-rule{width:35px;height:1px;background:var(--line-strong)}
.zn5 .issue-no{font:11px var(--mono);letter-spacing:.15em;color:var(--muted)}
.zn5 .cover h1{font-size:clamp(64px,7.13vw,105px);line-height:1.16;font-weight:700;letter-spacing:.01em;color:var(--ink);margin-left:-.045em;white-space:nowrap}
.zn5 .cover h1>span{display:block;width:fit-content}
.zn5 .cover h1 .de{font-size:.77em;font-weight:500;margin-left:.07em}
.zn5 .title-last{position:relative;margin-top:.01em}
.zn5 .title-mark{position:absolute;width:102%;height:24%;bottom:-.105em;left:-1%;color:var(--accent);pointer-events:none}
.title-stop{display:inline-block;width:.195em;height:.195em;border:.042em solid var(--accent);border-radius:49% 53% 48% 52%;margin-left:.12em;vertical-align:.08em;transform:rotate(-12deg)}
.zn5 .cover-deck{font-size:clamp(15px,1.3vw,19px);line-height:2;letter-spacing:.07em;margin-top:clamp(34px,3.2vw,49px);color:var(--text)}
.zn5 .cover-foot{display:flex;align-items:center;gap:24px;margin-top:clamp(32px,3.2vw,48px);font:12px var(--sans);white-space:nowrap}
.zn5 .begin{display:inline-flex;align-items:center;gap:13px;color:var(--accent);font-weight:500;letter-spacing:.14em;min-height:36px}
.zn5 .begin svg{width:14px;height:25px;transition:transform .3s}
.zn5 .begin:hover svg{transform:translateY(5px)}
.zn5 .read-meta{display:flex;align-items:center;gap:11px;color:var(--muted);font-size:11px;letter-spacing:.07em}
.zn5 .read-meta:before{content:'';height:12px;width:1px;background:var(--line-strong);margin-right:9px}
.zn5 .read-meta i{height:2px;width:2px;border-radius:50%;background:var(--quiet)}
.zn5 .cover-art{position:relative;align-self:center;margin:0 -1.5% 0 -3%}
.zn5 .cover-art>svg{width:100%;height:auto;overflow:visible}
.zn5 .plate-caption{display:flex;justify-content:center;gap:15px;align-items:center;color:var(--quiet);font:10px/1.5 var(--sans);letter-spacing:.17em;margin-top:-5px}
.zn5 .plate-caption .mono{font-size:10px;letter-spacing:.1em}
.zn5 .plate-caption:before, .zn5 .plate-caption:after{content:'';height:1px;width:20px;background:var(--line)}
.zn5 .technical{stroke:var(--construction);stroke-width:.85;fill:none}
.zn5 .draft-stroke{stroke:var(--graph);fill:none;stroke-width:1.1}
.zn5 .pencil{stroke:var(--accent);fill:none;stroke-linecap:round;stroke-linejoin:round}
.zn5 .art-type{fill:var(--ink);font-family:var(--serif)}
.zn5 .art-mono{fill:var(--muted);font-family:var(--mono);letter-spacing:1px}
.zn5 .floating-leaf{transition:transform .45s cubic-bezier(.22,.8,.35,1)}
.zn5 .plate-link{cursor:pointer}
.zn5 .plate-link .leader{stroke:var(--construction);transition:stroke .25s}
.zn5 .plate-link .leaf-label{fill:var(--ink);transition:fill .25s}
.zn5 .plate-link:hover .floating-leaf, .zn5 .plate-link:focus-visible .floating-leaf{transform:translateY(-7px)}
.zn5 .plate-link:hover .leader, .zn5 .plate-link:focus-visible .leader{stroke:var(--accent)}
.zn5 .plate-link:hover .leaf-label, .zn5 .plate-link:focus-visible .leaf-label{fill:var(--accent)}
.zn5 .plate-link:focus-visible{outline:none}
.zn5 .plate-link:focus-visible .leaf-label{text-decoration:underline}
.zn5 .cover-index{position:absolute;left:0;bottom:-6px;height:11px;width:1px;background:var(--line-strong)}
.zn5 .cover-index:last-child{left:auto;right:0}
/* 版心与页边 */
.zn5 .reading{display:grid;grid-template-columns:minmax(145px,17%) minmax(0,1fr);gap:clamp(40px,5.2vw,82px);align-items:start;padding-top:clamp(64px,6.4vw,102px)}
.zn5 .contents{position:sticky;top:calc(var(--head-h) + 54px);font-family:var(--sans);padding-left:clamp(0px,1.3vw,20px);align-self:start}
.zn5 .contents-title{display:flex;align-items:center;gap:14px;font-size:11px;letter-spacing:.25em;color:var(--muted);margin-bottom:25px;font-weight:500}
.zn5 .contents-title .mono{font-size:9px;letter-spacing:.09em;color:var(--quiet)}
.toc-links{display:flex;flex-direction:column;gap:0;position:relative}
.toc-links a{display:flex;align-items:baseline;gap:15px;position:relative;font-size:13px;letter-spacing:.11em;color:var(--muted);padding:11px 0;transition:color .2s,transform .25s;white-space:nowrap}
.toc-links a:before{content:'';position:absolute;width:12px;height:1px;left:-23px;top:50%;background:var(--accent);transform:scaleX(0);transform-origin:right;transition:transform .3s}
.toc-links a:hover{color:var(--ink);transform:translateX(3px)}
.toc-links a[aria-current='location']{color:var(--accent)}
.toc-links a[aria-current='location']:before{transform:scaleX(1)}
.toc-links .mono{font-size:10px;letter-spacing:.02em}
.zn5 .read-progress{max-width:128px;margin-top:45px;padding-top:20px;border-top:1px solid var(--line);color:var(--muted)}
.zn5 .progress-info{display:flex;justify-content:space-between;align-items:center;font-size:10px;letter-spacing:.14em}
.zn5 .progress-info output{font:11px var(--mono);letter-spacing:0;color:var(--accent)}
.zn5 .track{position:relative;height:2px;margin-top:14px;background:var(--line)}
.zn5 .progress-fill{position:absolute;inset:0;background:var(--accent);transform-origin:left;transform:scaleX(0)}
.zn5 .article{min-width:0}
.zn5 .chapter{display:grid;grid-template-columns:minmax(0,1fr) minmax(138px,20%);column-gap:clamp(38px,5.5vw,84px);position:relative;align-items:start}
.zn5 .chapter+.chapter{padding-top:clamp(62px,6vw,92px);margin-top:clamp(68px,7.4vw,115px)}
.zn5 .chapter+.chapter:before{content:'';height:1px;background:var(--line);position:absolute;top:0;left:0;right:0}
.zn5 .chapter+.chapter:after{content:'';position:absolute;left:0;top:-1px;width:23px;height:3px;background:var(--accent)}
.zn5 .chapter-heading{grid-column:1;min-width:0}
.zn5 .chapter-kicker{display:flex;align-items:center;gap:13px;color:var(--accent);font:500 12px var(--sans);letter-spacing:.2em;margin-bottom:20px}
.zn5 .chapter-kicker .mono{font-size:12px;letter-spacing:.02em}
.chapter-kicker .separator{height:1px;width:20px;background:currentColor;opacity:.7}
.zn5 .chapter-kicker .english{color:var(--quiet);letter-spacing:.16em;font-size:10px;margin-left:6px}
.zn5 .chapter h2{font-size:clamp(30px,3.15vw,47px);line-height:1.47;font-weight:600;letter-spacing:.035em;color:var(--ink);text-wrap:balance;margin-left:-.035em}
.zn5 .prose{grid-column:1;min-width:0;margin-top:32px;font-size:clamp(17px,1.37vw,20px);letter-spacing:.043em;line-height:2.13;text-align:justify;overflow-wrap:break-word}
.zn5 .prose>p+p{margin-top:1.18em}
.zn5 .prose strong{font-weight:600;color:var(--ink)}
.zn5 .prose em{font-style:normal;color:var(--accent)}
.zn5 .prose .lead{font-size:1.11em;line-height:2;letter-spacing:.05em;color:var(--ink)}
.zn5 .prose .lead:first-letter{float:left;margin:9px .15em 0 0;font-size:3.22em;font-weight:500;line-height:.92;color:var(--ink)}
.zn5 .margin{grid-column:2;grid-row:2;padding-top:38px;font-family:var(--sans);color:var(--muted);max-width:200px}
.zn5 .note-sign{display:flex;align-items:center;gap:9px;margin-bottom:14px;font-size:11px;letter-spacing:.16em;color:var(--accent)}
.zn5 .note-sign svg{width:18px;height:18px;flex:none}
.zn5 .note-sign .mono{font-size:10px;letter-spacing:.04em}
.zn5 .margin p{font-size:13px;line-height:1.95;letter-spacing:.055em;text-align:left}
.zn5 .margin p+p{margin-top:12px}
.zn5 .margin .marginal-rule{width:28px;height:1px;background:var(--line-strong);margin:20px 0}
.zn5 .margin .hand{font:17px/1.85 var(--kai);letter-spacing:.085em;color:var(--accent);transform:rotate(-2.5deg);transform-origin:left}
.zn5 .source-copy{margin:38px 0;padding:26px 0 28px 30px;border-left:1px solid var(--line-strong);position:relative}
.zn5 .source-copy .draft-label{font:11px var(--sans);letter-spacing:.18em;color:var(--muted);display:flex;align-items:center;gap:14px;margin-bottom:14px}
.zn5 .draft-label .mono{font-size:10px;letter-spacing:.1em}
.zn5 .source-copy p{font-size:1.06em;color:var(--ink);line-height:2.15;text-align:left}
.zn5 .proof-underline{position:relative;display:inline-block;white-space:nowrap;color:var(--ink)}
.zn5 .proof-underline svg{position:absolute;height:12px;width:103%;left:-2%;bottom:1px;color:var(--accent)}
.zn5 .inline-ref{display:inline;color:var(--accent);border-bottom:1px solid transparent;transition:border-color .2s}
.zn5 .inline-ref:hover{border-color:currentColor}
/* 文内图版 */
.zn5 .diagram{margin:45px 0 36px}
.zn5 .diagram-field{position:relative;border-block:1px solid var(--line);padding:24px 0 19px}
.zn5 .diagram-field:before, .zn5 .diagram-field:after{content:'';position:absolute;top:-4px;width:1px;height:7px;background:var(--line-strong)}
.zn5 .diagram-field:before{left:0}.diagram-field:after{right:0}
.zn5 .diagram svg{width:100%;height:auto;overflow:visible}
.zn5 .diagram text{letter-spacing:1px;font-family:var(--serif);fill:var(--ink)}
.zn5 .diagram .sans-text{font-family:var(--sans);fill:var(--muted);font-size:13px;letter-spacing:1.5px}
.zn5 .diagram .number-text{font-family:var(--mono);fill:var(--muted);font-size:11px;letter-spacing:1px}
.zn5 .diagram .accent-text{fill:var(--accent)}
.zn5 .diagram .diagram-rule{fill:none;stroke:var(--line-strong);stroke-width:1.1}
.zn5 .diagram .diagram-accent{fill:none;stroke:var(--accent);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.zn5 .diagram .diagram-dot{fill:var(--accent)}
.zn5 .diagram .outline-dot{fill:var(--paper);stroke:var(--graph);stroke-width:1.4}
.zn5 .diagram figcaption{display:flex;align-items:baseline;gap:15px;margin-top:16px;font:12px/1.8 var(--sans);letter-spacing:.075em;text-align:left;color:var(--muted)}
.zn5 .diagram figcaption b{font:11px var(--mono);color:var(--accent);letter-spacing:.02em;white-space:nowrap}
.zn5 .diagram figcaption b:after{content:'/';margin-left:13px;color:var(--line-strong)}
.zn5 .method{margin-top:34px;display:grid;grid-template-columns:auto 1fr;gap:18px;align-items:baseline;font-size:.95em;color:var(--ink);text-align:left}
.zn5 .method .method-tag{font:500 11px/1.7 var(--sans);color:var(--accent);letter-spacing:.17em;white-space:nowrap;border-bottom:1px solid var(--accent);padding-bottom:2px}
.zn5 .method p{line-height:1.9}
/* 合稿 */
.zn5 .compare{margin-top:42px}
.zn5 .compare-head{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line-strong);padding-bottom:12px;gap:12px}
.zn5 .compare-label{display:flex;gap:12px;align-items:center;color:var(--muted);font:11px var(--sans);letter-spacing:.15em}
.zn5 .compare-label svg{width:18px;height:18px}
.zn5 .compare-options{display:flex;align-items:center;gap:20px;font:13px var(--sans)}
.compare-options button{padding:7px 1px;position:relative;color:var(--muted);letter-spacing:.1em;transition:color .2s}
.compare-options button[aria-pressed='true']{color:var(--accent)}
.compare-options button:after{content:'';position:absolute;bottom:-13px;height:2px;background:var(--accent);left:0;right:0;transform:scaleX(0);transition:transform .25s}
.compare-options button[aria-pressed='true']:after{transform:scaleX(1)}
.compare-options button:hover{color:var(--ink)}
.zn5 .compare-body{display:grid;padding:38px 0 40px;border-bottom:1px solid var(--line)}
.zn5 .compare-text{grid-area:1/1;font-size:1.12em;color:var(--ink);line-height:2.15;letter-spacing:.055em;text-align:left;transition:opacity .3s,transform .3s;align-self:center}
.zn5 .compare-text[aria-hidden='true']{opacity:0;visibility:hidden;transform:translateY(5px);pointer-events:none;user-select:none}
.zn5 .compare-text p+p{margin-top:.56em}
.zn5 .compare-text .proof-underline{color:var(--accent)}
.zn5 .checklist{margin:42px 0 0;padding:0;list-style:none}
.zn5 .checklist li{border-bottom:1px solid var(--line)}
.zn5 .checklist a{display:grid;grid-template-columns:25px 48px 1fr 15px;align-items:baseline;gap:12px;padding:19px 0;color:var(--text);font-size:.9em;line-height:1.8;text-align:left;transition:color .2s}
.zn5 .checklist a:hover{color:var(--accent)}
.zn5 .checklist a .mono{font-size:11px;color:var(--accent);letter-spacing:0}
.zn5 .checklist b{font-weight:600;color:var(--ink)}
.zn5 .checklist svg{width:14px;height:14px;color:var(--quiet);align-self:center;transition:transform .25s,color .25s}
.zn5 .checklist a:hover svg{transform:translate(2px,-3px);color:var(--accent)}
.zn5 .closing{font-size:1.13em;color:var(--ink);line-height:1.95;margin-top:48px;letter-spacing:.075em}
.zn5 .endmark{display:flex;align-items:center;gap:16px;color:var(--muted);font:10px var(--mono);letter-spacing:.22em;margin-top:54px}
.zn5 .endmark:after{content:'';background:var(--line);height:1px;flex:1}
.zn5 .endmark i{width:7px;height:7px;background:var(--accent);transform:rotate(45deg)}
.zn5 .colophon{border-top:1px solid var(--line-strong);margin-top:clamp(88px,10vw,160px);padding:29px 0 42px;display:flex;align-items:center;justify-content:space-between;gap:24px;font:11px var(--sans);color:var(--muted);letter-spacing:.14em}
.zn5 .colophon-title{display:flex;align-items:center;gap:12px}
.zn5 .colophon-title svg{width:27px;height:27px}
.zn5 .footer-meta{font:10px var(--mono);letter-spacing:.13em}
.back-top{display:flex;align-items:center;gap:14px;white-space:nowrap;transition:color .25s}
.back-top:hover{color:var(--accent)}
.back-top svg{width:12px;height:19px;transition:transform .25s}
.back-top:hover svg{transform:translateY(-4px)}
@media(min-width:1580px){.cover{padding-block:85px 94px}.cover-art{margin-right:0}}
@media(max-width:1150px){
  .zn5{--gutter:5vw;--head-h:70px}
  .zn5 .cover-copy{padding-left:2vw}
  .zn5 .cover h1{font-size:7.6vw}
  .zn5 .cover-deck{font-size:15px;letter-spacing:.04em}
  .zn5 .reading{grid-template-columns:144px minmax(0,1fr);gap:38px}
  .zn5 .chapter{grid-template-columns:minmax(0,1fr) 145px;column-gap:38px}
  .zn5 .contents{padding-left:12px}
  .zn5 .margin p{font-size:12px}
  .zn5 .prose{font-size:17px}
}
@media(max-width:970px){
  .zn5 .cover{grid-template-columns:47% 53%;padding-block:54px 58px}
  .zn5 .cover h1{font-size:7.8vw}
  .zn5 .cover-copy{padding-left:1vw}
  .zn5 .cover-deck{font-size:14px}
  .zn5 .cover-foot{gap:16px}
  .zn5 .read-meta{gap:8px;font-size:10px}
  .zn5 .read-meta:before{margin-right:4px}
  .zn5 .issue{margin-bottom:24px}
  .zn5 .cover-art{margin-right:-2%;margin-left:0}
  .zn5 .plate-caption{font-size:9px;gap:10px}
  .zn5 .reading{grid-template-columns:130px minmax(0,1fr);gap:42px}
  .zn5 .chapter{grid-template-columns:minmax(0,1fr)}
  .zn5 .margin{grid-column:1;grid-row:auto;display:grid;grid-template-columns:92px 1fr;column-gap:18px;max-width:none;border-top:1px dotted var(--line-strong);margin-top:32px;padding-top:18px;align-items:baseline}
  .zn5 .margin .note-sign{grid-row:1/4;margin:0}
  .zn5 .margin p{font-size:13px}
  .zn5 .margin .marginal-rule{display:none}
  .zn5 .margin .hand{font-size:15px;transform:none;margin-top:6px}
  .zn5 .chapter h2{font-size:34px}
  .zn5 .prose{font-size:18px}
}
@media(max-width:760px){
  .zn5{--head-h:62px;--gutter:6vw}
  .zn5 .brand{gap:15px}.brand-title{font-size:18px;gap:9px}.brand-mark{width:29px;height:29px}
  .zn5 .edition{padding-left:15px;font-size:11px;gap:6px}
  .zn5 #theme-name{display:none}
  .zn5 .theme-switch{gap:0}.theme-switch button{width:31px;height:34px}
  .zn5 .theme-switch svg{width:16px;height:16px}
  .zn5 .mast-end{gap:13px}
  .top-progress{opacity:1}
  .zn5 .mobile-nav{display:block;position:relative}
  .zn5 .mobile-nav summary{list-style:none;display:flex;align-items:center;gap:8px;cursor:pointer;border-left:1px solid var(--line);padding-left:15px;color:var(--ink);font:12px var(--sans);letter-spacing:.1em}
  .zn5 .mobile-nav summary::-webkit-details-marker{display:none}
  .zn5 .mobile-nav summary svg{width:20px;height:20px}
  .zn5 .mobile-nav[open] summary{color:var(--accent)}
  .zn5 .mobile-panel{position:absolute;right:0;top:calc(100% + 20px);min-width:200px;background:var(--paper);padding:24px 27px 21px 36px;border:1px solid var(--line);box-shadow:0 16px 35px #0000000c}
  .zn5 .mobile-panel .contents-title{margin-bottom:12px;justify-content:space-between}
  .zn5 .mobile-panel output{color:var(--accent)}
  .mobile-panel .toc-links{font-family:var(--sans)}
  .zn5 .cover{grid-template-columns:1fr;gap:28px;padding:54px 0 40px}
  .zn5 .cover-copy{padding-left:4vw}
  .zn5 .cover h1{font-size:clamp(58px,11.6vw,85px);line-height:1.15}
  .zn5 .cover-deck{margin-top:30px;font-size:16px;line-height:1.9;letter-spacing:.06em}
  .zn5 .issue{margin-bottom:25px}
  .zn5 .cover-foot{margin-top:25px;gap:22px}
  .zn5 .read-meta{font-size:11px;gap:10px}
  .zn5 .cover-art{width:94%;max-width:530px;margin:0 auto}
  .zn5 .plate-caption{margin-top:0;font-size:10px}
  .zn5 .contents{display:none}
  .zn5 .reading{display:block;padding-top:64px}
  .zn5 .article{max-width:600px;margin:auto}
  .zn5 .chapter+.chapter{margin-top:70px;padding-top:58px}
  .zn5 .chapter h2{font-size:clamp(29px,5.3vw,38px)}
  .zn5 .prose{font-size:17px;line-height:2.1;margin-top:26px}
  .zn5 .chapter-kicker{margin-bottom:15px}
  .zn5 .source-copy{margin-block:30px}
  .zn5 .diagram{margin:35px 0 30px}
  .zn5 .diagram-field{padding:20px 0 15px}
  .zn5 .footer-meta{display:none}
}
@media(max-width:480px){
  .zn5{--gutter:6.3vw;--head-h:59px}
  .zn5 .edition{display:none}
  .zn5 .brand-title{font-size:17px;letter-spacing:.08em}
  .zn5 .mast-end{gap:9px}.mobile-nav summary{padding-left:12px}
  .zn5 .mobile-nav summary span{display:none}
  .theme-switch button{width:30px}
  .zn5 .cover{padding-top:43px;gap:23px}
  .zn5 .cover-copy{padding-left:2.3vw}
  .zn5 .cover h1{font-size:13.25vw}
  .zn5 .issue-label{font-size:13px}
  .zn5 .issue-no{font-size:10px}
  .zn5 .cover-deck{font-size:14px;letter-spacing:.045em;margin-top:28px}
  .zn5 .cover-foot{margin-top:21px;gap:14px}
  .zn5 .read-meta{font-size:10px;gap:8px}
  .zn5 .begin{gap:9px;font-size:12px}
  .zn5 .begin svg{height:22px}
  .zn5 .cover-art{width:104%;margin-left:-2%}
  .zn5 .plate-caption{font-size:9px;gap:9px}
  .zn5 .reading{padding-top:50px}
  .zn5 .chapter-kicker{font-size:11px;gap:11px}
  .zn5 .chapter-kicker .english{font-size:9px}
  .zn5 .chapter h2{font-size:7.35vw;letter-spacing:.01em}
  .zn5 .prose{font-size:17px;letter-spacing:.025em;line-height:2.05}
  .zn5 .prose .lead{font-size:1.04em}
  .zn5 .source-copy{padding:18px 0 20px 18px}
  .zn5 .source-copy p{font-size:1em}
  .zn5 .margin{grid-template-columns:77px 1fr;gap:7px 14px;margin-top:28px}
  .zn5 .margin .note-sign{gap:5px;font-size:10px}
  .zn5 .margin .note-sign svg{width:15px;height:15px}
  .zn5 .margin .hand{font-size:14px}
  .zn5 .margin p{font-size:12px}
  .zn5 .method{gap:13px;font-size:.93em}
  .zn5 .diagram figcaption{font-size:11px;gap:10px}
  .zn5 .diagram figcaption b{font-size:10px}
  .zn5 .diagram figcaption b:after{margin-left:9px}
  .zn5 .diagram-field{padding:18px 0 15px}
  .zn5 .compare-body{padding-block:28px}
  .zn5 .compare-text{font-size:1.03em}
  .zn5 .compare-options{gap:15px}
  .zn5 .checklist a{grid-template-columns:20px 35px 1fr 12px;gap:9px;font-size:.87em}
  .zn5 .closing{font-size:1.03em}
  .zn5 .colophon{font-size:10px;letter-spacing:.07em;gap:12px;padding-bottom:29px}
  .zn5 .colophon-title{gap:8px}
  .zn5 .colophon-title svg{width:22px;height:22px}
}
@media(prefers-reduced-motion:reduce){
  .zn5 *, .zn5 *:before, .zn5 *:after{transition:none!important;animation:none!important;scroll-behavior:auto!important}
}
@media print{
  .zn5,:root[data-skin='dark']{--paper:#fff;--sheet:#fff;--sheet-mid:#f6f6f3;--sheet-low:#eee;--ink:#111;--text:#222;--muted:#555;--quiet:#666;--line:#ccc;--line-strong:#888;--accent:#a22f24;--graph:#333;--construction:#888;--hatch:#aaa;--shadow:#999;--gutter:0;--head-h:50px;color-scheme:light}
  @page{margin:20mm}
  .grain,.contents,.appearance,.mobile-nav,.cover-foot,.top-progress,.back-top,.compare-options{display:none!important}
  .zn5 .masthead{position:static;background:none}
  .zn5 .cover{grid-template-columns:48% 52%;break-after:page;min-height:215mm}
  .zn5 .cover h1{font-size:48pt}
  .zn5 .reading{display:block;padding-top:0}
  .zn5 .chapter{display:block;break-before:page}.chapter:first-child{break-before:auto}
  .zn5 .chapter+.chapter{padding-top:20px;margin-top:0}
  .zn5 .margin{display:block;max-width:none;padding-top:15px;font-size:10pt}
  .zn5 .margin .hand{transform:none}.marginal-rule{display:none}
  .zn5 .prose{font-size:12pt;line-height:1.9}
  .zn5 .diagram, .zn5 .source-copy, .zn5 .method, .zn5 .margin, .zn5 .compare{break-inside:avoid}
  .zn5 .diagram svg{max-height:60mm}
  .zn5 .chapter h2{font-size:25pt}
  .zn5 .compare-text[aria-hidden='true']{display:none}
  .zn5 .colophon{margin-top:40px}
}

.zn5 .chapter-body h3.article{margin:34px 0 12px;font:700 16px/1.5 var(--serif);color:var(--ink);padding-top:16px;border-top:1px solid var(--line)}
.zn5 .chapter-body h3.article:first-child{margin-top:0;border-top:none;padding-top:0}
.zn5 .chapter-body h3.article .art-no{color:var(--accent);font-size:13px;margin-right:12px;letter-spacing:.04em}
.zn5 .chapter-body p{margin:0 0 14px;line-height:2.0;font-size:15px;text-align:justify}
.zn5 .chapter-body p.clause{padding-left:2.2em;text-indent:-2.2em}
` + '</style><div class="zn5-wrap">' + `<header class='masthead'>
  <div class='wrap mast-inner'>
    <a class='brand' href='javascript:void(0)' onclick="var t=document.getElementById('top');if(t)t.scrollIntoView()" aria-label='体系定刊，返回扉页'>
      <span class='brand-title'><svg class='brand-mark' aria-hidden='true'><use href='javascript:void(0)' onclick="var t=document.getElementById('book-mark');if(t)t.scrollIntoView()"/></svg>体系定刊</span>
      <span class='edition'><span class='mono'>02</span>体系刊物</span>
    </a>
    <div class='mast-end'>
      
      </div>
      <details class='mobile-nav'>
        <summary aria-label='展开本期目录'><svg viewBox='0 0 24 24' aria-hidden='true' fill='none' stroke='currentColor' stroke-width='1.5'><path d='M3 5h18M3 12h18M3 19h12'/></svg><span>目录</span></summary>
        <nav class='mobile-panel' aria-label='本期目录'>
          <div class='contents-title'>本期目录 <output class='mono progress-value'>00%</output></div>
          <div class='toc-links'>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch1');if(t)t.scrollIntoView()"><span class='mono'>01</span>第一章　总则</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch2');if(t)t.scrollIntoView()"><span class='mono'>02</span>第二章　核心定义</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch3');if(t)t.scrollIntoView()"><span class='mono'>03</span>第三章　闭合与状态</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch4');if(t)t.scrollIntoView()"><span class='mono'>04</span>第四章　结构位词典与计拍</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch5');if(t)t.scrollIntoView()"><span class='mono'>05</span>第五章　边界判定程序</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch6');if(t)t.scrollIntoView()"><span class='mono'>06</span>第六章　完整模型清单</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch7');if(t)t.scrollIntoView()"><span class='mono'>07</span>第七章　概述、历史材料与统计</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch8');if(t)t.scrollIntoView()"><span class='mono'>08</span>第八章　前置位</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch9');if(t)t.scrollIntoView()"><span class='mono'>09</span>第九章　双账本与入账单</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch10');if(t)t.scrollIntoView()"><span class='mono'>10</span>第十章　条件与期限履行状态轴</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch11');if(t)t.scrollIntoView()"><span class='mono'>11</span>第十一章　人设行为标注</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch12');if(t)t.scrollIntoView()"><span class='mono'>12</span>第十二章　正式切分操作步骤</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch13');if(t)t.scrollIntoView()"><span class='mono'>13</span>第十三章　标准输出格式</a></div>
        </nav>
      </details>
    </div>
    <div class='top-progress' aria-hidden='true'></div>
  </div>
</header>
<main class='wrap'>
  <section class='cover' aria-labelledby='cover-title'>
    <div class='cover-copy'>
      <div class='issue'><span class='issue-label'>创刊号</span><span class='issue-rule'></span><span class='issue-no'>VOL. 01</span></div>
      <h1 id='cover-title'><span>账务模型<span class='de'>体系</span></span><span class='title-last'>定刊<span class='title-stop' aria-hidden='true'></span>
        <svg class='title-mark' viewBox='0 0 330 28' preserveAspectRatio='none' aria-hidden='true'>
          <path d='M3 17C75 9 179 5 272 9c23 1 40 2 53 4C247 8 97 11 4 19Z' fill='currentColor' opacity='.94'/>
          <path d='M14 22C78 13 179 11 240 14' fill='none' stroke='currentColor' stroke-width='1.1' stroke-linecap='round' opacity='.8'/>
        </svg>
      </span></h1>
      <p class='cover-deck'>把一篇文章拆开，在立意、结构与语言之间，<br>找到真正需要改动的那一层。</p>
      <div class='cover-foot'>
        <a href='javascript:void(0)' onclick="var t=document.getElementById('preface');if(t)t.scrollIntoView()" class='begin'>开始阅读<svg viewBox='0 0 14 26' fill='none' aria-hidden='true'><path d='M7 1v23m-5-6 5 6 5-6' stroke='currentColor' stroke-width='1.3' stroke-linecap='round' stroke-linejoin='round'/></svg></a>
        <div class='read-meta'><span>约 5 分钟</span><i></i><span>图解 3 幅</span></div>
      </div>
    </div>
    <figure class='cover-art'>
      <svg viewBox='0 0 620 548' xmlns='http://www.w3.org/2000/svg' role='group' aria-labelledby='plate-title plate-desc'>
        <title id='plate-title'>写作的三层体系分解图</title>
        <desc id='plate-desc'>三张悬浮的稿纸自下而上分别代表立意、结构和语言。点击各层可以前往对应章节。</desc>
        <defs>
          <pattern id='engrave' width='5' height='5' patternUnits='userSpaceOnUse' patternTransform='rotate(32)'><path d='M0 0V5' stroke='var(--hatch)' stroke-width='.85'/></pattern>
          <pattern id='narrow-hatch' width='3.5' height='3.5' patternUnits='userSpaceOnUse' patternTransform='rotate(28)'><path d='M0 0V3.5' stroke='var(--graph)' stroke-width='.65'/></pattern>
          <pattern id='grid-paper' width='16' height='16' patternUnits='userSpaceOnUse'><path d='M16 0H0V16' fill='none' stroke='var(--construction)' stroke-width='.45' opacity='.65'/></pattern>
          <pattern id='dot-field' width='8' height='8' patternUnits='userSpaceOnUse'><circle cx='1' cy='1' r='.64' fill='var(--construction)'/></pattern>
          <symbol id='register' viewBox='-7 -7 14 14'><path d='M-6 0H6M0-6V6' class='technical'/><circle r='2.1' class='technical'/></symbol>
          <g id='page-edge'>
            <path d='M32 136 352 242 514 136v5L352 247 32 141Z' fill='var(--sheet-low)' stroke='var(--graph)' stroke-width='.9'/>
            <path d='M32 138.5 352 244.5 514 138.5M352 242v5' fill='none' stroke='var(--graph)' stroke-width='.55'/>
          </g>
          <g id='registration-corners' fill='none' stroke='var(--construction)' stroke-width='1.1'>
            <path d='M12 23V12h11m274 0h11v11M12 185v11h11m274 0h11v-11'/>
          </g>
          <g id='copy-lines' stroke='var(--graph)' fill='none' stroke-linecap='round'>
            <path d='M0 0h31m5 0h26m6 0h19m5 0h36m7 0h27m6 0h39m5 0h35' stroke-width='1.8'/>
            <path d='M0 11h13m5 0h36m7 0h17m6 0h36m6 0h21m6 0h36m7 0h20m7 0h19' stroke-width='1.5'/>
            <path d='M0 22h36m6 0h18m5 0h34m5 0h14m6 0h43m6 0h18m5 0h29' stroke-width='1.5'/>
          </g>
        </defs>
        <!-- 制图基线 -->
        <g opacity='.7' aria-hidden='true'>
          <path class='technical' stroke-dasharray='3 6' d='M194 18V293M32 124V407M352 230V516M514 124V405'/>
          <path class='technical' d='M23 132 195 20l328 108M21 402l331 111 175-113' stroke-dasharray='2 5'/>
          <use href='javascript:void(0)' onclick="var t=document.getElementById('register');if(t)t.scrollIntoView()" x='187' y='13' width='14' height='14'/>
          <use href='javascript:void(0)' onclick="var t=document.getElementById('register');if(t)t.scrollIntoView()" x='17' y='125' width='14' height='14'/>
          <use href='javascript:void(0)' onclick="var t=document.getElementById('register');if(t)t.scrollIntoView()" x='345' y='507' width='14' height='14'/>
          <use href='javascript:void(0)' onclick="var t=document.getElementById('register');if(t)t.scrollIntoView()" x='518' y='122' width='14' height='14'/>
          <use href='javascript:void(0)' onclick="var t=document.getElementById('register');if(t)t.scrollIntoView()" x='15' y='395' width='14' height='14'/>
          <path class='technical' d='M14 148v109m0 19v108m-4-236h8m-8 109h8m-8 19h8m-8 108h8'/>
        </g>
        <!-- 第三张稿纸的投影 -->
        <path d='M40 411 356 518 521 411 198 303Z' fill='var(--shadow)' opacity='.08'/>
        <path d='M38 409 355 515 520 408 197 303Z' fill='url(#engrave)' opacity='.55'/>
        <!-- 立意层 -->
        <a class='plate-link' href='javascript:void(0)' onclick="var t=document.getElementById('intent');if(t)t.scrollIntoView()" aria-label='前往第一层：立意'>
          <g transform='translate(0 260)'>
            <g class='floating-leaf'>
              <use href='javascript:void(0)' onclick="var t=document.getElementById('page-edge');if(t)t.scrollIntoView()"/>
              <g transform='matrix(1 .33 -.78 .51 194 30)'>
                <rect class='sheet-surface' width='320' height='208' fill='var(--sheet-low)' stroke='var(--graph)' stroke-width='1.45'/>
                <rect x='12' y='12' width='296' height='184' fill='url(#dot-field)' opacity='.75'/>
                <use href='javascript:void(0)' onclick="var t=document.getElementById('registration-corners');if(t)t.scrollIntoView()"/>
                <g transform='translate(160 104)' fill='none'>
                  <circle r='83' stroke='var(--construction)' stroke-width='1'/>
                  <circle r='70' stroke='var(--graph)' stroke-width='1.1'/>
                  <circle r='53' stroke='var(--construction)' stroke-width='.9' stroke-dasharray='3 4'/>
                  <circle r='35' stroke='var(--graph)' stroke-width='1.1'/>
                  <circle r='13' stroke='var(--accent)' stroke-width='1.6'/>
                  <path d='M-118 0H118M0-94V94M-61-61 61 61M-61 61 61-61' stroke='var(--construction)' stroke-width='.8'/>
                  <path d='M-83 0a83 83 0 0 0 83 83M0 70a70 70 0 0 0 70-70' stroke='var(--graph)' stroke-width='2.1'/>
                  <path d='M-35 0A35 35 0 1 0 35 0M0 35v45' stroke='var(--accent)' stroke-width='1.5'/>
                  <circle r='5' fill='var(--accent)'/>
                  <circle cx='0' cy='70' r='3.7' fill='var(--sheet-low)' stroke='var(--accent)' stroke-width='1.5'/>
                  <path d='M-94 0h16M78 0h16M0 78v15' stroke='var(--graph)' stroke-width='1.5'/>
                </g>
                <path d='M23 170h41m-41 6h27m-27 6h35M264 165h31m-31 6h23m-23 6h31' stroke='var(--construction)' stroke-width='1' fill='none'/>
              </g>
            </g>
            <path class='leader' d='M432 173 474 190H526' fill='none' stroke-width='.9'/>
            <circle cx='432' cy='173' r='3.4' fill='var(--accent)'/>
            <text x='539' y='178' fill='var(--accent)' font-family='var(--mono)' font-size='12' letter-spacing='1.5'>01</text>
            <text x='538' y='202' class='leaf-label' font-family='var(--serif)' font-size='21' letter-spacing='4'>立意</text>
          </g>
        </a>
        <!-- 结构层 -->
        <a class='plate-link' href='javascript:void(0)' onclick="var t=document.getElementById('structure');if(t)t.scrollIntoView()" aria-label='前往第二层：结构'>
          <g transform='translate(0 130)'>
            <g class='floating-leaf'>
              <use href='javascript:void(0)' onclick="var t=document.getElementById('page-edge');if(t)t.scrollIntoView()"/>
              <g transform='matrix(1 .33 -.78 .51 194 30)'>
                <rect class='sheet-surface' width='320' height='208' fill='var(--sheet-mid)' stroke='var(--graph)' stroke-width='1.45'/>
                <rect x='12' y='12' width='296' height='184' fill='url(#grid-paper)'/>
                <use href='javascript:void(0)' onclick="var t=document.getElementById('registration-corners');if(t)t.scrollIntoView()"/>
                <g stroke='var(--graph)' stroke-width='1' fill='none'>
                  <rect x='34' y='32' width='252' height='144'/>
                  <path d='M34 62h252M34 118h252M108 62v114m90-114v114'/>
                  <rect x='45' y='74' width='52' height='33' fill='url(#narrow-hatch)'/>
                  <rect x='119' y='74' width='68' height='33'/>
                  <rect x='209' y='74' width='66' height='33' fill='url(#engrave)'/>
                  <rect x='45' y='130' width='52' height='34'/>
                  <rect x='119' y='130' width='68' height='34' fill='url(#narrow-hatch)'/>
                  <rect x='209' y='130' width='66' height='34'/>
                  <path d='M48 43h58m-58 8h33m95-8h96m-70 8h70M54 139h32m-32 7h23m-23 7h28m136-14h48m-48 7h37m-37 7h43'/>
                </g>
                <g class='pencil' stroke-width='2.1'>
                  <path d='M72 115c9 54 50 71 86 71s67-13 79-60M229 131l9-8 3 11'/>
                  <path d='M108 115h89' stroke-dasharray='4 5'/>
                </g>
                <circle cx='72' cy='115' r='4.1' fill='var(--accent)'/>
                <circle cx='158' cy='186' r='4.1' fill='var(--accent)'/>
              </g>
            </g>
            <path class='leader' d='M432 173 474 190H526' fill='none' stroke-width='.9'/>
            <circle cx='432' cy='173' r='3.4' fill='var(--accent)'/>
            <text x='539' y='178' fill='var(--accent)' font-family='var(--mono)' font-size='12' letter-spacing='1.5'>02</text>
            <text x='538' y='202' class='leaf-label' font-family='var(--serif)' font-size='21' letter-spacing='4'>结构</text>
          </g>
        </a>
        <!-- 语言层 -->
        <a class='plate-link' href='javascript:void(0)' onclick="var t=document.getElementById('language');if(t)t.scrollIntoView()" aria-label='前往第三层：语言'>
          <g class='floating-leaf'>
            <use href='javascript:void(0)' onclick="var t=document.getElementById('page-edge');if(t)t.scrollIntoView()"/>
            <g transform='matrix(1 .33 -.78 .51 194 30)'>
              <rect class='sheet-surface' width='320' height='208' fill='var(--sheet)' stroke='var(--graph)' stroke-width='1.5'/>
              <use href='javascript:void(0)' onclick="var t=document.getElementById('registration-corners');if(t)t.scrollIntoView()"/>
              <path d='M30 17v174M289 17v174M15 40h290M15 185h290' fill='none' stroke='var(--construction)' stroke-width='.75'/>
              <text x='40' y='30' class='art-mono' font-size='9.5'>MS. 001</text>
              <text x='279' y='30' class='art-mono' text-anchor='end' font-size='9.5'>01 / 01</text>
              <text x='41' y='69' class='art-type' font-size='18' letter-spacing='.7'>车开了，父亲也走了起来。</text>
              <use href='javascript:void(0)' onclick="var t=document.getElementById('copy-lines');if(t)t.scrollIntoView()" transform='translate(41 87) scale(.96 1)'/>
              <use href='javascript:void(0)' onclick="var t=document.getElementById('copy-lines');if(t)t.scrollIntoView()" transform='translate(41 128) scale(.96 1)'/>
              <path d='M41 165h29m5 0h39m7 0h24m7 0h29' stroke='var(--graph)' stroke-width='1.5' stroke-linecap='round'/>
              <g class='pencil'>
                <path d='M110 78c-17-2-17-16-5-24 7-5 23-5 29 2 8 10 1 24-14 25-11 1-22-4-22-11' stroke-width='2.3'/>
                <path d='M133 52c23-9 37-18 43-36m-6 5 6-7 3 8' stroke-width='1.6'/>
                <path d='M49 102c35 6 74-3 109 0m-38 9 7-8 7 8' stroke-width='2.4'/>
                <path d='M179 127c3-8 26-11 50-5 12 3 15 8 3 12-13 5-44 3-51-2-7-6 3-11 17-12' stroke-width='1.8'/>
                <path d='M237 131c28 2 42-5 45-15 4-11-12-12-14-3-3 13 21 27 37 16' stroke-width='1.9'/>
                <path d='M42 171c42 3 87-2 134 0M55 175c31 1 63-2 91-1' stroke-width='1.7'/>
              </g>
              <g fill='var(--accent)' font-family='var(--kai)' font-size='14' transform='rotate(-8 188 21)'><text x='185' y='25'>断句</text></g>
              <path d='M245 165q7 6 13 14l18-34' fill='none' stroke='var(--accent)' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/>
            </g>
          </g>
          <path class='leader' d='M432 173 474 190H526' fill='none' stroke-width='.9'/>
          <circle cx='432' cy='173' r='3.4' fill='var(--accent)'/>
          <text x='539' y='178' fill='var(--accent)' font-family='var(--mono)' font-size='12' letter-spacing='1.5'>03</text>
          <text x='538' y='202' class='leaf-label' font-family='var(--serif)' font-size='21' letter-spacing='4'>语言</text>
        </a>
        <g aria-hidden='true' class='technical' opacity='.8'>
          <path d='M194 20v10M514 127v9M32 128v8M352 507v7'/>
          <path d='M352 247v30m0 100v30m0 100v7' stroke-dasharray='2 4'/>
        </g>
      </svg>
      <figcaption class='plate-caption'><span class='mono'>PLATE 00</span>写作的三层剖面</figcaption>
    </figure>
    <i class='cover-index' aria-hidden='true'></i><i class='cover-index' aria-hidden='true'></i>
  </section>
  <div class='reading'>
    <aside class='contents'>
      <nav aria-label='正文目录'>
        <h2 class='contents-title'>本期目录 <span class='mono'>INDEX</span></h2>
        <div class='toc-links'>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch1');if(t)t.scrollIntoView()"><span class='mono'>01</span>第一章　总则</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch2');if(t)t.scrollIntoView()"><span class='mono'>02</span>第二章　核心定义</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch3');if(t)t.scrollIntoView()"><span class='mono'>03</span>第三章　闭合与状态</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch4');if(t)t.scrollIntoView()"><span class='mono'>04</span>第四章　结构位词典与计拍</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch5');if(t)t.scrollIntoView()"><span class='mono'>05</span>第五章　边界判定程序</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch6');if(t)t.scrollIntoView()"><span class='mono'>06</span>第六章　完整模型清单</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch7');if(t)t.scrollIntoView()"><span class='mono'>07</span>第七章　概述、历史材料与统计</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch8');if(t)t.scrollIntoView()"><span class='mono'>08</span>第八章　前置位</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch9');if(t)t.scrollIntoView()"><span class='mono'>09</span>第九章　双账本与入账单</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch10');if(t)t.scrollIntoView()"><span class='mono'>10</span>第十章　条件与期限履行状态轴</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch11');if(t)t.scrollIntoView()"><span class='mono'>11</span>第十一章　人设行为标注</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch12');if(t)t.scrollIntoView()"><span class='mono'>12</span>第十二章　正式切分操作步骤</a>
          <a href='javascript:void(0)' onclick="var t=document.getElementById('ch13');if(t)t.scrollIntoView()"><span class='mono'>13</span>第十三章　标准输出格式</a></div>
      </nav>
      
        <div class='track' role='progressbar' aria-label='正文阅读进度' aria-valuemin='0' aria-valuemax='100' aria-valuenow='0'><span class='progress-fill'></span></div>
      </div>
    </aside>
    <article class='article' aria-label='写作方法的三层体系'>
      <section class='chapter' id='ch1' aria-labelledby='ch1-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>01</span>
<h2 id='ch1-title'>第一章　总则</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第1条</span>适用范围</h3>
<p>切分小说中具有定向处置关系的交锋，分方记录账务变化。环境、转场、状态、心理及事件因果仅在实际参与交锋时纳入对抗结构。</p>
<h3 class='article'><span class='mono art-no'>第2条</span>体系层级</h3>
<p class='clause'>（一）前置层：时机、基线、代价。</p>
<p class='clause'>（二）原子回合层：出招—处理—接招。</p>
<p class='clause'>（三）复合关系层：嵌套、分权、串联、并应、转向及跨回合关系。</p>
<p class='clause'>（四）入账层：认知、利益、可见性、实际结果及履行情况。</p>
<p class='clause'>（五）非对抗辅助层：非定向交锋的叙事因果。</p>
<p>人设独立标注。</p>
<h3 class='article'><span class='mono art-no'>第3条</span>结构与账务分立</h3>
<p>原子结构依回合键及实际结构位序列判定，复合关系依事件及回合间可确认的关系判定，入账依各方实际变化判定。</p>
<p>记账效果不决定模型类别及拍数，不得据整体效果倒推处理位。</p>
<p>回合闭合、承诺履行、账务结清分别判定，互不自动推出。</p>
<h3 class='article'><span class='mono art-no'>第4条</span>结构事件</h3>
<p>结构事件是独立承担结构职能的最小命题或行动。</p>
<p>一段可含多事件，一事件可跨段。</p>
<p>事件ID＝行号＋分句编号。</p>
<p>不得拆分不可独立成立的命题凑拍。</p>
<p>一动作一事件，一回合一确定序列。</p>
<p>同一命题或解释功能在同回合不重复计拍。</p>
<p>共享事件分回合注明职能。</p>
<p>按事件与待答事项的关系切分，回合行号区间可重叠。</p>
</div></section>
<section class='chapter' id='ch2' aria-labelledby='ch2-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>02</span>
<h2 id='ch2-title'>第二章　核心定义</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第5条</span>出招X</h3>
<p>行动者以定向言行向另一方建立可处置事项，须同时具备：可识别的发起者、可识别的答位承担者、具体待答事项、至少两种产生不同关系后果的处置方式。</p>
<p>事实争议、行动选择、利益冲突、归责争议均可成项，不要求恶意、对抗自觉或信息差。</p>
<h3 class='article'><span class='mono art-no'>第6条</span>待答事项Q</h3>
<p>要求答位处理的具体问题、选择、要求或关系立场。统一登记：谁，要求谁，对什么事项作出何种性质的处置？</p>
<p>实施独立处置测试：一项可单独接受、拒绝或完成而另一项仍未答，则拆分；否则合并。一X可开多Q。</p>
<h3 class='article'><span class='mono art-no'>第7条</span>答位承担者B</h3>
<p>直接被询问、要求、归责、施加行为者，或文本明确赋予独立决定权者。</p>
<p>旁观反应不自动取得答位；</p>
<p>获授权代答者可履行原答位；</p>
<p>未经授权的第三方反击不替代原答位。</p>
<h3 class='article'><span class='mono art-no'>第8条</span>原子回合</h3>
<p>一次发起、一个独立Q、一个独立B构成最小对抗单元。</p>
<p>回合键＝发起事件ID＋待答事项ID＋答位ID。</p>
<h3 class='article'><span class='mono art-no'>第9条</span>有效接招R</h3>
<p>文本可确认B已完成对Q的处置，分为：</p>
<p class='clause'>（一）正面回答：答案明确，不论真假。</p>
<p class='clause'>（二）接受执行：同意要求或直接照办。</p>
<p class='clause'>（三）拒绝阻止：明确拒绝、反驳或阻止原行为。</p>
<p class='clause'>（四）反问反击：以反问或反击完成原项处置。</p>
<p class='clause'>（五）转移回避：原项明确、主体正确，B自主占据本次应答机会并替换原议题，文本支持其构成替代性处置。</p>
<p class='clause'>（六）明确搁置：明确决定暂不处理或延后处理。</p>
<p class='clause'>（七）行动性表态：行动足以确定对原项的立场。</p>
<p>单纯情绪、身体反射、私下猜测及无明确处置意义的沉默不独立构成R。Q要求作决定且叙述确认决定完成，可认R，不推定对方知情。</p>
</div></section>
<section class='chapter' id='ch3' aria-labelledby='ch3-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>03</span>
<h2 id='ch3-title'>第三章　闭合与状态</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第10条</span>闭合原则</h3>
<p>针对本次Q出现首个完整有效R，原子回合立即闭合，不以要求满足、双方一致、信息补齐或完全公开、利益冲突消失为条件。</p>
<h3 class='article'><span class='mono art-no'>第11条</span>回合状态</h3>
<p>仅设五种状态：</p>
<p class='clause'>（一）开启：X成立，尚无有效R。</p>
<p class='clause'>（二）悬置：Q未获处置，应答中断或暂离。</p>
<p class='clause'>（三）恢复：悬置Q重新进入应答进程。</p>
<p class='clause'>（四）闭合：出现首个完整有效R。</p>
<p class='clause'>（五）终止未答：Q被明确撤回或原B永久失去处置可能。</p>
<h3 class='article'><span class='mono art-no'>第12条</span>状态转换</h3>
<p class='clause'>（一）主动回避、明确延期、决定暂不回答均构成R，闭合。</p>
<p class='clause'>（二）外力导致来不及回答，悬置，不补R。</p>
<p class='clause'>（三）悬置事项恢复，沿用原回合ID。</p>
<p class='clause'>（四）未闭合时原发起者恢复原要求，符合续招条件记U。</p>
<p class='clause'>（五）闭合后重提，另建发起事件ID及回合ID。</p>
<p class='clause'>（六）篇章或作品结束不自动闭合，未答事项保留实际状态。</p>
<p class='clause'>（七）信息未补齐不等于Q未获处置。</p>
</div></section>
<section class='chapter' id='ch4' aria-labelledby='ch4-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>04</span>
<h2 id='ch4-title'>第四章　结构位词典与计拍</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第13条</span>原子计拍位</h3>
<p>X出招位：建立Q。</p>
<p>F感慨位：对本次X形成独立即时评价或情绪判断。</p>
<p>C对照位：调用既有基线解释当下。</p>
<p>D暗账揭示位：向读者揭示与随后对外回应存在实质遮蔽关系的真实信息或立场。</p>
<p>I识意位：明确识别发起者未直说的意图，且后续R针对该意图。</p>
<p>Z指称消歧位：受招方在X成立后、有效R完成前，依据文本信息确定或修正发起言行中存在歧义、指向未明或已被误认的具体指称，独立解释随后对原Q的处置。</p>
<p>V拟答位：受招方已形成但未按原方案实施的具体候选答复或应答安排。</p>
<p>U续招位：原Q未闭合，原发起者在中断或新增依据后恢复同一Q。</p>
<p>R接招位：完成对本次Q的有效处置。</p>
<h3 class='article'><span class='mono art-no'>第14条</span>V位成立与计拍</h3>
<p>V须同时满足：</p>
<p class='clause'>（一）当前Q已成立，受招方尚未完成有效接招。</p>
<p class='clause'>（二）有可观察的文本证据确认已形成具有具体处置内容的候选答复或方案。</p>
<p class='clause'>（三）原方案尚未作为正式答复给出，亦未构成有效处置。</p>
<p class='clause'>（四）文本确认原方案随后被放弃、替换或实质改变。</p>
<p class='clause'>（五）删除候选内容会损失独有解释信息，且同回合其他成分不能补足。</p>
<p>成立计一拍。</p>
<p>同一候选答复重复试拟不重复计拍。</p>
<p>原样实施的方案、单纯应答意愿、模糊犹豫、停顿、空白、多个未经选定的可能方案及由后答倒推的拟答均不成立V。</p>
<p>原拟决定已完成Q要求的决定，记R，不因后续反悔降为V。改答须有文本依据，原因未明写不得据先后补足。</p>
<p>V可与X、R及其他结构位共现。X→V→R须逐位检验，不预设计入V；不成立则从实际签名删除。</p>
<h3 class='article'><span class='mono art-no'>第14条</span>之一　Z位成立与计拍</h3>
<p>Z须同时满足：</p>
<p class='clause'>（一）当前Q已成立，受招方尚未完成有效接招。</p>
<p class='clause'>（二）发起言行存在具体指称，受招方对其存在歧义、指向未明或误认，且有文本依据。</p>
<p class='clause'>（三）文本确认受招方已确定或修正该指称对应的具体对象。</p>
<p class='clause'>（四）指称确定或修正对随后处置原Q有可确认的解释作用，不仅凭先后推定。</p>
<p class='clause'>（五）删除该命题会损失独有的指称转换信息，且同回合其他成分不能补足。</p>
<p>成立计一拍。同一指称的连续辨认、同义确认及补充说明不重复计拍；多个指称有独立解释功能的，依第17条分别检验。</p>
<p>F处理对X的即时评价或情绪判断，Z处理所指对象的确定或修正，不得相互补设；命题与解释功能独立时分别计拍。</p>
<p>识别所指对象检验Z，识别未明说的意图检验I，调用既有基线解释当下检验C。确定指称不自动构成I，涉及既有知识不自动构成C。</p>
<p>普通语义理解、无歧义指称的直接识别、单纯现场识境、仅向读者提供的指称说明、未经确认的猜测及由后答倒推的指称修正均不成立Z。</p>
<p>指称确认本身已完成Q要求的处置，优先记R，不另计Z。</p>
<p>为确认指称发起独立询问，符合X条件的另建子回合；</p>
<p>子X、R不计入外层拍数，外层Z须有独立处理命题。</p>
<p>Z可与其他结构位组合，按实际事件顺序登记完整签名，不预设其他处理位。</p>
<h3 class='article'><span class='mono art-no'>第15条</span>原子不计拍位及辅助符号</h3>
<p>P前置位：建立时机、基线或代价。</p>
<p>L入账材料：记录交锋结果及各方账务。</p>
<p>S悬置标记：记录未完成应答受到中断。</p>
<p>W第三方反应节点：非独立答位者对交锋作出明确反应，仅复合结构计入。</p>
<p>T触发条件、K决定用于非对抗辅助结构；H表示历史属性，G表示重复事件集合，均非原子计拍位。</p>
<h3 class='article'><span class='mono art-no'>第16条</span>排他判定</h3>
<p class='clause'>（一）优先判X、U、R；已承担其职能的最小事件不因附带性质重复计拍。</p>
<p class='clause'>（二）具体候选答复依第14条检验V；其他独立中间处理命题按D→I→Z→C→F依次检验。</p>
<p class='clause'>（三）不可再拆的命题只取一个主结构位，其余性质记内容标签。</p>
<p class='clause'>（四）判定优先级不改变实际顺序，跨回合职能分别登记。</p>
<h3 class='article'><span class='mono art-no'>第17条</span>计拍单位与重复计拍</h3>
<p>同一符号可承载多个独立计拍单位。符号相同不等于对象相同；同一命题或解释功能不得重复计拍。唯一判定顺序：</p>
<p class='clause'>（一）确定回合边界。</p>
<p class='clause'>（二）按语义功能拆分处理命题，合并同义复述、补述及无新增解释作用的重复表达。</p>
<p class='clause'>（三）逐项删除测试：删除后对应解释信息独立损失，且本回合其他命题不能补足，方可独立计拍。</p>
<p class='clause'>（四）检查与已计命题是否解释功能相同；重复者仅保留能独立通过删除测试的单位。</p>
<p class='clause'>（五）通过者分别计拍，不凭符号或措辞差异增拍。</p>
<p>同功能、同命题的连续解释、举例、修饰及情绪强化不另计拍。</p>
<p>新增独立处理命题，删除即损失独立结构关系的另计拍；</p>
<p>不同独立命题不因同段合并。</p>
<p>独立子回合及W不计入外层原子拍数。</p>
<h3 class='article'><span class='mono art-no'>第18条</span>原子签名</h3>
<p>完整签名：X→〔中间处理位序列〕→R。</p>
<p class='clause'>（一）中间处理位限词典定义的计拍位，逐位须有独立文本依据。</p>
<p class='clause'>（二）按实际顺序排列，顺序或拍数不同即异签；同符号多次成立可加序号。</p>
<p class='clause'>（三）新排列登记完整签名，不强套既有名称。</p>
<p class='clause'>（四）不可删除且词典无法表达的独立功能列词典修订项，不归模糊综合模型。</p>
<p class='clause'>（五）未闭合回合只记已成立结构位及实际状态，不补全签名。</p>
</div></section>
<section class='chapter' id='ch5' aria-labelledby='ch5-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>05</span>
<h2 id='ch5-title'>第五章　边界判定程序</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第19条</span>改答与外力截断</h3>
<p class='clause'>（一）先查他人插话、通信中断、外部事件、时间或程序限制等可观察外力证据。</p>
<p class='clause'>（二）原答因外力未完成，判外力截断，不因后来出现不同内容倒推改答。</p>
<p class='clause'>（三）无外力证据，且文本显示主体主动撤回、修正或放弃原候选答复，以另一方案取代，判改答。</p>
<p class='clause'>（四）截断后恢复发言并主动修正，分别登记截断与改答。</p>
<p>仅有未说完或话题转移不足以判改答；证据不足标记无法判定。</p>
<h3 class='article'><span class='mono art-no'>第20条</span>行动性拒绝与丢弃载体</h3>
<p>先查行为直接对象：</p>
<p class='clause'>（一）拒绝请求、承诺、任务或具体行动，记行动性拒绝。</p>
<p class='clause'>（二）仅丢弃、销毁、关闭或弃置信息载体，未表明拒绝相关行动，记丢弃载体。载体包括物件、文件、设备或媒介。</p>
<p class='clause'>（三）同时明确拒绝相关行动并丢弃载体，分别实施独立删除测试，通过者分别登记。</p>
<p>不得由丢弃载体推定拒绝所载请求；拒绝处理载体不自动等于拒绝相关行动。</p>
<h3 class='article'><span class='mono art-no'>第21条</span>主动改道与原项闭合</h3>
<p>主动改道指受招方在应答中自主改变应答内容、实施方式、交涉对象或处理路径，属行为特征，不设独立结构位。</p>
<p class='clause'>（一）先查原项有无明确答复、决定、处理结果或其他有效处置证据。</p>
<p class='clause'>（二）原项未闭合便主动转向其他问题、方案或话题，判主动改道；为获取信息、确认条件或寻找其他解决方式且原项处理要求仍保留的，不提前闭合。</p>
<p class='clause'>（三）改道本身符合替代性处置条件，记R；同时建立新Q，记R旧／X新。</p>
<p class='clause'>（四）原项已闭合后转向其他事项，记闭合后另起新项，不判原项改道。</p>
<p>主动改道不等于主动回避。单纯中止、停顿或记录缺失不足以证明闭合。各阶段按时间顺序分别登记，不以后行为覆盖前行为。</p>
<h3 class='article'><span class='mono art-no'>第21条</span>之一　多义应答与归属范围</h3>
<p>同一应答可能对应多个Q时，先确定可确认的处置内容，再判归属范围及各回合状态。</p>
<p class='clause'>（一）依第45条第四步优先级逐项核查主体资格、明确指向、处置内容及对应事项，不仅凭行号邻近、发言轮次、话题顺序或对话习惯归属。</p>
<p class='clause'>（二）能排除其他候选事项，仅一个Q形成确定处置关系的，归入该Q。</p>
<p class='clause'>（三）同一不可再拆应答对多个Q分别形成完整有效处置，符合M02全部条件的，登记多项汇答，各回合分别闭合，事件仅登记一次。</p>
<p class='clause'>（四）同一发言含多个独立处置命题，分别对应不同Q的，依第4条拆分事件，分别记R，不认M02。</p>
<p class='clause'>（五）仅部分Q的处置可确认，只闭合已获有效处置者；其余保留可确认状态，覆盖关系单列待核。</p>
<p class='clause'>（六）存在两个以上互斥的可能归属，指向不明且无同时覆盖证据，记归属待核，不得任选归属、登记M02或复制事件使多个回合闭合。</p>
<p class='clause'>（七）应答虽有多种解释，但均足以确认同一Q已获处置，可认闭合；具体答案、处置性质或账务结果不明，分别记待核，不否定已成立的R。</p>
<p class='clause'>（八）归属或含义不明不自动构成转移回避、明确搁置、外力截断或未完成接招，各须相应证据。</p>
<p class='clause'>（九）后文明确揭示原始指向或覆盖范围，可回查原事件并修订关联记录；不得将后续新处置倒认作原事件已完成的处置。</p>
<p>归属待核属证据备注，不增设回合状态。复核仍无法唯一判定，列严格切分未解决项，不推测补全签名。</p>
</div></section>
<section class='chapter' id='ch6' aria-labelledby='ch6-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>06</span>
<h2 id='ch6-title'>第六章　完整模型清单</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第22条</span>A组：原子回合模型</h3>
<p>A01基础出招—反应模型：X→R，2拍，直接处置。</p>
<p>A02对照记账模型：X→C→R，3拍，调用基线后处置。</p>
<p>A03经典记账模型：X→F→C→R，4拍，先评价再对照；F、C分别成立，缺一不得补拍。</p>
<p>A04明暗分答模型：X→D→R，3拍，须有实质遮蔽；心理与对外回应一致不成D。</p>
<p>A05识意接招模型：X→I→R，3拍，文本明示意图识别且R针对该意图，不得推测。</p>
<p>A06续招处置模型：X→U→R，3拍，未闭合事项经中断或新增依据后恢复并处置；同一发言内普通重复强调不成U。</p>
<p>A07其他严格组合签名：X→〔实际中间处理位序列〕→R，按实计拍。</p>
<p>仅收已有结构位形成的其他确定排列，完整登记，不任意增减拍位。</p>
<p>无原文支持的新排列不得登记为已实证发现的具名模型。</p>
<p>A08感慨—解指接招模型：X→F→Z→R，4拍，先对X形成独立即时评价，随后确定或修正具体指称，再处置原项。</p>
<p>F、Z须分别成立并通过删除测试，缺一不得补拍。</p>
<p>其他含Z排列按实际结构位登记完整签名；未形成实证具名模型者按A07处理，不据A08推定其他排列已获实证。</p>
<h3 class='article'><span class='mono art-no'>第23条</span>B组：复合模型</h3>
<p>B01悬答插证模型：原请求→悬置插入子交锋→据果续招→原请求定章。</p>
<p>外层签名X→U→R。</p>
<p>外层Q未获处置，应答悬置，插入独立子交锋，原发起者明确以其结果为恢复原项的依据或筹码，原B完成处置。</p>
<p>复合计四个功能部分，S不增外层拍数。</p>
<p>未调用子交锋结果按普通中断恢复登记。</p>
<p>B02分权处置模型：X甲→R乙（许可权）→R丙（独立决定权）。</p>
<p>一次发起涉及多个独立处置权，各答位分别完成权限内处置。一次发起、两个独立答位、两个原子答项，共享同一发起事件。</p>
<p>B03串联三拍模型：X甲→W丙→R乙〔受W丙影响〕。</p>
<p>W与原B后续处置须有可确认的因果依赖，仅有先后不成立。</p>
<p>B04一招双应模型：X甲→〔R乙∥W丙〕。</p>
<p>原B自行处置，无独立处置权的第三方针对同一X独立介入或反击，两反应无串联因果依赖。</p>
<p>B05第三方转向模型：原交锋触发事件→〔W丙／X′丙→新处置对象〕。</p>
<p>须同时具备：原交锋及触发事件可定位；</p>
<p>转向者为原答项第三方且非履行原答位的授权代答者；</p>
<p>新交锋与触发事件有可确认的依据关系；</p>
<p>处置指向改变；</p>
<p>转向行为独立满足X全部条件。</p>
<p>触发依据可为揭证、陈述、拒绝、现场行为、交锋结果或其他明确信息变化。</p>
<p>新Q可为追责、质询、要求、阻止、请求、重新归责等，不要求攻击性。</p>
<p>揭证—转向追责特型：X甲（揭证）→〔W丙／X′丙→甲（据证追责）〕。转向事件记W旧／X新，新回合另查闭合。</p>
<p>B06一招多支模型：X→〔分支1、分支2……分支n〕。</p>
<p>根节点为一次明确发起。</p>
<p>答位支：有独立处置权者分别建立原子回合；</p>
<p>旁观反应支：无独立答位但实际反应者记W；</p>
<p>转向支：反应建立新Q，另开X。</p>
<p>B07答方插问—借答反击模型：外层X→〔答方X′→子R′〕→外层R〔调用R′〕。</p>
<p>须同时具备：插问时外层Q未闭合；</p>
<p>外层B主动插问并建立独立子回合；</p>
<p>插问未有效处置外层Q；</p>
<p>子回合取得明确有效R；</p>
<p>外层R实际调用子答结果反向处置原Q。</p>
<p>插问已构成有效反问反击，记R旧／X新，不成立B07。</p>
<p>取得子答但未调用而独立回答原项，仅记普通嵌套。</p>
<p>借子答另开反击事项而未处置原项，另建回合，原项保留实际状态。</p>
<p>子回合X、R单独计拍，不进入外层签名；外层依自身实际结构位确定签名。</p>
<h3 class='article'><span class='mono art-no'>第24条</span>第三方反应分级判定</h3>
<p class='clause'>（一）有原事项独立处置权，建立相应原子回合，不记单纯W。</p>
<p class='clause'>（二）无独立处置权但有明确反应，记W。</p>
<p class='clause'>（三）反应独立建立新Q，同时记X新。</p>
<p class='clause'>（四）新Q依据原交锋形成且处置指向改变，记B05。</p>
<p>B05可与B03、B04、B06同时成立，分别注明关系轴。W旧／X新共用一个事件记录，不重复计算发起或第三方反应次数。</p>
<h3 class='article'><span class='mono art-no'>第25条</span>复合关系图</h3>
<p>依次按答位划分原子回合→按未闭合原项识别嵌套及子答结果调用→按W与后续处置的因果依赖区分串联、并支→按新事项及指向变化登记转向→依原文顺序生成唯一复合签名。</p>
<p>不同层级或关系轴可同时成立，同层同轴只允许一个判定。</p>
<p>发起次数、原子回合数、第三方反应数分别统计，不得互代；</p>
<p>复合结构不重复增加原子回合数。</p>
<h3 class='article'><span class='mono art-no'>第26条</span>C组：状态结构</h3>
<p>C01出招—外力截断：X→S。Q成立，接招未完成即被外力截断，非完整原子模型，不补R。</p>
<p>C02中断恢复：未闭合事项→S→恢复原事项。</p>
<p>沿用原回合ID；</p>
<p>无明确续招只记恢复关系，有则加U；</p>
<p>调用子交锋结果为筹码且符合条件记B01。</p>
<p>拒绝性接招统一记R，不归状态结构。</p>
<h3 class='article'><span class='mono art-no'>第27条</span>D组：非对抗辅助结构</h3>
<p>D01触发决定结构：T→K。</p>
<p>T为外部事件、环境变化或他人状态变化，K为由此作出的决定。</p>
<p>T满足定向出招条件且K构成对应处置，优先记X→R，不重复记D01。</p>
<p>实施K向他人建立新Q，实施事件可作下一回合X。</p>
<p>D02伤害现实材料：无独立签名，按与目标回合的实际关系归类，不按伤害程度判定。</p>
<p>已完成交锋的结果记L；</p>
<p>后续选择的代价条件记P3；</p>
<p>触发决定的外部条件记T；</p>
<p>正在实施的定向行为记X。</p>
<h3 class='article'><span class='mono art-no'>第27条</span>之一　现场识境材料</h3>
<p>现场识境材料指人物通过观察、感知或辨认，确认自身所处空间、现场布局、在场对象、环境状态及其他现实处境的叙事材料。</p>
<p>现场识境本身不设独立原子计拍位，依实际功能登记：</p>
<p class='clause'>（一）仅交代场景、定位人物、补充环境信息或恢复现实处境认识，记普通叙事，不计拍。</p>
<p class='clause'>（二）位于目标X前且通过第34条测试，记P1、P2或P3，不计拍。</p>
<p class='clause'>（三）环境事实实际触发决定且符合D01，记T→K，不计入原子拍数。</p>
<p class='clause'>（四）位于X与R之间，仅补充现场信息而未独立承担词典处理职能，不计拍。</p>
<p class='clause'>（五）涉及发起言行的指称确定或修正，依第14条之一检验Z；涉及基线调用、隐蔽意图识别或其他处理职能，依相应词典条件检验，不仅凭认知措辞判位。</p>
<p class='clause'>（六）认知变化属交锋造成的账务变化，可记L，不增加原子拍数。</p>
<p>同一材料兼具不同层级职能，分别注明关联对象，不重复计拍。前置资格须参照已确定的目标X，不仅凭出现顺序认定P。</p>
<h3 class='article'><span class='mono art-no'>第28条</span>M组：跨回合关系</h3>
<p>M01接招后镜像对照关系：当前R→历史交锋H〔位置互换、处置映照〕。</p>
<p>须同时具备：当前回合已有有效R；</p>
<p>历史交锋参与者及基本处置关系可识别；</p>
<p>两次交锋发起者与答位位置互换；</p>
<p>处置方式有可确认的复现、功能对应或反向映照；</p>
<p>文本明确建立对照而非研究者自行发现相似性。</p>
<p>不要求Q或措辞完全相同。接招后对照不得倒插为当前回合C。</p>
<p>M02多项汇答关系：〔Q₁∥Q₂……∥Qₙ〕→共享R，n≥2。</p>
<p>须同时具备：已独立建立至少两个原子回合；</p>
<p>共享R前各回合均未闭合；</p>
<p>接招主体对各答项均有有效处置资格；</p>
<p>同一不可再拆事件分别满足各项有效R条件；</p>
<p>文本可确认覆盖范围。</p>
<p>可跨同一X所开多Q或不同X形成的回合。共享事件在各回合分别履行一次R，事件表仅留一条记录，不合并回合，不复制事件。</p>
</div></section>
<section class='chapter' id='ch7' aria-labelledby='ch7-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>07</span>
<h2 id='ch7-title'>第七章　概述、历史材料与统计</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第29条</span>概述与转述登记</h3>
<p>概述是对一次或多次事件的压缩表达，不等于重复性或结构不完整。按被报告事件及实际可还原程度登记，注明材料形态与来源。</p>
<p class='clause'>（一）仅登记明确报告的行为、答复或事件，不补发言顺序、具体措辞、停顿、拟答及心理状态。</p>
<p class='clause'>（二）明确转述的行为可登记为被报告事件，不把概述动作另算一次原事件。当前转述独立承担结构职能，另登当前事件。</p>
<p class='clause'>（三）直接引语按能支持的范围登记，间接转述不得视为逐字原话。</p>
<p class='clause'>（四）多处概述先核对来源及事件，确认重复则合并，不重复计拍；无法确认是否相同，记待核，不推定合并或拆分。</p>
<p class='clause'>（五）保留材料层级：直接文本／明确转述／概述摘要／无法确认。区分直接证据、转述事实与推断；仅符合条件者计拍，证据不足标记材料不足，不推测补足删除测试。</p>
<h3 class='article'><span class='mono art-no'>第30条</span>历史交锋H</h3>
<p>实际发生早于当前叙事交锋，通过回忆、追述、转述或后置揭示进入当前文本的定向交锋，标记H。</p>
<p>H不改变回合键、模型签名，不计拍。</p>
<p>历史材料未提供接招信息，不等于一直未获处置，不据此延续为当前开启或悬置事项。</p>
<p>闭合状态仅记材料支持的范围；</p>
<p>无法判定完整状态，在证据备注记未写或待核，不增设状态。</p>
<p>历史交锋的结构身份与当前引用职能分别记录。同一历史交锋被不同人物多次回忆或转述，不重复计算。</p>
<h3 class='article'><span class='mono art-no'>第31条</span>重复事件集合G</h3>
<p>概述性命题集中叙述多个具有共同性质的历史行为，材料不足以分别恢复每次独立事件时，建立G集合，保存重复事实，不据此认定每次行为均构成独立X。</p>
<h3 class='article'><span class='mono art-no'>第31条</span>之一　跨批事件同一性与合并</h3>
<p>分批、分章、分场景切分不改变事件身份、回合身份、历史属性及集合覆盖关系。</p>
<p>每批新增材料须与既有事件表、历史交锋记录、重复事件集合及未闭合事项清单核对。</p>
<p class='clause'>（一）按实际发生事实核查参与者、行为对象、具体事项、时间、场景、结果及文本回指，不仅凭措辞、参与者、行为类型或账务效果相似认定同一事件。</p>
<p class='clause'>（二）文本明确回指或证据足以唯一确认同一次发生事实，合并身份，沿用既有事件ID，保留后续位置、来源、材料形态及新增证据，不重复统计。</p>
<p class='clause'>（三）不同批次补足同一事件信息，更新既有事件及回合记录，保留原证据、修订依据及前后判定，不另建重复回合。</p>
<p class='clause'>（四）同一事件被回忆、转述、评价或引用，分别保留各次提及及来源。当前提及独立承担X、U、R、W或其他结构职能，另登当前事件，不增加原事件发生次数。</p>
<p class='clause'>（五）同类行为在不同时间再次实施，或原回合闭合后重新发起同一事项，分别建立事件ID；符合原子回合条件的分别建立回合ID。未闭合原项的恢复及续招依第12条处理。</p>
<p class='clause'>（六）既有G成员后续独立展开，确认属于该集合，建立成员事件记录并关联原G，分别登记集合明示次数及已独立还原成员次数，不重复累加。</p>
<p class='clause'>（七）跨批G完全重合，合并集合身份；部分重合，登记已确认交集及各自独有范围；重合范围不明，记覆盖关系待核，不擅自增减。</p>
<p class='clause'>（八）无法确认同一发生或独立发生，保留材料位置及候选关联，记事件同一性待核，不凭批次差异推定独立，不凭内容相似推定相同。</p>
<p class='clause'>（九）来源叙述有差异但身份确定，合并身份并保留差异，不因冲突拆分事件，不拼接未经确认的完整经过。身份不明依前项处理。</p>
<p class='clause'>（十）合并时同步核对关联回合、共享事件、复合关系、入账单及履行项。同一事实不重复计拍、闭合、入账或建立履行项；不同时间实际发生的认知变化、履行变化及当前交锋职能分别保留。</p>
<h3 class='article'><span class='mono art-no'>第32条</span>统计纪律</h3>
<p>不同统计单位不得直接相加。</p>
<p>集合明示次数与已独立还原成员次数分别登记，不重复累加。</p>
<p>展开事件是否属于既有集合无法确认，记覆盖关系待核，不擅自合并或累加。</p>
<p>统计模型频率及人物行为偏好须说明分母。</p>
<p>不可独立还原的集合频次不得混入可独立还原的原子模型频率统计。</p>
<p>无法还原不等于未发生，无法统计为确定实例不等于次数为零。</p>
<p>跨批统计以完成同一性核对的独立事件、原子回合或相应统计实体为单位，不以材料出现次数或批次记录条数代替实际发生次数。</p>
<p>已确认重复者只统计一次；</p>
<p>同一性或覆盖关系待核者单列，注明统计影响范围，不作确定新增实例累加。</p>
<p>已独立确认的实例不得因后续待核材料而删除。</p>
</div></section>
<section class='chapter' id='ch8' aria-labelledby='ch8-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>08</span>
<h2 id='ch8-title'>第八章　前置位</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第33条</span>前置关系</h3>
<p>〔可选前置位P〕→〔原子或复合结构〕→〔入账单L〕。</p>
<p>P不计拍，不要求每回合具备或紧邻X。</p>
<h3 class='article'><span class='mono art-no'>第34条</span>前置删除测试</h3>
<p>先定目标X，仅查X前且未建立本回合Q的材料：</p>
<p>P1时机型：删除仅损失此时可出招的时机解释。</p>
<p>P2基线型：删除仅损失原有预期及反差解释。</p>
<p>P3代价型：删除仅损失后续选择可能造成的损失解释。</p>
<p>无相关解释损失，记普通叙事。</p>
<h3 class='article'><span class='mono art-no'>第35条</span>跨回合前置</h3>
<p>上回合R或结果材料可兼下回合P。反驳不自动归为下回合P；自身建立新Q时优先记新X。独立子交锋不得降为P。</p>
</div></section>
<section class='chapter' id='ch9' aria-labelledby='ch9-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>09</span>
<h2 id='ch9-title'>第九章　双账本与入账单</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第36条</span>入账原则</h3>
<p>只记交锋造成的实际变化及有文本依据的信息。</p>
<p>双方分账，多方加列；</p>
<p>事实、认知、意图、利益、可见性分记。</p>
<p>允许简写，不依人设或推测补全心理链。</p>
<p>L不计拍。</p>
<p>入账单可关联多个原子回合、历史事件、G及后置事实揭示，分别注明变化来源。</p>
<p>R后揭示的既有事实可补充历史事实账、改变当前认知账，不倒插为已闭合回合的中间处理位。</p>
<h3 class='article'><span class='mono art-no'>第37条</span>标准入账单</h3>
<p>按参与者逐方填写：</p>
<p class='clause'>（一）本次实际行为。</p>
<p class='clause'>（二）已掌握的信息。</p>
<p class='clause'>（三）已确认的真实意图。</p>
<p class='clause'>（四）本次希望实现的结果。</p>
<p class='clause'>（五）实际取得或失去的东西。</p>
<p class='clause'>（六）对对方意图的理解。</p>
<p class='clause'>（七）对方能够看到的部分。</p>
<p class='clause'>（八）尚未解决的事项。</p>
<p class='clause'>（九）文本依据。</p>
<h3 class='article'><span class='mono art-no'>第38条</span>证据等级</h3>
<p>逐项标记：</p>
<p>明写：原文直接提供。</p>
<p>行为可证：行为足以确定处置，不额外推定心理动机。</p>
<p>未写：已查相应原文，文本未提供，不等于没有。</p>
<p>待核：缺少所需原文，不能确定全文是否写出，不等于未写。</p>
<p>材料来源层级与证据等级分别登记。</p>
<h3 class='article'><span class='mono art-no'>第39条</span>账务形态</h3>
<p>按认知、利益两维判定：</p>
<p>均不对齐：误解与利益冲突并存。</p>
<p>仅认知对齐：听懂但不接受。</p>
<p>仅利益对齐：目标相容但信息错位。</p>
<p>均对齐：本项冲突可能解决。</p>
<p>任一维证据不足记未知，不强归四格。</p>
<h3 class='article'><span class='mono art-no'>第40条</span>可见性</h3>
<p>分方向登记甲对乙、乙对甲、读者对各方的信息掌握程度，不得互代。</p>
<p>D重点记录读者与对手间的信息遮蔽；</p>
<p>I重点记录隐蔽意图被识别的变化。</p>
</div></section>
<section class='chapter' id='ch10' aria-labelledby='ch10-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>10</span>
<h2 id='ch10-title'>第十章　条件与期限履行状态轴</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第41条</span>履行项</h3>
<p>交锋中已明确形成、需要特定参与者在当前或后续实施的具体承诺、执行事项或约定行为，建立独立履行项ID，关联来源事件及回合。</p>
<p>一个R可形成多个能独立完成的履行项，多个回合可共同涉及同一履行项。重复催促同一承诺不自动新建履行项。</p>
<h3 class='article'><span class='mono art-no'>第42条</span>履行变更</h3>
<p>履行事项变更、解除或替代，单独登记变更事件及生效依据，保留原状态记录，不覆盖历史账务。</p>
<p>明确搁置构成有效R，不自动改变既有履行期限。</p>
<h3 class='article'><span class='mono art-no'>第43条</span>履行判定</h3>
<p>有效R解决Q是否获处置，履行状态解决承诺或执行事项是否实际完成，分别判定。</p>
<p>逾期未履行须同时确认：履行条件已满足、约定期限已届满、履行事项仍有效、届期时未完成相应履行。</p>
<p>仅有承诺而无后续实施证据，不认定已履行；仅因后文未再提及，不认定未履行。</p>
</div></section>
<section class='chapter' id='ch11' aria-labelledby='ch11-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>11</span>
<h2 id='ch11-title'>第十一章　人设行为标注</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第44条</span>独立标注</h3>
<p>人设属独立内容及行为选择轴，可影响模型频率，不改变结构事实。不得依据善恶判类或依据人设补位。</p>
<p>结构确定后，将行为标签挂靠于X、R或账务结果。全书统计后判断人物长期偏好的出招、接招及账务模式。</p>
</div></section>
<section class='chapter' id='ch12' aria-labelledby='ch12-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>12</span>
<h2 id='ch12-title'>第十二章　正式切分操作步骤</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第45条</span>依次执行以下十一步。</h3>
<p>第一步　建立事件表</p>
<p>按最小独立命题或行动划分事件，标记材料来源、历史属性及集合关系。</p>
<p>字段：事件ID｜行号及分句编号｜主体｜行为或命题。</p>
<p>分批切分先核对既有事件索引及跨批关联记录。</p>
<p>新增记录区分首次登记、既有事件补证、重复提及、独立再发生及同一性待核，依第31条之一处理。</p>
<p>第二步　筛选X</p>
<p>逐项核查发起者、答位、待处理事项及不同处置的关系后果。不符合出招条件者先归非对抗叙事。</p>
<p>第三步　建立Q表</p>
<p>实施独立处置测试，确定独立答位，按回合键建立回合ID。</p>
<p>持续维护未闭合事项清单，允许跨段、跨场景、跨章保留。</p>
<p>历史材料不得无据延续。</p>
<p>字段：回合ID｜发起事件ID｜待答事项ID｜答位ID｜事项内容｜当前状态。</p>
<p>第四步　寻找有效R</p>
<p>按以下优先级确定归属：</p>
<p class='clause'>（一）明确点名、引用或指向的原项。</p>
<p class='clause'>（二）文本明确说明恢复、回答或处置的事项。</p>
<p class='clause'>（三）与当前应答机会唯一对应的未闭合事项。</p>
<p>同一事件明确共答多项，分别连接对应回合，事件仅保留一次，检查M02。</p>
<p>存在多个可能归属、应答内容多义或覆盖范围不明，依第21条之一处理。</p>
<p>应答归属、处置是否完成及具体账务含义分别判定，不得互代。</p>
<p>第五步　判定状态</p>
<p>首个完整有效处置、主动回避或明确延期记闭合；</p>
<p>外力截断记悬置；</p>
<p>明确撤回或原B永久失去处置可能记终止未答；</p>
<p>悬置事项重入应答记恢复。</p>
<p>依第五章核查改答与截断、拒绝与载体、改道与闭合及多义应答归属。</p>
<p>第六步　检查一话两用与续招</p>
<p>完成旧项处置后检查是否同时建立新项，成立记R旧／X新。未闭合且符合续招条件记U，不另开回合；闭合后重提另开回合。</p>
<p>第七步　识别中间处理位</p>
<p>复核概述、转述及历史材料的可还原范围→确定X、U、R归属→排除独立子回合及W→检验V及D、I、Z、C、F的排他归属→执行重复计拍五步判定→按实际顺序排列计拍位→生成唯一原子签名，匹配具名模型或登记完整新签名。</p>
<p>未闭合不补全。</p>
<p>第八步　建立复合关系图</p>
<p>检查未闭合外层与独立子交锋、子交锋结果调用、多个独立答位、第三方反应及其对后续处置的因果影响、转向或其他新发起；</p>
<p>核查答方插问、镜像对照及多项汇答。</p>
<p>依第24、25条生成复合签名并分类统计。</p>
<p>第九步　回查P</p>
<p>以已确定的X为参照，对此前材料实施删除测试，登记P1、P2、P3或普通叙事。</p>
<p>第十步　填写入账单与行为标签</p>
<p>分方记录实际行为及文本事实→登记认知、意图、利益、实际结果→分方向登记可见性→判断认知与利益对齐关系→标记证据等级及变化来源→登记履行项及状态→挂靠人物行为标签。</p>
<p>第十一步　严格性复核</p>
<p>逐回合检查：</p>
<p class='clause'>（一）有无缺少Q的伪X。</p>
<p class='clause'>（二）有无将信息未补齐误判为回合未闭合。</p>
<p class='clause'>（三）有无将外力截断误判为拒答或主动改答。</p>
<p class='clause'>（四）有无重复计拍同一命题或遗漏同符号独立命题。</p>
<p class='clause'>（五）有无遗漏跨回合共享动作。</p>
<p class='clause'>（六）有无将独立子交锋误判为P。</p>
<p class='clause'>（七）有无同构实例使用不同模型名称。</p>
<p class='clause'>（八）有无补造原文未提供的账务内容。</p>
<p class='clause'>（九）有无误判V、Z、现场识境、载体处置、主动改道、原项闭合及多义应答归属。</p>
<p class='clause'>（十）有无历史事件、集合成员、共享事件、跨批记录或复合关系重复统计。</p>
<p class='clause'>（十一）有无混同回合闭合、承诺履行与账务结清，或将后置事实倒插计拍。</p>
<p>全部通过方可形成正式记录；无法唯一判定者单列待核或未解决项。</p>
</div></section>
<section class='chapter' id='ch13' aria-labelledby='ch13-title'>
<header class='chapter-head'>
<span class='chapter-no mono'>13</span>
<h2 id='ch13-title'>第十三章　标准输出格式</h2>
</header>
<div class='chapter-body' style='grid-column:1;min-width:0'>
<h3 class='article'><span class='mono art-no'>第46条</span>标准切分表</h3>
<p>每个原子回合独立登记一行，字段顺序如下：</p>
<p>回合ID｜事件行号｜发起者→答位｜待答事项｜前置位｜结构签名｜模型｜闭合状态｜复合关系｜入账单｜证据备注</p>
<h3 class='article'><span class='mono art-no'>第47条</span>关联记录</h3>
<p>事件表、Q表、复合关系图、入账单、履行项记录、历史交锋记录、重复事件集合及统计记录以相应ID关联。</p>
<p>材料层级、历史属性、集合覆盖关系、变更依据及不确定事项在关联记录或证据备注中注明。</p>
<p>跨批事件关联记录字段：既有事件ID｜新增材料行号｜材料来源｜同一性判定｜判定依据｜关联回合或集合ID｜新增信息｜统计处理｜待核事项。</p>
<p>同一事件的多个材料位置共同指向同一事件身份；</p>
<p>当前提及另具结构职能的，另列当前事件ID。</p>
<p>跨批关联记录不独立增加事件发生次数。</p>
<h3 class='article'><span class='mono art-no'>第48条</span>记录要求</h3>
<p class='clause'>（一）共享事件引用同一事件ID，分别标明职能。</p>
<p class='clause'>（二）结构签名须与实际计拍序列一致。</p>
<p class='clause'>（三）状态结构不得冒充完整原子模型。</p>
<p class='clause'>（四）复合关系须可追溯至具体事件及关联回合ID。</p>
<p class='clause'>（五）回合ID、待答事项、闭合状态、复合关系不得省略；证据不足不得虚填状态。</p>
<p class='clause'>（六）无证据支持的内容按证据规则登记，不得推测补全。</p>
<p class='clause'>（七）各类统计分别注明单位、范围及分母，不以集合频次、复合关系数或事件记录数代替原子回合数。</p>
</div></section>
      </article>
  </div>
</main>` + '</div>';
  },

  paper4(){
    const G = 'var(--gold)', DIM = 'var(--tx3)';
    const h2 = (t) => '<div style="margin:26px 0 10px;font-size:16px;color:var(--paper);font-weight:600;letter-spacing:1px;border-left:3px solid ' + G + ';padding-left:10px">' + t + '</div>';
    const p = (t) => '<div style="font-size:12.5px;line-height:2.1;color:var(--dim);margin:6px 0">' + t + '</div>';
    const li = (t) => '<div style="font-size:12.5px;line-height:2;color:var(--dim);margin:4px 0;padding-left:14px;position:relative"><span style="position:absolute;left:0;color:' + G + '">·</span>' + t + '</div>';
    const tb = (head, rows) => '<div style="border:1px solid rgba(var(--gold-rgb,201,169,97),.2);border-radius:8px;overflow:hidden;margin:10px 0"><table style="width:100%;border-collapse:collapse;font-size:12px;color:var(--dim)"><tr style="background:rgba(var(--gold-rgb,201,169,97),.08)">' + head.map((x) => '<td style="padding:7px 10px;color:' + G + '">' + x + '</td>').join('') + '</tr>' + rows.map((r) => '<tr style="border-top:1px solid rgba(var(--gold-rgb,201,169,97),.1)">' + r.map((c, i) => '<td style="padding:7px 10px;' + (i === 0 ? 'color:var(--paper)' : '') + '">' + c + '</td>').join('') + '</tr>').join('') + '</table></div>';
    return '<div style="max-width:720px;margin:0 auto;padding:6px 2px 30px">'
      + '<div style="text-align:center;padding:16px 0 8px"><div style="font-size:11px;letter-spacing:5px;color:' + DIM + '">体 系 刊 物 · 第 四 期</div>'
      + '<div style="font-size:22px;color:' + G + ';letter-spacing:3px;margin:10px 0">心跳模型论 + 画面论</div>'
      + '<div style="font-size:12px;color:' + DIM + '">底色/模型二分 · 出招接招 · 契合链 · 混装 · 画面解耦 · 严格拆v2 · 三级词库 · 爱意离港41单元</div></div>'

      + h2('总纲')
      + p('<b style="color:var(--paper)">底色是底色，模型是模型。</b>底色＝构建人物行动的内在逻辑（方方面面，条目多——解释“他为什么这样”；遇到什么招用什么接属于底色层）；模型＝不断重复的行为习惯（条目少——记录“他这样走了几步”，如压力模型＝伤害→感慨→回忆→行动）。')
      + p('<b style="color:' + G + '">单元与叙事模型同边界；接招的人是主导的。</b>谁出招不限——可能是任何人物，也可能是世界（巧合与外部事件：镯子碎、医生到、警察路过）；出招→接招＝一个完整模型＝一个单元。衔接律：上一个模型的结尾常是下一个模型的开始（她的祝福＝单元1接招收尾＝单元2出招开场）。')

      + h2('一、心跳模型论六条')
      + li('<b style="color:var(--paper)">单元=叙事模型同边界</b>：出招→接招＝一个完整模型＝一个单元；接招者主导，出招者不限（人物/世界/巧合）。')
      + li('<b style="color:var(--paper)">衔接律与观众</b>：上一模型的结尾常是下一模型的开始（你的后半段接我的前半段）；围观者的反应入格（旁人好笑=压力的一部分）；被截断的接招=下一单元的张力来源。')
      + li('<b style="color:var(--paper)">内部分类</b>：模型不止压力一种——已立压力/希望/日常三类。压力=遭受压力时的反应（女主的压力来自男主的伤害，男主的压力来自女配的需求）；希望=看到出路的反应（触发→行动加速）；日常=非冲突走位（端粥问冷暖——日常里见排序，排序里见伤害）。')
      + li('<b style="color:var(--paper)">契合链</b>：她的反应是他的输入，他的反应又是她的输入。已验最硬一条：<b style="color:' + G + '">她的超预期顺从=他的恼怒触发器</b>——他期待哭闹挽留（旧模型验证九年），她给平静顺从，他的模型读不懂，只能恼怒。卡点后整条链反向转。')
      + li('<b style="color:var(--paper)">混装论</b>：主模型之下可局部借用别的模型。规律：首次伤害走全套，重复伤害走捷径——验证在第一波做完，账验过的场景跳过感慨回忆（触决式混装）。边界：只动表层路径，不动底层逻辑。')
      + li('<b style="color:var(--paper)">画面解耦</b>：画面不归属模型，归属由触发条件定。同一画面换模型走=新剧情，不用新素材。')

      + h2('二、契合链实证（爱意离港）')
      + tb(['她的反应', '他的对应反应', '验次'], [
        ['超出预期顺从（180度鞠躬道满三遍歉）', '恼怒：“装这副恶心至极的可怜样给谁看”', '一验·单元3'],
        ['超出预期顺从（"抽吧，抽完就让我离开"）', '冷怒+想逼问"闹够没有"', '二验·单元4'],
        ['平静祝福（"祝你孩子平平安安"）', '赏赐式给台阶："我的孩子就是你的孩子"', '单元1'],
        ['疏远（"我自己来"/"你不认识"）', '怔住→恼怒："给你点颜色开染坊"', '单元5'],
        ['不接电话不回短信', '烦躁+反复点开信箱"学会摆谱拿乔了"', '单元10'],
        ['朋友圈祝福评论', '立刻打电话（她不接）', '单元6']])

      + h2('三、画面解耦实证（一只平安镯·四种模型走过）')
      + tb(['模型', '触发', '画面用法'], [
        ['压力转移', '女配做噩梦', '要镯——"你开个价"'],
        ['赏赐框架', '她交出镯子（顺从达标）', '"我的孩子就是你的孩子"'],
        ['惩罚升级', '镯子碎了（她背锅）', '拖跪玉石碎片上道歉'],
        ['诀别祝福（她的模型）', '她决定走', '"祝你肚子里的孩子，平平安安"']])
      + p('画面与模型解耦的建库推论：画面库按实物/场景收，矩阵式挂模型——写文时先定模型再挑画面，同一画面换模型走就是新剧情。')

      + h2('四、严格拆七格口径')
      + p('单元边界=<b style="color:' + G + '">张力输入→释放落点</b>（张力输入=新伤害/新信息/新压力进场；释放落点=这一波张力被接住的位置）。导语不拆，正文从第一章起。每单元必齐：')
      + li('①行区间（原文可回查）②边界 ③原文全铺零省略')
      + li('④模型分析（本单元走了什么模型+谁主导+路径四槽标注）⑤底色（男主/女主/女配/其他各人的行为逻辑条·白话·只写逻辑不评作用）⑥观众（有围观时入格）')
      + li('⑦热点画面（导语热词逻辑：画面+热在哪）')
      + p('条目三态：已有条目（引用名）／新条目（当场立定义）／混装（标借了谁+为什么）。')

      + h2('五、三级标准词库')
      + p('<b style="color:var(--paper)">一级·模型名</b>（思考层）：男主系——压力转移/惩罚升级/赏赐框架/撒娇误读/日常关怀/压力源反转/否认/降级清算/赎罪自虐/竞争失措/终局乞求；女主系——伤害感慨回忆行动/超预期顺从/希望/诀别祝福/暗线撤离/清账仪式/新生/触决式混装；女配系——娇弱触发/挑衅试探/暴力孤注。')
      + p('<b style="color:var(--paper)">二级·路径判定</b>（落格层）：完整走/缺感慨/缺回忆/触决式/契合验次/功能拍/主导交接。')
      + p('<b style="color:var(--paper)">三级·画面热标</b>（入库层）：遗物亲情物/金钱羞辱/性暴力前科/实物扣押/座位政治/信物易主/公开处刑/身体付账。')

      + h2('六、实拆成果')
      + p('《爱意离港》全书576行拆为<b style="color:' + G + '">41单元</b>，全部入库拆文库（站内02卡）。底色条目100+条、模型41个单元全落主导、契合链6对、热点画面40+条——每条挂原文行号可回查。')
      + '<div style="text-align:center;padding:18px 0;font-size:11px;color:var(--tx3);letter-spacing:2px">— 第四期完 · 标准随拆随立 · 新条目跑书验证后入库 —</div></div>';
  },

  shelf(){
    showSection('体系<em>刊物</em>', '刊架 · 五期 · 标准固化——走偏时回来翻', (L, V) => {
      L.innerHTML = this.shelfHtml();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },
  shelfHtml(){
    const G = 'var(--gold)', DIM = 'var(--tx3)';
    const card = (no, sub, title, desc, chapters, route) => (
      '<a href="#/' + route + '" style="display:block;border:1px solid rgba(201,169,97,.4);border-radius:10px;background:var(--card);margin-bottom:18px;text-decoration:none;overflow:hidden">'
      + '<div style="display:flex;align-items:center;gap:12px;padding:15px 16px;border-bottom:1px solid rgba(201,169,97,.15)">'
      + '<div style="width:44px;height:58px;border:1.5px solid ' + G + ';border-radius:3px;display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;background:linear-gradient(160deg,rgba(201,169,97,.15),rgba(201,169,97,.03))">'
      + '<div style="font-size:17px;color:' + G + ';font-weight:600">' + no + '</div>'
      + '<div style="font-size:9px;color:' + DIM + ';letter-spacing:1px">期</div></div>'
      + '<div style="flex:1;min-width:0">'
      + '<div style="font-size:15px;color:var(--paper);font-weight:600;line-height:1.5">' + title + '</div>'
      + '<div style="font-size:11px;color:' + DIM + ';margin-top:3px">' + sub + '</div></div>'
      + '<div style="color:' + G + ';font-size:16px">→</div></div>'
      + '<div style="padding:10px 16px 13px;font-size:12px;color:#4a4238;line-height:1.9">' + desc
      + '<div style="font-size:11px;color:' + DIM + ';margin-top:6px">' + chapters + '</div></div></a>');
    return '<div style="max-width:680px;margin:0 auto;padding:6px 14px 30px">'
      + '<div style="text-align:center;padding:14px 0 20px">'
      + '<div style="font-size:11px;letter-spacing:6px;color:' + DIM + '">体 系 刊 物</div>'
      + '<div style="font-size:13px;color:' + DIM + ';margin-top:8px;line-height:1.9">定期出刊 · 每期固化一套完整标准<br>往后研究走偏时，回刊对表</div></div>'
      + card('01', '叙事账本体系 · 体系1.0', '叙事账本体系刊 · 创刊号', '三层体系（卖点→六模型→账格+连接件）· 核心定律：他记恶、他扑空、她死心、账翻案 · 五册全本验证', '含三层架构图 · 账格全表 · 跨书定律', 'cards/1')
      + card('02', '导语分析体系 · 全标准', '导语分析体系 · 第二期', '一本导语＝一笔账＝一张卡 · 账/图/笔三层 · 流量池三问 · 成长词库四柜 · 每日SOP · 双遍对照法', '十一章全标准 · 全部附示范', 'cards/2')
      + card('03', '流量池双锚体系 · 全标准', '流量池双锚体系 · 第三期', '导语=短剧投流素材 · 词锚四条 · 画面锚两类 · 人性三钩 · 一级思考/二级判定/三级入库 · 三本实跑示范', '三级标准 · 已收词库 · 实跑全文', 'cards/3')
      + card('04', '心跳模型论+画面论 · 全标准', '心跳模型论 · 第四期', '底色/模型二分 · 出招接招定边界 · 契合链 · 混装论 · 画面解耦 · 严格拆七格v2 · 三级词库 · 爱意离港41单元实拆', '理论+标准+词库+实拆', 'cards/4')
card('05', '账务模型v2.3定刊 · 校勘桌', '账务模型v2.3 · 第五期', '十四账格 · 六模型 · 账本世界观 · 校勘桌版式', '体系v2.3定版', 'cards/5')
      + '</div>';
  },


  paper3(){
    const G = 'var(--gold)', DIM = 'var(--tx3)';
    const h = '<div style="max-width:680px;margin:0 auto;padding:6px 14px 30px">'
      + '<div style="text-align:center;padding:18px 0 8px">'
      + '<div style="font-size:11px;letter-spacing:6px;color:' + DIM + '">体 系 刊 物</div>'
      + '<div style="font-size:25px;letter-spacing:5px;color:' + G + ';font-weight:600;margin:10px 0">流量池双锚体系 · 词锚与画面锚</div>'
      + '<div style="font-size:12px;color:' + DIM + ';letter-spacing:1px;line-height:1.9">第三期 · 2026-12-15<br>导语拿什么抓人——本刊把流量池的标准完整固化：一级怎么想、二级怎么判、三级跑过入库</div>'
      + '</div>'

      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第一章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">定性 · 导语就是短剧投流素材</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">导语与短视频、短剧投流素材同构：<span style=\"color:var(--gold)\">3秒决定去留，停留决定流量</span>。行业验证过的规律——前3秒必出强冲突；认知负荷必须接近零（约定词自带全民联想）；标题必须带具体物或金额（院子/火锅/七块五，0.3秒要一个具体画面）；人性底层是<span style=\"color:var(--gold)\">越禁忌越引流、冲突最值钱、情绪最带量</span>。导语几百字就是一屏素材：这一面抓不住人，这本就是废导语。</div></div>"

      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第二章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">一级标准 · 怎么想</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">思考核心一句话：<span style=\"color:var(--gold)\">这个词/画面扔出去，读者脑子里能不能自动放电影</span>。能放=流量锚，不能=废词。<br><br>每个词过三问：<br>① 挂没挂<span style=\"color:var(--gold)\">人性钩</span>？——性、暴力、爽，三钩之一。<br>② 有没有<span style=\"color:var(--gold)\">零解释成本</span>？——不用上下文，一秒懂。<br>③ 是不是<span style=\"color:var(--gold)\">具体物/动作/金额</span>？——拒绝抽象主题。<br><br>三钩总库：<span style=\"color:var(--gold)\">性</span>=禁忌、侍寝、暧昧、婚嫁、争宠；<span style=\"color:var(--gold)\">暴力</span>=器物伤害、身体伤害、羞辱动作、死亡实物；<span style=\"color:var(--gold)\">爽</span>=金额、反击、身份反差、打脸。</div></div>"

      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第三章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">二级标准 · 怎么判</div><div style=\"font-size:13px;line-height:2;color:#4a4238\"><span style=\"color:var(--gold)\">词锚四条</span>（全过才算）：①挂三钩之一 ②零解释成本（约定词优先：翻牌子✓，翻一块铜牌✗）③具体物/动作/金额优先 ④禁抽象评价（温柔刀✗）禁元叙述（两个字✗）。<br><br><span style=\"color:var(--gold)\">词锚格式</span>：俗词 · 原文具体说法——俗词抓人，具体说法保原文（例：哑巴老公·缄默症）。<br><br><span style=\"color:var(--gold)\">画面锚两类</span>（能引发联想即过）：<br>冲突型——情绪最高点一瞬（打翻药碗/当众喂虾/推回火场）；<br>满足型——补偿幻想（四季恩爱/送桃花酥，被偏爱的代入感本身留人）。<br><br><span style=\"color:var(--gold)\">配置量</span>：每卡词锚2-4个+画面锚2-3个。<br><br><span style=\"color:var(--gold)\">钩位规则</span>：引爆点不限于开头（3秒钩、最后一行钩都行），但全篇必须有一个引爆点，且引爆点前不许泄气。</div></div>"

      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第四章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">三级标准 · 跑过入库</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">每按一级思考、二级判定跑完一本书：合格词锚进对应子类、合格画面进画面库，<span style=\"color:var(--gold)\">每条标注出处书名</span>（可回查原文）。新卡跑词先查库——同钩同子类有现成词可复用，没有再新造。库越跑越厚，词不偏移。<br><br>已收词库：<br><span style=\"color:var(--gold)\">性·禁忌</span>=共侍一夫｜<span style=\"color:var(--gold)\">性·侍寝机制</span>=翻牌子｜<span style=\"color:var(--gold)\">性·暧昧驱逐</span>=挡桃花｜<span style=\"color:var(--gold)\">性·婚嫁</span>=花轿、和亲<br><span style=\"color:var(--gold)\">暴力·器物</span>=洗脚水、下药｜<span style=\"color:var(--gold)\">暴力·身体</span>=偷心脏、尸骨｜<span style=\"color:var(--gold)\">暴力·羞辱动作</span>=当众喂虾、推回火场<br><span style=\"color:var(--gold)\">爽·金额</span>=五千万、八位数支票｜<span style=\"color:var(--gold)\">爽·反击</span>=砸镜头、换锁｜<span style=\"color:var(--gold)\">爽·身份反差</span>=哑巴老公·缄默症</div></div>"

      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第五章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">实跑示范 · 三本两型</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">"
      + "<span style=\"color:var(--gold)\">《我等梨花开》</span>（3秒钩+蓄力双打）——词锚：共侍一夫（性·禁忌）/翻牌子（性·零解释）/下药（暴力）/开春（死亡倒计时）；画面锚：四季恩爱（满足型）/打翻药碗（冲突型）/桃花酥（错币）/铜牌沉池（死心仪式）。第1句挂人、2-4句零成本立规则、第5句拉信息缺口，三句各干一件事。<br><br>"
      + "<span style=\"color:var(--gold)\">《哑巴老公》</span>（3秒人设钩+爽点密度）——词锚：哑巴老公·缄默症（身份反差）/嘴替（零解释约定词）/挡桃花（性）/五千万（具体金额）；画面锚：砸记者镜头（爽）/手语女人整理袖口（反转不着一字）/兴冲冲结跑路费（悲情变喜剧）。<br><br>"
      + "<span style=\"color:var(--gold)\">《北境三年》</span>（悬念蓄力+最后一行引爆）——词锚：和亲/登基/尸骨/花轿（花轿与尸骨的组合是全篇最大反差）；画面锚：城门笑成一团（笑声越暖越刺）/一根手指不许碰（讽刺）/尸骨摆在花轿里（引爆点）。钩不在开头在结尾——对应行业悬念型（素材钩子占比51%的最大类）。</div></div>"

      + "<div style=\"margin:30px 0 0;padding:14px 16px;border:1px solid rgba(var(--gold-rgb,201,169,97),.25);border-radius:10px;background:var(--card);font-size:12.5px;line-height:2;color:var(--dim)\">本刊标准来源：短剧投流投放规律＋短视频黄金3秒方法论＋三本导语实跑验证。走偏时回来翻：先过三问，再查词库，最后才新造。</div>"

      + '</div>';
    return h;
  },

  paper1(){
    const G = 'var(--gold)', DIM = 'var(--tx3)', LINE = 'rgba(var(--gold-rgb,201,169,97),.25)';
    /* —— 配图1：三层架构 —— */
    const fig1 = '<svg viewBox="0 0 640 300" style="width:100%;max-width:640px;display:block;margin:14px auto">'
      + '<rect x="20" y="20" width="600" height="70" rx="6" fill="none" stroke="' + G + '" stroke-width="1.2"/>'
      + '<text x="40" y="50" fill="' + G + '" font-size="16" letter-spacing="2">顶层 · 卖点</text>'
      + '<text x="40" y="74" fill="' + DIM + '" font-size="12">画面 · 人设 · 装置 · 信息差 —— 决定这本卖什么</text>'
      + '<rect x="20" y="115" width="600" height="70" rx="6" fill="none" stroke="' + G + '" stroke-width="1.2"/>'
      + '<text x="40" y="145" fill="' + G + '" font-size="16" letter-spacing="2">中层 · 六模型</text>'
      + '<text x="40" y="169" fill="' + DIM + '" font-size="12">记账 · 追悔 · 扑空 · 觉醒 · 新生 · 翻案 —— 决定戏怎么演</text>'
      + '<rect x="20" y="210" width="600" height="70" rx="6" fill="none" stroke="' + G + '" stroke-width="1.2"/>'
      + '<text x="40" y="240" fill="' + G + '" font-size="16" letter-spacing="2">底层 · 十四账格 + 两连接件</text>'
      + '<text x="40" y="264" fill="' + DIM + '" font-size="12">账格管入账 · 连接管缝合 —— 决定一笔账怎么落</text>'
      + '<path d="M320 90 L320 115 M320 185 L320 210" stroke="' + G + '" stroke-width="1.2"/>'
      + '<text x="340" y="107" fill="' + DIM + '" font-size="11">落到</text>'
      + '<text x="340" y="202" fill="' + DIM + '" font-size="11">体现</text>'
      + '</svg>';
    /* —— 配图2：六模型A/B端流转 —— */
    const fig2 = '<svg viewBox="0 0 640 340" style="width:100%;max-width:640px;display:block;margin:14px auto">'
      + '<text x="40" y="36" fill="' + G + '" font-size="15" letter-spacing="2">A端（卡点前）</text>'
      + '<rect x="40" y="52" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="52" y="76" fill="var(--paper)" font-size="13">记账模型</text><text x="52" y="96" fill="' + DIM + '" font-size="11">他记恶</text>'
      + '<rect x="238" y="52" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="250" y="76" fill="var(--paper)" font-size="13">觉醒模型</text><text x="250" y="96" fill="' + DIM + '" font-size="11">她记死心</text>'
      + '<rect x="436" y="52" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="448" y="76" fill="var(--paper)" font-size="13">翻案模型</text><text x="448" y="96" fill="' + DIM + '" font-size="11">偶发</text>'
      + '<text x="40" y="150" fill="' + G + '" font-size="15" letter-spacing="2">卡点 = 记账主体转换点</text>'
      + '<path d="M320 110 L320 165" stroke="' + G + '" stroke-width="1.4"/>'
      + '<text x="40" y="195" fill="' + G + '" font-size="15" letter-spacing="2">B端（卡点后）</text>'
      + '<rect x="40" y="210" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="52" y="234" fill="var(--paper)" font-size="13">追悔模型</text><text x="52" y="254" fill="' + DIM + '" font-size="10">他记愧·对称执行为其形态</text>'
      + '<rect x="238" y="210" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="250" y="234" fill="var(--paper)" font-size="13">翻案模型</text><text x="250" y="254" fill="' + DIM + '" font-size="11">集中爆发·账变性</text>'
      + '<rect x="436" y="210" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="448" y="234" fill="var(--paper)" font-size="13">新生模型</text><text x="448" y="254" fill="' + DIM + '" font-size="11">她记新生</text>'
      + '<rect x="110" y="292" width="420" height="30" rx="15" fill="none" stroke="' + G + '" stroke-width="1.2"/>'
      + '<text x="176" y="312" fill="' + G + '" font-size="13">扑空模型 —— 唯一贯穿A/B端的主引擎</text>'
      + '</svg>';
    /* —— 配图3：卖点四类 —— */
    const fig3 = '<svg viewBox="0 0 640 240" style="width:100%;max-width:640px;display:block;margin:14px auto">'
      + '<circle cx="320" cy="120" r="58" fill="none" stroke="' + G + '" stroke-width="1.4"/>'
      + '<text x="288" y="116" fill="' + G + '" font-size="14">信息差</text><text x="272" y="136" fill="' + DIM + '" font-size="11">放大器·9/10</text>'
      + '<rect x="60" y="30" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="76" y="52" fill="var(--paper)" font-size="13">画面</text><text x="76" y="70" fill="' + DIM + '" font-size="11">账格密集排布·场景浓度</text>'
      + '<rect x="400" y="30" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="416" y="52" fill="var(--paper)" font-size="13">人设</text><text x="416" y="70" fill="' + DIM + '" font-size="11">执行者换位·位差新鲜度</text>'
      + '<rect x="60" y="158" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="76" y="180" fill="var(--paper)" font-size="13">装置</text><text x="76" y="198" fill="' + DIM + '" font-size="11">机制=信息差机器 / 实物=账载体</text>'
      + '<rect x="400" y="158" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="416" y="180" fill="var(--paper)" font-size="13">信息差</text><text x="416" y="198" fill="' + DIM + '" font-size="11">谁知道什么·独立第四类</text>'
      + '<path d="M240 56 L270 92 M400 56 L370 92 M240 184 L270 148 M400 184 L370 148" stroke="' + DIM + '" stroke-width="1" stroke-dasharray="4 3"/>'
      + '</svg>';

    const sec = (no, t) => '<div class="og-title serif" style="margin-top:38px">第' + no + '章 · ' + t + '</div>';
    const p = (s) => '<p style="font-size:14px;line-height:1.95;color:var(--paper);margin:10px 0">' + s + '</p>';
    const pf = (s) => '<p style="font-size:13px;line-height:1.9;color:var(--metac);margin:8px 0 16px">' + s + '</p>';
    const box = (s) => '<div style="border-left:3px solid ' + G + ';padding:10px 14px;margin:14px 0;background:rgba(201,169,97,.06);font-size:13.5px;line-height:1.85;color:var(--paper)">' + s + '</div>';

    let h = ''
      + '<div style="text-align:center;margin:20px 0 6px"><div class="serif" style="font-size:26px;letter-spacing:6px;color:' + G + '">叙事账本体系刊</div>'
      + '<div style="font-size:12px;letter-spacing:3px;color:var(--metac);margin-top:8px">创刊号 · 体系 1.0 · 2026-12-13 · 学术论文规格</div></div>'
      + '<div style="border-top:1px solid ' + LINE + ';border-bottom:1px solid ' + LINE + ';padding:14px 4px;margin:18px 0">'
      + '<div style="font-size:12px;letter-spacing:3px;color:' + G + ';margin-bottom:8px">摘要</div>'
      + p('本刊收录「叙事账本体系」完整定版。体系以<b style="color:' + G + '">「账」</b>为唯一叙事货币：底层十四账格承担入账动作，中层六模型承担拍型框架，顶层四类卖点承担市场定位。模型用账格体现，账格以账目为纲——核心定律一句话：<b style="color:' + G + '">账永不清，只有记。</b>')
      + '</div>'

      + sec('一', '体系总纲') + pf('关键词：三层架构 · 单一货币 · 每拍双标签')
      + fig1
      + p('<b>分层职责</b>：顶层卖点决定「这本卖什么」；中层六模型决定「戏怎么演」；底层账格决定「一笔账怎么落」。三层共用同一套账本口径——<b style="color:' + G + '">模型用账格来体现</b>，任何一拍都可双标签定位：模型×账格。')
      + box('统一口径（作者拍板）：模型不单独立分类，模型=若干账格拍的状态闭环。研究模型=研究它由哪些账格拍按什么序构成。')

      + sec('二', '底层 · 十四账格与两连接件') + pf('关键词：只记不清 · 账位 · 缝合件')
      + p('<b>十四账格</b>分三区：记账区五格（剥夺／打压／排除／惯例化／错币）——他的恶入账；清账区五格（宣言／退物／行动／仪式／无视）——她的死心宣告<b style="color:' + G + '">记账</b>；还账区四格（验证落空／身体付／真心付／位差）——他的无效挽回<b style="color:' + G + '">记账</b>。')
      + box('铁律（作者纠正实录）：女主把镯子给出去≠清账——索镯的债一分没少，她只是死心了（觉醒记账）；男主送包≠清账——无效挽回不冲抵任何债务（错币记账）。账格名保留「清账/还账」，功能一律是「记」。')
      + p('<b>两连接件</b>（不入账的缝合件，仅两类）：<b>时间跳</b>——切场景控节奏，A端密（跳着受难）B端疏（连续追悔）；<b>延迟揭示钩</b>——信息差前置，为B端翻案供弹（「直到寿宴过后第五天，他才查到我已出国」）。')
      + box('排除项（作者裁决）：舆论镜面（群像嘲笑／公司传闲话）<b>入账</b>——他做错事导致她成笑话，是他的债的连带伤害；章节收束句（「那天之后，我再没开过口」）<b>入账</b>——她的觉醒账目。气氛渲染融在拍内，不列独立件。')

      + sec('三', '中层 · 六模型与卡点定律') + pf('关键词：记账主体转换 · 状态闭环 · 贯穿引擎')
      + fig2
      + p('<b>六模型</b>：记账模型（他记恶·A端）／追悔模型（他记愧·B端）／扑空模型（他记无效·贯穿引擎）／觉醒模型（她记死心·A端）／新生模型（她记新生·B端）／翻案模型（账变性·B端主力）。')
      + p('<b>卡点定律</b>：卡点=记账主体转换点。A端他记恶、她记死心；卡点之后他记愧、她记新生；扑空贯穿全程——落空等级随付出升级：物（奶茶）→身（跪／刺青）→命（跳楼／濒死电话），她的回应同步升级：无视→终审→「所有事情归律师管」。')
      + p('<b>模型边界</b>：一笔账的状态闭环。缺环=不是该模型；换序=另一个模型。每拍双标签：模型×账格。')
      + box('考题实证（作者出题）：①男主惩罚女配讨好女主→<b>扑空</b>——惩罚女配是他的挽回筹码，她「这与我无关」，且代清她的债=错币；②惩罚女配→女配反咬「当年出轨不你也同意了吗」→<b>翻案</b>——男主从惩戒者翻成共犯，旧账重定性。判据：同一开场，女配回不回嘴=分水岭；看账面动什么——无新定性→扑空，旧账变性→翻案。')

      + sec('四', '顶层 · 卖点四类') + pf('关键词：画面 · 人设 · 装置 · 信息差放大器')
      + fig3
      + p('<b>画面</b>——经典场景群：受难场景的浓度×新奇度（离港：出轨带回家＋索镯＋滑雪场扒衣＋灌酒流产＋婚礼打脸）。画面丰富=账格密集排布＋错币花样多。')
      + p('<b>人设</b>——关系位差新鲜度：人设一变，十四账格的执行者换人，老账格写出新戏（尽失：儿子动家法，母子位差倒转；西沉：小叔错认，辈分禁忌；NPD母亲：现实心理型）。')
      + p('<b>装置</b>——超日常机制，两支：<b>机制类</b>（重生／时空当铺／命格规则——信息差机器）与<b>实物类</b>（平安镯／兔子先生／婚内财产协议／假结婚证——账的物理载体）。爱意系列实物类为主，市场新势能机制类抬头。')
      + p('<b>信息差</b>——谁知道什么（作者拍板独立成类）。抽样10本出现率9/10：画面靠新奇、人设靠位差、装置靠规则，最后都要靠「读者知道而他不知道」引爆——<b style="color:' + G + '">信息差是所有卖点的放大器</b>。')
      + pf('抽样实证：苍太子斩桃花（笨蛋美人＋重生）／送子观音（民俗怪谈规则＋猎奇画面）／NPD妈妈（心理人设＋伞偏画面）／港圈顶罪（黑手党千金身份差）／时空当铺（装置＋偶遇仇人）／女儿重生救母（对象反转）／WiFi诅咒（命格规则反杀）／双绝育三胞胎（怀孕之谜）／假结婚证（双重揭底）／驸马外室（长公主位差＋十七年案匣）。')

      + sec('五', '写作动线') + pf('关键词：从卖点到成稿的一条线')
      + p('①定卖点（四类选型·信息差放大）→②定人设位差（执行者就位）→③排账格（十四格选位·错币花样）→④六模型轮转（A端记恶死心→卡点→B端追悔翻案新生）→⑤连接件缝合（时间跳切场·揭示钩埋翻案）→⑥终局：<b style="color:' + G + '">她带着账走</b>。')
      + box('一拍=模型×账格。账格管内容，连接件管缝合。写每一拍前自问：这一拍，谁的账面动了？')

      + sec('六', '核心定律汇编') + pf('全本验证5册·2314行·跨书定律沉淀')
      + p('<b>定律一</b>　账永不清，只有记——他记恶、他扑空、她死心、账翻案，四种拍型轮转，账面只增不清。<br>'
        + '<b>定律二</b>　卡点=记账主体转换点——账本观的分水岭。<br>'
        + '<b>定律三</b>　扑空=唯一贯穿A/B端的引擎——她带着账走的原因。<br>'
        + '<b>定律四</b>　翻案集中B端——真相一个接一个翻，账面变性地爆。<br>'
        + '<b>定律五</b>　舆论镜面A端传恶、B端传悔——同一张眼线网络两用，且入账。<br>'
        + '<b>定律六</b>　对称执行=追悔的顶格形态——120对车祸，他用她受的刑刑自己。')

      + '<div style="border-top:1px solid ' + LINE + ';margin-top:34px;padding-top:14px">'
      + pf('底账：体系实操/十四桶验证/拆解底账.md（全程逐版留痕）· 五册全本验证：离港／尽失／已空／诀别／成碑<br>叙事账本体系刊 · 创刊号 · 完</div>');
      return h;
    }
,

  paper2(){
    const G = 'var(--gold)', DIM = 'var(--tx3)', LINE = 'rgba(var(--gold-rgb,201,169,97),.25)';
    const h = '<div style="max-width:680px;margin:0 auto;padding:6px 14px 30px">'
      + '<div style="text-align:center;padding:18px 0 8px">'
      + '<div style="font-size:11px;letter-spacing:6px;color:' + DIM + '">体 系 刊 物</div>'
      + '<div style="font-size:25px;letter-spacing:5px;color:' + G + ';font-weight:600;margin:10px 0">' + this.esc("\u5c9b\u5c7f\u5bfc\u8bed\u5206\u6790\u4f53\u7cfb \u00b7 \u5168\u6807\u51c6") + '</div>'
      + '<div style="font-size:12px;color:' + DIM + ';letter-spacing:1px;line-height:1.9">第二期 · 2026-12-13<br>本期把导语分析整套体系完整固化——标准在此，走偏时回头再看</div>'
      + '</div>'
      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第一章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">总纲 · 一本导语＝一笔账＝一张卡</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">一张全书卡分三层，各管各的：<br><br><span style=\"color:var(--gold)\">账</span>——发生了什么。情节、动作、每一拍的账格与拍型。账上的东西挂<span style=\"color:var(--gold)\">事件标</span>（动作形态）。<br><br><span style=\"color:var(--gold)\">图</span>——信息怎么排给读者：什么顺序、什么时机、<span style=\"color:var(--gold)\">从谁嘴里出</span>。这是全书级的叙事选择（XF），一本书三到五个。<br><br><span style=\"color:var(--gold)\">笔</span>——每一句怎么落笔：修辞（句内）／镜头（拍内）／台词（句内）。这拍真用了刀法才挂<span style=\"color:var(--gold)\">技巧标</span>。<br><br>判断只问一句话：问<span style=\"color:var(--gold)\">\"这句／这画面写得狠不狠\"</span>→笔；问<span style=\"color:var(--gold)\">\"这个信息放在这个位置、让这个人说，对不对\"</span>→图；问<span style=\"color:var(--gold)\">\"发生了什么\"</span>→账。<br><br>情节动作（如\"他对我好\"）既不是笔也不是图，是<span style=\"color:var(--gold)\">账</span>——永远不许挂技巧标。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第二章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">定账 · 一句话账面＋四支柱</div><div style=\"font-size:13px;line-height:2;color:#4a4238\"><span style=\"color:var(--gold)\">一句话账面</span>：把这本书的账用一句话说清，<span style=\"color:var(--gold)\">因果链不许吞中间步</span>——错币动作必须写出来（\"他对我好\"不许省，因为没有这一步，后面的翻案就不成立）。<br><br><span style=\"color:var(--gold)\">四支柱</span>：画面／人设／装置／信息差，各引原句作证。四支柱回答\"这本书卖什么\"。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第三章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">流量池 · 词级钩子</div><div style=\"font-size:13px;line-height:2;color:#4a4238\"><span style=\"color:var(--gold)\">定义</span>：先天自带冲突、自带流量、自带焦点的词。不用上下文帮忙，词本身摆出来读者就想看。导语是流量词密度最高的地方，收集价值极高。<br><br><span style=\"color:var(--gold)\">判定三问</span>：<br>① 对照检验——把这个词换成中性词，流量掉不掉？掉＝流量词（\"死对头\"→\"另一个人\"：掉，是；\"铜牌\"→\"牌子\"：不掉，不是）。<br>② 自带冲突——不用解释，词本身装着对立/禁忌/悬念（\"共侍一夫\"四字摆出来冲突已在场）。<br>③ 调用联想——一词调用一整片现成画面库（\"翻牌子\"三字把宫廷/选择权整个联想包冲进脑海，哪怕原文写\"翻一块铜牌\"）。<br><br><span style=\"color:var(--gold)\">与卖点的分界</span>：流量词是<span style=\"color:var(--gold)\">词级</span>——拆出来单放依然带流量；卖点是<span style=\"color:var(--gold)\">结构级</span>——离开这本书就失效。词自己会说话＝流量词；结构在卖东西＝卖点。<br><br><span style=\"color:var(--gold)\">收集规格</span>：每词记三条——词＋为什么带流量（一句）＋例句锚（书·拍）。YC-05亲判示范：死对头（先天对立）／共侍一夫（反人伦关系奇观）／翻牌子（宫廷选择权联想包）——其余铜牌/补药是装置不入池，宁缺毋滥。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第四章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">原文纪律 · 一字不动按原书逐行</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">原文区是全卡基准：完整导语<span style=\"color:var(--gold)\">一字不动</span>，<span style=\"color:var(--gold)\">原书怎么换行就怎么换行</span>——不许把导语合并挤成一坨。全卡每个标签都必须能回指原文行。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第五章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">账链 · 逐拍切</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">逐拍拆：每拍＝原文＋<span style=\"color:var(--gold)\">账格</span>（十四账格：剥夺/打压/排除/惯例化/错币/宣言/退物/行动/仪式/无视/验证落空/身体付/真心付/位差）＋<span style=\"color:var(--gold)\">拍型</span>（六模型：记账/追悔/扑空/觉醒/新生/翻案）。<br><br><span style=\"color:var(--gold)\">事件标</span>＝这拍的动作形态（如翻铜牌/宠爱假象/医证翻案/错币回填/铜牌沉池）。挂标纪律：<span style=\"color:var(--gold)\">只从成长词库已验证归属挂</span>，库锚落在哪拍就挂哪拍，不凭印象。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第六章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">写法 · 图（信息怎么排）</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">本书命中的叙事选择各一条：<span style=\"color:var(--gold)\">编号＋选择理由（换了会怎样）＋例句锚</span>。<br><br>示范（YC-05）：对照开场——开场先堆三年假象蓄力，直接写毒杀就没有翻案落差；实物揭晓——翻案不借口供，药碗一翻账的定性当场成立；<span style=\"color:var(--gold)\">第三方验证</span>——真相借三叔伯（医生）之口出，换成她自己发现就成了自说自话。图管的就是\"从谁嘴里出\"。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第七章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">场景 · 实写三件</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">场景区必须写<span style=\"color:var(--gold)\">本书的空间实分析</span>，三件套：<span style=\"color:var(--gold)\">空间清单＋调度手法＋装置位</span>。禁拿\"库未命中\"当内容。<br><br>示范（YC-05）：空间1她的院子（梨花侧，三年空置）；空间2萧紫嫣的房（海棠侧，一墙之隔）；调度手法——<span style=\"color:var(--gold)\">不切空间·声音穿墙同框</span>（\"耳朵听着他们在隔壁说笑打闹\"——镜头不跟去隔壁，让隔壁的声音进她的院子：他在墙那边笑，她在这边沉铜牌，一墙之隔＝账面之差）；装置位——铜牌＝空间选择器，牌沉池＝她关掉自己这侧的开关。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第八章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">技巧 · 笔（三类刀法）</div><div style=\"font-size:13px;line-height:2;color:#4a4238\"><span style=\"color:var(--gold)\">修辞类（句内）</span>：排比等——改句式的整齐度和堆叠力度。排比要点：骨架相同＋≥3组＋排比后紧接翻转拍（堆得越高摔得越狠）。修辞类<span style=\"color:var(--gold)\">单例即可立卡</span>（修辞是语言常识，不需要跨书证明）。<br><br><span style=\"color:var(--gold)\">镜头类（拍内）</span>：同框对照、静物反差——改画面的组织方式。<br><br><span style=\"color:var(--gold)\">台词类（句内）</span>：语气反差、伪装句法——改台词的温度包装。伪装句法<span style=\"color:var(--gold)\">必须是引号内的真台词</span>（叙述句写的是情节不是技巧）。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第九章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">成长词库 · 四柜</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">四柜：<span style=\"color:var(--gold)\">人设柜／事件柜／技巧柜／流量词柜</span>。纪律：<span style=\"color:var(--gold)\">只增不改，名字定了永不换</span>——保证跨书对得上。<br><br><span style=\"color:var(--gold)\">新词处置流程</span>：新书出现候选词→四柜逐查→是旧词就归位认领（下次认得出\"这是静物反差\"）→不是就立新词：取名＋定义一句＋判例锚，入柜。每词必写<span style=\"color:var(--gold)\">近义边界</span>（和哪个词容易混、怎么分）——词库靠边界长大，不靠数量长大。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第十章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">每日SOP · 七步</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">扫榜后追妻文<span style=\"color:var(--gold)\">一本一张全书卡</span>：<br>⓪ 识别追妻文：A/B端承诺判定（她记恶死心走＝A端／他追悔＝B端），反击文剔（既不走A也不走B＝非追妻，不做卡）。<br>① 定账＋流量池：一句话账面（不吞步）＋四支柱＋流量词三问筛。<br>② 原文：一字不动逐行。<br>③ 账链：逐拍账格＋拍型，事件标查柜归位，技巧标只挂笔。<br>④ 写法：XF＋选择理由＋例句锚。<br>⑤ 场景：空间清单＋调度手法＋装置位，必写实分析。<br>⑥ 入库＋日记：新词走四柜流程；当晚写研究日记——只记认知级（新词/标准修正/作者裁决），核心思考路径沉淀进底层。<br><br><span style=\"color:var(--gold)\">交付前质检三问</span>：因果链吞步没？挂标全来自四柜已验证归属（无编造）没？场景实写（无\"未命中\"糊弄）没？</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第十一章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">双遍对照检查法</div><div style=\"font-size:13px;line-height:2;color:#4a4238\"><span style=\"color:var(--gold)\">不许自己检查自己</span>——刚做完就自查等于自己糊弄自己。正确做法：<span style=\"color:var(--gold)\">跑两遍，对结果</span>。第一遍跑完落盘；第二遍不看第一遍的结果重新跑；然后把两遍产出逐项对照，差异处回到原始数据裁决（如词级优先：自带冲突的词收，事件描述不收）。40本首跑实测：骨架（拍数/账格/挂标）双源零差异；分析项（流量词）21本有差异，其中16本是同义表述、4处真分歧裁决归一。</div></div>"
      + '<div style="border-top:1px solid ' + LINE + ';margin-top:34px;padding-top:14px">'
      + '<div style="font-size:11px;color:' + DIM + ';line-height:2">底账：流量词标准v1 · 成长词库v1 · 导语每日SOP v2 · 全书卡40本（双遍对照版）<br>体系刊物 · 第二期 · 完</div></div>';
    return h;
  }
};
