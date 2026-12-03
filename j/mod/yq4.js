/* 预期循环库 v5（12-03 15:48用户卡设计定稿·YQ03数据·节拍卡同款视觉）
   大卡：左色轨=功能线色 → 小卡1预期原文（排版好的本体原文）→ 小卡2事实+错认 → 小卡3前置位 → 锚点卡=原文+前半后半 → 点击展开=注释+原文全量
   数据：YQ03.enc?v=22（本轮新文件新键·CDN零风险） */
window.YQD = null;
async function ensureYQ(){
  if(window.YQD) return window.YQD;
  try{ window.YQD = await decJSON('j/data/yq/YQ03.enc?v=22'); }catch(e){ window.YQD = null; }
  return window.YQD;
}
const YQLC = {'离开线': '#7fb8c9', '还爱线': '#e8a0a4', '无法挽回线': '#b7bec4', '审判线': '#d93050', '新关系线': '#8ce99a'};   // 功能线四色（左色轨+徽章）
const YQKC = {'预期卡': '#b08d57', '锚点卡': '#e06c9f'};      // 锚点卡高权重亮色
MOD.yq4 = {
  route(parts, IX){
    if(parts[0] && /^\d+$/.test(parts[0])) return this.book(+parts[0]);
    this.list();
  },
  list(){
    showSection('预期<em>循环库</em>', '句级全覆盖 · 卡=事实+错认双件 · 锚点句单独成卡 · 点开看原文怎么构建', async (L) => {
      L.innerHTML = '<div class="tempty">载入中…</div>';
      const d = await ensureYQ();
      if(!d || !d.cards){ L.innerHTML = '<div class="tempty">YQ03 数据尚未入藏</div>'; return; }
      const lc = (d.lineCnt || []).map(x => x[0] + ' ' + x[1]).join(' · ');
      L.innerHTML = '';
      const it = document.createElement('div'); it.className = 'item serif';
      it.innerHTML = '<div class="dt" style="min-width:76px">' + d.book + '</div>'
        + '<div class="dz">' + d.n + '卡（锚点卡' + (d.anchorN || 0) + '）· 功能线：' + lc + ' · 点开卡流</div>'
        + '<div class="go">卡流 →</div>';
      it.onclick = () => go('#/yq/0');
      L.appendChild(it);
    });
  },
  book(bi){
    showSection('预期<em>循环</em> · 爱意离港', '105卡句级全覆盖 · 大卡（预期原文+事实错认+前置位）→点击展开注释+原文全量', async (L) => {
      L.innerHTML = '<div class="tempty">载入中…</div>';
      const d = await ensureYQ();
      if(!d || !d.cards){ L.innerHTML = '<div class="tempty">YQ03 数据尚未入藏</div>'; return; }
      L.innerHTML = '';
      let curCh = -1;
      d.cards.forEach(r => {
        if(r.ch !== curCh){
          curCh = r.ch;
          const hd = document.createElement('div'); hd.className = 'scan-note';
          hd.style.cssText = 'margin:18px 0 8px;font-size:13px;letter-spacing:2px;color:var(--gold2);border-bottom:1px solid var(--line);padding-bottom:4px';
          hd.textContent = '〔 ' + (r.chT || ('第' + (r.ch+1) + '章')) + ' 〕';
          L.appendChild(hd);
        }
        L.appendChild(yqCard(r));
      });
    });
  }
};
function yqCard(r){                                 // 大卡（节拍卡同款：matc bpk serif+左色轨）
  const isA = r.kind === '锚点卡';
  const kc = YQKC[r.kind] || '#b08d57';
  const ln = (r.line || '').split('×')[0];
  const lc = YQLC[ln] || '#b08d57';
  const d = document.createElement('div'); d.className = 'matc bpk serif';
  d.style.borderLeft = '3px solid ' + lc;           // 左色轨=功能线色（用户定：颜色表明主线）
  d.style.cursor = 'pointer';
  d.innerHTML = '<div class="mc-top">'
    + '<span class="mc-loc" style="color:var(--gold2);font-size:15px">' + String(r.n).padStart(3, '0') + '</span>'
    + '<span class="mc-loc2" style="color:' + kc + '">' + (r.kind || '预期卡') + '</span>'
    + '<span class="mc-loc3"><i style="color:' + (r.type ? kc : '#888') + '">' + (r.type || '') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:' + lc + '">' + (r.line && r.line !== '—' ? r.line : '') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:var(--tx3)">' + (r.chT || '') + '</i></span>'
  + '</div>';
  const mm = document.createElement('div'); mm.className = 'mc-mats';   // 小卡阵列区（节拍卡同容器）
  const core = (r.core && r.core.length) ? r.core : ((r.anchor && r.anchor.full) || []);
  // 小卡1：预期原文（本体·排好版）——锚点卡=锚点原文
  if(core.length){
    const b = document.createElement('div'); b.className = 'bmat'; b.setAttribute('style', 'border-left-color:' + kc);
    let h = '<div class="bm-s" style="color:var(--gold2)"><b style="color:' + kc + '">' + (isA ? '锚点原文' : '预期原文') + '</b></div>'
      + '<div style="display:flex;flex-direction:column;gap:2px;margin-top:4px">';
    core.forEach(x => { h += '<div class="bm-t" style="color:var(--tx)">' + x + '</div>'; });
    h += '</div>';
    b.innerHTML = h; mm.appendChild(b);
  }
  if(!isA && r.fact){                                // 小卡2：事实+错误认知（双行小卡）
    const b = document.createElement('div'); b.className = 'bmat'; b.setAttribute('style', 'border-left-color:#7fb8c9');
    b.innerHTML = '<div class="bm-s" style="color:#7fb8c9"><b>事实</b></div>'
      + '<div class="bm-t" style="color:var(--tx)">' + r.fact + '</div>'
      + (r.mis ? '<div class="bm-s" style="color:#e8a0a4;margin-top:5px"><b>错误认知' + (r.misBy && r.misBy !== '—' ? '·' + r.misBy : '') + '</b></div><div class="bm-t" style="color:var(--tx)">' + r.mis + '</div>' : '');
    mm.appendChild(b);
  }
  if(isA && r.anchor){                                // 锚点卡小卡：前半主线上+后半拉回切入
    const b = document.createElement('div'); b.className = 'bmat'; b.setAttribute('style', 'border-left-color:#e06c9f');
    b.innerHTML = '<div class="bm-s" style="color:#7fb8c9"><b>前半·主线上</b></div>'
      + '<div class="bm-t" style="color:var(--tx)">' + r.anchor.aS + '</div>'
      + '<div class="bm-s" style="color:#e06c9f;margin-top:5px"><b>后半·拉回切入</b></div>'
      + '<div class="bm-t" style="color:var(--tx)">' + r.anchor.aE + '</div>';
    mm.appendChild(b);
  }
  if(r.pre && r.pre.length){                         // 小卡3：前置位（分类标签+原文）
    const b = document.createElement('div'); b.className = 'bmat'; b.setAttribute('style', 'border-left-color:#c58fb0');
    let h = '<div class="bm-s" style="color:#c58fb0"><b>前置位</b></div>';
    r.pre.forEach(p => {
      h += '<div class="bm-t" style="color:var(--tx)"><i class="bm-g" style="color:#c58fb0">' + (p.c || '') + '</i>　' + p.x + '</div>';
    });
    b.innerHTML = h; mm.appendChild(b);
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
function yqExpand(r){                                // 展开区：注释+原文全量（正儿八经的原文）
  let h = '';
  if(r.note) h += '<div class="bpc-note">▸ ' + r.note + '</div>';
  const full = (r.full && r.full.length) ? r.full : ((r.anchor && r.anchor.full) || []);
  if(full.length){
    h += '<div class="bpc-sec">原文全量（前置位+卡内·零省略）</div>'
      + '<div class="bpc-raw">' + full.map(t => t).join('<br>') + '</div>';
  }
  return h || '<div class="bpc-note">（无展开内容）</div>';
}
