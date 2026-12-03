/* 预期循环库 v10（12-03 18:47用户令·三入口版：顶栏三切换按钮【预期族】【锚点句】【前置位】——一次研究一类；两本书=离港YQ07+尽失YQ08）
   锚点句标准（18:43终版）：真主动（自己发起非被推动）+主线节点（进度条跳格） */
window.YQD = {};                                          // 两本书数据池 {0:离港, 1:尽失}
const YQMAP = {0:'YQ09',1:'YQ10',2:'YQ11',3:'YQ12',4:'YQ13',5:'YQ14',6:'YQ15'};
async function ensureYQ(bi){
  if(window.YQD[bi]) return window.YQD[bi];
  const p = 'j/data/yq/' + (YQMAP[bi] || 'YQ09') + '.enc?v=33';
  try{ window.YQD[bi] = await decJSON(p); }catch(e){ window.YQD[bi] = null; }
  return window.YQD[bi];
}
const YQLC = {'离开线': '#7fb8c9', '还爱线': '#e8a0a4', '无法挽回线': '#b7bec4', '审判线': '#d93050', '新关系线': '#8ce99a', '告白挽留线': '#e8a0a4'};
MOD.yq6 = {
  route(parts, IX){
    if(parts[0] && /^\d+$/.test(parts[0])) return this.book(+parts[0]);
    this.list();
  },
  list(){
    showSection('预期<em>循环库</em>', '两本书 · 三入口：预期族→预期卡 · 锚点句→主线节点单卡 · 前置位→前置句单卡', async (L) => {
      L.innerHTML = '';
      const metas = [['爱意离港', 0], ['爱意尽失', 1], ['爱意已空', 2], ['爱意诀别', 3], ['爱意西沉', 4], ['爱意已覆', 5], ['爱意成碑', 6]];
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
          sec.textContent = '锚点句 = 女主主动发起 + 主线节点 · 三级漏斗：主线→段位→写法 · ' + (d.anchorN || 0) + '条';
          // 三级漏斗：主线 → 段位 → 写法
          const layer1 = document.createElement('div'); layer1.className = 'tlayer';
          layer1.innerHTML = '<div class="tll">主线</div><div class="tchips" id="yqxl"></div>';
          const layer2 = document.createElement('div'); layer2.className = 'tlayer';
          layer2.innerHTML = '<div class="tll">段位</div><div class="tchips" id="yqdw"></div>';
          const layer3 = document.createElement('div'); layer3.className = 'tlayer';
          layer3.innerHTML = '<div class="tll">写法</div><div class="tchips" id="yqaw"></div>';
          chips.appendChild(layer1); chips.appendChild(layer2); chips.appendChild(layer3);
          const b1 = layer1.querySelector('.tchips'), b2 = layer2.querySelector('.tchips'), b3 = layer3.querySelector('.tchips');
          const mk = (box, txt, cc, fn) => {
            const ch = document.createElement('span'); ch.className = 'tchip'; ch.textContent = txt;
            if(cc) ch.innerHTML = txt + '<span class="tn">' + cc + '</span>';
            ch.onclick = fn; return ch;
          };
          const LQ = ['起程型', '复走型', '执行型', '登程型', '切断型', '终格宣言型'];
          const XF = ['新生活开摆型', '幸福大节点型', '幸福终格型'];
          const DW = LQ.concat(XF);
          const xl = { '离开线': LQ, '幸福线': XF };
          const mkRow = (box, list, pool, fn, withCnt) => {
            box.innerHTML = '';
            const all = mk(box, '全部', 0, () => { if(fn === 'xl'){ V.xl=''; V.dw=''; V.aw=''; } else if(fn === 'dw'){ V.dw=''; V.aw=''; } else { V.aw=''; } paint(); });
            all.classList.add('on'); box.appendChild(all);
            list.forEach(k => {
              const cc = withCnt ? (pool ? (pool[k] || 0) : 0) : 0;
              box.appendChild(mk(box, k, cc, () => {
                if(fn === 'xl'){ V.xl = V.xl === k ? '' : k; V.dw=''; V.aw=''; }
                else if(fn === 'dw'){ V.dw = V.dw === k ? '' : k; V.aw=''; }
                else { V.aw = V.aw === k ? '' : k; }
                paint();
              }));
            });
          };
          function paint(){
            mkRow(b1, ['离开线', '幸福线'], null, 'xl', true);
            const segPool = {};
            d.cards.forEach(r => (r.anchors || []).forEach(a => {
              const seg = XF.indexOf(a.t) > -1 ? '幸福线' : '离开线';
              segPool[seg] = (segPool[seg] || 0) + 1;
            }));
            b1.querySelectorAll('.tchip').forEach(x => {
              const k = x.textContent.replace(/\d+/g, '');
              if(segPool[k]) x.innerHTML = k + '<span class="tn">' + segPool[k] + '</span>';
              if(V.xl === k) x.classList.add('on');
            });
            // 段位层（当前主线的段位池）
            const dwList = V.xl ? xl[V.xl] : DW;
            const dwPool = {};
            d.cards.forEach(r => (r.anchors || []).forEach(a => {
              if(V.xl){ if(xl[V.xl].indexOf(a.t) > -1) dwPool[a.t] = (dwPool[a.t] || 0) + 1; }
              else dwPool[a.t] = (dwPool[a.t] || 0) + 1;
            }));
            mkRow(b2, dwList, dwPool, 'dw', true);
            // 写法层（当前段位池）
            const awPool = {};
            d.cards.forEach(r => (r.anchors || []).forEach(a => {
              const hit = (!V.xl || ((XF.indexOf(a.t) > -1 ? '幸福线' : '离开线') === V.xl)) && (!V.dw || a.t === V.dw);
              if(hit) awPool[a.w || '动作锚'] = (awPool[a.w || '动作锚'] || 0) + 1;
            }));
            mkRow(b3, ['动作锚', '宣言锚', '反应锚', '仪式锚', '交易锚'], awPool, 'aw', true);
            if(V.aw){ const t = Array.from(b3.children).find(x => x.textContent.indexOf(V.aw) > -1); if(t) t.classList.add('on'); }
            // 卡流
            const sel = [];
            d.cards.forEach(r => (r.anchors || []).forEach(a => {
              const seg = XF.indexOf(a.t) > -1 ? '幸福线' : '离开线';
              if((!V.xl || seg === V.xl) && (!V.dw || a.t === V.dw) && (!V.aw || (a.w || '动作锚') === V.aw)) sel.push({r, a});
            }));
            cnt.innerHTML = '锚点句 <b>' + sel.length + '</b> / ' + (d.anchorN || 0) + ' 条'
              + (V.xl ? ' · ' + V.xl : '') + (V.dw ? ' · ' + V.dw : '') + (V.aw ? ' · ' + V.aw : '');
            flow.innerHTML = '';
            let curSeg = '';
            sel.forEach(({r, a}) => {
              const seg = XF.indexOf(a.t) > -1 ? '幸福线' : '离开线';
              if(seg !== curSeg){ curSeg = seg; flow.appendChild(chHd(seg + '节点')); }
              flow.appendChild(ancCard(r, a, a.t));
            });
          }
          V.xl = ''; V.dw = ''; V.aw = ''; paint();
        } else if(V.mode === 'pre'){
          sec.textContent = '前置位 = 事实与错认之前的供给句 · 两级漏斗：目的类→写法';
          const layer1 = document.createElement('div'); layer1.className = 'tlayer';
          layer1.innerHTML = '<div class="tll">目的类</div><div class="tchips" id="yqpc"></div>';
          const layer2 = document.createElement('div'); layer2.className = 'tlayer';
          layer2.innerHTML = '<div class="tll">写法</div><div class="tchips" id="yqpw"></div>';
          chips.innerHTML = ''; chips.appendChild(layer1); chips.appendChild(layer2);
          const b1 = layer1.querySelector('.tchips'), b2 = layer2.querySelector('.tchips');
          const mk = (box, txt, cc, fn) => {
            const ch = document.createElement('span'); ch.className = 'tchip'; ch.textContent = txt;
            if(cc) ch.innerHTML = txt + '<span class="tn">' + cc + '</span>';
            ch.onclick = fn; return ch;
          };
          function paint(){
            b1.innerHTML = '';
            const all1 = mk(b1, '全部', 0, () => { V.pre=''; V.pw=''; paint(); });
            all1.classList.add('on'); b1.appendChild(all1);
            const pcPool = {};
            d.cards.forEach(r => (r.pre || []).forEach(p => { pcPool[p.pc || p.c] = (pcPool[p.pc || p.c] || 0) + 1; }));
            Object.entries(pcPool).sort((a, b) => b[1] - a[1]).forEach(([k, n2]) =>
              b1.appendChild(mk(b1, k, n2, () => { V.pre = V.pre === k ? '' : k; V.pw=''; paint(); })));
            if(V.pre){ const t = Array.from(b1.children).find(x => x.textContent.indexOf(V.pre) > -1); if(t) t.classList.add('on'); }
            b2.innerHTML = '';
            const all2 = mk(b2, '全部', 0, () => { V.pw=''; paint(); });
            all2.classList.add('on'); b2.appendChild(all2);
            const pwPool = {};
            d.cards.forEach(r => (r.pre || []).forEach(p => {
              if(!V.pre || (p.pc || p.c) === V.pre) pwPool[p.pw || '场景前置'] = (pwPool[p.pw || '场景前置'] || 0) + 1;
            }));
            Object.entries(pwPool).sort((a, b) => b[1] - a[1]).forEach(([k, n3]) =>
              b2.appendChild(mk(b2, k, n3, () => { V.pw = V.pw === k ? '' : k; paint(); })));
            if(V.pw){ const t = Array.from(b2.children).find(x => x.textContent.indexOf(V.pw) > -1); if(t) t.classList.add('on'); }
            const sel = [];
            d.cards.forEach(r => (r.pre || []).forEach(p => {
              const pc = p.pc || p.c, pw = p.pw || '场景前置';
              if((!V.pre || pc === V.pre) && (!V.pw || pw === V.pw)) sel.push({r, p});
            }));
            cnt.innerHTML = '前置位 <b>' + sel.length + '</b> 条' + (V.pre ? ' · ' + V.pre : '') + (V.pw ? ' · ' + V.pw : '');
            flow.innerHTML = '';
            let curCh = -1;
            sel.forEach(({r, p}) => {
              if(r.ch !== curCh){ curCh = r.ch; flow.appendChild(chHd(r.chT)); }
              flow.appendChild(preCard(r, p));
            });
          }
          V.pw = ''; paint();
        } else {
          sec.textContent = '预期卡 = 事实 + 错误认知 · 三级漏斗：目的→技巧族→手法';
          // 三级漏斗：目的chips → 技巧族chips → 手法chips
          const layer1 = document.createElement('div'); layer1.className = 'tlayer';
          layer1.innerHTML = '<div class="tll">目的</div><div class="tchips" id="yqpur"></div>';
          const layer2 = document.createElement('div'); layer2.className = 'tlayer';
          layer2.innerHTML = '<div class="tll">技巧族</div><div class="tchips" id="yqfc"></div>';
          const layer3 = document.createElement('div'); layer3.className = 'tlayer';
          layer3.innerHTML = '<div class="tll">手法</div><div class="tchips" id="yqfm"></div>';
          chips.appendChild(layer1); chips.appendChild(layer2); chips.appendChild(layer3);
          const b1 = layer1.querySelector('.tchips'), b2 = layer2.querySelector('.tchips'), b3 = layer3.querySelector('.tchips');
          const mk = (box, txt, val, cc, fn) => {
            const ch = document.createElement('span'); ch.className = 'tchip'; ch.textContent = txt;
            if(cc) ch.innerHTML = txt + '<span class="tn">' + cc + '</span>';
            ch.onclick = fn; return ch;
          };
          const all1 = mk(b1, '全部', '', 0, () => { V.pur=''; V.fc=''; V.fam=''; paint(); });
          all1.classList.add('on'); b1.appendChild(all1);
          (d.purCnt || []).forEach(([k, n2]) => b1.appendChild(mk(b1, k, k, n2, () => { V.pur = V.pur === k ? '' : k; V.fc=''; V.fam=''; paint(); })));
          const all2 = mk(b2, '全部', '', 0, () => { V.fc=''; V.fam=''; paint(); });
          all2.classList.add('on'); b2.appendChild(all2);
          const all3 = mk(b3, '全部', '', 0, () => { V.fam=''; paint(); });
          all3.classList.add('on'); b3.appendChild(all3);
          function paint(){
            b1.querySelectorAll('.tchip').forEach(x => x.classList.remove('on'));
            b2.querySelectorAll('.tchip').forEach(x => x.classList.remove('on'));
            b3.querySelectorAll('.tchip').forEach(x => x.classList.remove('on'));
            (V.pur ? Array.from(b1.children).find(x => x.textContent.indexOf(V.pur) > -1) : b1.firstChild) && ((V.pur ? Array.from(b1.children).find(x => x.textContent.indexOf(V.pur) > -1) : b1.firstChild).classList.add('on'));
            b2.querySelectorAll('.tchip').forEach(x => x.remove());
            b3.querySelectorAll('.tchip').forEach(x => x.remove());
            const pool = d.cards.filter(r => (!V.pur || r.purpose === V.pur) && (!V.fc || r.fc === V.fc) && (!V.fam || r.fam === V.fam));
            // 族chips（当前目的+族池）
            const fcs = {};
            d.cards.filter(r => !V.pur || r.purpose === V.pur).forEach(r => { fcs[r.fc] = (fcs[r.fc] || 0) + (V.pur ? 1 : 0); });
            const fcAll = mk(b2, '全部', '', 0, () => { V.fc=''; V.fam=''; paint(); });
            fcAll.classList.add('on'); b2.appendChild(fcAll);
            Object.keys(fcs).forEach(fk => b2.appendChild(mk(b2, fk, fk, 0, () => { V.fc = V.fc === fk ? '' : fk; V.fam=''; paint(); })));
            const fams = {};
            d.cards.filter(r => (!V.pur || r.purpose === V.pur) && (!V.fc || r.fc === V.fc)).forEach(r => { fams[r.fam] = (fams[r.fam] || 0) + 1; });
            const famAll = mk(b3, '全部', '', 0, () => { V.fam=''; paint(); });
            famAll.classList.add('on'); b3.appendChild(famAll);
            Object.entries(fams).sort((a, b) => b[1] - a[1]).forEach(([fk, n3]) => b3.appendChild(mk(b3, fk, fk, n3, () => { V.fam = V.fam === fk ? '' : fk; paint(); })));
            if(V.fc){ const t = Array.from(b2.children).find(x => x.textContent.indexOf(V.fc) > -1); if(t) t.classList.add('on'); }
            if(V.fam){ const t = Array.from(b3.children).find(x => x.textContent.indexOf(V.fam) > -1); if(t) t.classList.add('on'); }
            // 卡流
            const sel = pool;
            cnt.innerHTML = '筛选出 <b>' + sel.length + '</b> / ' + d.cards.length + ' 卡'
              + (V.pur ? ' · 目的=' + V.pur : '') + (V.fc ? ' · 技巧族=' + V.fc : '') + (V.fam ? ' · 手法=' + V.fam : '');
            flow.innerHTML = '';
            let curCh = -1;
            sel.forEach(r => {
              if(r.ch !== curCh){ curCh = r.ch; flow.appendChild(chHd(r.chT)); }
              flow.appendChild(yqCard(r));
            });
          }
          V.pur = ''; V.fc = ''; paint();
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
    + '<span class="mc-loc3"><i style="color:#f0a0c0">' + (a.w || '动作锚') + '</i></span>'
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
    + '<span class="mc-loc3"><i style="color:#d8a8c0">' + (p.pw || '场景前置') + '</i></span>'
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
