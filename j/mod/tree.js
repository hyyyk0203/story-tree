/* 节拍树模块（2026-12-03 02:05用户拍板：挖git历史929d00b三段式树引擎移植重写——
   四层漏斗（发出者→槽→组→式）+书签条+拍卡流+分批渲染200/批+标错仓库——用户认证的最新版树形态）
   数据：IX.beats扁平8册[{f,name,nv,cat}]——追妻火葬场B01-07 / 新人设·虐爽B08——一本一册旧册永不改 */
window.TF = {role: null, slot: null, grp: null, f: null};   // 四层筛选态（var=挂window供内联onclick）
window.CURB = 0;                                             // 当前漏斗书索引（-1=本分类全部聚合）
window.BT = null; window.BL = null;                       // 分类拍数据 / 关联标签 / 当前分类
var bookOpen = false;
const BErr = {
  get(){ try{ return JSON.parse(localStorage.getItem('cockpit_berrs') || '[]'); }catch(e){ return []; } },
  save(a){ localStorage.setItem('cockpit_berrs', JSON.stringify(a)); },
  add(k, obj){ const a = this.get(); if(!a.find(x => x.k === k)){ a.push(Object.assign({k}, obj)); this.save(a); } },
  del(k){ this.save(this.get().filter(x => x.k !== k)); }
};
function tReset(){ window.TF = {role: null, slot: null, grp: null, f: null}; tRefresh(); }
function tRefresh(){
  const agg = window.CURB < 0;
  // 层0书标签条：全部 + 省略号展开每本书
  const bc = document.getElementById('tbook');
  if(bc){
    let h = '<span class="tchip' + (agg ? ' on' : '') + '" onclick="window.CURB=-1;window.TF={role:null,slot:null,grp:null,f:null};tRefresh()">全部</span>';
    window.BT.forEach((b, bi) => {
      const n = (b.chapters || []).reduce((a, c) => a + c.beats.length, 0);
      h += '<span class="tchip' + (window.CURB === bi ? ' on' : '') + (window.__bkw ? '' : ' bkh') + '" onclick="window.CURB=' + bi + ';window.TF={role:null,slot:null,grp:null,f:null};tRefresh()">' + (b.book || '书' + (bi + 1)) + ' ' + n + '</span>';
    });
    h += '<span class="tchip" onclick="window.__bkw=!window.__bkw;tRefresh()">' + (window.__bkw ? '…收' : '…') + '</span>';
    bc.innerHTML = h;
  }
  const btAll = agg ? {chapters: window.BT.flatMap((b, bi) => (b.chapters || []).map(c => ({_t: c.title, _bk: b.book || ('书' + (bi + 1)), beats: c.beats})))} : (window.BT[window.CURB] || window.BT[0]);
  const roleCnt = {}, slotCnt = {};
  btAll.chapters.forEach(c => c.beats.forEach(bt => bt.mats.forEach(m => {
    roleCnt[m.w] = (roleCnt[m.w] || 0) + 1;
    slotCnt[m.s] = (slotCnt[m.s] || 0) + 1;
  })));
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
  btAll.chapters.forEach(c => c.beats.forEach(bt => bt.mats.forEach(m => {
    if(!window.TF.role || m.w === window.TF.role){ if(!window.TF.slot || m.s === window.TF.slot) grpCnt[m.g] = (grpCnt[m.g] || 0) + 1; }
  })));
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
      btAll.chapters.forEach(c => c.beats.forEach(bt => bt.mats.forEach(m => {
        if(m.g !== window.TF.grp) return;
        if(window.TF.role && m.w !== window.TF.role) return;
        if(window.TF.slot && m.s !== window.TF.slot) return;
        fCnt[m.f] = (fCnt[m.f] || 0) + 1;
      })));
      let h = '<span class="tchip' + (!window.TF.f ? ' on' : '') + '" onclick="window.TF.f=null;tRefresh()">式全部</span>';
      Object.entries(fCnt).sort((a, b) => b[1] - a[1]).forEach(([f, n]) =>
        h += '<span class="tchip' + (window.TF.f === f ? ' on' : '') + '" onclick="window.TF.f=\'' + f + '\';tRefresh()">' + f + ' ' + n + '</span>');
      fc.innerHTML = h; fc.style.display = '';
    } else {
      fc.innerHTML = '<span class="thint">→ 选功能组后出式</span>'; fc.style.display = '';
    }
  }
  const cnt2 = document.getElementById('tcount');
  const L = document.getElementById('tlist'); L.innerHTML = '';
  let cards = 0; window.__rendered = 0; const pool = [];
  window.BT.forEach((bk, bi) => {
    if(window.CURB >= 0 && bi !== window.CURB) return;
    let gi = 0;
    (bk.chapters || []).forEach(c => c.beats.forEach(bt => {
      const ok = bt.mats.some(m => (!window.TF.role || m.w === window.TF.role) && (!window.TF.slot || m.s === window.TF.slot) && (!window.TF.grp || m.g === window.TF.grp) && (!window.TF.f || m.f === window.TF.f));
      if(ok){ pool.push({gi, bt, ch: (window.CURB < 0 ? ((bk.book || '书' + (bi + 1)) + '·') : '') + c.title, bi}); cards++; }
      gi++;
    }));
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
}
const SLOTC = {'动作': '#d97757', '台词': '#e0b25c', '台词·转': '#d4bf8a', '神态': '#9aa3b5', '心理': '#7f8ea8', '画面': '#6f9e6f', '旁白': '#a8a196', '回忆': '#8b7fb8', '预期': '#c58fb0', '群像': '#b5a16f', '信息差': '#5f9ea0', '设定': '#8f9296', '判词': '#d93050', '事件': '#9aa3b5'};
function bpCard(cd){
  const bt = cd.bt;
  const flt = m => (!window.TF.role || m.w === window.TF.role) && (!window.TF.slot || m.s === window.TF.slot) && (!window.TF.grp || m.g === window.TF.grp) && (!window.TF.f || m.f === window.TF.f);
  const mats = bt.mats.filter(flt);
  const allMats = bt.mats;
  const d = document.createElement('div'); d.className = 'matc bpk serif'; d.dataset.gi = cd.gi;
  const sel = window.TF.role || window.TF.slot || window.TF.grp;
  const curm = sel ? mats : allMats;
  const slots = [...new Set(curm.map(m => m.s))];
  const grps = [...new Set(curm.map(m => m.g + (m.f ? '·' + m.f : '')))];
  d.innerHTML = '<div class="mc-top"><span class="mc-loc">' + cd.ch + ' · 拍' + bt.n + '</span>'
    + '<span class="mc-loc2">' + slots.map(s => '<i style="color:' + (SLOTC[s] || '#b08d57') + '">' + s + '</i>').join(' ') + '</span>'
    + '<span class="mc-loc3">' + grps.map(g => '<i>' + g + '</i>').join(' ') + '</span>'
    + (bt.cut && bt.cut.length ? '<span class="bpc-cut">' + bt.cut.join('/') + '</span>' : '') + '</div>'
    + '<div class="mc-ann"></div>'
    + '<div class="mc-mats"></div>'
    + '<button class="bpc-err">标错</button>'
    + '<div class="bpc-x" style="display:none"></div>';
  const anns = [...new Set(mats.filter(m => m.ann).map(m => m.ann))];
  d.querySelector('.mc-ann').innerHTML = anns.length ? '◎ ' + anns.join(' · ') : '';
  const mm = d.querySelector('.mc-mats');
  mats.forEach(m => {
    const col = SLOTC[m.s] || '#b08d57';
    const b = document.createElement('div'); b.className = 'bmat';
    b.setAttribute('style', 'border-left-color:' + col);
    b.innerHTML = '<div class="bm-s" style="color:' + col + '">' + m.s + ' · ' + m.w + ' <i class="bm-g">' + (m.g ? m.g + '·' + (m.f || '') : '') + '</i></div>'
      + '<div class="bm-t">' + (m.k || m.t || '') + '</div>';
    mm.appendChild(b);
  });
  const bgi = (IX.beats || []).findIndex(x => x.f === window.BTF[cd.bi]);   // 分类内bi→全局B册序（标错键与bl键都按全局序）
  const ek = 'mini|' + bgi + '|' + cd.gi;
  if(BErr.get().find(x => x.k === ek)) d.classList.add('errmark');
  d.querySelector('.bpc-err').addEventListener('click', ev => {
    ev.stopPropagation();
    const i = BErr.get().findIndex(x => x.k === ek);
    if(i >= 0){ BErr.del(ek); d.classList.remove('errmark'); }
    else { BErr.add(ek, {书: (window.BT[cd.bi] || {}).book || '', 拍: bt.n, 章: cd.ch, 拍名: bt.name}); d.classList.add('errmark'); }
    const c = document.getElementById('becnt'); if(c) c.textContent = BErr.get().length;
  });
  d.addEventListener('click', () => {
    const x = d.querySelector('.bpc-x');
    if(x.style.display === 'none'){
      if(!x.innerHTML) x.innerHTML = bpExpand(cd);
      x.style.display = 'block'; d.classList.add('open');
    } else { x.style.display = 'none'; d.classList.remove('open'); }
  });
  return d;
}
function bpExpand(cd){
  const bt = cd.bt, w = window.TF.role;
  let h = '';
  const title = w ? ((bt.by && bt.by[w]) || bt.name) : bt.name;
  h += '<div class="mc-bt">' + title + '</div>';
  if(bt.nnote) h += '<div class="mc-ann" style="display:block">▸ ' + bt.nnote + '</div>';
  const js = bt.mats.filter(m => m.judge).map(m => '<div class="bpc-judge">▸ ' + (m.k || m.t || '').slice(0, 14) + '｜' + m.w + '·' + m.s + '·' + m.g + '·' + (m.f || '') + '<br><span style="color:var(--tx3)">' + m.judge + '</span></div>');
  if(js.length) h += '<div class="bpc-sec">判定注释</div>' + js.join('');
  if(bt.raw && bt.raw.length){
    h += '<div class="bpc-sec">原文</div><div class="bpc-raw">' + bt.raw.map(r => r.t).join('<br>') + '</div>';
  }
  if(window.BL){
    const bgi = (IX.beats || []).findIndex(x => x.f === window.BTF[cd.bi]);
    const lk = window.BL[bgi + '/' + cd.gi] || [];
    const flk = lk.filter(e => (!window.TF.role || e.角色 === window.TF.role) && (!window.TF.slot || e.大类 === window.TF.slot));
    if(flk.length){
      h += '<div class="bpc-sec">关联标签' + (window.TF.role ? ' · ' + window.TF.role + '的' : '') + (window.TF.slot ? ' · ' + window.TF.slot + '的' : '') + '</div>';
      h += '<div class="bpc-lk">' + flk.map(e => '『' + (e.角色 ? e.角色 + '·' : '') + e.大类 + '·' + e.中类 + (e.小类 ? '·' + e.小类 : '') + '』').join(' ') + '</div>';
    }
  }
  return h;
}
window.BTF = [];   // 当前分类的B册文件名序（bi→全局）
/* 12-03 02:05修：本模块被new Function执行=函数作用域——树页内联onclick（window.TF/window.CURB/tRefresh等）需挂window全局，否则筛选交互全死 */
window.TF = window.TF; window.CURB = window.CURB; window.BT = window.BT; window.BL = window.BL;
window.BTF = window.BTF; window.tRefresh = tRefresh; window.tReset = tReset;
window.bpCard = bpCard; window.bpExpand = bpExpand; window.BErr = BErr; window.bookOpen = bookOpen;
MOD.tree = {
  route(parts, IX){
    if(parts.length && /^\d+$/.test(parts[0])) return this.show(+parts[0]);
    this.list();
  },
  list(){
    const beats = (IX && IX.beats) || [];
    const cats = {};
    beats.forEach(v => { (cats[v.cat] = cats[v.cat] || []).push(v); });
    showSection('节拍<em>树</em>', '两棵树 · 四层漏斗（发出者→槽→组→式）· 拍卡流', (L) => {
      if(!beats.length){ L.innerHTML = '<div class="tempty">节拍树暂未入藏</div>'; return; }
      Object.entries(cats).forEach(([cn, vols], ci) => {
        const np = vols.reduce((s, v) => s + v.nv, 0);
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dt" style="min-width:76px">『' + cn + '』</div>'
          + '<div class="dz">' + vols.length + '本 · ' + np + '拍 · ' + vols.map(v => v.name).join(' / ') + '</div>'
          + '<div class="dz" style="flex:0">' + np + '拍</div><div class="go">进树 →</div>';
        d.onclick = () => go('#/tree/' + ci);
        L.appendChild(d);
      });
    });
  },
  async show(ci){
    const beats = IX.beats || [];
    const cats = {};
    beats.forEach(v => { (cats[v.cat] = cats[v.cat] || []).push(v); });
    const vols = Object.values(cats)[ci];
    if(!vols){ toast('树号不存在'); return; }
    showSection('节拍<em>树</em> · ' + Object.keys(cats)[ci], '四层漏斗：发出者→槽→组→式 · 点拍卡展开原文', async (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      V.innerHTML = '<div class="scan-note" style="text-align:center;padding:30px 0">树卷取用中…（首开1-3秒·之后缓存秒开）</div>';
      let done = [];
      try{
        done = await Promise.all(vols.map(v => decJSON('j/data/beats/' + v.f)));
      }catch(e){ V.innerHTML = '<div class="scan-note">树卷拉取失败</div>'
        + '<div class="endcap serif" onclick="MOD.tree.show(' + ci + ')">〔 重试 〕</div>'; return; }
      window.BT = done; window.BTF = vols.map(v => v.f); window.CURB = -1; window.TF = {role: null, slot: null, grp: null, f: null};
      decJSON('j/data/beats/BL02.enc').then(b => { window.BL = b; }).catch(() => { window.BL = null; });   // 关联标签后台懒加载
      const np = vols.reduce((s, v) => s + v.nv, 0);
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
      const a = BErr.get();
      const c = document.getElementById('becnt'); if(c) c.textContent = a.length;
      const ex = document.getElementById('beexp');
      if(ex) ex.onclick = () => {
        const arr = BErr.get();
        const txt = arr.length ? JSON.stringify(arr.map(x => ({书: x.书, 拍: x.拍, 章: x.章, 注释: x.拍名})), null, 1) : '[]';
        const blob = new Blob([txt], {type: 'application/json'});
        const url = URL.createObjectURL(blob);
        const a2 = document.createElement('a'); a2.href = url; a2.download = '标错单.json';
        document.body.appendChild(a2); a2.click(); a2.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      };
      const cl = document.getElementById('beclear');
      if(cl) cl.onclick = () => { if(confirm('清空全部标错标记？')){ BErr.save([]); tRefresh(); } };
      tRefresh();
    });
  }
};
