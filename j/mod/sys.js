/* 体系馆模块 v1 —— 一页台：拆书研读＋写作装配出剧情卡（2026-12-09 上站版）
   数据：j/data/sys/ 独立数据域（数据方文件零触碰）——v.txt(库版本号·明文·缓存键源)
        + ix.enc(索引+情感29+模型7) + wf.enc(写法库132) + st.enc(故事卡131)
        + sk.enc(技巧11+待验14) + rules.enc(装配规则v0.1机读) + loop/{xc,lg}.enc(两书循环原文)
   原文铁律（纪律第7条）：全部引文=数据域lines逐字渲染（换行保留·禁加省略号）；
        对齐失败处如实标「变体/摘录/缺位」，绝不截断。
   装配规则：互斥组合不出现、适配排前、必配自动带上——全部做进筛选逻辑，规则不向用户展示。 */
MOD.sys = {
  D: null, FILES: null, Dv: null,
  mode: 'read',
  RS: { book: 'all', layer: null },
  WS: { step: 0, emo: null, model: null, slots: {}, story: null, skills: [] },
  _cssOn: false,
  LSKEY: 'sysg_mycards_v1',

  esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); },
  L(arr){ return (arr || []).map(x => this.esc(x)).join('<br>'); },

  /* ---------- 数据装载（独立数据域·v.txt明文驱动缓存键） ---------- */
  async fetchText(p){
    const bases = [''];
    if(typeof SOURCES !== 'undefined' && SOURCES[0]) bases.push(SOURCES[0]);
    for(const b of bases){
      try{
        const r = await fetch(b + p + '?ts=' + Date.now(), { cache: 'no-store' });
        if(r.ok) return (await r.text()).trim();
      }catch(e){}
    }
    return null;
  },
  async ensure(){
    if(this.D) return true;
    const v = await this.fetchText('j/data/sys/v.txt');
    if(v == null) return false;
    const ix = await decJSON('j/data/sys/ix.enc?vs=' + v);
    const f = ix.files;
    const [W, st, sk, rules] = await Promise.all([
      decJSON(f.wf.p + '?vs=' + f.wf.vs),
      decJSON(f.st.p + '?vs=' + f.st.vs),
      decJSON(f.sk.p + '?vs=' + f.sk.vs),
      decJSON(f.rules.p + '?vs=' + f.rules.vs)
    ]);
    this.D = { counts: ix.counts, emos: ix.emos, models: ix.models,
               W: W, STORIES: st.stories, SKILLS: sk.skills, POOL: sk.pool, RULES: rules,
               LXC: null, LLG: null };
    this.FILES = f; this.Dv = v;
    return true;
  },
  async loops(){
    if(this.D.LXC && this.D.LLG) return;
    const f = this.FILES;
    const [xc, lg] = await Promise.all([
      this.D.LXC ? Promise.resolve({loops: this.D.LXC}) : decJSON(f.loop_xc.p + '?vs=' + f.loop_xc.vs),
      this.D.LLG ? Promise.resolve({loops: this.D.LLG}) : decJSON(f.loop_lg.p + '?vs=' + f.loop_lg.vs)
    ]);
    this.D.LXC = xc.loops; this.D.LLG = lg.loops;
  },
  retry(){ this.D = null; this.route([]); },

  async route(parts){
    if(!await this.ensure()){
      showSection('体系<em>馆</em>', '三层体系五件套 · 独立数据域', (L) => {
        L.innerHTML = '<div class="tempty serif">数据域拉取失败 · 稍后重试</div>'
          + '<div class="endcap serif" data-act="retry"><span>〔 重试 〕</span></div>';
        this.bind(L);
      });
      return;
    }
    this.css();
    this.render();
  },

  /* ---------- 主渲染 ---------- */
  render(){
    const D = this.D;
    showSection('体系<em>馆</em>', '三层体系五件套 · 拆书研读＋写作装配 · v' + this.Dv, (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      V.innerHTML = '<div id="sysRoot">'
        + '<div class="modes">'
        + '<button class="mbtn serif' + (this.mode === 'read' ? ' on' : '') + '" data-act="modeRead">拆书</button>'
        + '<button class="mbtn serif' + (this.mode === 'write' ? ' on' : '') + '" data-act="modeWrite">写作装配</button></div>'
        + '<div id="readView" style="display:' + (this.mode === 'read' ? '' : 'none') + '">'
        + '<div class="fchain" id="fchainBook"></div><div class="fchain" id="fchainLayer"></div>'
        + '<div class="count serif" id="rcount"></div><div id="rflow"></div></div>'
        + '<div id="writeView" style="display:' + (this.mode === 'write' ? '' : 'none') + '">'
        + '<div id="mycards"></div><div class="steps" id="wsteps"></div>'
        + '<div class="pickline" id="wpicked"></div><div id="wflow"></div>'
        + '<div class="pvbar" id="pvbar" style="display:none" data-act="openPlot"><span class="pvbtn serif">剧情卡</span><span class="pvsub serif" id="pvsub"></span></div>'
        + '<div style="height:56px"></div></div></div>'
        + '<div id="pcover" style="display:none"></div>';
      this.renderRead(); this.renderWrite(); this.bind(V);
    });
  },
  bind(root){
    if(root._sysBound) return; root._sysBound = true;   /* 防重复挂监听（多次进站=点击双触发根因） */
    root.addEventListener('click', (ev) => {
      const t = ev.target.closest('[data-act]');
      if(!t) return;
      const a = t.dataset.act, k = t.dataset.key, i = t.dataset.idx;
      if(a === 'retry') this.retry();
      else if(a === 'modeRead'){ this.mode = 'read'; this.swapMode(); }
      else if(a === 'modeWrite'){ this.mode = 'write'; this.swapMode(); }
      else if(a === 'pickBook'){ this.RS.book = k; this.renderRead(); }
      else if(a === 'pickLayer'){ this.RS.layer = (this.RS.layer === k ? null : k); this.renderRead(); }
      else if(a === 'pickEmo') this.pickEmo(k);
      else if(a === 'pickModel') this.pickModel(k);
      else if(a === 'pickSlot') this.pickSlot(i, k);
      else if(a === 'skipSlot') this.skipSlot(i);
      else if(a === 'pickStory') this.pickStory(+i);
      else if(a === 'toggleSkill') this.toggleSkill(k);
      else if(a === 'unpick') this.unpick(k, i);
      else if(a === 'toStep'){ this.WS.step = +i; this.renderWrite(); }
      else if(a === 'openPlot') this.openPlot();
      else if(a === 'closePlot') this.closePlot();
      else if(a === 'copyPlot') this.copyPlot();
      else if(a === 'saveCard') this.saveCard();
      else if(a === 'viewCard') this.viewCard(+i);
      else if(a === 'exportSaved') this.exportSaved(+i);
      else if(a === 'delCard') this.delCard(+i);
    });
  },
  swapMode(){
    const rv = document.getElementById('readView'), wv = document.getElementById('writeView');
    if(!rv) return;
    document.querySelector('#sysRoot [data-act="modeRead"]').classList.toggle('on', this.mode === 'read');
    document.querySelector('#sysRoot [data-act="modeWrite"]').classList.toggle('on', this.mode === 'write');
    rv.style.display = this.mode === 'read' ? '' : 'none';
    wv.style.display = this.mode === 'write' ? '' : 'none';
    if(this.mode === 'write') this.renderWrite();
  },

  /* ---------- 样式（站点变量适配昼夜双主题） ---------- */
  css(){
    if(this._cssOn) return; this._cssOn = true;
    const s = document.createElement('style'); s.textContent = `
#sysRoot .modes{display:flex;gap:6px;margin-bottom:10px}
#sysRoot .mbtn{font-family:inherit;font-size:13px;letter-spacing:2px;padding:5px 18px;border-radius:16px;border:1px solid var(--goldborder2);background:transparent;color:var(--dim);cursor:pointer}
#sysRoot .mbtn.on{background:var(--gold);border-color:var(--gold);color:#141417}
#sysRoot .fchain{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0 4px;align-items:center}
#sysRoot .chipg{font-size:11px;color:var(--gold2);letter-spacing:1px;padding:3px 2px 3px 0;white-space:nowrap}
#sysRoot .fchips{display:flex;flex-wrap:wrap;gap:5px}
#sysRoot .fchip{font-family:inherit;font-size:11.5px;padding:3px 12px;border-radius:13px;border:1px solid var(--goldborder2);background:transparent;color:var(--dim);cursor:pointer;letter-spacing:.5px}
#sysRoot .fchip.on{background:var(--gold);border-color:var(--gold);color:#141417}
#sysRoot .count{font-size:11px;color:var(--tx3);text-align:center;margin:2px 0 8px;letter-spacing:.5px}
#sysRoot .hint{font-size:11.5px;color:var(--dim);margin:8px 0 6px;line-height:1.75}
#sysRoot .lcard{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:9px 12px;margin-bottom:7px;position:relative}
#sysRoot .lcard.clickable{cursor:pointer}
#sysRoot .lcard.clickable:active{background:var(--cardh)}
#sysRoot .lh{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap}
#sysRoot .lid{font-size:10.5px;color:var(--gold);border:1px solid var(--goldborder);border-radius:3px;padding:0 6px;letter-spacing:.5px;white-space:nowrap}
#sysRoot .lid.rose{border-color:var(--wc);color:var(--wc)}
#sysRoot .lnm{font-size:13px;font-weight:600;color:var(--paper)}
#sysRoot .lsub{font-size:11.5px;color:var(--dim);margin-top:4px;line-height:1.7}
#sysRoot .lbody{display:none;margin-top:7px;border-top:1px dashed var(--line);padding-top:7px}
#sysRoot .lcard.open .lbody{display:block}
#sysRoot .bt{font-size:10.5px;color:var(--gold2);letter-spacing:1px;margin:6px 0 3px}
#sysRoot .tx{font-size:12.5px;color:var(--beata);line-height:1.85}
#sysRoot .src{font-size:10px;color:var(--tx3);margin-top:3px;line-height:1.7}
#sysRoot .slotq{background:var(--lvlbg);border:1px solid var(--goldborder2);border-left:3px solid var(--gold);border-radius:5px;padding:6px 10px;margin:5px 0}
#sysRoot .sq1{display:flex;justify-content:space-between;align-items:baseline;gap:6px;flex-wrap:wrap}
#sysRoot .sq2{font-size:10.5px;color:var(--gold);letter-spacing:1px;white-space:nowrap}
#sysRoot .sq3{font-size:9.5px;color:var(--tx3);white-space:nowrap}
#sysRoot .sq4{font-size:12px;color:var(--beata);line-height:1.85;margin-top:3px}
#sysRoot .vmark{font-size:9.5px;color:var(--wc);border:1px solid var(--wc);border-radius:3px;padding:0 5px;letter-spacing:1px}
#sysRoot .emo{border-radius:9px;padding:8px 11px;margin-bottom:6px;cursor:pointer;border:1px solid var(--line);background:var(--card)}
#sysRoot .emo:active{background:var(--cardh)}
#sysRoot .emo .eh{font-size:10.5px;color:var(--gold);letter-spacing:1px}
#sysRoot .emo b{font-size:12.5px;display:block;color:var(--paper);margin-top:2px}
#sysRoot .emo span{font-size:11px;color:var(--dim);display:block;margin-top:2px;line-height:1.65}
#sysRoot .emo.sel{outline:2.5px solid var(--gold);outline-offset:1px}
#sysRoot .exq{background:var(--lvlbg);border-left:2px solid var(--goldborder2);border-radius:0 4px 4px 0;padding:4px 9px;margin-top:5px;font-size:11px;color:var(--beata);line-height:1.75}
#sysRoot .steps{display:flex;gap:4px;margin:2px 0 8px;overflow-x:auto;padding-bottom:2px}
#sysRoot .stp{flex:0 0 auto;font-family:inherit;font-size:11px;letter-spacing:.5px;padding:3px 11px;border-radius:11px;border:1px solid var(--line);background:transparent;color:var(--tx3);white-space:nowrap}
#sysRoot .stp.cur{border-color:var(--gold);background:var(--gold);color:#141417}
#sysRoot .stp.done{border-color:var(--goldborder);color:var(--gold2);cursor:pointer}
#sysRoot .pickline{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px}
#sysRoot .pk{display:inline-flex;align-items:center;gap:4px;font-size:10.5px;color:var(--paper);background:var(--bgsoft);border:1px solid var(--goldborder2);border-radius:12px;padding:2px 5px 2px 10px}
#sysRoot .pk b{color:var(--gold2);font-weight:600}
#sysRoot .pk .x{cursor:pointer;color:var(--wc);font-weight:700;padding:0 5px;font-size:11.5px}
#sysRoot .pvbar{position:fixed;left:50%;transform:translateX(-50%);bottom:14px;display:flex;align-items:center;gap:10px;background:var(--cardh);border:1px solid var(--goldborder);border-radius:22px;padding:6px 8px 6px 18px;z-index:40;box-shadow:0 4px 18px rgba(0,0,0,.25)}
#sysRoot .pvbtn{font-size:13px;letter-spacing:2px;color:var(--gold);cursor:pointer}
#sysRoot .pvsub{font-size:10.5px;color:var(--dim);letter-spacing:.5px}
#pcover{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:55;overflow-y:auto;-webkit-overflow-scrolling:touch}
#pcover .plot{background:var(--bg);border:1px solid var(--goldborder);border-radius:12px;max-width:660px;margin:18px auto 40px;padding:14px 16px 18px}
#pcover .pclose{display:block;text-align:right;font-size:13px;color:var(--gold2);cursor:pointer;padding:2px 4px 8px}
#pcover h4{text-align:center;font-size:16px;letter-spacing:6px;color:var(--gold);margin:2px 0 6px}
#pcover .pcsub{text-align:center;font-size:11px;color:var(--dim);letter-spacing:1px;margin-bottom:10px;line-height:1.7}
#pcover .psec{margin:10px 0}
#pcover .pt{font-size:12px;color:var(--gold);letter-spacing:2px;margin:10px 0 4px}
#pcover .tx{font-size:12.5px;color:var(--beata);line-height:1.85}
#pcover .ex{background:var(--lvlbg);border-left:2px solid var(--goldborder2);border-radius:0 4px 4px 0;padding:6px 10px;margin:4px 0;font-size:11.5px;color:var(--beata);line-height:1.8}
#pcover .ex .src{font-size:10px;color:var(--tx3)}
#pcover .pbtns{display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap}
#pcover .pbtns button{font-family:inherit;font-size:12.5px;letter-spacing:1px;padding:7px 16px;border-radius:8px;border:1px solid var(--goldborder2);background:transparent;color:var(--paper);cursor:pointer}
#pcover .pbtns button.pri{background:var(--gold);border-color:var(--gold);color:#141417}
#pcover .pfoot{text-align:center;font-size:9.5px;color:var(--tx3);margin-top:10px;line-height:1.7}
#sysRoot .mycards{border:1px solid var(--goldborder2);border-radius:8px;margin-bottom:10px;background:var(--bgsoft)}
#sysRoot .mchead{font-size:11.5px;color:var(--gold2);letter-spacing:1px;padding:8px 12px;cursor:pointer}
#sysRoot .mclist{display:none;padding:0 10px 10px}
#sysRoot .mycards.open .mclist{display:block}
#sysRoot .mycard-item{display:flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:6px;padding:6px 9px;margin-bottom:6px;background:var(--card);flex-wrap:wrap}
#sysRoot .mi2{font-size:11px;color:var(--paper);flex:1;min-width:120px}
#sysRoot .mi3{font-size:9.5px;color:var(--tx3)}
#sysRoot .mbtns{display:flex;gap:5px}
#sysRoot .mbtns button{font-family:inherit;font-size:10.5px;padding:3px 10px;border-radius:5px;border:1px solid var(--goldborder2);background:transparent;color:var(--gold2);cursor:pointer}
#sysRoot .looprow{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:6px 10px;margin-bottom:5px;cursor:pointer}
#sysRoot .looprow:active{background:var(--cardh)}
#sysRoot .lr1{display:flex;justify-content:space-between;align-items:baseline;gap:6px;flex-wrap:wrap}
#sysRoot .lid2{font-size:10px;color:var(--gold);white-space:nowrap;letter-spacing:.5px}
#sysRoot .lnm2{font-size:11.5px;color:var(--paper);flex:1}
#sysRoot .lslots{margin-top:3px;display:flex;align-items:center;gap:4px;flex-wrap:wrap}
#sysRoot .lemo{font-size:9px;color:var(--wc);background:var(--bgsoft);border:1px solid var(--line);border-radius:3px;padding:0 5px}
#sysRoot .lstage{font-size:9px;color:var(--gold2);background:var(--bgsoft);border:1px solid var(--goldborder2);border-radius:3px;padding:0 5px;white-space:nowrap}
#sysRoot .lbod{display:none;margin-top:5px;border-top:1px dashed var(--line);padding-top:5px}
#sysRoot .looprow.open .lbod{display:block}
#sysRoot .mtag{font-size:9.5px;color:var(--gold2);letter-spacing:.5px;margin:6px 0 2px}
#sysRoot .tchip{display:inline-block;font-size:9.5px;color:var(--gold2);border:1px solid var(--goldborder2);border-radius:4px;padding:1px 7px;margin:2px 4px 0 0;background:var(--bgsoft)}
#sysRoot .actrow{text-align:center;margin:8px 0 4px}
#sysRoot .actrow .fchip{margin:0 3px}`;
    document.head.appendChild(s);
  },

  /* ---------- 通用原文渲染 ---------- */
  slotQ(name, d){
    if(!d) return '';
    const miss = (d.lines || []).length === 1 && d.lines[0] === '（缺位）';
    let mark = '';
    if(miss) mark = ' <span class="vmark">缺位</span>';
    else if(d.ok) mark = '';
    else mark = ' <span class="vmark">' + (d.v ? '变体' : '摘录') + '</span>';
    return '<div class="slotq"><div class="sq1"><span class="sq2">' + this.esc(name) + '</span>'
      + '<span class="sq3">' + this.esc(d['行'] || '—') + (d['超'] ? ' · 超反应' : '') + mark + '</span></div>'
      + '<div class="sq4 serif">' + this.L(d.lines) + '</div>'
      + (d['超'] ? '<div class="sq4 serif" style="color:var(--gold2)">→ 超反应：' + this.esc(d['超']) + '</div>' : '') + '</div>';
  },
  fourSlots(s){
    return ['伤害', '感慨', '回忆验证', '行动'].map(k => s && s[k] ? this.slotQ(k + '槽', s[k]) : '').join('');
  },
  BK: { lg: '离港', xc: '西沉' },

  /* ═══════════ 拆书模式 ═══════════ */
  chipRow(id, label, opts, cur, act){
    const el = document.getElementById(id); if(!el) return;
    let h = '<span class="chipg">' + label + '</span><div class="fchips">';
    opts.forEach(o => { h += '<button class="fchip serif' + (o.v === cur ? ' on' : '') + '" data-act="' + act + '" data-key="' + o.v + '">' + o.t + '</button>'; });
    el.innerHTML = h + '</div>';
  },
  async renderRead(){
    if(!this.D) return;
    this.chipRow('fchainBook', '书', [{v:'all',t:'五层总览'},{v:'lg',t:'爱意离港'},{v:'xc',t:'爱意西沉'}], this.RS.book, 'pickBook');
    this.chipRow('fchainLayer', '层', [{v:'nar',t:'叙事'},{v:'emo',t:'情感'},{v:'sto',t:'故事'},{v:'wri',t:'写法'},{v:'skl',t:'技巧'}], this.RS.layer, 'pickLayer');
    const D = this.D, cnt = document.getElementById('rcount'), fl = document.getElementById('rflow');
    if(!cnt || !fl) return;
    let h = '';
    if(!this.RS.layer){
      if(this.RS.book === 'all'){
        cnt.textContent = '五层总览 · 点层卡进层，或点书看全书拆解';
        const LAYERS = [
          {id:'nar', 名:'叙事层', sub:'怎么讲：模型件 M1循环引擎/M2追悔镜像/M3追悔轮换/NM-01临界打断 · 导语模型A/B/C', c:'模型' + D.counts.models},
          {id:'emo', 名:'情感层', sub:'围绕哪种情绪：词表v3——负向11＋对比族5＋正向3＋追悔10', c:'词表' + D.counts.emos + '位'},
          {id:'sto', 名:'故事层', sub:'讲什么：故事卡挂情感位·双键（情感码+模型/阶段），点开看原文', c:'故事卡' + D.counts.stories},
          {id:'wri', 名:'写法库', sub:'挂槽位：一槽的写法变体全列（伤害/感慨/回忆/行动/底牌/立局拍/功能件）', c:'写法' + D.counts.w_total},
          {id:'skl', 名:'技巧层', sub:'挂故事的放大器：正式' + D.counts.skills + ' · 待验池' + D.counts.pool, c:'正式+待验'}];
        LAYERS.forEach(L => {
          h += '<div class="lcard clickable" data-act="pickLayer" data-key="' + L.id + '"><div class="lh"><span class="lid">' + L.c + '</span><span class="lnm">' + L.名 + '</span></div><div class="lsub">' + L.sub + '</div></div>';
        });
      } else {
        if(!D.LXC || !D.LLG){ cnt.textContent = '循环原文装载中…'; fl.innerHTML = '<div class="tempty serif">拉取两书循环数据…</div>'; await this.loops(); }
        if(this.RS.book === 'xc'){
          cnt.textContent = '爱意西沉 · 全书34切分单元 · 每单元点开看四槽逐字原文';
          D.LXC.forEach(L => {
            const es = (L.e || []).map(e => '<span class="lemo">' + this.esc(e) + '</span>').join('');
            h += '<div class="looprow"><div class="lr1"><span class="lid2">' + this.esc(L.id) + ' · ' + this.esc(L['行'] || '') + '</span><span class="lnm2">' + this.esc(L.n) + '</span></div>'
              + '<div class="lslots">' + es + '</div><div class="lbod">' + this.fourSlots(L.s)
              + (L.mk ? '<div class="src">模型归属：' + this.esc(L.mk) + '</div>' : '')
              + '<div class="src">→ 对照原文库 L行号</div></div></div>';
          });
        } else {
          cnt.textContent = '爱意离港 · 全书20循环（21微循环）· 每循环点开看四槽逐字原文';
          D.LLG.forEach(L => {
            h += '<div class="looprow"><div class="lr1"><span class="lid2">' + this.esc(L.id) + ' · ' + this.esc(L['行'] || '') + '</span><span class="lnm2">' + this.esc(L.n) + '</span></div>'
              + '<div class="lslots"><span class="lstage">' + this.esc(L['阶段']) + '段</span></div><div class="lbod">'
              + (L['微'] || []).map(m => '<div class="mtag">微循环 ' + this.esc(m.cid) + '</div>' + this.fourSlots(m.s)).join('')
              + '<div class="src">→ 对照原文库 L行号（0-based）</div></div></div>';
          });
        }
        fl.innerHTML = h;
        this.wireLoops(fl);
        return;
      }
    } else if(this.RS.layer === 'nar'){
      cnt.textContent = '叙事层 · 模型7张（点开看结构＋四槽原文实例）';
      D.models.forEach(M => {
        h += '<div class="lcard clickable"><div class="lh"><span class="lnm">' + this.esc(M.n) + '</span><span class="lid">' + this.esc(M.sub) + '</span></div>'
          + '<div class="lsub">' + this.esc(M.slots) + '</div><div class="lbody"><div class="bt">原文实例 · ' + this.esc(M.ex.t) + '</div>'
          + (M.ex.s ? this.fourSlots(M.ex.s) : '<div class="sq4 serif">' + this.L(M.ex.lines) + '</div>') + '</div></div>';
      });
    } else if(this.RS.layer === 'emo'){
      cnt.textContent = '情感层 · 词表v3 29位（点开看逐字原文例与判据）';
      const G = [['neg', '负向族'], ['cmp', '对比族 · E5细分'], ['pos', '正向族'], ['reg', '追悔族 · 错位表达（挂追悔段）']];
      G.forEach(pair => {
        const g = pair[0], name = pair[1];
        h += '<div class="hint">' + name + '</div>';
        D.emos.filter(e => e.g === g).forEach(e => {
          h += '<div class="lcard clickable"><div class="lh"><span class="lid' + (g === 'cmp' ? ' rose' : '') + '">' + this.esc(e.c) + (e.sub ? ' · ' + this.esc(e.sub) : '') + '</span><span class="lnm">' + this.esc(e.n) + '</span></div>'
            + '<div class="lsub">' + this.esc(e.hit) + (e.jud ? ' · 判据：' + this.esc(e.jud) : '') + '</div>'
            + '<div class="lbody">' + (e.ex || []).map(x => this.slotQ(this.BK[x.b] + ' ' + x.loc, { '行': '', lines: x.lines, ok: 1 })).join('') + '</div></div>';
        });
      });
    } else if(this.RS.layer === 'sto'){
      cnt.textContent = '故事层 · 故事卡' + D.counts.stories + '（挂情感位·点开看原文）';
      D.emos.forEach(e => {
        const list = D.STORIES.filter(s => s.e === e.c);
        if(!list.length) return;
        h += '<div class="hint">挂 ' + this.esc(e.c) + ' ' + this.esc(e.n) + ' · ' + list.length + '张</div>';
        list.forEach(s => {
          h += '<div class="lcard clickable"><div class="lh"><span class="lid">' + this.esc(this.BK[s.bk] + '·' + s.unit) + '</span><span class="lnm">' + this.esc(s.n) + '</span><span class="lid rose">' + this.esc(s.e) + '</span></div>'
            + '<div class="lsub">' + this.esc(s['段位'] || '') + (s.mk ? ' · ' + this.esc(s.mk) : '') + '</div>'
            + '<div class="lbody"><div class="bt">原文 · ' + this.esc(s.loc) + '</div><div class="tx serif">' + this.L(s.lines) + '</div>'
            + ((s.tags || []).length ? '<div style="margin-top:5px">' + s.tags.map(t => '<span class="tchip">' + this.esc(t) + '</span>').join('') + '</div>' : '') + '</div></div>';
        });
      });
    } else if(this.RS.layer === 'wri'){
      cnt.textContent = '写法库 · 挂槽位' + D.counts.w_total + '条（点开看逐字原文＋行号）';
      for(const slot in D.W){
        h += '<div class="hint">' + this.esc(slot) + ' · ' + D.W[slot].length + '条</div>';
        D.W[slot].forEach(c => {
          h += '<div class="lcard clickable"><div class="lh"><span class="lid">' + this.esc(c.id) + '</span><span class="lnm">' + this.esc(c.n) + '</span><span class="lid">' + this.esc(this.BK[c.bk]) + '</span></div>'
            + (c.form ? '<div class="lsub">' + this.esc(c.form) + '</div>' : '')
            + '<div class="lbody">' + (c.ex || []).map(x => '<div class="bt">原文 · ' + this.esc(x.loc) + '</div><div class="tx serif">' + this.L(x.lines) + '</div>').join('') + '</div></div>';
        });
      }
    } else if(this.RS.layer === 'skl'){
      cnt.textContent = '技巧层 · 正式' + D.counts.skills + '（点开看两书逐字原文）· 待验池' + D.counts.pool;
      D.SKILLS.forEach(s => {
        h += '<div class="lcard clickable"><div class="lh"><span class="lid">' + this.esc(s.id) + '</span><span class="lnm">' + this.esc(s.n) + '</span><span class="lid">正式</span></div>'
          + '<div class="lsub">' + this.esc(s.m) + '</div>'
          + '<div class="lbody">' + (s.ex || []).map(x => '<div class="bt">原文例 · ' + this.esc(this.BK[x.b] + ' ' + x.loc) + '</div><div class="tx serif">' + this.L(x.lines) + '</div>').join('') + '</div></div>';
      });
      h += '<div class="hint">待验池 · ' + D.POOL.length + '条（等第三本书复现转正·如实分区）</div>';
      D.POOL.forEach(s => {
        h += '<div class="lcard clickable"><div class="lh"><span class="lid">' + this.esc(s.id) + '</span><span class="lnm">' + this.esc(s.n) + '</span><span class="lid">待验</span></div>'
          + '<div class="lsub">' + this.esc(s.note || '') + (s.bk ? ' · ' + this.esc(this.BK[s.bk]) : '') + '</div>'
          + '<div class="lbody">' + ((s.lines || []).length ? '<div class="tx serif">' + this.L(s.lines) + '</div>' : '<div class="src">原文待第三本书补录</div>') + '</div></div>';
      });
    }
    fl.innerHTML = h;
    this.wireExpand(fl);
  },
  wireExpand(fl){ fl.querySelectorAll('.lcard.clickable').forEach(c => c.addEventListener('click', (ev) => { if(ev.target.closest('[data-act]')) return; c.classList.toggle('open'); })); },
  wireLoops(fl){ fl.querySelectorAll('.looprow').forEach(c => c.addEventListener('click', () => c.classList.toggle('open'))); },

  /* ═══════════ 写作模式（装配规则做进筛选·规则不展示） ═══════════ */
  emoGroup(){ const e = this.D.emos.find(x => x.c === this.WS.emo); return e ? e.g : null; },
  emoById(c){ return this.D.emos.find(x => x.c === c); },
  flowOf(){ return this.D.RULES.slotFlow[this.WS.model]; },
  orderedModels(){
    const R = this.D.RULES, g = this.emoGroup();
    let order = (R.modelOrder[g] || []).slice();
    (R.modelExclude[g] || []).forEach(id => { order = order.filter(x => x !== id); });   /* 互斥：不出现 */
    if(g === 'reg'){
      const e = this.emoById(this.WS.emo), sub = (e && e.sub) || '';
      const first = sub.indexOf('轮换') >= 0 ? 'M3' : 'M2';
      order = [first].concat(order.filter(x => x !== first));
    }
    if(this.WS.emo === 'E5e') order = ['C'].concat(order.filter(x => x !== 'C'));      /* 词表：双世对比→C最前 */
    return order.map(id => this.D.models.find(m => m.id === id)).filter(Boolean);
  },
  orderedCards(group, k){
    const base = this.D.W[group] || [];
    const sco = this.D.RULES.slotCardOrder[this.WS.emo];
    let ids = sco && sco[k] ? sco[k] : null;                                            /* 适配排前 */
    if(!ids) return base;
    return base.filter(c => ids.indexOf(c.id) >= 0).sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
      .concat(base.filter(c => ids.indexOf(c.id) < 0));
  },
  initSlots(){
    const R = this.D.RULES, flow = this.flowOf(), g = this.emoGroup();
    this.WS.slots = {};
    flow.seq.forEach((k, i) => {
      const auto = (flow.auto || {})[g];
      if(auto && auto[k]){ this.WS.slots[i] = { k: k, group: flow.groups[i], label: flow.labels[i], idle: true }; return; }  /* 必配·空转自动带上 */
      const must = (flow.must || []).indexOf(k) >= 0 || ((R.slotMustByEmo[g] || []).indexOf(k) >= 0);
      const st = { k: k, group: flow.groups[i], label: flow.labels[i], must: must };
      if(must){ const cards = this.orderedCards(flow.groups[i], k); st.card = cards[0]; }  /* 必配：自动带上（可换卡） */
      this.WS.slots[i] = st;
    });
  },
  slotSettled(st){ return !!(st && (st.idle || st.skip || st.card)); },
  orderedSkills(){
    const R = this.D.RULES, g = this.emoGroup();
    let list = this.D.SKILLS.slice();
    (R.skillExclude[g] || []).forEach(id => { list = list.filter(s => s.id !== id); });  /* 互斥：不出现 */
    const first = [];
    if(this.WS.story){
      const text = [this.WS.story.n, this.WS.story['段位'], this.WS.story.loc, (this.WS.story.tags || []).join(' ')].join(' ');
      (R.skillOrderByStory || []).forEach(pair => {
        if(String(pair[0]).split('|').some(k => text.indexOf(k) >= 0))
          pair[1].forEach(id => { if(first.indexOf(id) < 0) first.push(id); });
      });
    }
    (R.skillOrder[this.WS.emo] || []).forEach(id => { if(first.indexOf(id) < 0) first.push(id); });  /* 适配排前 */
    return list.sort((a, b) => {
      const ia = first.indexOf(a.id), ib = first.indexOf(b.id);
      if(ia < 0 && ib < 0) return 0;
      if(ia < 0) return 1;
      if(ib < 0) return -1;
      return ia - ib;
    });
  },
  allSlotsSettled(){
    const flow = this.flowOf(); if(!flow) return false;
    return flow.seq.every((k, i) => this.slotSettled(this.WS.slots[i]));
  },
  renderWrite(){
    if(!this.D || this.mode !== 'write') return;
    const W = this.WS, el = id => document.getElementById(id);
    if(!el('wflow')) return;
    const STEPS = ['①圈情感', '②选叙事', '③选写法', '④选故事', '⑤添技巧'];
    el('wsteps').innerHTML = STEPS.map((s, i) => {
      const done = (i === 0 && W.emo) || (i === 1 && W.model) || (i === 2 && this.allSlotsSettled()) || (i === 3 && W.story) || (i === 4 && W.skills.length > 0);
      return '<span class="stp' + (i === W.step ? ' cur' : (done ? ' done' : '')) + '"' + (done && i !== W.step ? ' data-act="toStep" data-idx="' + i + '"' : '') + '>' + s + '</span>';
    }).join('');
    let ph = '';
    if(W.emo) ph += '<span class="pk"><b>情感</b>' + this.esc(W.emo) + ' ' + this.esc(this.emoById(W.emo).n) + '<span class="x" data-act="unpick" data-key="emo">✕</span></span>';
    if(W.model) ph += '<span class="pk"><b>叙事</b>' + this.esc(W.model) + '<span class="x" data-act="unpick" data-key="model">✕</span></span>';
    const flow = W.model ? this.flowOf() : null;
    if(flow) flow.seq.forEach((k, i) => {
      const st = W.slots[i]; if(!st) return;
      if(st.idle) ph += '<span class="pk"><b>' + this.esc(st.label.slice(0, 2)) + '</b>空转</span>';
      else if(st.skip) ph += '<span class="pk"><b>' + this.esc(st.label.slice(0, 2)) + '</b>（略）<span class="x" data-act="unpick" data-key="slot" data-idx="' + i + '">✕</span></span>';
      else if(st.card) ph += '<span class="pk"><b>' + this.esc(st.label.slice(0, 2)) + '</b>' + this.esc(st.card.id) + ' ' + this.esc(st.card.n) + '<span class="x" data-act="unpick" data-key="slot" data-idx="' + i + '">✕</span></span>';
    });
    if(W.story) ph += '<span class="pk"><b>故事</b>' + this.esc(W.story.n.slice(0, 14)) + '<span class="x" data-act="unpick" data-key="story">✕</span></span>';
    W.skills.forEach(sk => { ph += '<span class="pk"><b>技巧</b>' + this.esc(sk.id) + ' ' + this.esc(sk.n.slice(0, 8)) + '<span class="x" data-act="unpick" data-key="skill" data-idx="' + sk.id + '">✕</span></span>'; });
    el('wpicked').innerHTML = ph;
    let h = '';
    if(W.step === 0){
      h += '<div class="hint">先圈定要击中哪个情感缺口——卡上直接见原文，圈定后故事清单被它锁定。</div>';
      const G = [['neg', '负向族'], ['cmp', '对比族 · E5细分'], ['pos', '正向族'], ['reg', '追悔族 · 错位表达']];
      G.forEach(pair => {
        const g = pair[0], name = pair[1];
        h += '<div class="hint">' + name + '</div>';
        this.D.emos.filter(e => e.g === g).forEach(e => {
          const ex = e.ex && e.ex[0];
          h += '<div class="emo' + (W.emo === e.c ? ' sel' : '') + '" data-act="pickEmo" data-key="' + e.c + '"><div class="eh">' + this.esc(e.c) + (e.sub ? ' · ' + this.esc(e.sub) : '') + '</div><b>' + this.esc(e.n) + '</b><span>' + this.esc(e.hit) + '</span>'
            + (ex ? '<div class="exq serif">例（' + this.esc(this.BK[ex.b]) + ' ' + this.esc(ex.loc) + '）：<br>' + this.L(ex.lines) + '</div>' : '') + '</div>';
        });
      });
    } else if(W.step === 1){
      h += '<div class="hint">选叙事骨架——模型决定四槽结构，点卡选定。</div>';
      this.orderedModels().forEach(M => {
        const exS = M.ex.s ? (M.ex.s['伤害'] || Object.values(M.ex.s)[0]) : null;
        const exL = exS ? exS.lines : (M.ex.lines || []);
        h += '<div class="lcard clickable" data-act="pickModel" data-key="' + M.id + '"><div class="lh"><span class="lnm">' + this.esc(M.n) + '</span><span class="lid">' + this.esc(M.sub) + '</span></div>'
          + '<div class="lsub">' + this.esc(M.slots) + (exL.length ? '<br><span class="serif" style="color:var(--beata)">例：' + this.esc(exL.join(' ').slice(0, 44)) + '…</span>' : '') + '</div></div>';
      });
    } else if(W.step === 2){
      const flow = this.flowOf();
      const cur = flow.seq.findIndex((k, i) => !this.slotSettled(W.slots[i]));
      if(cur < 0){
        h += '<div class="hint">各槽写法已装配 ✓ —— 点底部「剧情卡」看半成品，或去选故事。</div>';
        h += '<div class="actrow"><button class="fchip serif" data-act="toStep" data-idx="3">去选故事 →</button></div>';
      } else {
        const st = W.slots[cur];
        h += '<div class="hint">第 ' + (cur + 1) + '/' + flow.seq.length + ' 槽：<b>' + this.esc(st.label) + '</b>（写法挂槽位·点选即挂入剧情卡' + (st.must ? '' : '·可略') + '）</div>';
        this.orderedCards(st.group, st.k).forEach(c => {
          const ex = c.ex && c.ex[0];
          h += '<div class="lcard clickable" data-act="pickSlot" data-key="' + c.id + '" data-idx="' + cur + '"><div class="lh"><span class="lid">' + this.esc(c.id) + '</span><span class="lnm">' + this.esc(c.n) + '</span><span class="lid">' + this.esc(this.BK[c.bk]) + '</span></div>'
            + (c.form ? '<div class="lsub">' + this.esc(c.form) + '</div>' : '')
            + (ex ? '<div class="slotq"><div class="sq1"><span class="sq3">' + this.esc(ex.loc) + '</span></div><div class="sq4 serif">' + this.L(ex.lines) + '</div></div>' : '') + '</div>';
        });
        h += '<div class="actrow">'
          + (st.must ? '' : '<button class="fchip serif" data-act="skipSlot" data-idx="' + cur + '">本槽略过 →</button>')
          + '<button class="fchip serif" data-act="toStep" data-idx="3">写法选够了，去选故事 →</button></div>';
      }
    } else if(W.step === 3){
      const locked = this.D.STORIES.filter(s => s.e === W.emo);
      h += '<div class="hint">故事清单被情感 <b>' + this.esc(W.emo) + ' ' + this.esc(this.emoById(W.emo).n) + '</b> 锁定——故事卡挂情感位，点选。</div>';
      locked.forEach(s => {
        h += '<div class="lcard clickable" data-act="pickStory" data-idx="' + this.D.STORIES.indexOf(s) + '"><div class="lh"><span class="lid">' + this.esc(this.BK[s.bk] + '·' + s.unit) + '</span><span class="lnm">' + this.esc(s.n) + '</span><span class="lid rose">' + this.esc(s.e) + '</span></div>'
          + '<div class="lsub">' + this.esc(s['段位'] || '') + (s.mk ? ' · ' + this.esc(s.mk) : '') + '</div>'
          + '<div class="slotq"><div class="sq1"><span class="sq3">' + this.esc(s.loc) + '</span></div><div class="sq4 serif">' + this.L(s.lines) + '</div></div></div>';
      });
      if(!locked.length) h += '<div class="hint">本位暂无故事卡——可不选主故事直接添技巧。</div>';
      h += '<div class="actrow"><button class="fchip serif" data-act="toStep" data-idx="4">不选主故事，去添技巧 →</button></div>';
    } else if(W.step === 4){
      h += '<div class="hint">技巧挂故事的放大器——可叠加多条，也可一条不加。</div>';
      this.orderedSkills().forEach(k => {
        const on = W.skills.find(x => x.id === k.id);
        const ex = k.ex && k.ex[0];
        h += '<div class="lcard clickable" data-act="toggleSkill" data-key="' + k.id + '" style="' + (on ? 'outline:2px solid var(--gold);' : '') + '"><div class="lh"><span class="lid">' + this.esc(k.id) + '</span><span class="lnm">' + this.esc(k.n) + '</span><span class="lid">' + (on ? '已加✓' : '正式') + '</span></div>'
          + '<div class="lsub">' + this.esc(k.m) + '</div>'
          + (ex ? '<div class="slotq"><div class="sq1"><span class="sq3">例 · ' + this.esc(this.BK[ex.b] + ' ' + ex.loc) + '</span></div><div class="sq4 serif">' + this.L(ex.lines) + '</div></div>' : '') + '</div>';
      });
      if(!W.skills.length) h += '<div class="hint">也可以一条不加——直接点底部「剧情卡」。</div>';
    }
    el('wflow').innerHTML = h;
    const pv = el('pvbar');
    if(W.emo || W.model || Object.keys(W.slots).length || W.story || W.skills.length){
      pv.style.display = 'flex';
      el('pvsub').textContent = (W.emo ? 'E:' + W.emo : '') + (W.model ? ' · M:' + W.model : '') + (W.story ? ' · 故事✓' : '') + (W.skills.length ? ' · 技巧×' + W.skills.length : '');
    } else pv.style.display = 'none';
    this.renderMyCards();
  },
  pickEmo(c){ this.WS.emo = c; this.WS.story = null; this.WS.skills = []; this.WS.model = null; this.WS.slots = {}; this.WS.step = 1; this.renderWrite(); },
  pickModel(id){ this.WS.model = id; this.initSlots(); this.WS.step = this.allSlotsSettled() ? 3 : 2; this.renderWrite(); },
  pickSlot(i, id){
    const st = this.WS.slots[i]; if(!st) return;
    st.card = this.orderedCards(st.group, st.k).find(c => c.id === id) || st.card;
    st.skip = false;
    this.WS.step = this.allSlotsSettled() ? 3 : 2;
    this.renderWrite();
  },
  skipSlot(i){ const st = this.WS.slots[i]; if(!st || st.must) return; st.skip = true; st.card = null; this.WS.step = this.allSlotsSettled() ? 3 : 2; this.renderWrite(); },
  pickStory(i){ this.WS.story = this.D.STORIES[i]; this.WS.step = 4; this.renderWrite(); },
  toggleSkill(id){ const i = this.WS.skills.findIndex(x => x.id === id); if(i >= 0) this.WS.skills.splice(i, 1); else { const k = this.D.SKILLS.find(x => x.id === id); if(k) this.WS.skills.push(k); } this.renderWrite(); },
  unpick(k, i){
    const W = this.WS;
    if(k === 'emo'){ W.emo = null; W.model = null; W.slots = {}; W.story = null; W.skills = []; W.step = 0; }
    else if(k === 'model'){ W.model = null; W.slots = {}; W.story = null; W.step = 1; }
    else if(k === 'slot'){ const st = W.slots[i]; if(st){ if(st.must){ st.card = this.orderedCards(st.group, st.k)[0]; } else { st.card = null; st.skip = false; } } W.step = 2; }
    else if(k === 'story'){ W.story = null; W.step = 3; }
    else if(k === 'skill'){ W.skills = W.skills.filter(x => x.id !== i); }
    this.renderWrite();
  },

  /* ═══════════ 剧情卡（逐字原文·纪律第7条） ═══════════ */
  plotTitle(){
    const W = this.WS;
    return (W.emo || '') + (W.model ? '_' + W.model : '') + (W.story ? '_' + W.story.unit : '') + (W.skills.length ? '_T' + W.skills.length : '');
  },
  plotInner(){
    const W = this.WS, D = this.D;
    const e = W.emo ? this.emoById(W.emo) : null;
    const m = W.model ? D.models.find(x => x.id === W.model) : null;
    const st = W.story, stks = W.skills, flow = W.model ? this.flowOf() : null;
    let h = '<h4>剧 情 卡</h4>';
    h += '<div class="pcsub">' + (e ? e.c : '') + (m ? ' ｜ ' + m.n : '') + (st ? ' ｜ 故事 ' + this.esc(st.unit) : '') + (stks.length ? ' ｜ 技巧' + stks.map(k => k.id).join('+') : '') + '</div>';
    if(e){
      h += '<div class="psec"><div class="pt">情感引擎（击中什么）</div><div class="tx"><b>' + this.esc(e.c + ' ' + e.n) + '</b>——' + this.esc(e.hit) + '</div>';
      (e.ex || []).forEach(x => { h += '<div class="ex serif"><div class="src">' + this.esc(this.BK[x.b] + ' ' + x.loc) + '</div>' + this.L(x.lines) + '</div>'; });
      h += '</div>';
    }
    if(m){
      h += '<div class="psec"><div class="pt">叙事骨架（怎么讲）</div><div class="tx"><b>' + this.esc(m.n) + '</b> · ' + this.esc(m.sub) + ' · ' + this.esc(m.slots) + '</div></div>';
      h += '<div class="ex serif"><div class="src">实例 · ' + this.esc(m.ex.t) + '</div>' + (m.ex.s ? this.fourSlots(m.ex.s) : this.L(m.ex.lines)) + '</div>';
    }
    if(flow && Object.keys(W.slots).length){
      h += '<div class="psec"><div class="pt">每槽写法（写法挂槽位）</div>';
      flow.seq.forEach((k, i) => {
        const s = W.slots[i]; if(!s) return;
        if(s.idle){ h += '<div class="tx" style="color:var(--dim)">· ' + this.esc(s.label) + '：（空转·无施害）</div>'; return; }
        if(s.skip){ h += '<div class="tx" style="color:var(--dim)">· ' + this.esc(s.label) + '：（略）</div>'; return; }
        if(!s.card) return;
        h += '<div class="tx">· <b>' + this.esc(s.label) + '</b> → ' + this.esc(s.card.id + ' ' + s.card.n) + '（' + this.esc(this.BK[s.card.bk]) + '）</div>';
        (s.card.ex || []).forEach(x => { h += '<div class="ex serif"><div class="src">' + this.esc(x.loc) + '</div>' + this.L(x.lines) + '</div>'; });
      });
      h += '</div>';
    }
    if(e){
      const neg = ['neg', 'cmp'].indexOf(e.g) >= 0;
      h += '<div class="psec"><div class="pt">' + (neg ? '伤害怎么写' : '暖怎么写') + '</div><div class="tx">' + this.esc(e.hit) + '</div>'
        + (neg ? '<div class="tx" style="color:var(--dim);font-size:11.5px">伤害槽写法直接套用上方所选；可叠加后盾对照极。</div>'
               : '<div class="tx" style="color:var(--dim);font-size:11.5px">伤害槽空转或语义正向漂移，槽位仍在运行。</div>') + '</div>';
    }
    if(st){
      h += '<div class="psec"><div class="pt">主故事（已选）</div><div class="tx"><b>' + this.esc(st.n) + '</b> · ' + this.esc(st['段位'] || '') + (st.mk ? ' · ' + this.esc(st.mk) : '') + '</div>'
        + '<div class="ex serif"><div class="src">' + this.esc(st.loc) + '</div>' + this.L(st.lines) + '</div>'
        + ((st.tags || []).length ? '<div style="margin-top:5px">' + st.tags.map(t => '<span class="tchip">' + this.esc(t) + '</span>').join('') + '</div>' : '') + '</div>';
    }
    if(e){
      const locked = D.STORIES.filter(s => s.e === e.c);
      if(locked.length){
        h += '<div class="psec"><div class="pt">可选故事清单（被情感' + this.esc(e.c) + '锁定）</div>';
        locked.forEach(s => {
          h += '<div class="tx">▸ <b>' + this.esc(this.BK[s.bk] + '·' + s.unit) + ' ' + this.esc(s.n) + '</b>（' + this.esc(s.loc) + '）</div>'
            + '<div class="ex serif">' + this.L(s.lines) + '</div>';
        });
        h += '</div>';
      }
    }
    if(stks.length){
      h += '<div class="psec"><div class="pt">技巧（挂故事的放大器）</div>';
      stks.forEach(k => {
        h += '<div class="tx"><b>' + this.esc(k.id + ' ' + k.n) + '</b>——' + this.esc(k.m) + '</div>';
        (k.ex || []).forEach(x => { h += '<div class="ex serif"><div class="src">' + this.esc(this.BK[x.b] + ' ' + x.loc) + '</div>' + this.L(x.lines) + '</div>'; });
      });
      h += '</div>';
    }
    h += '<div class="pfoot">数据：两书真实拆解（逐字原文＋行号）｜体系馆装配 · ' + new Date().toLocaleString('zh-CN') + '</div>';
    return h;
  },
  openPlot(){
    const pc = document.getElementById('pcover'); if(!pc) return;
    const empty = !(this.WS.emo || this.WS.model || this.WS.story || Object.keys(this.WS.slots).length || this.WS.skills.length);
    if(empty){ toast('先在装配线选一两件'); return; }
    pc.innerHTML = '<div class="plot"><span class="pclose serif" data-act="closePlot">收起 ✕</span>' + this.plotInner()
      + '<div class="pbtns"><button class="serif" data-act="copyPlot">复制全文</button><button class="serif" data-act="saveCard">存到本站</button><button class="pri serif" data-act="exportCard">导出写作卡</button></div></div>';
    pc.style.display = 'block';
    document.body.style.overflow = 'hidden';
  },
  closePlot(){
    const pc = document.getElementById('pcover');
    if(pc){ pc.style.display = 'none'; pc.innerHTML = ''; }
    document.body.style.overflow = '';
  },
  plotText(){
    const pc = document.createElement('div');
    pc.innerHTML = this.plotInner();
    return pc.innerText;
  },
  copyPlot(){
    const t = this.plotText();
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => toast('已复制剧情卡全文'), () => toast('复制失败，请长按选择文本'));
    else toast('请长按选择文本复制');
  },

  /* ---------- 我的卡（localStorage） ---------- */
  lsGet(){ try{ return JSON.parse(localStorage.getItem(this.LSKEY) || '[]'); }catch(e){ return []; } },
  lsSet(a){ try{ localStorage.setItem(this.LSKEY, JSON.stringify(a)); return true; }catch(e){ toast('本站存储失败（隐私模式或已满）——请用「导出写作卡」'); return false; } },
  saveCard(){
    const item = { ts: Date.now(), title: '写作卡_' + this.plotTitle(), html: this.buildExportHTML(), inner: this.plotInner() };
    const a = this.lsGet(); a.unshift(item);
    if(this.lsSet(a)){ toast('已存到本站——见写作模式顶部「我的卡」'); this.renderMyCards(); }
  },
  delCard(i){ const a = this.lsGet(); a.splice(i, 1); this.lsSet(a); this.renderMyCards(); },
  viewCard(i){
    const a = this.lsGet(); if(!a[i]) return;
    const pc = document.getElementById('pcover');
    pc.innerHTML = '<div class="plot"><span class="pclose serif" data-act="closePlot">收起 ✕</span>' + a[i].inner
      + '<div class="pbtns"><button class="pri serif" data-act="exportSaved" data-idx="' + i + '">导出</button></div>'
      + '<div class="pfoot">已存卡·只读——需修改请回装配线重选后另存</div></div>';
    pc.style.display = 'block';
  },
  exportSaved(i){ const a = this.lsGet(); if(a[i]) this.download(a[i].html, a[i].title + '.html'); },
  renderMyCards(){
    const mc = document.getElementById('mycards'); if(!mc) return;
    const a = this.lsGet();
    let h = '<div class="mchead serif" id="mchead">我的卡（本浏览器） ' + a.length + ' 张 ▾</div><div class="mclist">';
    if(!a.length) h += '<div class="hint" style="margin:2px 0 6px">还没存过——装配出剧情卡后点「存到本站」。</div>';
    a.forEach((c, i) => {
      const d = new Date(c.ts);
      h += '<div class="mycard-item"><span class="mi2 serif">' + this.esc(c.title) + '</span><span class="mi3">' + (d.getMonth() + 1) + '-' + d.getDate() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + '</span>'
        + '<div class="mbtns"><button class="serif" data-act="viewCard" data-idx="' + i + '">查看</button><button class="serif" data-act="exportSaved" data-idx="' + i + '">导出</button><button class="serif" data-act="delCard" data-idx="' + i + '">删除</button></div></div>';
    });
    h += '</div>';
    mc.innerHTML = h;
    const head = document.getElementById('mchead');
    if(head) head.addEventListener('click', () => mc.classList.toggle('open'));
  },

  /* ---------- 导出写作卡（独立HTML·逐字原文） ---------- */
  buildExportHTML(){
    const W = this.WS, D = this.D;
    const e = W.emo ? this.emoById(W.emo) : null;
    const m = W.model ? D.models.find(x => x.id === W.model) : null;
    const flow = W.model ? this.flowOf() : null;
    const lp = arr => (arr || []).map(x => this.esc(x)).join('<br>');
    let b = '';
    b += '<h2>写作卡 · ' + (e ? e.c + ' ' + e.n : '') + (m ? ' × ' + m.n : '') + '</h2>';
    if(e){
      b += '<h3>① 情感引擎（击中什么）</h3><p class="hl">' + this.esc(e.c + ' ' + e.n + '——' + e.hit) + '</p>';
      (e.ex || []).forEach(x => { b += '<p class="q">原文例 · ' + this.esc(this.BK[x.b] + ' ' + x.loc) + '<br>' + lp(x.lines) + '</p>'; });
    }
    if(m){
      b += '<h3>② 叙事骨架（怎么讲）</h3><p>' + this.esc(m.n + ' · ' + m.sub + ' · ' + m.slots) + '</p><p class="q">实例 · ' + this.esc(m.ex.t) + '<br>' + (m.ex.s
        ? ['伤害', '感慨', '回忆验证', '行动'].map(k => m.ex.s[k] ? k + '槽（' + this.esc(m.ex.s[k]['行'] || '') + '）：' + lp(m.ex.s[k].lines) : '').filter(Boolean).join('<br>')
        : lp(m.ex.lines)) + '</p>';
    }
    if(flow && Object.keys(W.slots).length){
      b += '<h3>③ 每槽写法（对照着写）</h3>';
      flow.seq.forEach((k, i) => {
        const s = W.slots[i]; if(!s) return;
        if(s.idle){ b += '<p>· ' + this.esc(s.label) + '：（空转·无施害）</p>'; return; }
        if(s.skip){ b += '<p>· ' + this.esc(s.label) + '：（略）</p>'; return; }
        if(!s.card) return;
        b += '<p>· <b>' + this.esc(s.label) + '</b> → ' + this.esc(s.card.id + ' ' + s.card.n) + '（' + this.esc(this.BK[s.card.bk]) + '）</p>';
        (s.card.ex || []).forEach(x => { b += '<p class="q">对标 · ' + this.esc(x.loc) + '<br>' + lp(x.lines) + '</p>'; });
      });
    }
    if(e){
      const neg = ['neg', 'cmp'].indexOf(e.g) >= 0;
      b += '<h3>④ ' + (neg ? '伤害怎么写' : '暖怎么写') + '</h3><p class="hl">' + this.esc(e.hit) + '</p>';
    }
    if(W.story){
      b += '<h3>⑤ 主故事</h3><p><b>' + this.esc(W.story.n) + '</b>（' + this.esc(W.story['段位'] || '') + '）</p><p class="q">' + this.esc(W.story.loc) + '<br>' + lp(W.story.lines) + '</p>';
    }
    if(e){
      const locked = D.STORIES.filter(s => s.e === e.c);
      if(locked.length){
        b += '<h3>⑥ 可选故事清单（被' + this.esc(e.c) + '锁定）</h3>';
        locked.forEach(s => { b += '<p>▸ ' + this.esc(this.BK[s.bk] + '·' + s.unit + ' ' + s.n) + '（' + this.esc(s.loc) + '）<br><span class="q">' + lp(s.lines) + '</span></p>'; });
      }
    }
    if(W.skills.length){
      b += '<h3>⑦ 技巧（放大器）</h3>';
      W.skills.forEach(k => {
        b += '<p><b>' + this.esc(k.id + ' ' + k.n) + '</b>——' + this.esc(k.m) + '</p>';
        (k.ex || []).forEach(x => { b += '<p class="q">例 · ' + this.esc(this.BK[x.b] + ' ' + x.loc) + '<br>' + lp(x.lines) + '</p>'; });
      });
    }
    b += '<p class="foot2">数据：两书真实拆解（逐字原文＋行号）· 体系馆导出 · ' + new Date().toLocaleString('zh-CN') + '</p>';
    return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>写作卡_' + this.esc(this.plotTitle()) + '</title><style>body{font-family:"Songti SC","STSong","SimSun","Noto Serif SC",serif;max-width:640px;margin:16px auto;padding:0 14px;color:#2c3e50;line-height:1.85;background:#faf9f4}h2{color:#8a6d3b;letter-spacing:2px;border-bottom:2px solid #d8c9a8;padding-bottom:6px}h3{color:#8a6d3b;font-size:15px;margin:16px 0 6px}.hl{color:#a83a68;font-weight:600}p{font-size:13.5px;margin:6px 0}.q{background:#fff;border-left:3px solid #d8c9a8;padding:8px 12px;font-size:12.5px;color:#5a5546;border-radius:0 8px 8px 0;margin:6px 0}.foot2{color:#96a0aa;font-size:11px;text-align:center;margin-top:20px;border-top:1px dashed #d8c9a8;padding-top:8px}</style></head><body>' + b + '</body></html>';
  },
  download(html, name){
    try{
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 300);
      toast('已导出写作卡');
    }catch(e){ toast('导出失败：请长按本页保存'); }
  },
  exportCard(){ this.download(this.buildExportHTML(), '写作卡_' + this.plotTitle() + '.html'); }
};
