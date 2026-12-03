/* 节拍树模块·终版重写（2026-12-03 09:30用户裁决·两步走第二步：全量重写框架+内容·26项清单逐项打勾）
   架构：TI聚合索引秒开+V册按需展开（原文库成功经验）｜功能：6cc3a终版全套+用户裁决新版调度对照
   09:30用户裁决·调度对照新版逻辑：①候选池含本书（自己的树自己调度，不只对别人书）②ptype节拍功能=必要条件（一票否决——写落阵的对写转正的不是一个事儿）
   ③主体计分=素材复合标签（角色w×功能g——"男主压迫"对"男主压迫"才有效，单功能对上不算）命中一个+2分
   ④位置两档惩罚：进度差≤50%=轻惩罚（差×0.4封顶0.2——同分时近的排前的排序级作用）；>50%=重惩罚（0.2+超出×4——隔太远权重压制） */
window.TF = {role: null, slot: null, grp: null, f: null};      // 四层漏斗选态
window.CURB = -1;                                               // -1=本树全部书聚合
window.TI = null; window._tiver = '';                           // TI聚合索引+其版本戳（内存缓存·ver变才重拉）
window.VPOOL = {};                                              // V册缓存池（按需拉·checkVer的VER变时统一清）
window.TB = {};                                                 // 12-03 10:01分片架构：TB书片池（懒拉流式渲染——新书=新TB片，旧片永不重写）
window.BL = null;                                               // BL02关联标签册（展开态懒拉）
window.BErr = {                                                 // 标错仓库（localStorage持久
  get(){ try{ return JSON.parse(localStorage.getItem('cockpit_berrs') || '[]'); }catch(e){ return []; } },
  save(a){ localStorage.setItem('cockpit_berrs', JSON.stringify(a)); },
  add(k, obj){ const a = this.get(); if(!a.find(x => x.k === k)){ a.push(Object.assign({k}, obj)); this.save(a); } },
  del(k){ this.save(this.get().filter(x => x.k !== k)); }
};
window.bookOpen = false;
const PTC = {'入账': '#6aa1ff', '加码': '#ff6a7a', '变阵': '#ffa94d', '落词': '#c084fc', '收拍': '#8ce99a'};   // 拍型徽章色（调度必要条件的六分色）
const SLOTC = {'动作': '#d97757', '台词': '#e0b25c', '台词·转': '#d4bf8a', '神态': '#9aa3b5', '心理': '#7f8ea8', '画面': '#6f9e6f', '旁白': '#a8a196', '回忆': '#8b7fb8', '预期': '#c58fb0', '群像': '#b5a16f', '信息差': '#5f9ea0', '设定': '#8f9296', '判词': '#d93050', '事件': '#9aa3b5'};
window.tReset = function(){ window.TF = {role: null, slot: null, grp: null, f: null}; tRefresh(); };
async function ensureVol(bk){                                   // [清单7] V册按需拉（一册一次终身缓存——展开态数据源）
  if(window.VPOOL[bk]) return window.VPOOL[bk];
  const v = window.TI.vols[bk];
  window.VPOOL[bk] = decJSON('j/data/beats/' + v.f).catch(() => null);
  return window.VPOOL[bk];
}
window.ensureVol = ensureVol;
function bookFirstGn(bk){                                       // 书首拍的全局号（跨书全局号→书内拍序换算基准）
  const b = window.TI.beats.find(x => x.bk === bk);
  return b ? b.gn : 1;
}
window.bookFirstGn = bookFirstGn;
async function ensureBL(){                                      // BL02关联标签册懒拉（展开态一次）
  if(window.BL) return window.BL;
  try{ window.BL = await decJSON('j/data/beats/BL02.enc'); }catch(e){ window.BL = {}; }
  return window.BL;
}
window.ensureBL = ensureBL;
function ensureTB(bk){                                        // TB书片懒拉（片到即渲该书——流式；片拍打bk书号戳供dbt/展开定位）
  if(window.TB[bk]) return window.TB[bk];
  const v = window.TI.vols[bk];
  window.TB[bk] = decJSON('j/data/' + v.tb + '?v=' + (window._dver || '20')).then(tb => { if(tb && tb.beats) tb.beats.forEach(bt => bt.bk = bk); return tb; }).catch(() => null);
  return window.TB[bk];
}
window.ensureTB = ensureTB;
function compTags(bt){                                          // 拍的复合标签集合（角色w×功能g——用户裁决：复合才算有效重叠）
  const set = new Set();
  (bt.mats || []).forEach(m => { if(m.w && m.g) set.add(m.w + '·' + m.g); });
  return [...set];
}
window.compTags = compTags;
function bookChips(bk){                                        // 锁书chips（片内实算）
  const tb = window.TB[bk]; const role = {}, slot = {};
  tb.beats.forEach(bt => bt.mats.forEach(m => { role[m.w] = (role[m.w] || 0) + 1; slot[m.s] = (slot[m.s] || 0) + 1; }));
  return {role, slot, grp: {}};
}
window.bookChips = bookChips;
window.tRefresh = async function(){ const __ps = [];   // 12-03 10:14修（用户报'分类标签没了'）：async化——TB池存Promise必须await，此前pool0拿Promise当片读beats=undefined全跳过=四层chips只剩'全部'空壳的真根
  const agg = window.CURB < 0;
  const bc = document.getElementById('tbook');                  // [清单9] 层0书签条
  if(bc){
    let h = '<span class="tchip' + (agg ? ' on' : '') + '" onclick="window.CURB=-1;window.TF={role:null,slot:null,grp:null,f:null};tRefresh()">全部</span>';
    window.TI.vols.forEach((b, bi) => {
      h += '<span class="tchip' + (window.CURB === bi ? ' on' : '') + (window.__bkw ? '' : ' bkh') + '" onclick="window.CURB=' + bi + ';window.TF={role:null,slot:null,grp:null,f:null};tRefresh()">' + b.name + ' ' + b.nv + '</span>';
    });
    h += '<span class="tchip" onclick="window.__bkw=!window.__bkw;tRefresh()">' + (window.__bkw ? '…收' : '…') + '</span>';
    bc.innerHTML = h;
  }
  const chips = (window.CURB >= 0 && window.TB[window.CURB]) ? bookChips(window.CURB) : window.TI.chips;   // chips：锁书用该片实算·全树用TI预聚
  const pool0 = []; const _seen = [];
  for(let bk = 0; bk < window.TI.vols.length; bk++){
    if(window.CURB >= 0 && bk !== window.CURB) continue;
    const tb = await (window.TB[bk] || ensureTB(bk));   // 12-03 10:14修2：TB池未拉时现场ensureTB——TI缓存路径下pool0读undefined全跳=chips空壳（二次进树必现）
    if(tb && tb.beats) tb.beats.forEach(bt => pool0.push(bt));
  }
  const roleCnt = {}, slotCnt = {};
  pool0.forEach(bt => bt.mats.forEach(m => {
    roleCnt[m.w] = (roleCnt[m.w] || 0) + 1;
    slotCnt[m.s] = (slotCnt[m.s] || 0) + 1;
  }));
  const rc = document.getElementById('trole');
  if(rc){
    let h = '<span class="tchip' + (!window.TF.role ? ' on' : '') + '" onclick="window.TF.role=null;window.TF.slot=null;window.TF.grp=null;window.TF.f=null;tRefresh()">全部</span>';
    Object.entries(roleCnt).sort((a, b) => b[1] - a[1]).forEach(([w, n]) =>
      h += '<span class="tchip' + (window.TF.role === w ? ' on' : '') + '" onclick="window.TF.role=\'' + w + '\';window.TF.slot=null;window.TF.grp=null;window.TF.f=null;tRefresh()">' + w + ' ' + n + '</span>');
    rc.innerHTML = h;
  }
  const sc = document.getElementById('tslot');
  if(sc){
    let h = '<span class="tchip' + (!window.TF.slot ? ' on' : '') + '" onclick="window.TF.slot=null;window.TF.grp=null;window.TF.f=null;tRefresh()">槽全部</span>';
    Object.entries(slotCnt).sort((a, b) => b[1] - a[1]).forEach(([s, n]) =>
      h += '<span class="tchip' + (window.TF.slot === s ? ' on' : '') + '" onclick="window.TF.slot=\'' + s + '\';tRefresh()">' + s + ' ' + n + '</span>');
    sc.innerHTML = h;
  }
  const grpCnt = {};
  pool0.forEach(bt => bt.mats.forEach(m => {
    if(!window.TF.role || m.w === window.TF.role){ if(!window.TF.slot || m.s === window.TF.slot) grpCnt[m.g] = (grpCnt[m.g] || 0) + 1; }
  }));
  const gc = document.getElementById('tgrp');
  if(gc){
    let h = '<span class="tchip' + (!window.TF.grp ? ' on' : '') + '" onclick="window.TF.grp=null;window.TF.f=null;tRefresh()">组全部</span>';
    Object.entries(grpCnt).sort((a, b) => b[1] - a[1]).forEach(([g, n]) =>
      h += '<span class="tchip' + (window.TF.grp === g ? ' on' : '') + '" onclick="window.TF.grp=\'' + g + '\';window.TF.f=null;tRefresh()">' + g + ' ' + n + '</span>');
    gc.innerHTML = h;
  }
  const fc = document.getElementById('tfshi');                  // 组内式（选组后才出）
  if(fc){
    if(window.TF.grp){
      const fCnt = {};
      pool0.forEach(bt => bt.mats.forEach(m => {
        if(m.g !== window.TF.grp) return;
        if(window.TF.role && m.w !== window.TF.role) return;
        if(window.TF.slot && m.s !== window.TF.slot) return;
        fCnt[m.f] = (fCnt[m.f] || 0) + 1;
      }));
      let h = '<span class="tchip' + (!window.TF.f ? ' on' : '') + '" onclick="window.TF.f=null;tRefresh()">式全部</span>';
      Object.entries(fCnt).sort((a, b) => b[1] - a[1]).forEach(([f, n]) =>
        h += '<span class="tchip' + (window.TF.f === f ? ' on' : '') + '" onclick="window.TF.f=\'' + f + '\';tRefresh()">' + f + ' ' + n + '</span>');
      fc.innerHTML = h; fc.style.display = '';
    } else { fc.innerHTML = '<span class="thint">→ 选功能组后出式</span>'; fc.style.display = ''; }
  }
  const flt = m => (!window.TF.role || m.w === window.TF.role) && (!window.TF.slot || m.s === window.TF.slot) && (!window.TF.grp || m.g === window.TF.grp) && (!window.TF.f || m.f === window.TF.f);
  const cnt2 = document.getElementById('tcount');
  const L = document.getElementById('tlist'); L.innerHTML = '';
  window.__cards = 0;
  const fltBt = bt => bt.mats.some(flt);
  const renderBook = async (ph, bk) => {                     // 片到填充（书序保序+书内直渲——TB池存的是Promise必须await）
    const tb = await window.TB[bk]; if(!tb || !tb.beats){ ph.remove(); return; }
    const bts = tb.beats.filter(fltBt);
    window.__cards += bts.length;
    const frag = document.createDocumentFragment();
    bts.forEach(bt => frag.appendChild(bpCard(bt, bk)));
    ph.replaceWith(frag);
    const c = document.getElementById('tcount');
    if(c) c.innerHTML = '<b>' + window.__cards + '</b> 拍' + (window.TF.role || window.TF.slot ? ' · ' + (window.TF.role || '') + (window.TF.slot ? '·' + window.TF.slot : '') : (window.CURB < 0 ? ' · 全部书' : ''));
  };
  for(let bk = 0; bk < window.TI.vols.length; bk++){            // 书序流式：每书占位→TB片到即填充（先有片同步渲·无片后台拉）
    if(window.CURB >= 0 && bk !== window.CURB) continue;
    const ph = document.createElement('div'); ph.className = 'scan-note'; ph.style.cssText = 'text-align:center;padding:10px 0';
    ph.textContent = window.TI.vols[bk].name + ' 卷取用中…';
    L.appendChild(ph);
    if(window.TB[bk]){ __ps.push(renderBook(ph, bk)); continue; }
    __ps.push(ensureTB(bk).then(() => renderBook(ph, bk)));
  }
  return Promise.all(__ps);                                      // 渲染真完信号（树show await）
};
window.bpCard = function(bt, bk){                              // [清单12-15] 拍卡（分片版：bt=片拍·bk=书号）:头行+书流拍名行徽章色轨+素材小卡+标错
  const FLOW = !window.TF.role && !window.TF.slot && !window.TF.grp && !window.TF.f;   // 书流模式（四层全开——拍名行/徽章/色轨仅此模式）
  const flt = m => (!window.TF.role || m.w === window.TF.role) && (!window.TF.slot || m.s === window.TF.slot) && (!window.TF.grp || m.g === window.TF.grp) && (!window.TF.f || m.f === window.TF.f);
  const mats = bt.mats.filter(flt);
  const d = document.createElement('div'); d.className = 'matc bpk serif'; d.dataset.gi = bt.gn;
  const slots = [...new Set(mats.map(m => m.s))];
  const grps = [...new Set(mats.map(m => m.g))];
  d.innerHTML = '<div class="mc-top"><span class="mc-loc">' + (window.CURB < 0 ? window.TI.vols[bk].name + '·' : '') + bt.ch + ' · 拍' + bt.n + '</span>'
    + '<span class="mc-loc2">' + slots.map(s => '<i style="color:' + (SLOTC[s] || '#b08d57') + '">' + s + '</i>').join(' ') + '</span>'
    + '<span class="mc-loc3">' + grps.map(g => '<i>' + g + '</i>').join(' ') + '</span>'
    + (bt.cut && bt.cut.length ? '<span class="bpc-cut">' + bt.cut.join('/') + '</span>' : '') + '</div>'
    + (FLOW ? '<div class="mc-name"><span class="mc-nm">' + bt.name + '</span>' + (bt.ptype ? '<span class="mc-pt" style="color:' + (PTC[bt.ptype] || '#888') + ';border-color:' + (PTC[bt.ptype] || '#888') + '">' + bt.ptype + '</span>' : '') + '</div>' : '')
    + '<div class="mc-mats"></div>'
    + '<button class="bpc-err">标错</button>'
    + '<div class="bpc-x" style="display:none"></div>';
  if(FLOW && bt.ptype) d.style.borderLeft = '4px solid ' + (PTC[bt.ptype] || '#b08d57');   // 左色轨=拍型色（书流模式彩蛋）
  const mm = d.querySelector('.mc-mats');
  mats.forEach(m => {                                           // 素材小卡：槽色+发出者五色加粗+组·式小字+素材内容
    const col = SLOTC[m.s] || '#b08d57';
    const wcls = ({'高位': 'wcol-hi', '低位': 'wcol-lo', '载体': 'wcol-ca', '支援方': 'wcol-su', '旁观者': 'wcol-by'})[m.w] || 'wcol-lo';
    const b = document.createElement('div'); b.className = 'bmat ' + wcls;
    b.setAttribute('style', 'border-left-color:var(--wc)');
    b.innerHTML = '<div class="bm-s" style="color:' + col + '">' + m.s + ' · <b style="color:var(--wc)">' + m.w + '</b> <i class="bm-g">' + (m.g ? m.g + (m.f ? '·' + m.f : '') : '') + '</i></div>'
      + '<div class="bm-t">' + (m.k || '') + '</div>';
    mm.appendChild(b);
  });
  const ek = 'ti|' + window.TI.cat + '|' + bt.gn;
  if(window.BErr.get().find(x => x.k === ek)) d.classList.add('errmark');
  d.querySelector('.bpc-err').addEventListener('click', ev => {
    ev.stopPropagation();
    const i = window.BErr.get().findIndex(x => x.k === ek);
    if(i >= 0){ window.BErr.del(ek); d.classList.remove('errmark'); }
    else { window.BErr.add(ek, {书: window.TI.vols[bk].name, 拍: bt.n, 章: bt.ch, 拍名: bt.name}); d.classList.add('errmark'); }
    const c = document.getElementById('becnt'); if(c) c.textContent = window.BErr.get().length;
  });
  d.addEventListener('click', async () => {
    const x = d.querySelector('.bpc-x');
    if(x.style.display === 'none'){
      x.innerHTML = '<div class="scan-note" style="padding:6px 0">展开取用中…</div>'; x.style.display = 'block'; d.classList.add('open');
      x.innerHTML = await bpExpand(bt, bk);
    } else { x.style.display = 'none'; d.classList.remove('open'); }
  });
  return d;
};
async function bpExpand(bt, bk){                                 // [清单16] 展开态（V册按需）：nnote+原文（右侧对照按钮）+判定注释+关联标签
  const vol = await ensureVol(bk);
  const g0 = window.TI.vols[bk].g0;
  const bgn = bt.gn - g0 + 1;                                   // 全局号→书内序（g0=该书首拍全局号——分片版）
  let vbt = bt;
  if(vol && vol.chapters){ let _n = 0; outer: for(const c of vol.chapters){ for(const _b of c.beats){ _n++; if(_n === bgn){ vbt = _b; break outer; } } } }
  let h = '';
  const cands = await dbtPeers(bt.gn, 'all');
  const dbtBtn = (cands && cands.out.length) ? '<span class="bpc-dbtbtn" style="margin:0 0 0 auto" onclick="event.stopPropagation();go(\'#/dbt/' + bt.gn + '/all\')">调度对照 ▸ ' + cands.out.length + ' 拍</span>' : '';   // 对照按钮与「原文」标题并列右侧顶格（用户拍板位置）
  if(vbt.nnote) h += '<div class="bpc-note">▸ ' + vbt.nnote + '</div>';
  if(vbt.raw && vbt.raw.length) h += '<div class="bpc-sec" style="display:flex;align-items:center;justify-content:space-between"><span>原文</span>' + dbtBtn + '</div><div class="bpc-raw">' + vbt.raw.map(r => r.t).join('<br>') + '</div>';
  else h += dbtBtn;
  const js = (vbt.mats || []).filter(m => m.judge).map(m => '<div class="bpc-judge">▸ ' + (m.k || m.t || '').slice(0, 14) + '｜' + m.w + '·' + m.s + '·' + m.g + '·' + (m.f || '') + '<br><span style="color:var(--tx3)">' + m.judge + '</span></div>');
  if(js.length) h += '<div class="bpc-sec">判定注释（' + js.length + '条）</div>' + js.join('');
  const bl = await ensureBL();                                  // BL02关联标签（拍→四维标签条目）
  const blk = bk + '/' + bgn;
  if(bl && bl[blk] && bl[blk].length){
    h += '<div class="bpc-sec">关联标签（' + bl[blk].length + '条）</div>' + bl[blk].map(e =>
      '<div class="bpc-judge" style="border:0;padding:2px 0">▸ ' + e.角色 + ' · ' + e.大类 + ' → ' + e.中类 + ' → ' + e.小类 + '</div>').join('');
  }
  return h;
}
window.bpExpand = bpExpand;
async function dbtPeers(gn, axis){                              // [清单17] 调度匹配引擎·用户09:30裁决版（分片版：TB池是Promise必须await）
  let arr = [];
  for(let bk = 0; bk < window.TI.vols.length; bk++){ const t = await window.TB[bk]; if(t && t.beats) arr = arr.concat(t.beats); }
  const q = arr.find(x => x.gn === gn); if(!q) return null;
  const qcAll = compTags(q);                                    // 查询拍的复合标签全集（角色w×功能g）
  const qc = axis && axis !== 'all' ? [axis] : qcAll;           // 对照轴=单复合标签（轴上=只对照这个复合标签的别的写法）
  const qpos = gn / arr.length;
  const out = [];
  arr.forEach(p => {
    if(p.gn === gn) return;                                     // 自拍除外（同书其他拍全参与——用户裁决含本书）
    if(!q.ptype || p.ptype !== q.ptype) return;                  // ①必要条件：节拍功能（ptype）不同=一票否决——写落阵的对写转正的不是一个事儿
    const hits = (p.mats || []).filter(m => qc.includes(m.w + '·' + m.g));   // ②主体：复合标签（角色×功能）命中——单功能对上不算
    if(!hits.length) return;
    const v = window.TI.vols[p.bk];
    const pos = (p.gn - v.g0 + 1) / v.nv;                        // 候选在自己书里的进度位置（g0片版）
    const dpos = Math.abs(pos - qpos);                           // ③位置两档惩罚（用户裁决）
    let pen;
    if(dpos <= 0.5) pen = dpos * 0.4;                           // ≤50%轻惩罚（封顶0.2——排序级：同分时近的排前）
    else pen = 0.2 + (dpos - 0.5) * 4;                           // >50%重惩罚（隔太远权重压制：差100%扣1.2）
    const score = hits.length * 2 - pen;                         // 复合命中×2分/个 - 位置惩罚
    out.push({p, hits, score, pos, dpos});
  });
  out.sort((a, b) => (b.score - a.score) || (a.dpos - b.dpos));  // 分降序→同分位置近的排前
  return {q, gn, qcAll, qpos, out};
}
window.dbtPeers = dbtPeers;
window.dbtView = async function(gn, axis){
  if(!window.TI || window._tiver !== VER){                       // 深链兜底：TI未初始化先拉默认树（挂ver键）
    const c = (IX.beats || [])[0];
    if(!c){ toast('树未入藏'); return; }
    try{ window.TI = await decJSON('j/data/' + c.ti + '?v=' + (window._dver || '20')); window._tiver = VER; }catch(e){ toast('树卷拉取失败'); return; }
  }
  for(let bk = 0; bk < window.TI.vols.length; bk++){ await ensureTB(bk); }
  const r = await dbtPeers(gn, axis || 'all');
  if(!r){ toast('拍号不存在'); return; }
  showSection('调度<em>对照</em>', '同节拍功能 · 复合标签（角色×功能）对照 · 含本书', async (L, V) => {
    L.style.display = 'none'; V.style.display = 'block';
    const qbk = window.TI.vols[r.q.bk].name;
    let h = '<div class="dbt-top serif"><div style="font-size:11px;color:var(--dim)">调度对照 · 同节拍功能为前提 · 复合标签（角色×功能）每合一个+2分 · 位置≤50%轻惩罚仅排序/>50%重惩罚</div>'
      + '<div style="font-size:15px;margin-top:6px"><b style="color:var(--gold2)">' + qbk + ' · 拍' + r.gn + '</b>（全书' + (r.qpos * 100).toFixed(0) + '%处）'
      + (r.q.ptype ? ' <i style="font-size:11px;color:' + (PTC[r.q.ptype] || '#888') + '">[' + r.q.ptype + ']</i>' : '')
      + '　' + r.q.name + '</div>'
      + '<div class="dbt-axis"><span style="font-size:11px;color:var(--dim);align-self:center">对照轴：</span>'
      + r.qcAll.map(t => '<span class="dbt-chip' + ((axis || 'all') === t ? ' on' : '') + '" onclick="go(\'#/dbt/' + r.gn + '/' + encodeURIComponent(t) + '\')">' + t + '</span>').join('')
      + '<span class="dbt-chip' + (!axis || axis === 'all' ? ' on' : '') + '" onclick="go(\'#/dbt/' + r.gn + '/all\')">全部</span></div>'
      + '<div style="font-size:10.5px;color:var(--dim);margin-top:6px">候选 ' + r.out.length + ' 拍 · 只显示重叠素材（对照的是这复合标签的别的写法·含本书）</div></div>';
    const need = [...new Set(r.out.slice(0, 10).map(p => p.p.bk))];
    await Promise.all(need.map(bk => ensureVol(bk)));           // 候选相关V册并行预拉（展开原文零等待）
    for(const p of r.out.slice(0, 10)){
      const _v = await ensureVol(p.p.bk); let vbt = p.p;
      const _bgn = p.p.gn - window.TI.vols[p.p.bk].g0 + 1;
      if(_v && _v.chapters){ let _n = 0; outer2: for(const c of _v.chapters){ for(const _b of c.beats){ _n++; if(_n === _bgn){ vbt = _b; break outer2; } } } }
      const gs = [...new Set(p.hits.map(x => x.w + '·' + x.g))].join('·');
      h += '<div class="dbt-cand"><div class="dbt-h"><span class="dbt-bk">' + window.TI.vols[p.p.bk].name + ' · 拍' + p.p.gn + '</span>'
        + '<span style="font-size:10.5px;color:var(--dim)">' + (p.pos * 100).toFixed(0) + '%处</span>'
        + (p.p.ptype ? ' <i style="font-size:10.5px;color:' + (PTC[p.p.ptype] || '#888') + '">[' + p.p.ptype + ']</i>' : '')
        + '<span style="font-size:13px">' + p.p.name + '</span>'
        + '<span style="font-size:10.5px;color:var(--dim)">得' + p.score.toFixed(1) + '</span></div>'
        + '<div class="dbt-gs">重叠复合：' + gs + '｜位置差' + (p.dpos * 100).toFixed(0) + '%' + (p.dpos > 0.5 ? '（重惩罚）' : '') + '</div>'
        + '<div class="mc-mats">' + p.hits.slice(0, 6).map(x => {                 // 09:41用户裁决：候选卡上放筛出的素材卡（挑选该换的选项——bmat同款槽色+发出者色+复合标签）下面才原文
          const col = SLOTC[x.s] || '#b08d57';
          const wcls = ({'高位': 'wcol-hi', '低位': 'wcol-lo', '载体': 'wcol-ca', '支援方': 'wcol-su', '旁观者': 'wcol-by'})[x.w] || 'wcol-lo';
          return '<div class="bmat ' + wcls + '" style="border-left-color:var(--wc)"><div class="bm-s" style="color:' + col + '">' + x.s + ' · <b style="color:var(--wc)">' + x.w + '</b> <i class="bm-g">' + x.g + (x.f ? '·' + x.f : '') + '</i></div><div class="bm-t">' + (x.k || '') + '</div></div>';
        }).join('') + '</div>'
        + (vbt.raw && vbt.raw.length ? '<div class="dbt-ro" style="display:block">原文<div class="dbt-raw" style="display:block">' + vbt.raw.map(x => x.t).join('\n') + '</div></div>' : '')
        + '</div>';
    }
    V.innerHTML = h + '<div class="endcap serif" onclick="history.back()">〔 合卷 〕</div>';
  });
};
MOD.grid = {
  route(parts, IX){                                             // [清单5] 路由分发：#/dbt对照·#/tree/N树页·分类列表
    if(parts[0] === 'dbt' && parts.length >= 2) return dbtView(+parts[1], parts[2] || 'all');
    if(parts[0] === 'tree' && parts[1] && /^\d+$/.test(parts[1])) return this.show(+parts[1]);   // 12-03 09:41换名分发：主壳传全parts（#/tree/N）
    if(parts[0] === 'tree') return this.list();
    if(parts.length && /^\d+$/.test(parts[0])) return this.show(+parts[0]);
    this.list();
  },
  list(){                                                       // [清单8] 两棵树分类卡
    const beats = (IX && IX.beats) || [];
    showSection('节拍<em>树</em>', '两树+预期循环库 · 四层漏斗（发出者→槽→组→式）· 拍卡流', (L) => {
      if(!beats.length){ L.innerHTML = '<div class="tempty">节拍树暂未入藏</div>'; return; }
      beats.forEach((c, ci) => {
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dt" style="min-width:76px">『' + c.cat + '』</div>'
          + '<div class="dz">' + c.vols.length + '本 · ' + c.np + '拍 · ' + (c.desc || '') + '</div>'   // 12-03 10:01用户裁决：不列书名（500本不可列且会列错）——N本·M拍+分类说明
          + '<div class="dz" style="flex:0">' + c.np + '拍</div><div class="go">进树 →</div>';
        d.onclick = () => go('#/tree/' + ci);
        L.appendChild(d);
      });
      const y = document.createElement('div'); y.className = 'item serif';   // 12-03 13:09第三类：预期循环库（#/yq→j/mod/yq.js·分片YQ01.enc）
      y.innerHTML = '<div class="dt" style="min-width:76px">『预期循环』</div>'
        + '<div class="dz">信息差八型 · 每轮他觉得vs真实对抗卡 · 点开看原文怎么构建预期循环</div>'
        + '<div class="dz" style="flex:0">20轮</div><div class="go">进库 →</div>';
      y.onclick = () => go('#/yq');
      L.appendChild(y);
    });
  },
  async show(ci){                                               // [清单6/7] 树页：TI索引驱动（秒开·内存缓存挂ver键）+V册按需
    const c = (IX.beats || [])[ci];
    if(!c){ toast('树号不存在'); return; }
    showSection('节拍<em>树</em> · ' + c.cat, c.vols.length + '本 · ' + c.np + '拍 · ' + (c.desc || '') + ' · 四层漏斗：发出者→槽→组→式', async (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      let ti;
      if(window.TI && window.TI.cat === c.cat && window._tiver === VER){ ti = window.TI; }
      else{
        try{ ti = await decJSON('j/data/' + c.ti + '?v=' + (window._dver || '20')); window.TI = ti; window._tiver = VER; }
        catch(e){ V.innerHTML = '<div class="scan-note">树卷拉取失败</div>'
          + '<div class="endcap serif" onclick="MOD.grid.show(' + ci + ')">〔 重试 〕</div>'; return; }
      }
      window.CURB = -1; window.TF = {role: null, slot: null, grp: null, f: null};   // VPOOL不清：返回树页V册缓存保留（VER变由checkVer统一清）
      const html = ''
        + '<div class="tlayer"><div class="tll">书</div><div class="tchips" id="tbook"></div></div>'
        + '<div class="tlayer"><div class="tll">发出者</div><div class="tchips" id="trole"></div></div>'
        + '<div class="tlayer"><div class="tll">素材槽</div><div class="tchips" id="tslot"></div></div>'
        + '<div class="tlayer"><div class="tll">功能组</div><div class="tchips" id="tgrp"></div></div>'
        + '<div class="tlayer"><div class="tll">组内式</div><div class="tchips" id="tfshi"></div></div>'
        + '<div class="bt-tools"><span class="bt-tk">标错 <b id="becnt">0</b></span>'
        + '<button class="bt-tb" id="beexp">导出标错</button>'
        + '<button class="bt-tb" id="beclear">清空标记</button></div>'
        + '<div class="treset" onclick="tReset()">↺ 重置</div>'
        + '<div class="tcount" id="tcount"></div>'
        + '<div id="tlist"></div>';
      V.innerHTML = '<div class="tagsdemo">' + html + '</div>';
      const a = window.BErr.get();
      const c2 = document.getElementById('becnt'); if(c2) c2.textContent = a.length;
      const ex = document.getElementById('beexp');              // [清单15] 标错导出json
      if(ex) ex.onclick = () => {
        const arr = window.BErr.get();
        const txt = arr.length ? JSON.stringify(arr.map(x => ({书: x.书, 拍: x.拍, 章: x.章, 注释: x.拍名})), null, 1) : '[]';
        const blob = new Blob([txt], {type: 'application/json'});
        const url = URL.createObjectURL(blob);
        const a2 = document.createElement('a'); a2.href = url; a2.download = '标错单.json';
        document.body.appendChild(a2); a2.click(); a2.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      };
      const cl = document.getElementById('beclear');
      if(cl) cl.onclick = () => { if(confirm('清空全部标错标记？')){ window.BErr.save([]); tRefresh(); } };
      await tRefresh();                                          // 流式渲染全片渲完才返回（route层返回回位的scroll要等height真实——流式版回位根修）
    });
  }
};
