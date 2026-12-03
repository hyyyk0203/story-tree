/* 节拍树模块·终版（2026-12-03 02:32用户总攻令：一次性写完整——6cc3a终版全套功能移植+原文库成功经验架构）
   架构：TI聚合索引（282KB秒开·含chips统计+轻拍卡流）→ 点拍卡按需拉V册（展开态原文/判定注释/推导注释/跨书对照）
   功能全套：四层漏斗+书签条+FLOW书流模式拍名行+拍型徽章+左色轨+发出者色+分批渲染+标错仓库+dbt跨书调度对照（匹配引擎+轴切换+候选拍纵排+按需展开原文） */
window.TF = {role: null, slot: null, grp: null, f: null};
window.CURB = 0;          // -1=本树全部书聚合
window.TI = null;         // 当前树聚合索引
window.VPOOL = {};        // V册缓存池（按需拉·展开数据源）
window.BErr = {
  get(){ try{ return JSON.parse(localStorage.getItem('cockpit_berrs') || '[]'); }catch(e){ return []; } },
  save(a){ localStorage.setItem('cockpit_berrs', JSON.stringify(a)); },
  add(k, obj){ const a = this.get(); if(!a.find(x => x.k === k)){ a.push(Object.assign({k}, obj)); this.save(a); } },
  del(k){ this.save(this.get().filter(x => x.k !== k)); }
};
window.bookOpen = false;
const PTC = {'入账': '#6aa1ff', '加码': '#ff6a7a', '变阵': '#ffa94d', '落词': '#c084fc', '收拍': '#8ce99a'};
const SLOTC = {'动作': '#d97757', '台词': '#e0b25c', '台词·转': '#d4bf8a', '神态': '#9aa3b5', '心理': '#7f8ea8', '画面': '#6f9e6f', '旁白': '#a8a196', '回忆': '#8b7fb8', '预期': '#c58fb0', '群像': '#b5a16f', '信息差': '#5f9ea0', '设定': '#8f9296', '判词': '#d93050', '事件': '#9aa3b5'};
window.tReset = function(){ window.TF = {role: null, slot: null, grp: null, f: null}; tRefresh(); };
async function ensureVol(bk){                      // V册按需拉（展开态数据源——原文库成功经验：索引秒开+单册按需）
  if(window.VPOOL[bk]) return window.VPOOL[bk];
  const v = window.TI.vols[bk];
  window.VPOOL[bk] = decJSON('j/data/beats/' + v.f).catch(() => null);
  return window.VPOOL[bk];
}
window.ensureVol = ensureVol;
function bookFirstGn(bk){ const b = window.TI.beats.find(x => x.bk === bk); return b ? b.gn : 1; }
window.bookFirstGn = bookFirstGn;
function volBeat(bk, gn){                          // gn→V册拍（全书连续号）——12-03 02:32修：VPOOL存的是Promise必须await（此前拿Promise当册读chapters=null→vbt退化TI轻卡=展开区只剩dbt按钮的根因）
  return (async () => {
    const b = await (window.VPOOL[bk] || null); if(!b || !b.chapters) return null;
    let n = 0;
    for(const c of b.chapters){ for(const bt of c.beats){ n++; if(n === gn) return bt; } }
    return null;
  })();
}
window.tRefresh = function(){
  const agg = window.CURB < 0;
  const bc = document.getElementById('tbook');
  if(bc){
    let h = '<span class="tchip' + (agg ? ' on' : '') + '" onclick="window.CURB=-1;window.TF={role:null,slot:null,grp:null,f:null};tRefresh()">全部</span>';
    window.TI.vols.forEach((b, bi) => {
      h += '<span class="tchip' + (window.CURB === bi ? ' on' : '') + (window.__bkw ? '' : ' bkh') + '" onclick="window.CURB=' + bi + ';window.TF={role:null,slot:null,grp:null,f:null};tRefresh()">' + b.name + ' ' + b.nv + '</span>';
    });
    h += '<span class="tchip" onclick="window.__bkw=!window.__bkw;tRefresh()">' + (window.__bkw ? '…收' : '…') + '</span>';
    bc.innerHTML = h;
  }
  // 四层chips：TI预聚合统计（秒渲染）+ 层间联动计数（TI.beats轻数据遍历——无网络）
  const pool0 = window.TI.beats.filter(bt => (window.CURB < 0 || bt.bk === window.CURB));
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
  const fc = document.getElementById('tfshi');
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
  const cnt2 = document.getElementById('tcount');
  const L = document.getElementById('tlist'); L.innerHTML = '';
  let cards = 0; window.__rendered = 0; const pool = [];
  window.TI.beats.forEach((bt, ti2) => {
    if(window.CURB >= 0 && bt.bk !== window.CURB) return;
    const ok = bt.mats.some(m => (!window.TF.role || m.w === window.TF.role) && (!window.TF.slot || m.s === window.TF.slot) && (!window.TF.grp || m.g === window.TF.grp) && (!window.TF.f || m.f === window.TF.f));
    if(ok){ pool.push({ti: ti2, bt, ch: (window.CURB < 0 ? (window.TI.vols[bt.bk].name + '·') : '') + bt.ch}); cards++; }
  });
  const BATCH = 200;
  const more = document.createElement('button'); more.className = 'bt-tb'; more.style.cssText = 'display:block;margin:14px auto;padding:8px 20px';
  const flush = () => {
    const n = Math.min(BATCH, pool.length - window.__rendered);
    for(let i = 0; i < n; i++){ L.appendChild(bpCard(pool[window.__rendered + i])); }
    window.__rendered += n;
  };
  flush();
  if(window.__rendered < pool.length){
    more.textContent = '展开剩余 ' + (pool.length - window.__rendered) + ' 拍';
    more.onclick = () => { flush(); if(window.__rendered < pool.length){ more.textContent = '展开剩余 ' + (pool.length - window.__rendered) + ' 拍'; } else { more.remove(); } };
    L.appendChild(more);
  }
  if(cnt2) cnt2.innerHTML = '<b>' + cards + '</b> 拍' + (window.TF.role || window.TF.slot ? ' · ' + (window.TF.role || '') + (window.TF.slot ? '·' + window.TF.slot : '') : (agg ? ' · 全部书' : ''));
};
window.bpCard = function(cd){
  const bt = cd.bt;
  const FLOW = !window.TF.role && !window.TF.slot && !window.TF.grp && !window.TF.f;   // 书流模式（拍名行+徽章+左色轨仅此模式——12-02用户14:11拍板彩蛋标准）
  const flt = m => (!window.TF.role || m.w === window.TF.role) && (!window.TF.slot || m.s === window.TF.slot) && (!window.TF.grp || m.g === window.TF.grp) && (!window.TF.f || m.f === window.TF.f);
  const mats = bt.mats.filter(flt);
  const d = document.createElement('div'); d.className = 'matc bpk serif'; d.dataset.gi = bt.gn;
  const curm = mats;
  const slots = [...new Set(curm.map(m => m.s))];
  const grps = [...new Set(curm.map(m => m.g))];
  d.innerHTML = '<div class="mc-top"><span class="mc-loc">' + cd.ch + ' · 拍' + bt.n + '</span>'
    + '<span class="mc-loc2">' + slots.map(s => '<i style="color:' + (SLOTC[s] || '#b08d57') + '">' + s + '</i>').join(' ') + '</span>'
    + '<span class="mc-loc3">' + grps.map(g => '<i>' + g + '</i>').join(' ') + '</span>'
    + (bt.cut && bt.cut.length ? '<span class="bpc-cut">' + bt.cut.join('/') + '</span>' : '') + '</div>'
    + (FLOW ? '<div class="mc-name"><span class="mc-nm">' + bt.name + '</span>' + (bt.ptype ? '<span class="mc-pt" style="color:' + (PTC[bt.ptype] || '#888') + ';border-color:' + (PTC[bt.ptype] || '#888') + '">' + bt.ptype + '</span>' : '') + '</div>' : '')
    + '<div class="mc-mats"></div>'
    + '<button class="bpc-err">标错</button>'
    + '<div class="bpc-x" style="display:none"></div>';
  if(FLOW && bt.ptype) d.style.borderLeft = '4px solid ' + (PTC[bt.ptype] || '#b08d57');
  const mm = d.querySelector('.mc-mats');
  mats.forEach(m => {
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
    else { window.BErr.add(ek, {书: window.TI.vols[bt.bk].name, 拍: bt.n, 章: cd.ch, 拍名: bt.name}); d.classList.add('errmark'); }
    const c = document.getElementById('becnt'); if(c) c.textContent = window.BErr.get().length;
  });
  d.addEventListener('click', async () => {
    const x = d.querySelector('.bpc-x');
    if(x.style.display === 'none'){
      x.innerHTML = '<div class="scan-note" style="padding:6px 0">展开取用中…</div>'; x.style.display = 'block'; d.classList.add('open');
      x.innerHTML = await bpExpand(bt);                            // 按需拉V册（一册一次终身缓存）
    } else { x.style.display = 'none'; d.classList.remove('open'); }
  });
  return d;
};
async function bpExpand(bt){                       // 展开态=V册数据：nnote推导注释+原文+判定注释+跨书对照入口（6cc3a终版标准）
  const vol = await ensureVol(bt.bk);
  const bgn = bt.gn - bookFirstGn(bt.bk) + 1;   // 跨书全局号→书内拍序（V册单本序——此前直比全局号=书0碰巧对、书1起全MISS的隐性bug）
  let vbt = bt;
  if(vol && vol.chapters){ let _n = 0; outer: for(const c of vol.chapters){ for(const _b of c.beats){ _n++; if(_n === bgn){ vbt = _b; break outer; } } } }
  let h = '';
  const cands = dbtPeers(bt.gn, 'all');
  const dbtBtn = (cands && cands.out.length) ? '<span class="bpc-dbtbtn" style="margin:0 0 0 auto" onclick="event.stopPropagation();go(\'#/dbt/' + bt.gn + '/all\')">跨书调度对照 ▸ ' + cands.out.length + ' 拍</span>' : '';   // 12-03 08:52用户拍板：对照按钮与「原文」小标题并列右侧顶格（看完原文即点——放注释下太深）
  if(vbt.nnote) h += '<div class="bpc-note">▸ ' + vbt.nnote + '</div>';
  if(vbt.raw && vbt.raw.length) h += '<div class="bpc-sec" style="display:flex;align-items:center;justify-content:space-between"><span>原文</span>' + dbtBtn + '</div><div class="bpc-raw">' + vbt.raw.map(r => r.t).join('<br>') + '</div>';
  else h += dbtBtn;
  const js = (vbt.mats || []).filter(m => m.judge).map(m => '<div class="bpc-judge">▸ ' + (m.k || m.t || '').slice(0, 14) + '｜' + m.w + '·' + m.s + '·' + m.g + '·' + (m.f || '') + '<br><span style="color:var(--tx3)">' + m.judge + '</span></div>');
  if(js.length) h += '<div class="bpc-sec">判定注释（' + js.length + '条）</div>' + js.join('');
  const qgAll = [...new Set((vbt.mats || bt.mats || []).map(m => m.g))];
  return h;
}
window.bpExpand = bpExpand;
function dbtPeers(gn, axis){                        // 跨书匹配引擎（TI轻数据驱动：功能组重叠+拍型加分+位置惩罚——6cc3a标准）
  const arr = window.TI.beats;
  const q = arr.find(x => x.gn === gn); if(!q) return null;
  const qgAll = [...new Set(q.mats.map(m => m.g))];
  const qg = axis && axis !== 'all' ? [axis] : qgAll;
  const qpos = gn / arr.length, qt = q.ptype;
  const out = [];
  window.TI.beats.forEach(p => {
    if(p.bk === q.bk) return;
    const hits = p.mats.filter(m => qg.includes(m.g));
    if(!hits.length) return;
    const tot = window.TI.vols[p.bk].nv;
    const pos = (p.gn - window.TI.beats.filter(x => x.bk === p.bk)[0].gn + 1) / tot;
    const score = hits.length + (p.ptype === qt ? 2 : 0) - Math.abs(pos - qpos) * 3;
    out.push({p, hits, score, pos});
  });
  out.sort((a, b) => b.score - a.score);
  return {q, gn, qgAll, qpos, qt, out};
}
window.dbtPeers = dbtPeers;
window.dbtView = async function(gn, axis){
  if(!window.TI){                                    // 深链直达（未经树页）：先拉默认树0的TI
    const c = (IX.beats || [])[0];
    if(!c){ toast('树未入藏'); return; }
    try{ window.TI = await decJSON('j/data/' + c.ti + '?v=' + VER); window._tiver = VER; }catch(e){ toast('树卷拉取失败'); return; }
  }
  const r = dbtPeers(gn, axis || 'all');
  if(!r){ toast('拍号不存在'); return; }
  showSection('调度<em>对照</em>', '跨书调度对照 · 按「功能组重叠＋拍型＋位置」匹配', async (L, V) => {
    L.style.display = 'none'; V.style.display = 'block';
    const qbk = window.TI.vols[r.q.bk].name;
    let h = '<div class="dbt-top serif"><div style="font-size:11px;color:var(--dim)">跨书调度对照 · 按「功能组重叠＋拍型＋位置」匹配</div>'
      + '<div style="font-size:15px;margin-top:6px"><b style="color:var(--gold2)">' + qbk + ' · 拍' + r.gn + '</b>（全书' + (r.qpos * 100).toFixed(0) + '%处）'
      + (r.qt ? ' <i style="font-size:11px;color:' + (PTC[r.qt] || '#888') + '">[' + r.qt + ']</i>' : '')
      + '　' + r.q.name + '</div>'
      + '<div class="dbt-axis"><span style="font-size:11px;color:var(--dim);align-self:center">对照轴：</span>'
      + r.qgAll.map(g => '<span class="dbt-chip' + ((axis || 'all') === g ? ' on' : '') + '" onclick="go(\'#/dbt/' + r.gn + '/' + encodeURIComponent(g) + '\')">' + g + '</span>').join('')
      + '<span class="dbt-chip' + (!axis || axis === 'all' ? ' on' : '') + '" onclick="go(\'#/dbt/' + r.gn + '/all\')">全部</span></div>'
      + '<div style="font-size:10.5px;color:var(--dim);margin-top:6px">候选 ' + r.out.length + ' 拍 · 只显示重叠素材（对照的是这功能的别家写法）</div></div>';
    const need = [...new Set(r.out.slice(0, 10).map(p => p.p.bk))];
    await Promise.all(need.map(bk => ensureVol(bk)));          // 候选相关V册并行按需拉
    for(const p of r.out.slice(0, 10)){
      const gs = [...new Set(p.hits.map(x => x.g))].join('·');
      const _v = await ensureVol(p.p.bk); let vbt = p.p;
      const _bgn = p.p.gn - bookFirstGn(p.p.bk) + 1;
      if(_v && _v.chapters){ let _n = 0; outer2: for(const c of _v.chapters){ for(const _b of c.beats){ _n++; if(_n === _bgn){ vbt = _b; break outer2; } } } }
      h += '<div class="dbt-cand"><div class="dbt-h"><span class="dbt-bk">' + window.TI.vols[p.p.bk].name + ' · 拍' + p.p.gn + '</span>'
        + '<span style="font-size:10.5px;color:var(--dim)">' + (p.pos * 100).toFixed(0) + '%处</span>'
        + (p.p.ptype ? ' <i style="font-size:10.5px;color:' + (PTC[p.p.ptype] || '#888') + '">[' + p.p.ptype + ']</i>' : '')
        + '<span style="font-size:13px">' + p.p.name + '</span></div>'
        + '<div class="dbt-gs">重叠组：' + gs + '</div>'
        + p.hits.slice(0, 4).map(x => '<div class="dbt-k">· ' + (x.k || '') + '</div>').join('')
        + (vbt.raw && vbt.raw.length ? '<span class="dbt-ro" onclick="var e=this.nextElementSibling;e.style.display=e.style.display===\'block\'?\'none\':\'block\'">▸ 展开原文</span><div class="dbt-raw">' + vbt.raw.map(x => x.t).join('\n') + '</div>' : '')
        + '</div>';
    }
    V.innerHTML = h + '<div class="endcap serif" onclick="history.back()">〔 合卷 〕</div>';
  });
};
MOD.tree = {
  route(parts, IX){
    if(parts[0] === 'dbt' && parts.length >= 2) return dbtView(+parts[1], parts[2] || 'all');   // #/dbt/gn/axis
    if(parts.length && /^\d+$/.test(parts[0])) return this.show(+parts[0]);
    this.list();
  },
  list(){
    const beats = (IX && IX.beats) || [];
    showSection('节拍<em>树</em>', '两棵树 · 四层漏斗（发出者→槽→组→式）· 拍卡流', (L) => {
      if(!beats.length){ L.innerHTML = '<div class="tempty">节拍树暂未入藏</div>'; return; }
      beats.forEach((c, ci) => {
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dt" style="min-width:76px">『' + c.cat + '』</div>'
          + '<div class="dz">' + c.vols.length + '本 · ' + c.np + '拍 · ' + c.vols.map(v => v.name).join(' / ') + '</div>'
          + '<div class="dz" style="flex:0">' + c.np + '拍</div><div class="go">进树 →</div>';
        d.onclick = () => go('#/tree/' + ci);
        L.appendChild(d);
      });
    });
  },
  async show(ci){
    const c = (IX.beats || [])[ci];
    if(!c){ toast('树号不存在'); return; }
    showSection('节拍<em>树</em> · ' + c.cat, c.vols.length + '本 · ' + c.np + '拍 · 四层漏斗：发出者→槽→组→式 · 点拍卡展开原文', async (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      V.innerHTML = '<div class="scan-note" style="text-align:center;padding:24px 0">树卷取用中…</div>';
      let ti;
      if(window.TI && window.TI.cat === c.cat && window._tiver === VER){ ti = window.TI; }   // TI内存缓存：返回树页秒渲零网络（ver变才重拉）
      else{
        try{ ti = await decJSON('j/data/' + c.ti + '?v=' + VER); window.TI = ti; window._tiver = VER; }   // TI拉取挂VER键（08:52修：TI重写字节后浏览器旧缓存锁死=空壳——ver=13新键）
        catch(e){ V.innerHTML = '<div class="scan-note">树卷拉取失败</div>'
          + '<div class="endcap serif" onclick="MOD.tree.show(' + ci + ')">〔 重试 〕</div>'; return; }
      }
      window.TI = ti; window.CURB = -1; window.TF = {role: null, slot: null, grp: null, f: null};  // VPOOL不清：返回树页时V册缓存保留（checkVer的VER变时统一清——此前每次进树清=返回后点卡又重拉）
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
      const ex = document.getElementById('beexp');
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
      tRefresh();
      for(const b of ti.vols){ ensureVol(b.f ? ti.vols.indexOf(b) : 0); }   // 展开预热（后台悄悄——点卡零等待）
    });
  }
};
