/* 预期循环库 v6（yq5新文件名——gcore对@main分支缓存清不掉+旧版竞速闪的根治：变更模块换新名）（12-03 16:18用户裁决：废除锚点卡概念——锚点=句子归卡属性；卡面=预期原文+事实错认；展开区=注释→锚点句→前置位→原文全量）
   数据：YQ04.enc?v=23 */
window.YQD = null;
async function ensureYQ(){
  if(window.YQD) return window.YQD;
  try{ window.YQD = await decJSON('j/data/yq/YQ06.enc?v=25'); }catch(e){ window.YQD = null; }
  return window.YQD;
}
const YQLC = {'离开线': '#7fb8c9', '还爱线': '#e8a0a4', '无法挽回线': '#b7bec4', '审判线': '#d93050', '新关系线': '#8ce99a'};
MOD.yq5 = {
  route(parts, IX){
    if(parts[0] && /^\d+$/.test(parts[0])) return this.book(+parts[0]);
    this.list();
  },
  list(){
    showSection('预期<em>循环库</em>', '句级全覆盖 · 一卡=事实+错认 · 展开看注释+锚点句+前置位+原文', async (L) => {
      L.innerHTML = '<div class="tempty">载入中…</div>';
      const d = await ensureYQ();
      if(!d || !d.cards){ L.innerHTML = '<div class="tempty">YQ04 数据尚未入藏</div>'; return; }
      const lc = (d.lineCnt || []).map(x => x[0] + ' ' + x[1]).join(' · ');
      L.innerHTML = '';
      const it = document.createElement('div'); it.className = 'item serif';
      it.innerHTML = '<div class="dt" style="min-width:76px">' + d.book + '</div>'
        + '<div class="dz">' + d.n + '卡 · 锚点句' + (d.anchorN || 0) + '条 · 功能线：' + lc + ' · 点开卡流</div>'
        + '<div class="go">卡流 →</div>';
      it.onclick = () => go('#/yq/0');
      L.appendChild(it);
    });
  },
  book(bi){
    showSection('预期<em>循环</em> · 爱意离港', '三层筛选：预期族→锚点句型→前置位类（组合交集）· 点卡展开：注释→锚点句→前置位→原文全量', async (L) => {
      L.innerHTML = '<div class="tempty">载入中…</div>';
      const d = await ensureYQ();
      if(!d || !d.cards){ L.innerHTML = '<div class="tempty">YQ06 数据尚未入藏</div>'; return; }
      L.innerHTML = '';
      // ---- 三层筛选区（17:33用户令实装·同树页四层chips样式）----
      const F = {fam: '', at: '', pre: ''};
      const mkChips = (id, label, items, key) => {
        const layer = document.createElement('div'); layer.className = 'tlayer';
        layer.innerHTML = '<div class="tll">' + label + '</div><div class="tchips" id="' + id + '"></div>';
        const box = layer.querySelector('.tchips');
        const mk = (txt, val, cnt) => {
          const ch = document.createElement('span'); ch.className = 'tchip'; ch.textContent = txt;
          if(cnt) ch.innerHTML = txt + '<span class="tn">' + cnt + '</span>';
          ch.onclick = () => {
            if(F[key] === val){ F[key] = ''; }
            else { F[key] = val; }
            box.querySelectorAll('.tchip').forEach(x => x.classList.remove('on'));
            if(F[key]) ch.classList.add('on');
            renderFlow();
          };
          return ch;
        };
        box.appendChild(mk('全部', ''));
        items.forEach(([k, cnt]) => box.appendChild(mk(k, k, cnt)));
        L.appendChild(layer);
      };
      mkChips('yqfam', '预期族', d.famCnt || [], 'fam');
      mkChips('yqat', '锚点句型', d.anchorCnt || [], 'at');
      mkChips('yqpre', '前置位', d.preCnt || [], 'pre');
      const cnt = document.createElement('div'); cnt.className = 'tcount'; cnt.id = 'yqcnt'; L.appendChild(cnt);
      const flow = document.createElement('div'); flow.id = 'yqflow'; L.appendChild(flow);
      const pass = r => (!F.fam || r.fam === F.fam)
        && (!F.at || (r.anchors || []).some(a => a.t === F.at))
        && (!F.pre || (r.pre || []).some(p => p.pc === F.pre));
      function renderFlow(){
        flow.innerHTML = '';
        const sel = d.cards.filter(pass);
        cnt.innerHTML = '筛选出 <b>' + sel.length + '</b> / ' + d.cards.length + ' 卡'
          + (F.fam ? ' · 预期族=' + F.fam : '') + (F.at ? ' · 锚点句=' + F.at : '') + (F.pre ? ' · 前置位=' + F.pre : '');
        let curCh = -1;
        sel.forEach(r => {
          if(r.ch !== curCh){
            curCh = r.ch;
            const hd = document.createElement('div'); hd.className = 'scan-note';
            hd.style.cssText = 'margin:18px 0 8px;font-size:13px;letter-spacing:2px;color:var(--gold2);border-bottom:1px solid var(--line);padding-bottom:4px';
            hd.textContent = '〔 ' + (r.chT || ('第' + (r.ch+1) + '章')) + ' 〕';
            flow.appendChild(hd);
          }
          flow.appendChild(yqCard(r));
        });
      }
      renderFlow();
    });
  }
};
function yqCard(r){                                 // 大卡：左色轨=功能线色+卡头（型+线）+小卡1预期原文+小卡2事实错认（无kind徽章）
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
  if(r.core && r.core.length){                     // 小卡1：预期原文（本体·排好版）
    const b = document.createElement('div'); b.className = 'bmat'; b.setAttribute('style', 'border-left-color:' + lc);
    let h = '<div class="bm-s" style="color:var(--gold2)"><b>预期原文</b></div><div style="display:flex;flex-direction:column;gap:2px;margin-top:4px">';
    r.core.forEach(x => { h += '<div class="bm-t" style="color:var(--tx)">' + x + '</div>'; });
    b.innerHTML = h + '</div>'; mm.appendChild(b);
  }
  if(r.fact){                                       // 小卡2：事实+错误认知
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
function yqExpand(r){                               // 展开区（16:18用户定顺序）：注释→锚点句（如有）→前置位→原文全量
  let h = '';
  if(r.note) h += '<div class="bpc-note">▸ ' + r.note + '</div>';
  if(r.anchors && r.anchors.length){               // 锚点句块（17:21重定义：女主主动行为=拉回主线的句子·多条·每条带类型标签）
    h += '<div class="bpc-sec">锚点句（' + r.anchors.length + '条·女主主动行为——主线确认）</div>'
      + r.anchors.map(a =>
        '<div class="bpc-judge" style="border:0;padding:2px 0"><i style="color:#e06c9f">' + (a.t || '') + '</i>　' + a.x + '</div>').join('');
  }
  if(r.pre && r.pre.length){                        // 前置位块
    h += '<div class="bpc-sec">前置位</div>' + r.pre.map(p =>
      '<div class="bpc-judge" style="border:0;padding:2px 0"><i style="color:#c58fb0">' + (p.c || '') + '</i>　' + p.x + '</div>').join('');
  }
  if(r.full && r.full.length){                     // 原文全量
    h += '<div class="bpc-sec">原文全量（前置位+卡内·零省略）</div>'
      + '<div class="bpc-raw">' + r.full.map(t => t).join('<br>') + '</div>';
  }
  return h || '<div class="bpc-note">（无展开内容）</div>';
}
