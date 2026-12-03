/* 预期循环库 v10（12-03 18:47用户令·三入口版：顶栏三切换按钮【预期族】【锚点句】【前置位】——一次研究一类；两本书=离港YQ07+尽失YQ08）
   锚点句标准（18:43终版）：真主动（自己发起非被推动）+主线节点（进度条跳格） */
window.YQD = {};                                          // 两本书数据池 {0:离港, 1:尽失}
async function ensureYQ(bi){
  if(window.YQD[bi]) return window.YQD[bi];
  const p = bi === 1 ? 'j/data/yq/YQ08.enc?v=26' : 'j/data/yq/YQ07.enc?v=26';
  try{ window.YQD[bi] = await decJSON(p); }catch(e){ window.YQD[bi] = null; }
  return window.YQD[bi];
}
const YQLC = {'离开线': '#7fb8c9', '还爱线': '#e8a0a4', '无法挽回线': '#b7bec4', '审判线': '#d93050', '新关系线': '#8ce99a', '告白挽留线': '#e8a0a4'};
MOD.yq5 = {
  route(parts, IX){
    if(parts[0] && /^\d+$/.test(parts[0])) return this.book(+parts[0]);
    this.list();
  },
  list(){
    showSection('预期<em>循环库</em>', '两本书 · 三入口：预期族→预期卡 · 锚点句→主线节点单卡 · 前置位→前置句单卡', async (L) => {
      L.innerHTML = '';
      const metas = [['爱意离港', 0], ['爱意尽失', 1]];
      for(const [title, bi] of metas){
        const d = await ensureYQ(bi);
        if(!d) continue;
        const lc = (d.lineCnt || []).map(x => x[0] + ' ' + x[1]).join(' · ');
        const it = document.createElement('div'); it.className = 'item serif';
        it.innerHTML = '<div class="dt" style="min-width:76px">' + d.book + '</div>'
          + '<div class="dz">' + d.n + '卡 · 锚点句' + (d.anchorN || 0) + '条 · 功能线：' + lc + '</div>'
          + '<div class="go">三入口 →</div>';
        it.onclick = () => go('#/yq/' + bi);
        L.appendChild(it);
      }
    });
  },
  book(bi){
    showSection('预期<em>循环</em>', '', async (L) => {
      L.innerHTML = '<div class="tempty">载入中…</div>';
      const d = await ensureYQ(bi);
      if(!d || !d.cards){ L.innerHTML = '<div class="tempty">数据尚未入藏</div>'; return; }
      L.innerHTML = '';
      // ==== 三入口切换按钮（18:47用户令：顶栏三按钮，一次研究一类）====
      const V = {mode: 'fam', fam: '', pre: ''};
      const bar = document.createElement('div');
      bar.style.cssText = 'display:flex;gap:8px;margin:2px 0 10px;flex-wrap:wrap';
      const mkBtn = (txt, m) => {
        const b = document.createElement('span'); b.className = 'tchip'; b.textContent = txt;
        b.style.cssText = 'flex:none;padding:5px 16px;border-radius:15px;font-size:13.5px;letter-spacing:2px';
        if(m === 'fam') b.classList.add('on');
        b.onclick = () => {
          V.mode = m; V.fam = ''; V.pre = '';
          bar.querySelectorAll('.tchip').forEach(x => x.classList.remove('on'));
          b.classList.add('on');
          chips.innerHTML = ''; render();
        };
        return b;
      };
      bar.appendChild(mkBtn('预期族', 'fam'));
      bar.appendChild(mkBtn('锚点句', 'anc'));
      bar.appendChild(mkBtn('前置位', 'pre'));
      L.appendChild(bar);
      const sec = document.createElement('div'); sec.className = 'sec-sub';
      sec.style.cssText = 'font-size:13px;color:var(--tx3);padding:4px 0 8px;letter-spacing:1px';
      L.appendChild(sec);
      const chips = document.createElement('div'); L.appendChild(chips);
      const cnt = document.createElement('div'); cnt.className = 'tcount'; L.appendChild(cnt);
      const flow = document.createElement('div'); flow.id = 'yqflow'; L.appendChild(flow);
      const chHd = t => { const hd = document.createElement('div'); hd.className = 'scan-note';
        hd.style.cssText = 'margin:18px 0 8px;font-size:13px;letter-spacing:2px;color:var(--gold2);border-bottom:1px solid var(--line);padding-bottom:4px';
        hd.textContent = '〔 ' + (t || '') + ' 〕'; return hd; };
      const mkChips = (items, key) => {
        chips.innerHTML = '';
        const layer = document.createElement('div'); layer.className = 'tlayer';
        layer.innerHTML = '<div class="tll">' + (key === 'fam' ? '族' : '类') + '</div><div class="tchips"></div>';
        const box = layer.querySelector('.tchips');
        const mk = (txt, val, cc) => {
          const ch = document.createElement('span'); ch.className = 'tchip'; ch.textContent = txt;
          if(cc) ch.innerHTML = txt + '<span class="tn">' + cc + '</span>';
          ch.onclick = () => { V[key] = V[key] === val ? '' : val;
            box.querySelectorAll('.tchip').forEach(x => x.classList.remove('on'));
            if(V[key]) ch.classList.add('on'); render(); };
          return ch;
        };
        const all = mk('全部', ''); all.classList.add('on'); box.appendChild(all);
        items.forEach(([k, c2]) => box.appendChild(mk(k, k, c2)));
        chips.appendChild(layer);
      };
      function render(){
        flow.innerHTML = '';
        if(V.mode === 'anc'){
          sec.textContent = '锚点句 = 女主主动发起 + 主线节点（进度条跳格）· ' + (d.anchorN || 0) + '条';
          chips.innerHTML = '';
          const grp = {};
          d.cards.forEach(r => (r.anchors || []).forEach(a => { (grp[a.t] = grp[a.t] || []).push({r, a}); }));
          const LQ = ['起程型', '复走型', '执行型', '登程型', '切断型', '终格宣言型'];
          const XF = ['新生活开摆型', '幸福大节点型', '幸福终格型'];
          cnt.innerHTML = '锚点句 <b>' + (d.anchorN || 0) + '</b> 条（离开线' + LQ.reduce((s, t) => s + (grp[t] ? grp[t].length : 0), 0) + ' + 幸福线' + XF.reduce((s, t) => s + (grp[t] ? grp[t].length : 0), 0) + '）';
          flow.appendChild(chHd('离开线节点'));
          LQ.forEach(t => (grp[t] || []).forEach(({r, a}) => flow.appendChild(ancCard(r, a, t))));
          flow.appendChild(chHd('幸福线节点'));
          XF.forEach(t => (grp[t] || []).forEach(({r, a}) => flow.appendChild(ancCard(r, a, t))));
          if(!(d.anchorN)) cnt.textContent = '本书锚点句待补';
        } else if(V.mode === 'pre'){
          sec.textContent = '前置位 = 事实与错认之前的供给句 · 6类';
          mkChips(d.preCnt || [], 'pre');
          const sel = [];
          d.cards.forEach(r => (r.pre || []).forEach(p => { if(!V.pre || p.pc === V.pre) sel.push({r, p}); }));
          cnt.innerHTML = '前置位 <b>' + sel.length + '</b> 条' + (V.pre ? '（' + V.pre + '）' : '');
          let curCh = -1;
          sel.forEach(({r, p}) => {
            if(r.ch !== curCh){ curCh = r.ch; flow.appendChild(chHd(r.chT)); }
            flow.appendChild(preCard(r, p));
          });
        } else {
          sec.textContent = '预期卡 = 事实 + 错误认知 · 一卡一预期循环';
          mkChips(d.famCnt || [], 'fam');
          const sel = d.cards.filter(r => !V.fam || r.fam === V.fam);
          cnt.innerHTML = '筛选出 <b>' + sel.length + '</b> / ' + d.cards.length + ' 卡' + (V.fam ? ' · 族=' + V.fam : '');
          let curCh = -1;
          sel.forEach(r => {
            if(r.ch !== curCh){ curCh = r.ch; flow.appendChild(chHd(r.chT)); }
            flow.appendChild(yqCard(r));
          });
        }
      }
      render();
    });
  }
};
function ancCard(r, a, t){
  const d = document.createElement('div'); d.className = 'matc bpk serif';
  d.style.borderLeft = '3px solid #e06c9f';
  d.innerHTML = '<div class="mc-top">'
    + '<span class="mc-loc" style="color:var(--gold2);font-size:15px">' + String(r.n).padStart(3, '0') + '</span>'
    + '<span class="mc-loc3"><i style="color:#e06c9f">' + (t || a.t || '') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:var(--tx3)">' + (r.chT || '') + '·卡' + r.n + '</i></span>'
  + '</div><div class="mc-mats"><div class="bmat" style="border-left-color:#e06c9f">'
  + '<div class="bm-s" style="color:#e06c9f"><b>锚点句</b>（女主主动发起·主线节点）</div>'
  + '<div class="bm-t" style="color:var(--tx)">' + a.x + '</div>'
  + '<div class="bm-t" style="color:var(--tx3);font-size:12px;margin-top:4px">所属：' + (r.type || '') + ' · ' + (r.fam || '') + '</div>'
  + '</div></div>';
  return d;
}
function preCard(r, p){
  const d = document.createElement('div'); d.className = 'matc bpk serif';
  d.style.borderLeft = '3px solid #c58fb0';
  d.innerHTML = '<div class="mc-top">'
    + '<span class="mc-loc" style="color:var(--gold2);font-size:15px">' + String(r.n).padStart(3, '0') + '</span>'
    + '<span class="mc-loc3"><i style="color:#c58fb0">' + (p.pc || p.c || '') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:var(--tx3)">' + (r.chT || '') + '·卡' + r.n + '</i></span>'
  + '</div><div class="mc-mats"><div class="bmat" style="border-left-color:#c58fb0">'
  + '<div class="bm-s" style="color:#c58fb0"><b>前置位</b>（' + (p.c || '') + '）</div>'
  + '<div class="bm-t" style="color:var(--tx)">' + p.x + '</div>'
  + '<div class="bm-t" style="color:var(--tx3);font-size:12px;margin-top:4px">所属：' + (r.type || '') + ' · ' + (r.fam || '') + '</div>'
  + '</div></div>';
  return d;
}
function yqCard(r){
  const ln = (r.line || '').split('×')[0];
  const lc = YQLC[ln] || '#b08d57';
  const d = document.createElement('div'); d.className = 'matc bpk serif';
  d.style.borderLeft = '3px solid ' + lc;
  d.style.cursor = 'pointer';
  d.innerHTML = '<div class="mc-top">'
    + '<span class="mc-loc" style="color:var(--gold2);font-size:15px">' + String(r.n).padStart(3, '0') + '</span>'
    + (r.fam ? '<span class="mc-loc3"><i style="color:#c9a86a">' + r.fam + '</i></span>' : '')
    + '<span class="mc-loc3"><i style="color:var(--gold2)">' + (r.type || '') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:' + lc + '">' + (r.line && r.line !== '—' ? r.line : '') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:var(--tx3)">' + (r.chT || '') + '</i></span>'
  + '</div>';
  const mm = document.createElement('div'); mm.className = 'mc-mats';
  if(r.core && r.core.length){
    const b = document.createElement('div'); b.className = 'bmat'; b.setAttribute('style', 'border-left-color:' + lc);
    let h = '<div class="bm-s" style="color:var(--gold2)"><b>预期原文</b></div><div style="display:flex;flex-direction:column;gap:2px;margin-top:4px">';
    r.core.forEach(x => { h += '<div class="bm-t" style="color:var(--tx)">' + x + '</div>'; });
    b.innerHTML = h + '</div>'; mm.appendChild(b);
  }
  if(r.fact){
    const b = document.createElement('div'); b.className = 'bmat'; b.setAttribute('style', 'border-left-color:#7fb8c9');
    b.innerHTML = '<div class="bm-s" style="color:#7fb8c9"><b>事实</b></div>'
      + '<div class="bm-t" style="color:var(--tx)">' + r.fact + '</div>'
      + (r.mis ? '<div class="bm-s" style="color:#e8a0a4;margin-top:5px"><b>错误认知' + (r.misBy && r.misBy !== '—' ? '·' + r.misBy : '') + '</b></div><div class="bm-t" style="color:var(--tx)">' + r.mis + '</div>' : '');
    mm.appendChild(b);
  }
  d.appendChild(mm);
  const x = document.createElement('div'); x.className = 'bpc-x'; x.style.display = 'none';
  d.addEventListener('click', async () => {
    if(x.style.display === 'none'){
      x.innerHTML = '<div class="scan-note" style="padding:6px 0">展开中…</div>'; x.style.display = 'block'; d.classList.add('open');
      x.innerHTML = yqExpand(r);
    } else { x.style.display = 'none'; d.classList.remove('open'); }
  });
  d.appendChild(x);
  return d;
}
function yqExpand(r){
  let h = '';
  if(r.note) h += '<div class="bpc-note">▸ ' + r.note + '</div>';
  if(r.anchors && r.anchors.length){
    h += '<div class="bpc-sec">锚点句（' + r.anchors.length + '条·女主主动发起+主线节点）</div>'
      + r.anchors.map(a =>
        '<div class="bpc-judge" style="border:0;padding:2px 0"><i style="color:#e06c9f">' + (a.t || '') + '</i>　' + a.x + '</div>').join('');
  }
  if(r.pre && r.pre.length){
    h += '<div class="bpc-sec">前置位</div>' + r.pre.map(p =>
      '<div class="bpc-judge" style="border:0;padding:2px 0"><i style="color:#c58fb0">' + (p.c || '') + '</i>　' + p.x + '</div>').join('');
  }
  if(r.full && r.full.length){
    h += '<div class="bpc-sec">原文全量（前置位+卡内·零省略）</div>'
      + '<div class="bpc-raw">' + r.full.map(t => t).join('<br>') + '</div>';
  }
  return h || '<div class="bpc-note">（无展开内容）</div>';
}
