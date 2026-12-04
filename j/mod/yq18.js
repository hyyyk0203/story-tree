/* 预期构建 v17（12-04 10:05·尽失返工：full=upload原文行57张·锚点强制绑定16卡校准·数据键v37）
   一棵树：#/yq=分类列表(1卡) → #/yq/t=七本合并树
   树内：书筛选条(全部/单本) + 三入口(预期族/锚点句/前置位)
   落实五件：①带位一级(4带·目的自动落带) ②预备拍标记(锚点卡前一张程序自动算·零人工) ③锚点句步骤号(第1-9步) ④前置位带位联动 ⑤标错闭环(✗+导出重审单) + 同手法横评(跨书调度能力实证) */
window.YQD = {}; window.YQBM = [];
const YQMAP = {0:'YQ09',1:'YQ10',2:'YQ11',3:'YQ12',4:'YQ13',5:'YQ14',6:'YQ15'};
const YQBOOKS = ['爱意离港','爱意尽失','爱意已空','爱意诀别','爱意西沉','爱意已覆','爱意成碑'];
const YQLC = {'离开线': '#7fb8c9', '还爱线': '#e8a0a4', '无法挽回线': '#b7bec4', '审判线': '#d93050', '新关系线': '#8ce99a', '告白挽留线': '#e8a0a4'};
const BAND = {'误读维持':'蓄虐带','压力供给':'蓄虐带','反差蓄压':'引爆带','崩解引爆':'引爆带','挽留反转':'挽回带','终局兑现':'兑现带'};
const BANDC = {'蓄虐带':'#7fb8c9','引爆带':'#d93050','挽回带':'#e8a0a4','兑现带':'#8ce99a'};
const BANDS = ['蓄虐带','引爆带','挽回带','兑现带'];
const BANDD = {'蓄虐带':'伤害戏·起程→执行之间','引爆带':'秘密揭底+撞墙·执行→切断之间','挽回带':'他挽回留不住·切断→终格之间','兑现带':'清算与新生活·终格之后'};
const DWO = ['起程型','复走型','执行型','登程型','切断型','终格宣言型','新生活开摆型','幸福大节点型','幸福终格型'];
async function ensureYQ(bi){
  if(window.YQD[bi]) return window.YQD[bi];
  const p = 'j/data/yq/' + (YQMAP[bi] || 'YQ09') + '.enc?v=41';
  try{ window.YQD[bi] = await decJSON(p); }catch(e){ window.YQD[bi] = null; }
  return window.YQD[bi];
}
async function ensureAll(){
  for(let i = 0; i < 7; i++) await ensureYQ(i);
  if(window.YQBM.length) return;
  for(let i = 0; i < 7; i++){
    const d = window.YQD[i]; if(!d || !d.cards) continue;
    const byN = {}; d.cards.forEach(c => byN[c.n] = c);
    const prepSet = new Set();
    d.cards.forEach(c => { if((c.anchors || []).length){ const p = byN[c.n - 1]; if(p) prepSet.add(p.n); } });
    window.YQBM.push({i, name: YQBOOKS[i], d, prepSet});
  }
}
function errsGet(){ try{ return JSON.parse(localStorage.getItem('yqerr7') || '{}'); }catch(e){ return {}; } }
function errsSave(o){ localStorage.setItem('yqerr7', JSON.stringify(o)); }
async function copyTxt(t){
  try{ await navigator.clipboard.writeText(t); toast('重审单已复制——粘贴给小影即可'); }
  catch(e){
    const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast('重审单已复制——粘贴给小影即可');
  }
}
MOD.yq18 = {
  route(parts, IX){
    if(parts[0] === 't') return this.tree();
    this.list();
  },
  list(){
    showSection('预期<em>构建</em>', '七本合并一棵树 · 预备拍标记 · 锚点句步骤 · 前置位联动 · 标错闭环', async (L) => {
      L.innerHTML = '<div class="tempty">载入中…</div>';
      await ensureAll();
      let nc = 0, na = 0; window.YQBM.forEach(b => { nc += b.d.n; na += (b.d.anchorN || 0); });
      L.innerHTML = '';
      const it = document.createElement('div'); it.className = 'item serif';
      it.innerHTML = '<div class="dt" style="min-width:88px">追妻火葬场</div>'
        + '<div class="dz"><b>' + nc + '</b>卡 · 锚点<b>' + na + '</b>条 · 七本合并一棵树<br>'
        + '<span style="color:var(--tx3);font-size:11.5px">带位4→目的6→技巧族→手法 · 先虐后追——女主先被辜负/看错离场，男主要挽回</span></div>'
        + '<div class="go">进入树 →</div>';
      it.onclick = () => go('#/yq/t');
      L.appendChild(it);
    });
  },
  async tree(){
    showSection('预期构建 · <em>追妻火葬场</em>', '七本合并一棵树 · 书筛选 + 三入口 · 带位一级 · 预备拍标记', async (L) => {
      L.innerHTML = '<div class="tempty">载入中…</div>';
      await ensureAll();
      L.innerHTML = '';
      const V = {mode: 'fam', bk: '', band: '', pur: '', fc: '', fam: '', xl: '', dw: '', aw: '', pcB: '', pre: '', pw: ''};
      const bks = window.YQBM.slice();
      const pool0 = [];
      bks.forEach(b => b.d.cards.forEach(r => pool0.push({b, r})));
      // ===== 书筛选条 =====
      const bkBar = document.createElement('div'); bkBar.style.cssText = 'display:flex;gap:8px;margin:2px 0 8px;flex-wrap:wrap;align-items:center';
      const mkBkChip = (txt, v) => {
        const c = document.createElement('span'); c.className = 'tchip'; c.textContent = txt;
        c.style.cssText = 'flex:none;padding:5px 14px;border-radius:15px;font-size:13px;letter-spacing:1px';
        c.onclick = () => { V.bk = v; V.band = ''; V.pur = ''; V.fc = ''; V.fam = ''; render(); };
        return c;
      };
      const allBk = mkBkChip('全部书', '');
      const bkWrap = document.createElement('span'); bkWrap.style.cssText = 'display:none;gap:8px;flex-wrap:wrap';
      bks.forEach(b => { const cc = mkBkChip(b.d.book || b.name, String(b.i)); cc.onclick = () => { V.bk = String(b.i); V.band = ''; V.pur = ''; V.fc = ''; V.fam = ''; render(); }; bkWrap.appendChild(cc); });
      const bkTgl = document.createElement('span'); bkTgl.className = 'tchip tmore';
      bkTgl.style.cssText = 'flex:none;padding:5px 10px;font-size:13px';
      bkTgl.textContent = '⋯';
      bkTgl.onclick = () => { bkWrap.style.display = bkWrap.style.display === 'flex' ? 'none' : 'flex'; };
      bkBar.appendChild(allBk); bkBar.appendChild(bkWrap); bkBar.appendChild(bkTgl);
      L.appendChild(bkBar);
      // ===== 标错闭环条（置顶——标完即点，不用翻底） =====
      const errBar = document.createElement('div'); errBar.style.cssText = 'display:flex;gap:10px;align-items:center;margin:4px 0 8px';
      const errCnt = document.createElement('span'); errCnt.style.cssText = 'font-size:11.5px;color:var(--tx3)';
      const errBtn = document.createElement('span'); errBtn.className = 'bt-tb'; errBtn.textContent = '导出重审单txt';
      errBtn.onclick = () => {
        const o = errsGet(); const ks = Object.keys(o);
        if(!ks.length){ toast('尚无标错——点卡片右下角 ✗标错'); return; }
        const dt = new Date(); const ts = (dt.getMonth() + 1) + '' + (dt.getDate() + '');
        let txt = '预期构建·重审单（' + ts + '·共' + ks.length + '处）\n\n';
        ks.forEach(k => { const e = o[k]; txt += '书：' + e.bk + '\n卡：' + e.n + '\n手法：' + (e.fam || '') + '\n疑点：' + (e.note || '') + '\n\n'; });
        const blob = new Blob([txt], {type: 'text/plain;charset=utf-8'});
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = '重审单_' + ts + '_' + ks.length + '处.txt';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        toast('重审单txt已下载——文件直接发给小影');
      };
      const clrBtn = document.createElement('span'); clrBtn.className = 'bt-tb'; clrBtn.textContent = '清空标错';
      clrBtn.onclick = () => { if(!Object.keys(errsGet()).length){ toast('无标错可清'); return; } errsSave({}); render(); toast('标错已全部清空'); };
      errBar.appendChild(errCnt); errBar.appendChild(errBtn); errBar.appendChild(clrBtn);
      // ===== 三入口 =====
      const bar = document.createElement('div'); bar.style.cssText = 'display:flex;gap:8px;margin:2px 0 10px;flex-wrap:wrap';
      const mkBtn = (txt, m) => {
        const b = document.createElement('span'); b.className = 'tchip'; b.textContent = txt;
        b.style.cssText = 'flex:none;padding:5px 16px;border-radius:15px;font-size:13.5px;letter-spacing:2px';
        b.onclick = () => { V.mode = m; V.band = ''; V.pur = ''; V.fc = ''; V.fam = ''; V.pcB = ''; V.pre = ''; V.pw = ''; V.xl = ''; V.dw = ''; V.aw = '';
          bar.querySelectorAll('.tchip').forEach(x => x.classList.remove('on')); b.classList.add('on'); render(); };
        return b;
      };
      bar.appendChild(mkBtn('预期族', 'fam'));
      bar.appendChild(mkBtn('锚点句', 'anc'));
      bar.appendChild(mkBtn('前置位', 'pre'));
      bar.firstChild.classList.add('on');
      L.appendChild(bar);
      L.appendChild(errBar);
      const sec = document.createElement('div'); sec.className = 'sec-sub';
      sec.style.cssText = 'font-size:13px;color:var(--tx3);padding:4px 0 8px;letter-spacing:1px';
      L.appendChild(sec);
      const chips = document.createElement('div'); L.appendChild(chips);
      const cnt = document.createElement('div'); cnt.className = 'tcount'; L.appendChild(cnt);
      const flow = document.createElement('div'); flow.id = 'yqflow'; L.appendChild(flow);
      const chHd = t => { const hd = document.createElement('div'); hd.className = 'scan-note';
        hd.style.cssText = 'margin:18px 0 8px;font-size:13px;letter-spacing:2px;color:var(--gold2);border-bottom:1px solid var(--line);padding-bottom:4px';
        hd.textContent = '〔 ' + (t || '') + ' 〕'; return hd; };
      const curPool = () => V.bk === '' ? pool0 : pool0.filter(x => String(x.b.i) === V.bk);
      const mk = (txt, cc, fn) => {
        const ch = document.createElement('span'); ch.className = 'tchip'; ch.textContent = txt;
        if(cc) ch.innerHTML = txt + '<span class="tn">' + cc + '</span>';
        ch.onclick = fn; return ch;
      };
      function paintErr(){ const n = Object.keys(errsGet()).length; errCnt.innerHTML = '已标错 <b style="color:#e06c9f">' + n + '</b> 处'; }
      window.__yqPaintErr = paintErr;
      function paintBk(){
        bkBar.querySelectorAll('.tchip').forEach(x => {
          x.classList.remove('on');
          const isAll = x.textContent === '全部书';
          const nm = (window.YQD[V.bk] || {}).book;
          if((isAll && V.bk === '') || (!isAll && nm && x.textContent === nm)) x.classList.add('on');
        });
      }
      function render(){
        paintBk();
        flow.innerHTML = '';
        if(V.mode === 'anc') renderAnc();
        else if(V.mode === 'pre') renderPre();
        else renderFam();
        paintErr();
      }
      function renderFam(){
        sec.textContent = '预期卡 = 事实 + 错误认知 · 四级漏斗：带位→目的→技巧族→手法（带位由目的自动落带·零人工标注）';
        chips.innerHTML = '';
        const l1 = document.createElement('div'); l1.className = 'tlayer'; l1.innerHTML = '<div class="tll">带位</div><div class="tchips" id="q1"></div>';
        const l2 = document.createElement('div'); l2.className = 'tlayer'; l2.innerHTML = '<div class="tll">目的</div><div class="tchips" id="q2"></div>';
        const l3 = document.createElement('div'); l3.className = 'tlayer'; l3.innerHTML = '<div class="tll">技巧族</div><div class="tchips" id="q3"></div>';
        const l4 = document.createElement('div'); l4.className = 'tlayer'; l4.innerHTML = '<div class="tll">手法</div><div class="tchips" id="q4"></div>';
        chips.appendChild(l1); chips.appendChild(l2); chips.appendChild(l3); chips.appendChild(l4);
        const b1 = l1.querySelector('#q1'), b2 = l2.querySelector('#q2'), b3 = l3.querySelector('#q3'), b4 = l4.querySelector('#q4');
        const P = curPool();
        const bandPool = {};
        P.forEach(({r}) => { const bd = BAND[r.purpose] || '未落带'; bandPool[bd] = (bandPool[bd] || 0) + 1; });
        const a1 = mk('全部', 0, () => { V.band = ''; V.pur = ''; V.fc = ''; V.fam = ''; render(); }); a1.classList.add('on'); b1.appendChild(a1);
        BANDS.forEach(k => b1.appendChild(mk(k, bandPool[k] || 0, () => { V.band = V.band === k ? '' : k; V.pur = ''; V.fc = ''; V.fam = ''; render(); })));
        if(V.band){ const t = Array.from(b1.children).find(x => x.textContent.replace(/\d+/g, '').trim() === V.band); if(t) t.classList.add('on'); }
        if(V.band && b1.firstChild) b1.firstChild.classList.remove('on');
        const purPool = {};
        P.forEach(({r}) => { const bd = BAND[r.purpose] || '未落带'; if(!V.band || bd === V.band) purPool[r.purpose] = (purPool[r.purpose] || 0) + 1; });
        const a2 = mk('全部', 0, () => { V.pur = ''; V.fc = ''; V.fam = ''; render(); }); a2.classList.add('on'); b2.appendChild(a2);
        Object.entries(purPool).sort((x, y) => y[1] - x[1]).forEach(([k, n]) => b2.appendChild(mk(k, n, () => { V.pur = V.pur === k ? '' : k; V.fc = ''; V.fam = ''; render(); })));
        if(V.pur){ const t = Array.from(b2.children).find(x => x.textContent.replace(/\d+/g, '').trim() === V.pur); if(t) t.classList.add('on'); }
        if(V.pur && b2.firstChild) b2.firstChild.classList.remove('on');
        const fcPool = {};
        P.forEach(({r}) => { const bd = BAND[r.purpose] || '未落带'; if((!V.band || bd === V.band) && (!V.pur || r.purpose === V.pur)) fcPool[r.fc] = (fcPool[r.fc] || 0) + 1; });
        const a3 = mk('全部', 0, () => { V.fc = ''; V.fam = ''; render(); }); a3.classList.add('on'); b3.appendChild(a3);
        Object.entries(fcPool).sort((x, y) => y[1] - x[1]).forEach(([k, n]) => b3.appendChild(mk(k, n, () => { V.fc = V.fc === k ? '' : k; V.fam = ''; render(); })));
        if(V.fc){ const t = Array.from(b3.children).find(x => x.textContent.replace(/\d+/g, '').trim() === V.fc); if(t) t.classList.add('on'); }
        if(V.fc && b3.firstChild) b3.firstChild.classList.remove('on');
        const famPool = {};
        P.forEach(({r}) => { const bd = BAND[r.purpose] || '未落带'; if((!V.band || bd === V.band) && (!V.pur || r.purpose === V.pur) && (!V.fc || r.fc === V.fc)) famPool[r.fam] = (famPool[r.fam] || 0) + 1; });
        const a4 = mk('全部', 0, () => { V.fam = ''; render(); }); a4.classList.add('on'); b4.appendChild(a4);
        Object.entries(famPool).sort((x, y) => y[1] - x[1]).forEach(([k, n]) => b4.appendChild(mk(k, n, () => { V.fam = V.fam === k ? '' : k; render(); })));
        if(V.fam){ const t = Array.from(b4.children).find(x => x.textContent.replace(/\d+/g, '').trim() === V.fam); if(t) t.classList.add('on'); }
        if(V.fam && b4.firstChild) b4.firstChild.classList.remove('on');
        const sel = P.filter(({r}) => (!V.band || (BAND[r.purpose] || '未落带') === V.band) && (!V.pur || r.purpose === V.pur) && (!V.fc || r.fc === V.fc) && (!V.fam || r.fam === V.fam));
        cnt.innerHTML = '筛选出 <b>' + sel.length + '</b> / ' + P.length + ' 卡'
          + (V.bk === '' ? ' · 七本合并' : ' · ' + (window.YQD[V.bk] || {}).book)
          + (V.band ? ' · ' + V.band + '（' + (BANDD[V.band] || '') + '）' : '');
        let curBk = '';
        sel.forEach(({b, r}) => {
          if(b.i + '' !== curBk){ curBk = b.i + ''; flow.appendChild(chHd((b.d.book || b.name) + ' · ' + b.d.n + '卡')); }
          flow.appendChild(yqCard(b, r));
        });
      }
      function renderAnc(){
        sec.textContent = '锚点句 = 女主主动发起 + 主线节点 · 三级漏斗：主线→段位→写法 · 带步骤号（第1-9步=写作顺序）';
        chips.innerHTML = '';
        const l1 = document.createElement('div'); l1.className = 'tlayer'; l1.innerHTML = '<div class="tll">主线</div><div class="tchips" id="a1"></div>';
        const l2 = document.createElement('div'); l2.className = 'tlayer'; l2.innerHTML = '<div class="tll">段位</div><div class="tchips" id="a2"></div>';
        const l3 = document.createElement('div'); l3.className = 'tlayer'; l3.innerHTML = '<div class="tll">写法</div><div class="tchips" id="a3"></div>';
        chips.appendChild(l1); chips.appendChild(l2); chips.appendChild(l3);
        const b1 = l1.querySelector('#a1'), b2 = l2.querySelector('#a2'), b3 = l3.querySelector('#a3');
        const LQ = ['起程型', '复走型', '执行型', '登程型', '切断型', '终格宣言型'];
        const XF = ['新生活开摆型', '幸福大节点型', '幸福终格型'];
        const DW = LQ.concat(XF);
        const xmap = {'离开线': LQ, '幸福线': XF};
        const P = curPool();
        const anch = [];
        P.forEach(({b, r}) => (r.anchors || []).forEach(a => anch.push({b, r, a})));
        const segPool = {};
        anch.forEach(({a}) => { const seg = XF.indexOf(a.t) > -1 ? '幸福线' : '离开线'; segPool[seg] = (segPool[seg] || 0) + 1; });
        const a1 = mk('全部', 0, () => { V.xl = ''; V.dw = ''; V.aw = ''; render(); }); a1.classList.add('on'); b1.appendChild(a1);
        ['离开线', '幸福线'].forEach(k => b1.appendChild(mk(k, segPool[k] || 0, () => { V.xl = V.xl === k ? '' : k; V.dw = ''; V.aw = ''; render(); })));
        if(V.xl){ const t = Array.from(b1.children).find(x => x.textContent.replace(/\d+/g, '').trim() === V.xl); if(t) t.classList.add('on'); }
        if(V.xl && b1.firstChild) b1.firstChild.classList.remove('on');
        const dwList = V.xl ? xmap[V.xl] : DW;
        const dwPool = {};
        anch.forEach(({a}) => { if(!V.xl || xmap[V.xl].indexOf(a.t) > -1) dwPool[a.t] = (dwPool[a.t] || 0) + 1; });
        const a2 = mk('全部', 0, () => { V.dw = ''; V.aw = ''; render(); }); a2.classList.add('on'); b2.appendChild(a2);
        dwList.forEach(k => b2.appendChild(mk(k, dwPool[k] || 0, () => { V.dw = V.dw === k ? '' : k; V.aw = ''; render(); })));
        if(V.dw){ const t = Array.from(b2.children).find(x => x.textContent.replace(/\d+/g, '').trim() === V.dw); if(t) t.classList.add('on'); }
        if(V.dw && b2.firstChild) b2.firstChild.classList.remove('on');
        const awPool = {};
        anch.forEach(({a}) => { const hit = (!V.xl || ((XF.indexOf(a.t) > -1 ? '幸福线' : '离开线') === V.xl)) && (!V.dw || a.t === V.dw); if(hit) awPool[a.w || '动作锚'] = (awPool[a.w || '动作锚'] || 0) + 1; });
        const a3 = mk('全部', 0, () => { V.aw = ''; render(); }); a3.classList.add('on'); b3.appendChild(a3);
        ['动作锚', '宣言锚', '反应锚', '仪式锚', '交易锚'].forEach(k => b3.appendChild(mk(k, awPool[k] || 0, () => { V.aw = V.aw === k ? '' : k; render(); })));
        if(V.aw){ const t = Array.from(b3.children).find(x => x.textContent.replace(/\d+/g, '').trim() === V.aw); if(t) t.classList.add('on'); }
        if(V.aw && b3.firstChild) b3.firstChild.classList.remove('on');
        const sel = anch.filter(({a}) => (!V.xl || ((XF.indexOf(a.t) > -1 ? '幸福线' : '离开线') === V.xl)) && (!V.dw || a.t === V.dw) && (!V.aw || (a.w || '动作锚') === V.aw));
        cnt.innerHTML = '锚点句 <b>' + sel.length + '</b> / ' + anch.length + ' 条（七本合并·每条带步骤号）'
          + (V.xl ? ' · ' + V.xl : '') + (V.dw ? ' · ' + V.dw : '') + (V.aw ? ' · ' + V.aw : '');
        let curBk = '';
        sel.forEach(({b, r, a}) => {
          if(b.i + '' !== curBk){ curBk = b.i + ''; flow.appendChild(chHd(b.d.book || b.name)); }
          flow.appendChild(ancCard(b, r, a, a.t));
        });
      }
      function renderPre(){
        sec.textContent = '前置位 = 事实与错认之前的供给句 · 三级漏斗：带位→目的类→写法（带位=所在预期卡的目的自动落带）';
        chips.innerHTML = '';
        const l1 = document.createElement('div'); l1.className = 'tlayer'; l1.innerHTML = '<div class="tll">带位</div><div class="tchips" id="p1"></div>';
        const l2 = document.createElement('div'); l2.className = 'tlayer'; l2.innerHTML = '<div class="tll">目的类</div><div class="tchips" id="p2"></div>';
        const l3 = document.createElement('div'); l3.className = 'tlayer'; l3.innerHTML = '<div class="tll">写法</div><div class="tchips" id="p3"></div>';
        chips.appendChild(l1); chips.appendChild(l2); chips.appendChild(l3);
        const b1 = l1.querySelector('#p1'), b2 = l2.querySelector('#p2'), b3 = l3.querySelector('#p3');
        const P = curPool();
        const pres = [];
        P.forEach(({b, r}) => (r.pre || []).forEach(p => pres.push({b, r, p})));
        const bdPool = {};
        pres.forEach(({r}) => { const bd = BAND[r.purpose] || '未落带'; bdPool[bd] = (bdPool[bd] || 0) + 1; });
        const a1 = mk('全部', 0, () => { V.pcB = ''; V.pre = ''; V.pw = ''; render(); }); a1.classList.add('on'); b1.appendChild(a1);
        BANDS.forEach(k => b1.appendChild(mk(k, bdPool[k] || 0, () => { V.pcB = V.pcB === k ? '' : k; V.pre = ''; V.pw = ''; render(); })));
        if(V.pcB){ const t = Array.from(b1.children).find(x => x.textContent.replace(/\d+/g, '').trim() === V.pcB); if(t) t.classList.add('on'); }
        if(V.pcB && b1.firstChild) b1.firstChild.classList.remove('on');
        const pcPool = {};
        pres.forEach(({r, p}) => { const bd = BAND[r.purpose] || '未落带'; if(!V.pcB || bd === V.pcB) pcPool[p.pc || p.c] = (pcPool[p.pc || p.c] || 0) + 1; });
        const a2 = mk('全部', 0, () => { V.pre = ''; V.pw = ''; render(); }); a2.classList.add('on'); b2.appendChild(a2);
        Object.entries(pcPool).sort((x, y) => y[1] - x[1]).forEach(([k, n]) => b2.appendChild(mk(k, n, () => { V.pre = V.pre === k ? '' : k; V.pw = ''; render(); })));
        if(V.pre){ const t = Array.from(b2.children).find(x => x.textContent.replace(/\d+/g, '').trim() === V.pre); if(t) t.classList.add('on'); }
        if(V.pre && b2.firstChild) b2.firstChild.classList.remove('on');
        const pwPool = {};
        pres.forEach(({r, p}) => { const bd = BAND[r.purpose] || '未落带'; if((!V.pcB || bd === V.pcB) && (!V.pre || (p.pc || p.c) === V.pre)) pwPool[p.pw || '场景前置'] = (pwPool[p.pw || '场景前置'] || 0) + 1; });
        const a3 = mk('全部', 0, () => { V.pw = ''; render(); }); a3.classList.add('on'); b3.appendChild(a3);
        Object.entries(pwPool).sort((x, y) => y[1] - x[1]).forEach(([k, n]) => b3.appendChild(mk(k, n, () => { V.pw = V.pw === k ? '' : k; render(); })));
        if(V.pw){ const t = Array.from(b3.children).find(x => x.textContent.replace(/\d+/g, '').trim() === V.pw); if(t) t.classList.add('on'); }
        if(V.pw && b3.firstChild) b3.firstChild.classList.remove('on');
        const sel = pres.filter(({r, p}) => {
          const bd = BAND[r.purpose] || '未落带';
          return (!V.pcB || bd === V.pcB) && (!V.pre || (p.pc || p.c) === V.pre) && (!V.pw || (p.pw || '场景前置') === V.pw);
        });
        cnt.innerHTML = '前置位 <b>' + sel.length + '</b> / ' + pres.length + ' 条'
          + (V.pcB ? ' · ' + V.pcB : '') + (V.pre ? ' · ' + V.pre : '') + (V.pw ? ' · ' + V.pw : '');
        let curBk = '';
        sel.forEach(({b, r, p}) => {
          if(b.i + '' !== curBk){ curBk = b.i + ''; flow.appendChild(chHd(b.d.book || b.name)); }
          flow.appendChild(preCard(b, r, p));
        });
      }
      render();
    });
  }
};
function yqCard(b, r){
  const ln = (r.line || '').split('×')[0];
  const lc = YQLC[ln] || '#b08d57';
  const isPrep = b.prepSet.has(r.n);
  const ek = 'y7:' + b.i + ':' + r.n;
  const marked = !!errsGet()[ek];
  const d = document.createElement('div'); d.className = 'matc bpk serif';
  d.style.borderLeft = '3px solid ' + (isPrep ? '#d4a017' : lc);
  d.style.cursor = 'pointer';
  if(marked){ d.style.border = '1px solid #e06c9f'; d.style.borderLeft = '3px solid #e06c9f'; }
  const bd = BAND[r.purpose] || '未落带';
  d.innerHTML = '<div class="mc-top">'
    + '<span class="mc-loc" style="color:var(--gold2);font-size:15px">' + String(r.n).padStart(3, '0') + '</span>'
    + (isPrep ? '<span class="mc-loc3"><i style="color:#d4a017;font-weight:700">▓预备拍</i></span>' : '')
    + '<span class="mc-loc3"><i style="color:' + (BANDC[bd] || '#888') + '">' + bd + '</i></span>'
    + (r.fam ? '<span class="mc-loc3"><i style="color:#c9a86a">' + r.fam + '</i></span>' : '')
    + '<span class="mc-loc3"><i style="color:var(--gold2)">' + (r.type || '') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:' + lc + '">' + (r.line && r.line !== '—' ? r.line : '') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:var(--tx3)">' + (b.d.book || b.name) + '·' + (r.chT || '') + '</i></span>'
  + '</div>';
  const mm = document.createElement('div'); mm.className = 'mc-mats';
  if(r.core && r.core.length){
    const bx = document.createElement('div'); bx.className = 'bmat'; bx.setAttribute('style', 'border-left-color:' + lc);
    let h = '<div class="bm-s" style="color:var(--gold2)"><b>预期原文</b></div><div style="display:flex;flex-direction:column;gap:2px;margin-top:4px">';
    r.core.forEach(x => { h += '<div class="bm-t" style="color:var(--tx)">' + x + '</div>'; });
    bx.innerHTML = h + '</div>'; mm.appendChild(bx);
  }
  if(r.fact){
    const bx = document.createElement('div'); bx.className = 'bmat'; bx.setAttribute('style', 'border-left-color:#7fb8c9');
    bx.innerHTML = '<div class="bm-s" style="color:#7fb8c9"><b>事实</b></div>'
      + '<div class="bm-t" style="color:var(--tx)">' + r.fact + '</div>'
      + (r.mis ? '<div class="bm-s" style="color:#e8a0a4;margin-top:5px"><b>错误认知' + (r.misBy && r.misBy !== '—' ? '·' + r.misBy : '') + '</b></div><div class="bm-t" style="color:var(--tx)">' + r.mis + '</div>' : '');
    mm.appendChild(bx);
  }
  d.appendChild(mm);
  const errWrap = document.createElement('div'); errWrap.style.cssText = 'text-align:right;margin-top:4px';
  const errBtn = document.createElement('span');
  errBtn.style.cssText = 'cursor:pointer;font-size:10px;letter-spacing:1px;padding:1px 6px;border:1px solid rgba(224,108,159,.55);border-radius:8px;color:' + (marked ? '#fff' : 'rgba(224,108,159,.9)') + ';background:' + (marked ? '#e06c9f' : 'transparent') + ';opacity:' + (marked ? '1' : '.65') + '"';
  errBtn.textContent = '✗';
  errWrap.appendChild(errBtn);
  d.appendChild(errWrap);
  const x = document.createElement('div'); x.className = 'bpc-x'; x.style.display = 'none';
  d.addEventListener('click', async (ev) => {
    if(x.style.display === 'none'){
      x.style.display = 'block'; d.classList.add('open');
      x.innerHTML = yqExpand(r);
      const hb = document.createElement('div'); hb.style.cssText = 'margin:8px 0 2px';
      const btn = document.createElement('span'); btn.className = 'bt-tb'; btn.textContent = '〔 同手法横评 · 七本对比 〕';
      const out = document.createElement('div');
      btn.onclick = (e2) => { e2.stopPropagation(); renderHP(r.fam, out, {bi: b.i, n: r.n, pur: r.purpose, typ: r.type, prep: b.prepSet.has(r.n)}, BAND[r.purpose] || '未落带'); };
      hb.appendChild(btn); hb.appendChild(out);
      x.appendChild(hb);
    } else { x.style.display = 'none'; d.classList.remove('open'); }
  });
  d.appendChild(x);
  errBtn.onclick = (ev) => {
    ev.stopPropagation();
    const o = errsGet();
    if(o[ek]){ delete o[ek]; d.style.border = '1px solid var(--line)'; d.style.borderLeft = '3px solid ' + (b.prepSet.has(r.n) ? '#d4a017' : lc); errBtn.style.background = 'transparent'; errBtn.style.color = '#e06c9f'; }
    else { o[ek] = {bk: b.d.book || b.name, n: r.n, fam: r.fam || '', note: (BAND[r.purpose] || '') + '·' + (r.fc || '')}; d.style.border = '1px solid #e06c9f'; d.style.borderLeft = '3px solid #e06c9f'; errBtn.style.background = '#e06c9f'; errBtn.style.color = '#fff'; }
    errsSave(o);
    if(window.__yqPaintErr) window.__yqPaintErr();
    toast('标错已记录（' + Object.keys(errsGet()).length + '处）——底部可导出重审单');
  };
  return d;
}
function renderHP(fam, out, self, band){
  out.innerHTML = '<div class="scan-note" style="padding:6px 0">横评载入中…</div>';
  const hits = [];
  window.YQBM.forEach(b => b.d.cards.forEach(r => {
    const bd = BAND[r.purpose] || '未落带';
    const prep = b.prepSet.has(r.n);
    const ok = r.fam === fam && bd === band && r.purpose === self.pur && (r.type || '') === (self.typ || '') && prep === self.prep && !(b.i === self.bi && r.n === self.n);
    if(ok) hits.push({b, r});
  }));
  if(!hits.length){ out.innerHTML = '<div class="scan-note" style="padding:6px 0">最严格六维（带位+目的+族+型+预备拍）暂无同位同法卡——宁缺毋滥</div>'; return; }
  let h = '<div class="bpc-sec" style="margin-top:8px">最严格〔 ' + band + '·' + self.pur + '·' + fam + '·' + (self.typ || '') + (self.prep ? '·预备拍' : '·非预备拍') + ' 〕横评 · ' + hits.length + '条（六维全同·零滥竽充数）</div>';
  hits.slice(0, 12).forEach(({b, r}) => {
    h += '<div class="matc" style="margin:6px 0;border-left:3px solid #c9a86a"><div class="mc-top">'
      + '<span class="mc-loc3"><i style="color:var(--gold2)">' + (b.d.book || b.name) + ' · 卡' + r.n + '</i></span>'
      + '<span class="mc-loc3"><i style="color:' + (BANDC[BAND[r.purpose] || ''] || '#888') + '">' + (BAND[r.purpose] || '') + '</i></span>'
      + '<span class="mc-loc3"><i style="color:var(--tx3)">' + (r.type || '') + '</i></span></div>'
      + '<div class="bm-t" style="color:var(--tx);padding:3px 0">' + (r.core || []).join('<br>') + '</div></div>';
  });
  if(hits.length > 12) h += '<div class="scan-note" style="padding:4px 0">——共' + hits.length + '条，显示前12条</div>';
  out.innerHTML = h;
}
function renderHPA(a, out, self){   // 锚点句卡横评：同段位锚点句（七本对比）
  out.innerHTML = '<div class="scan-note" style="padding:6px 0">横评载入中…</div>';
  const t = a.t || '';
  const step = DWO.indexOf(t) + 1;
  const aw = a.w || '动作锚';
  const hits = [];
  window.YQBM.forEach(b => b.d.cards.forEach(r => (r.anchors || []).forEach(a2 => {
    const ok = a2.t === t && (a2.w || '动作锚') === aw && !(self && b.i === self.bi && r.n === self.n);
    if(ok) hits.push({b, r, a: a2});
  })));
  if(!hits.length){ out.innerHTML = '<div class="scan-note" style="padding:6px 0">最严格（同段位+同写法）暂无同位锚点句——宁缺毋滥</div>'; return; }
  let h = '<div class="bpc-sec" style="margin-top:8px">最严格〔 ' + (step > 0 ? '第' + step + '步·' : '') + t + '·' + aw + ' 〕锚点句横评 · ' + hits.length + '条（同段位+同写法·零滥竽充数）</div>';
  hits.slice(0, 12).forEach(({b, r, a: a2}) => {
    h += '<div class="matc" style="margin:6px 0;border-left:3px solid #e06c9f"><div class="mc-top">'
      + '<span class="mc-loc3"><i style="color:var(--gold2)">' + (b.d.book || b.name) + ' · 卡' + r.n + '</i></span>'
      + '<span class="mc-loc3"><i style="color:#f0a0c0">' + (a2.w || '动作锚') + '</i></span>'
      + '<span class="mc-loc3"><i style="color:var(--tx3)">' + (r.chT || '') + '</i></span></div>'
      + '<div class="bm-t" style="color:var(--tx);padding:3px 0">' + a2.x + '</div></div>';
  });
  if(hits.length > 12) h += '<div class="scan-note" style="padding:4px 0">——共' + hits.length + '条，显示前12条</div>';
  out.innerHTML = h;
}
function renderHPP(p, out, self){   // 前置位卡横评：同类前置句（同目的类+写法·七本对比）
  out.innerHTML = '<div class="scan-note" style="padding:6px 0">横评载入中…</div>';
  const pc = p.pc || p.c, pw = p.pw || '场景前置';
  const bd0 = self && self.bd ? self.bd : '';
  const hits = [];
  window.YQBM.forEach(b => b.d.cards.forEach(r => (r.pre || []).forEach(p2 => {
    const bd = BAND[r.purpose] || '未落带';
    const ok = (p2.pc || p2.c) === pc && (p2.pw || '场景前置') === pw && bd === bd0 && !(self && b.i === self.bi && r.n === self.n);
    if(ok) hits.push({b, r, p: p2});
  })));
  if(!hits.length){ out.innerHTML = '<div class="scan-note" style="padding:6px 0">最严格（类+写法+带位）暂无同类前置句——宁缺毋滥</div>'; return; }
  let h = '<div class="bpc-sec" style="margin-top:8px">最严格〔 ' + pc + '·' + pw + '·' + bd0 + ' 〕前置句横评 · ' + hits.length + '条（类+写法+带位三维全同·零滥竽充数）</div>';
  hits.slice(0, 12).forEach(({b, r, p: p2}) => {
    h += '<div class="matc" style="margin:6px 0;border-left:3px solid #c58fb0"><div class="mc-top">'
      + '<span class="mc-loc3"><i style="color:var(--gold2)">' + (b.d.book || b.name) + ' · 卡' + r.n + '</i></span>'
      + '<span class="mc-loc3"><i style="color:' + (BANDC[BAND[r.purpose] || ''] || '#888') + '">' + (BAND[r.purpose] || '') + '</i></span>'
      + '<span class="mc-loc3"><i style="color:var(--tx3)">' + (r.chT || '') + '</i></span></div>'
      + '<div class="bm-t" style="color:var(--tx);padding:3px 0">' + p2.x + '</div></div>';
  });
  if(hits.length > 12) h += '<div class="scan-note" style="padding:4px 0">——共' + hits.length + '条，显示前12条</div>';
  out.innerHTML = h;
}
function attachHP(x, r, kind, ref, self){
  const hb = document.createElement('div'); hb.style.cssText = 'margin:8px 0 2px';
  const lbl = kind === 'anc' ? '〔 同段位锚点句横评 · 七本对比 〕' : kind === 'pre' ? '〔 同类前置句横评 · 七本对比 〕' : '〔 同手法横评 · 七本对比 〕';
  const btn = document.createElement('span'); btn.className = 'bt-tb'; btn.textContent = lbl;
  const out = document.createElement('div');
  btn.onclick = (e2) => { e2.stopPropagation();
    if(kind === 'anc') renderHPA(ref, out, self);
    else if(kind === 'pre') renderHPP(ref, out, self);
    else renderHP(r.fam, out, {bi: self.bi, n: self.n, pur: r.purpose, typ: r.type, prep: self.prep}, BAND[r.purpose] || '未落带'); };
  hb.appendChild(btn); hb.appendChild(out);
  x.appendChild(hb);
}
function ancCard(b, r, a, t){
  const step = DWO.indexOf(t || a.t || '') + 1;
  const d = document.createElement('div'); d.className = 'matc bpk serif';
  d.style.borderLeft = '3px solid #e06c9f';
  d.style.cursor = 'pointer';
  const xx = document.createElement('div'); xx.className = 'bpc-x'; xx.style.display = 'none';
  d.addEventListener('click', () => {
    if(xx.style.display === 'none'){ xx.style.display = 'block'; d.classList.add('open'); xx.innerHTML = yqExpand(r); attachHP(xx, r, 'anc', a, {bi: b.i, n: r.n, prep: b.prepSet.has(r.n)}); }
    else { xx.style.display = 'none'; d.classList.remove('open'); }
  });
  d.innerHTML = '<div class="mc-top">'
    + '<span class="mc-loc" style="color:var(--gold2);font-size:15px">' + String(r.n).padStart(3, '0') + '</span>'
    + (step > 0 ? '<span class="mc-loc3"><i style="color:#d4a017;font-weight:700">第' + step + '步</i></span>' : '')
    + '<span class="mc-loc3"><i style="color:#e06c9f">' + (t || a.t || '') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:#f0a0c0">' + (a.w || '动作锚') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:var(--tx3)">' + (b.d.book || b.name) + '·' + (r.chT || '') + '·卡' + r.n + '</i></span>'
  + '</div><div class="mc-mats"><div class="bmat" style="border-left-color:#e06c9f">'
  + '<div class="bm-s" style="color:#e06c9f"><b>锚点句' + (step > 0 ? '（第' + step + '步·' + (t || a.t) + '）' : '') + '</b>（女主主动发起·主线节点）</div>'
  + '<div class="bm-t" style="color:var(--tx)">' + a.x + '</div>'
  + '<div class="bm-t" style="color:var(--tx3);font-size:12px;margin-top:4px">所属：' + (r.type || '') + ' · ' + (r.fam || '') + ' · ' + (b.d.book || b.name) + '</div>'
  + '</div></div>';
  d.appendChild(xx);
  return d;
}
function preCard(b, r, p){
  const bd = BAND[r.purpose] || '未落带';
  const d = document.createElement('div'); d.className = 'matc bpk serif';
  d.style.borderLeft = '3px solid #c58fb0';
  d.style.cursor = 'pointer';
  const xx = document.createElement('div'); xx.className = 'bpc-x'; xx.style.display = 'none';
  d.addEventListener('click', () => {
    if(xx.style.display === 'none'){ xx.style.display = 'block'; d.classList.add('open'); xx.innerHTML = yqExpand(r); attachHP(xx, r, 'pre', p, {bi: b.i, n: r.n, prep: b.prepSet.has(r.n), bd: BAND[r.purpose] || '未落带'}); }
    else { xx.style.display = 'none'; d.classList.remove('open'); }
  });
  d.innerHTML = '<div class="mc-top">'
    + '<span class="mc-loc" style="color:var(--gold2);font-size:15px">' + String(r.n).padStart(3, '0') + '</span>'
    + '<span class="mc-loc3"><i style="color:' + (BANDC[bd] || '#888') + '">' + bd + '</i></span>'
    + '<span class="mc-loc3"><i style="color:#c58fb0">' + (p.pc || p.c || '') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:#d8a8c0">' + (p.pw || '场景前置') + '</i></span>'
    + '<span class="mc-loc3"><i style="color:var(--tx3)">' + (b.d.book || b.name) + '·' + (r.chT || '') + '·卡' + r.n + '</i></span>'
  + '</div><div class="mc-mats"><div class="bmat" style="border-left-color:#c58fb0">'
  + '<div class="bm-s" style="color:#c58fb0"><b>前置位</b>（' + (p.c || '') + '·服务' + bd + '）</div>'
  + '<div class="bm-t" style="color:var(--tx)">' + p.x + '</div>'
  + '<div class="bm-t" style="color:var(--tx3);font-size:12px;margin-top:4px">所属：' + (r.type || '') + ' · ' + (r.fam || '') + ' · ' + (b.d.book || b.name) + '</div>'
  + '</div></div>';
  d.appendChild(xx);
  return d;
}
function yqExpand(r){
  let h = '';
  if(r.note) h += '<div class="bpc-note">▸ ' + r.note + '</div>';
  if(r.anchors && r.anchors.length){
    h += '<div class="bpc-sec">锚点句（' + r.anchors.length + '条·女主主动发起+主线节点）</div>'
      + r.anchors.map(a => {
        const step = DWO.indexOf(a.t || '') + 1;
        return '<div class="bpc-judge" style="border:0;padding:2px 0"><i style="color:#e06c9f">' + (step > 0 ? '第' + step + '步·' : '') + (a.t || '') + '</i>　' + a.x + '</div>';
      }).join('');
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
