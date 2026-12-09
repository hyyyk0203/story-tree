/* 库网站模块 v1 —— 写作模型总库（2026-12-09 上站版）
   四级浏览：#/repo 大仓库 → #/repo/<库id> 小仓库 → #/repo/<库id>/<分类id> 二级分类（大说明＋卡墙） → #/repo/<库id>/<分类id>/<卡号> 卡页
   数据：j/data/repo/ 独立数据域（数据方文件零触碰）——v.txt(库版本号·明文·缓存键源)
        + ix.enc(库索引+账面) + cat/<分类>.enc(大说明+卡墙+筛选器) + card/<卡号>.enc(卡页·一卡一enc)
   增量铁律：新库/新分类/新卡 = 源JSON加对象+新enc+索引行（产线：shared/库产线/gen_repo.py），本模块零结构改动
   原文铁律（纪律7）：引文只在卡页全量逐字出现；卡墙小卡只给槽位行号地图，不放原文片段 */
MOD.repo = {
  IX: null, IXV: null, cache: {},
  FS: { book: 'all', form: 'all', status: 'all', emph: 'all' },
  _cssOn: false,
  FORMC: { compressed: '#B4433A', full: '#B4433A', variant: '#8A5A9E', cand: '#8A8377' },
  STATC: { positive: null, hit: '#2A7A4A', variant: '#8A5A9E', pending: '#8A8377' },

  esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); },
  mk(s){ return this.esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); },   /* **粗体** 轻标记（先转义后加粗，安全） */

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
  async loadIx(){
    if(this.IX && this.IXV != null) return true;
    try{
      const v = await this.fetchText('j/data/repo/v.txt');
      if(v == null) return false;
      if(v !== this.IXV){
        this.IX = await decJSON('j/data/repo/ix.enc?vs=' + v);
        this.IXV = v; this.cache = {};
      }
      return true;
    }catch(e){ return false; }
  },
  retry(){ this.IX = null; this.IXV = null; this.route([]); },

  async route(parts){
    if(!await this.loadIx()) return this.fail();
    this.css();
    if(!parts.length) return this.home();
    const rp = this.IX.repos.find(r => r.id === parts[0]);
    if(!rp){ toast('路径不存在'); return this.home(); }
    if(parts.length === 1) return this.repoPage(rp);
    const catRow = (rp.cats || []).find(c => c.id === parts[1] && c.file);
    if(!catRow){ toast('分类不存在'); return this.repoPage(rp); }
    if(parts.length === 2) return this.catPage(rp, catRow);
    if(parts.length === 3) return this.cardPage(rp, catRow, parts[2]);
    toast('路径不存在'); return this.home();
  },

  fail(){
    showSection('模型<em>总库</em>', '写作模型总库 · 独立数据域', (L) => {
      L.innerHTML = '<div class="tempty serif">库数据域拉取失败 · 稍后重试</div>'
        + '<div class="endcap serif" data-act="retry"><span>〔 重试 〕</span></div>';
      this.bindAct(L);
    });
  },

  /* ---------- 一级：大仓库 ---------- */
  home(){
    const IX = this.IX;
    showSection('模型<em>总库</em>', '跑书攒出来的写作军械库：模型 · 技巧 · 解法 · 事件 · 库v' + this.IXV, (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      let h = '<div id="repoRoot">';
      h += '<div class="rh"><div class="rk">三级结构 · 第一级 · 大仓库</div><div class="rt serif">' + this.esc(IX.name) + '</div>'
        + '<div class="rs serif">' + this.mk(IX.sub) + '</div></div>';
      h += '<div class="statgrid">'
        + '<div class="sc"><i>' + IX.stats.repos + '</i><span>小仓库</span></div>'
        + '<div class="sc"><i>' + IX.stats.cats + '</i><span>二级分类（含候选区）</span></div>'
        + '<div class="sc"><i>' + IX.stats.total + '</i><span>卡与条目</span></div>'
        + '<div class="sc warn"><i>' + IX.stats.pending + '</i><span>待拍板</span></div></div>';
      h += '<div class="rnote">' + this.esc(IX.account) + '</div>';
      h += '<div class="rh2">小仓库 · 第二级（点击进入各库）</div><div class="repolist">';
      IX.repos.forEach(rp => {
        h += '<div class="repo" style="--c:' + (rp.c || '#B4433A') + '">'
          + (rp.pending ? '<span class="rpend">待拍板 ' + rp.pending + '</span>' : '')
          + '<div class="rh3" data-act="goRepo" data-key="' + rp.id + '"><span class="rbadge" style="background:' + (rp.c || '#B4433A') + '">' + this.esc(rp.badge) + '</span>' + this.esc(rp.name) + '<span class="rgo">→</span></div>'
          + '<div class="rduty">' + this.mk(rp.duty) + '</div><ul>';
        (rp.cats || []).forEach(c => {
          h += '<li>' + (c.file ? '<span data-act="goCat" data-key="' + rp.id + '/' + c.id + '" class="catlink">' + this.esc(c.name) + '</span>' : '<span class="catdim">' + this.esc(c.name) + '</span>')
            + (c.count != null ? '<i class="cnt">' + c.count + (c.id ? '张' : '条') + '</i>' : (c.sub ? '<i class="cnt">' + this.esc(c.sub) + '</i>' : ''))
            + (c.tag ? '<em class="tag' + (c.tag === '正式' ? ' formal' : ' cand') + '">' + this.esc(c.tag) + '</em>' : '') + '</li>';
        });
        if(rp.candArea) h += '<li><span class="catdim">' + this.esc(rp.candArea) + '</span><i class="cnt">' + rp.candCount + '</i><em class="tag cand">待拍板</em></li>';
        h += '</ul></div>';
      });
      h += '<div class="repo ext"><div class="rh3" style="color:var(--dim)">＋ 扩展位</div><div class="rduty">' + this.esc(IX.ext) + '</div></div>';
      h += '</div>';
      h += '<div class="rh2">待拍板 · 攒库欠账（全部等您一句话）</div>';
      IX.todos.forEach(t => { h += '<div class="todo"><span class="dot"></span><div>' + this.esc(t.t) + '<div class="where">' + this.esc(t.where) + '</div></div></div>'; });
      h += '<div class="rh2">最近入库</div><ul class="recent">';
      IX.recent.forEach(r => { h += '<li><span class="no">' + this.esc(r.no) + '</span><span class="rt2">' + this.esc(r.t) + '</span><i class="dt">' + this.esc(r.dt) + '</i></li>'; });
      h += '</ul></div>';
      V.innerHTML = h;
      this.bindAct(V);
    });
  },

  /* ---------- 二级：小仓库 ---------- */
  repoPage(rp){
    showSection('模型<em>总库</em> · ' + this.esc(rp.name), this.esc(rp.duty.replace(/\*\*/g, '')) + (rp.pending ? ' · 待拍板' + rp.pending : ''), (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      let h = '<div id="repoRoot">';
      h += '<div class="rh" style="padding:22px 22px 18px"><div class="rk">第二级 · 小仓库</div><div class="rt serif" style="font-size:21px">' + this.esc(rp.name) + '</div><div class="rs serif">' + this.mk(rp.intro) + '</div></div>';
      h += '<div class="rh2">' + (rp.id === 'nm' ? '二级分类（正式）＋候选区' : '账面构成 · 本库卡页建设中，按入库工作流逐步铺开') + '</div><div class="repolist">';
      h += '<div class="repo" style="--c:' + (rp.c || '#B4433A') + '"><div class="rduty" style="margin:0">' + this.mk(rp.duty) + '</div><ul>';
      (rp.cats || []).forEach(c => {
        h += '<li>' + (c.file ? '<span data-act="goCat" data-key="' + rp.id + '/' + c.id + '" class="catlink">' + this.esc(c.name) + '</span>' : '<span class="catdim">' + this.esc(c.name) + '</span>')
          + (c.count != null ? '<i class="cnt">' + c.count + (c.id ? '张' : '条') + '</i>' : (c.sub ? '<i class="cnt">' + this.esc(c.sub) + '</i>' : ''))
          + (c.tag ? '<em class="tag' + (c.tag === '正式' ? ' formal' : ' cand') + '">' + this.esc(c.tag) + '</em>' : '') + '</li>';
      });
      if(rp.candArea) h += '<li><span class="catdim">' + this.esc(rp.candArea) + '</span><i class="cnt">' + rp.candCount + '</i><em class="tag cand">待拍板 · 未晋级</em></li>';
      h += '</ul></div></div>';
      h += '</div>';
      V.innerHTML = h;
      this.bindAct(V);
    });
  },

  /* ---------- 三级：二级分类页（大说明＋卡墙） ---------- */
  async catPage(rp, catRow){
    let cat = this.cache['cat:' + catRow.id];
    if(!cat){
      try{ cat = await decJSON('j/data/repo/' + catRow.file + '?vs=' + catRow.vs); this.cache['cat:' + catRow.id] = cat; }
      catch(e){ toast('分类数据拉取失败'); return this.repoPage(rp); }
    }
    showSection('模型<em>总库</em> · ' + this.esc(rp.name), this.esc(cat.name) + ' · 大说明＋卡墙 ' + cat.cards.length + '张', (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      let h = '<div id="repoRoot">';
      /* —— 正上方：大说明 —— */
      h += '<div class="rh cat"><div class="rk">' + this.esc(rp.name) + ' › 二级分类 › 大说明</div>'
        + '<div class="rt serif">' + this.esc(cat.code) + ' · ' + this.esc(cat.name) + '</div>'
        + '<div class="rs serif">' + this.mk(cat.def) + '</div><div class="rmeta">'
        + cat.meta.map(m => '<span>' + this.esc(m) + '</span>').join('') + '</div></div>';
      cat.sections.forEach(s => {
        h += '<div class="rpanel"><div class="rh2" style="margin-bottom:10px">' + this.esc(s.h) + '</div>';
        if(s.uquote) h += this.uquote(s.uquote);
        if(s.table) h += this.table(s.table);
        if(s.forms){
          h += '<div class="formgrid">' + s.forms.map(f =>
            '<div class="formcard"><h4>' + this.esc(f.name) + '</h4><p>' + this.mk(f.text) + '</p></div>').join('') + '</div>';
        }
        if(s.note) h += '<div class="rnote">' + this.mk(s.note) + '</div>';
        h += '</div>';
      });
      /* —— 下方：筛选器（吸顶）＋卡墙 —— */
      h += '<div class="rfbar" id="repoFbar"></div><div class="rwall" id="repoWall"></div>';
      h += '<div class="rnote" style="margin-top:14px">' + this.esc(cat.wallNote) + '</div>';
      h += '</div>';
      V.innerHTML = h;
      this.renderFbar(cat);
      this.renderWall(cat);
      this.bindAct(V);
    });
  },

  renderFbar(cat){
    const el = document.getElementById('repoFbar'); if(!el) return;
    const G = [['book', '书'], ['form', '形态'], ['status', '状态'], ['emph', '槽位侧重']];
    let h = '';
    G.forEach(pair => {
      const k = pair[0], label = pair[1], opts = cat.filters[k] || [];
      h += '<div class="fgroup"><span class="flabel">' + label + '</span><div class="fchips">'
        + opts.map(o => '<button class="fchip serif' + (this.FS[k] === o.v ? ' on' : '') + '" data-act="fchip" data-key="' + k + '" data-v="' + this.esc(o.v) + '">' + this.esc(o.t) + '</button>').join('')
        + '</div></div>';
    });
    el.innerHTML = h;
  },
  matchFS(c){
    const F = this.FS;
    return (F.book === 'all' || c.book === F.book)
      && (F.form === 'all' || c.form === F.form)
      && (F.status === 'all' || c.status === F.status)
      && (F.emph === 'all' || (c.emph || []).indexOf(F.emph) >= 0);
  },
  renderWall(cat){
    const wall = document.getElementById('repoWall'); if(!wall) return;
    const shown = cat.cards.filter(c => this.matchFS(c));
    let h = '<div class="fcount serif">当前显示 ' + shown.length + ' / ' + cat.cards.length + ' 张</div>';
    if(!shown.length){
      h += '<div class="tempty serif">本筛选组合下 0 张卡——候选池里可能有待拍板的近邻</div>';
    } else {
      h += '<div class="cards">';
      shown.forEach(c => {
        const col = this.FORMC[c.form] || '#B4433A';
        const scol = this.STATC[c.status] || col;
        h += '<div class="rcard' + (c.form === 'cand' ? ' cand' : '') + '" style="--rc:' + col + '">'
          + '<div class="chead"><span class="cbadge" style="background:' + col + '">' + this.esc(c.id) + '</span>'
          + (c.badges || []).map((b, i) => '<span class="csub" style="color:' + (i === 0 ? scol : '#B07A2A') + '">' + this.esc(b) + '</span>').join('')
          + '</div><div class="cbrief serif">' + this.esc(c.brief) + '</div>'
          + '<div class="cslot">' + (c.slotmap || []).map(m => '<span class="cm">' + this.esc(m[0]) + '</span>→<b>' + this.esc(m[1]) + '</b>').join('<span class="sep">｜</span>') + '</div>'
          + '<div class="cana">' + this.mk(c.ana) + '</div>'
          + '<div class="cfoot">' + (c.cardFile
            ? '<span class="cgo" data-act="goCard" data-key="' + this.esc(c.id) + '">看卡 →</span>'
            : '<span class="cgo dim">卡页待铺</span>') + '</div></div>';
      });
      h += '</div>';
    }
    wall.innerHTML = h;
  },

  /* ---------- 四级：卡页 ---------- */
  async cardPage(rp, catRow, cardId){
    let cat = this.cache['cat:' + catRow.id];
    if(!cat){
      try{ cat = await decJSON('j/data/repo/' + catRow.file + '?vs=' + catRow.vs); this.cache['cat:' + catRow.id] = cat; }
      catch(e){ toast('分类数据拉取失败'); return this.repoPage(rp); }
    }
    const crow = cat.cards.find(c => c.id === cardId);
    if(!crow || !crow.cardFile){ toast('卡页不存在（待铺）'); return this.catPage(rp, catRow); }
    let card = this.cache['card:' + cardId];
    if(!card){
      try{ card = await decJSON('j/data/repo/' + crow.cardFile + '?vs=' + crow.cardVs); this.cache['card:' + cardId] = card; }
      catch(e){ toast('卡页拉取失败'); return this.catPage(rp, catRow); }
    }
    showSection('模型<em>总库</em> · ' + this.esc(cat.name), this.esc(card.id) + ' · 卡页', (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      let h = '<div id="repoRoot">';
      /* 区块1+2｜卡头＋定位 */
      h += '<div class="rh card"><div class="rk">卡页 · ' + this.esc(rp.name) + ' › ' + this.esc(cat.name) + '</div>'
        + '<div class="rt serif" style="font-size:20px">' + this.esc(card.title) + '</div>'
        + '<div class="rs serif">' + this.mk(card.def) + '</div><div class="rmeta">'
        + card.headbadges.map(b => '<span>' + this.esc(b) + '</span>').join('') + '</div></div>';
      h += '<div class="rpanel"><div class="rh2" style="margin-bottom:10px">定位 · 这个单元在哪</div><table class="ledger">'
        + card.loc.map(r => '<tr><td class="k">' + this.esc(r[0]) + '</td><td>' + this.esc(r[1]) + '</td></tr>').join('') + '</table></div>';
      /* 区块3｜原文逐字（铁律区） */
      h += '<div class="rpanel" style="border-left:3px solid var(--gold)"><div class="rh2" style="margin-bottom:10px">原文 · 全量逐字＋行号，换行与原书一致</div>'
        + '<div class="quotes">' + card.quotes.map(q =>
          '<div class="qrow"><span class="ln">' + this.esc(q.ln) + '</span><span class="qt serif">' + this.esc(q.t) + '</span></div>').join('') + '</div>'
        + '<div class="rnote">' + this.esc(card.quoteNote) + '</div></div>';
      /* 区块4｜怎么研究的（判定留痕） */
      h += '<div class="rpanel"><div class="rh2" style="margin-bottom:10px">研究 · 怎么研究的（判定留痕）</div>'
        + this.table(card.research.table, true)
        + '<div class="cana" style="margin-top:10px">' + this.mk(card.research.verdict) + '</div>'
        + this.uquote(card.research.basis) + '</div>';
      /* 区块5｜侧重差异（核心区） */
      h += '<div class="rpanel" style="border-left:3px solid #B4433A"><div class="rh2" style="margin-bottom:10px">侧重差异 · 写细（同样四段式，他怎么写这种侧重／我怎么写）</div>'
        + '<div class="h3">' + this.esc(card.focus.h1) + '</div>' + this.table(card.focus.cmp)
        + '<div class="h3" style="margin-top:18px">' + this.esc(card.focus.h2) + '</div>'
        + card.focus.paras.map(p => '<div class="cana" style="margin-top:8px">' + this.mk(p) + '</div>').join('')
        + '<div class="h3" style="margin-top:18px">' + this.esc(card.focus.h3) + '</div>'
        + '<div class="twocol"><div class="sidecard he"><h4>他（原作者）怎么写这种侧重</h4><p>' + this.mk(card.focus.he) + '</p></div>'
        + '<div class="sidecard me"><h4>我怎么写（复用时每槽的旋钮）</h4><p style="margin-bottom:6px">' + this.mk(card.focus.me) + '</p>'
        + Object.keys(card.focus.dials).map(k => '<div class="dialrow"><span class="dk">' + this.esc(k) + '</span>'
          + card.focus.dials[k].map(d => '<span class="slotdial">' + this.esc(d) + '</span>').join('') + '</div>').join('')
        + '</div></div>' + this.uquote(card.focus.uquote) + '</div>';
      /* 区块6｜要领＋关联＋记账 */
      h += '<div class="rpanel"><div class="rh2" style="margin-bottom:10px">要领 · 拿这个模型自己写时过一遍</div><ul class="cklist">'
        + card.tips.map(t => '<li>' + this.mk(t) + '</li>').join('') + '</ul></div>';
      h += '<div class="rpanel"><div class="rh2" style="margin-bottom:10px">关联卡与挂载</div><ul class="relgrid">'
        + card.rel.map(r => '<li><span class="no">' + this.esc(r.no) + '</span>'
          + (r.go === 'cat' ? '<span class="catlink" data-act="goCat" data-key="' + rp.id + '/' + cat.id + '">' + this.esc(r.t) + '</span>' : '<span>' + this.mk(r.t) + '</span>') + '</li>').join('')
        + '</ul></div>';
      h += '<div class="rpanel"><div class="rh2" style="margin-bottom:10px">入库记账</div><table class="ledger">'
        + card.ledger.map(r => '<tr><td class="k">' + this.esc(r[0]) + '</td><td>' + this.esc(r[1]) + '</td></tr>').join('') + '</table></div>';
      h += '<div class="endcap serif" style="display:flex;gap:34px;justify-content:center">'
        + '<span data-act="goCat" data-key="' + rp.id + '/' + cat.id + '">〔 返回卡墙 〕</span>'
        + '<span data-act="goRepo" data-key="' + rp.id + '">〔 ' + this.esc(rp.name) + ' 〕</span>'
        + '<span data-act="goHome">〔 大仓库 〕</span></div></div>';
      V.innerHTML = h;
      this.bindAct(V);
    });
  },

  /* ---------- 通用组件 ---------- */
  uquote(q){ return '<div class="uq"><span class="who">' + this.esc(q.who) + '</span>' + this.esc(q.text) + '</div>'; },
  table(t, okCol){
    let h = '<div class="tw"><table><tr>' + t.head.map(x => '<th>' + this.esc(x) + '</th>').join('') + '</tr>';
    t.rows.forEach(r => {
      h += '<tr>' + r.map((x, i) => '<td' + (i === 0 ? ' class="sk"' : '') + '>' + (okCol && i === r.length - 1 && /^\s*✓/.test(x) ? '<span class="okb">' + this.esc(x) + '</span>' : this.mk(x)) + '</td>').join('') + '</tr>';
    });
    return h + '</table></div>';
  },
  bindAct(root){
    if(root._repoBound) return; root._repoBound = true;   /* 防重复挂监听 */
    root.addEventListener('click', (ev) => {
      const t = ev.target.closest('[data-act]'); if(!t) return;
      const a = t.dataset.act, k = t.dataset.key, v = t.dataset.v;
      if(a === 'retry') this.retry();
      else if(a === 'goRepo') go('#/repo/' + k);
      else if(a === 'goCat') go('#/repo/' + k);
      else if(a === 'goHome') go('#/repo');
      else if(a === 'goCard') go('#/repo/nm/m1/' + k);
      else if(a === 'fchip'){
        this.FS[k] = v;
        const cat = this.cache['cat:m1'];
        if(cat){ this.renderFbar(cat); this.renderWall(cat); }
      }
    });
  },

  /* ---------- 样式（站点变量适配昼夜双主题） ---------- */
  css(){
    if(this._cssOn) return; this._cssOn = true;
    const s = document.createElement('style'); s.textContent = `
#repoRoot .rh{background:var(--card);border:1px solid var(--goldborder);border-radius:12px;padding:26px 24px 20px;margin-bottom:16px;position:relative}
#repoRoot .rh.cat{background:linear-gradient(135deg,rgba(180,67,58,.16),rgba(138,68,60,.08));border-color:rgba(180,67,58,.4)}
#repoRoot .rh.card{background:linear-gradient(135deg,rgba(180,67,58,.14),rgba(138,68,60,.06));border-color:rgba(180,67,58,.35)}
#repoRoot .rk{font-size:10.5px;letter-spacing:3px;color:var(--gold2);margin-bottom:6px}
#repoRoot .rt{font-size:23px;font-weight:700;letter-spacing:1px;color:var(--paper)}
#repoRoot .rs{font-size:12.5px;color:var(--dim);margin-top:8px;line-height:1.8}
#repoRoot .rs b{color:var(--gold2)}
#repoRoot .rmeta{margin-top:12px;display:flex;flex-wrap:wrap;gap:6px}
#repoRoot .rmeta span{background:var(--bgsoft);border:1px solid var(--line);border-radius:14px;padding:2px 11px;font-size:10.5px;color:var(--dim)}
#repoRoot .statgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px}
@media(max-width:560px){#repoRoot .statgrid{grid-template-columns:repeat(2,1fr)}}
#repoRoot .sc{background:var(--card);border:1px solid var(--line);border-top:2.5px solid var(--gold);border-radius:8px;text-align:center;padding:12px 4px 9px}
#repoRoot .sc i{font-style:normal;font-size:22px;font-weight:800;color:var(--gold2);font-family:Georgia,serif}
#repoRoot .sc span{display:block;font-size:10px;color:var(--dim);margin-top:2px;letter-spacing:1px}
#repoRoot .sc.warn{border-top-color:#B07A2A}
#repoRoot .sc.warn i{color:#B07A2A}
#repoRoot .rnote{font-size:11.5px;color:var(--dim);background:var(--bgsoft);border:1px dashed var(--line);border-radius:8px;padding:9px 13px;line-height:1.8}
#repoRoot .rh2{font-size:15px;letter-spacing:2px;color:var(--gold);margin:20px 0 10px;padding-bottom:8px;border-bottom:1px solid var(--line)}
#repoRoot .repolist{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:640px){#repoRoot .repolist{grid-template-columns:1fr}}
#repoRoot .repo{background:var(--card);border:1px solid var(--line);border-left:3px solid var(--c,#B4433A);border-radius:10px;padding:14px 16px 12px;position:relative}
#repoRoot .repo.ext{border:1.5px dashed var(--line);border-left:1.5px dashed var(--line);background:transparent}
#repoRoot .rh3{font-size:15px;font-weight:700;color:var(--paper);display:flex;align-items:center;gap:7px;margin-bottom:5px}
#repoRoot .repo[data-act]>.rh3{cursor:pointer}
#repoRoot .repo[data-act]>.rh3:active{opacity:.75}
#repoRoot .rgo{margin-left:auto;color:var(--gold2);font-size:13px;opacity:.85}
#repoRoot .rbadge{color:#fff;font-size:11.5px;border-radius:5px;padding:1px 8px;letter-spacing:1px}
#repoRoot .rpend{position:absolute;top:10px;right:12px;background:rgba(176,122,42,.14);color:#B07A2A;border:1px solid rgba(176,122,42,.4);font-size:10px;border-radius:10px;padding:0 8px}
#repoRoot .rduty{font-size:11.5px;color:var(--dim);line-height:1.75;margin-bottom:8px}
#repoRoot .rduty b{color:var(--paper)}
#repoRoot .repo ul{list-style:none}
#repoRoot .repo li{font-size:12px;padding:5px 0;border-bottom:1px dashed var(--line);color:var(--paper)}
#repoRoot .repo li:last-child{border-bottom:none}
#repoRoot .repo li .catlink{color:var(--gold2);cursor:pointer;font-weight:600}
#repoRoot .repo li .catlink:active{color:var(--gold)}
#repoRoot .repo li .catdim{color:var(--dim)}
#repoRoot .repo li .cnt{float:right;color:var(--dim);font-size:11px;font-style:normal}
#repoRoot .repo li .tag{display:inline-block;font-size:9.5px;border-radius:4px;padding:0 5px;margin-left:6px;vertical-align:1px;font-style:normal}
#repoRoot .tag.formal{color:#2A7A4A;background:rgba(42,122,74,.12);border:1px solid rgba(42,122,74,.35)}
#repoRoot .tag.cand{color:#B07A2A;background:rgba(176,122,42,.1);border:1px solid rgba(176,122,42,.35)}
#repoRoot .todo{display:flex;gap:9px;padding:8px 0;border-bottom:1px dashed var(--line);font-size:12.5px;color:var(--paper);line-height:1.7}
#repoRoot .todo:last-child{border-bottom:none}
#repoRoot .todo .dot{flex:0 0 auto;width:7px;height:7px;border-radius:50%;background:#B4433A;margin-top:8px}
#repoRoot .todo .where{color:var(--dim);font-size:11px;margin-top:1px}
#repoRoot .recent{list-style:none}
#repoRoot .recent li{display:flex;gap:9px;padding:6px 0;border-bottom:1px dashed var(--line);font-size:12.5px;color:var(--paper);align-items:baseline}
#repoRoot .recent li:last-child{border-bottom:none}
#repoRoot .recent .no{font-family:ui-monospace,Consolas,monospace;font-size:11px;color:var(--gold2);flex:0 0 62px}
#repoRoot .recent .rt2{flex:1}
#repoRoot .recent .dt{color:var(--dim);font-size:10.5px;font-style:normal}
#repoRoot .rpanel{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:18px 18px 16px;margin-bottom:16px}
#repoRoot .uq{background:rgba(201,162,75,.07);border-left:3px solid var(--gold);border-radius:0 8px 8px 0;padding:10px 14px;font-size:12.5px;line-height:1.9;color:var(--paper);margin-top:10px}
#repoRoot .uq .who{font-size:10px;color:var(--gold2);letter-spacing:1px;display:block;margin-bottom:3px}
#repoRoot .tw{overflow-x:auto}
#repoRoot table{width:100%;border-collapse:collapse;font-size:12px}
#repoRoot th{background:var(--lvlbg);color:var(--gold2);padding:7px 9px;text-align:left;font-weight:600;border-bottom:1.5px solid var(--goldborder);white-space:nowrap}
#repoRoot td{padding:7px 9px;border-bottom:1px dashed var(--line);vertical-align:top;line-height:1.75;color:var(--paper)}
#repoRoot td b{color:var(--gold2)}
#repoRoot td.sk{white-space:nowrap;color:var(--gold2);font-weight:600}
#repoRoot .okb{color:#2A7A4A;background:rgba(42,122,74,.12);border:1px solid rgba(42,122,74,.35);border-radius:4px;padding:0 7px;font-size:11px;white-space:nowrap}
#repoRoot .formgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:640px){#repoRoot .formgrid{grid-template-columns:1fr}}
#repoRoot .formcard{border:1px solid var(--line);border-radius:8px;padding:12px 14px;background:var(--bgsoft)}
#repoRoot .formcard h4{font-size:13.5px;color:var(--gold2);margin-bottom:4px;letter-spacing:1px}
#repoRoot .formcard p{font-size:12px;color:var(--paper);line-height:1.8}
#repoRoot .formcard p b{color:var(--gold2)}
#repoRoot .rfbar{position:sticky;top:0;z-index:30;background:var(--card);border:1px solid var(--goldborder);border-radius:10px;padding:11px 14px 9px;margin-bottom:12px;box-shadow:0 2px 10px rgba(0,0,0,.12)}
#repoRoot .fgroup{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap;padding:3px 0}
#repoRoot .flabel{flex:0 0 58px;font-size:10.5px;color:var(--dim);letter-spacing:1px}
#repoRoot .fchips{display:flex;flex-wrap:wrap;gap:5px}
#repoRoot .fchip{font-family:inherit;font-size:11px;padding:2px 11px;border-radius:13px;border:1px solid var(--goldborder2);background:transparent;color:var(--dim);cursor:pointer;letter-spacing:.5px}
#repoRoot .fchip.on{background:var(--gold);border-color:var(--gold);color:#141417}
#repoRoot .fcount{font-size:11px;color:var(--dim);margin:2px 0 8px;letter-spacing:1px}
#repoRoot .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
#repoRoot .rcard{background:var(--card);border:1px solid var(--line);border-left:3px solid var(--rc);border-radius:9px;padding:14px 15px 12px}
#repoRoot .rcard.cand{border-left-style:dashed;opacity:.88}
#repoRoot .chead{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:7px}
#repoRoot .cbadge{color:#fff;font-weight:700;font-size:11px;border-radius:5px;padding:1px 8px;letter-spacing:.5px;font-family:ui-monospace,Consolas,monospace}
#repoRoot .csub{font-size:10.5px;font-weight:600;border-radius:4px;padding:1px 8px;background:var(--bgsoft);border:1px solid var(--line)}
#repoRoot .cbrief{font-size:13.5px;font-weight:600;color:var(--paper);margin-bottom:6px}
#repoRoot .cslot{background:var(--bgsoft);border:1px dashed var(--line);border-radius:7px;padding:7px 10px;margin:4px 0 9px;font-size:11px;line-height:1.9}
#repoRoot .cslot .cm{font-family:ui-monospace,Consolas,monospace;color:var(--dim)}
#repoRoot .cslot b{color:var(--gold2);font-weight:600}
#repoRoot .cslot .sep{color:var(--dim);opacity:.5;margin:0 3px}
#repoRoot .cana{font-size:11.5px;color:var(--paper);background:var(--lvlbg);border:1px solid var(--line);border-radius:8px;padding:9px 12px;line-height:1.85}
#repoRoot .cana b{color:var(--gold2)}
#repoRoot .cfoot{display:flex;margin-top:9px}
#repoRoot .cgo{margin-left:auto;font-size:12px;font-weight:700;color:var(--gold);cursor:pointer}
#repoRoot .cgo.dim{color:var(--dim);opacity:.7;cursor:default}
#repoRoot .quotes{background:var(--ogbg);border:1px dashed var(--goldborder2);border-radius:8px;padding:12px 14px;margin:4px 0 10px}
#repoRoot .qrow{display:flex;gap:9px;padding:3px 0}
#repoRoot .ln{flex:0 0 38px;color:var(--dim);font-size:10.5px;font-family:ui-monospace,Consolas,monospace;padding-top:4px;text-align:right}
#repoRoot .qt{font-size:14.5px;color:var(--ogtext);line-height:1.95}
#repoRoot .h3{font-size:13.5px;color:var(--gold2);margin:14px 0 8px;letter-spacing:1px}
#repoRoot .twocol{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:10px}
@media(max-width:640px){#repoRoot .twocol{grid-template-columns:1fr}}
#repoRoot .sidecard{border:1px solid var(--line);border-radius:9px;padding:12px 14px;background:var(--bgsoft)}
#repoRoot .sidecard h4{font-size:13px;margin-bottom:6px;color:var(--gold2)}
#repoRoot .sidecard.he{border-top:2.5px solid #B4433A}
#repoRoot .sidecard.me{border-top:2.5px solid #2A7A4A}
#repoRoot .sidecard p{font-size:11.8px;color:var(--paper);line-height:1.85}
#repoRoot .sidecard p b{color:var(--gold2)}
#repoRoot .dialrow{margin:5px 0 2px}
#repoRoot .dk{font-size:11px;color:var(--gold2);font-weight:700;margin-right:5px}
#repoRoot .slotdial{display:inline-block;font-size:10.5px;border:1px solid var(--line);border-radius:5px;padding:1px 7px;margin:2px 3px 2px 0;background:var(--bgsoft);color:var(--paper)}
#repoRoot .cklist{list-style:none}
#repoRoot .cklist li{padding:6px 0 6px 24px;position:relative;border-bottom:1px dashed var(--line);font-size:12.2px;color:var(--paper);line-height:1.8}
#repoRoot .cklist li:last-child{border-bottom:none}
#repoRoot .cklist li::before{content:"✓";position:absolute;left:4px;color:#2A7A4A;font-weight:700}
#repoRoot .cklist li b{color:var(--gold2)}
#repoRoot .relgrid{list-style:none}
#repoRoot .relgrid li{padding:6px 0;border-bottom:1px dashed var(--line);font-size:12.2px;line-height:1.75;color:var(--paper)}
#repoRoot .relgrid li:last-child{border-bottom:none}
#repoRoot .relgrid .no{font-family:ui-monospace,Consolas,monospace;color:var(--dim);font-size:11px;margin-right:7px}
#repoRoot .relgrid .catlink{color:var(--gold2);cursor:pointer;font-weight:600}
#repoRoot table.ledger td{border-bottom:1px dashed var(--line);font-size:12.2px}
#repoRoot table.ledger td.k{width:76px;color:var(--dim);white-space:nowrap}`;
    document.head.appendChild(s);
  }
};
