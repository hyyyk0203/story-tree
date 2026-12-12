/* 词元校对器模块（2026-12-13上线·V1）
   结构：j/data/ciyuan/C01.enc = {book, range, n, rows:[[行号,原文,场景词元,剧情词元],...]}
   功能：原文×词元左右一行对一行 · 景/剧双轨 · 逗号隔开 · AI初筛+人工复核 · localStorage持久 · 一键导出本轮修改
   流程：AI筛→作者改（黄标留痕）→导出发回→合并进enc→重推 */
MOD.ciyuan = {
  IX: null, DATA: {}, META: {}, CUR: null,
  async route(parts, IX){
    if(!this.IX){
      try{ this.IX = await decJSON('j/data/ciyuan/IX.enc?vs=3'); }catch(e){ toast('词元索引加载失败'); return; }
    }
    const bk = parts[0], pid = parts[1];
    if(!bk) return this.bookList();
    if(!pid) return this.partList(bk);
    return this.proof(bk, pid);
  },
  bookList(){
    const M = this;
    showSection('词元<em>校对</em>', '原文×词元 · 景/剧双轨 · AI初筛+人工复核 · 选书进入', (L, V) => {
      const wrap = document.createElement('div'); wrap.className = 'cywrap';
      wrap.innerHTML = M.IX.books.map(b => `
        <div class="cybook" onclick="go('#/ciyuan/${b.bk}')">
          <div class="cybook-t">《${b.t}》<span class="cybadge">${b.total}行 · ${b.parts.length}分章</span></div>
          <div class="cybook-d">${b.parts.map(p => p.label + '(' + (p.status === '已校准' ? '✓已校' : '未校') + ')').join(' · ')}</div>
          <div class="cyarrow">进入 →</div>
        </div>`).join('');
      L.appendChild(wrap);
    });
  },
  partList(bk){
    const b = this.IX.books.find(x => x.bk === bk);
    if(!b){ toast('书不存在'); return; }
    showSection('词元<em>校对</em>', '《' + b.t + '》 · 全本' + b.total + '行 · 点分章进入校对', (L, V) => {
      const wrap = document.createElement('div'); wrap.className = 'cywrap';
      wrap.innerHTML = `<div class="cyback" onclick="go('#/ciyuan')">← 返回书架</div>` + b.parts.map(p => `
        <div class="cypart" onclick="go('#/ciyuan/${bk}/${p.id}')">
          <div class="cypart-t">${p.label}<span class="cybadge ${p.status === '已校准' ? 'ok' : ''}">${p.status}</span></div>
          <div class="cybook-d">行${p.lo}-${p.hi} · ${p.n}行</div>
          <div class="cyarrow">校对 →</div>
        </div>`).join('');
      L.appendChild(wrap);
    });
  },
  async proof(bk, pid){
    const b = this.IX.books.find(x => x.bk === bk);
    const p = b && b.parts.find(x => x.id === pid);
    if(!p){ toast('分章不存在'); return; }
    if(!this.DATA[pid]){
      try{
        const d = await decJSON('j/data/ciyuan/' + p.f + '?vs=3');
        this.DATA[pid] = d.rows;
      }catch(e){ toast('分章数据加载失败'); return; }
    }
    this.META[pid] = {book: b.t, bk: bk, label: p.label, status: p.status};
    const M = this;
    showSection('词元<em>校对</em>', '《' + b.t + '》' + p.label + ' · ' + p.n + '行 · ' + p.status + ' · 上＝场景 下＝剧情 · 逗号隔开 · 点行修改 · 保存自动跳下一格', (L, V) => {
      const wrap = document.createElement('div'); wrap.className = 'cywrap';
      wrap.innerHTML = `
        <div class="cybar">
          <div class="cyback" onclick="go('#/ciyuan/${bk}')">← 分章列表</div>
          <span class="cybadge ${p.status === '已校准' ? 'ok' : ''}">${p.status}</span>
          <span class="cystat" id="cyStat"></span>
          <button class="cybtn cypri" onclick="MOD.ciyuan.openExport()">一键导出修改</button>
          <button class="cybtn" onclick="MOD.ciyuan.clearEdits()">清空本轮修改</button>
        </div>
        <div class="cytblwrap"><table class="cytbl">
          <thead><tr><th>行</th><th>原文</th><th>词元（景＝场景 · 剧＝剧情 · 可空）</th></tr></thead>
          <tbody id="cyTb"></tbody>
        </table></div>`;
      L.appendChild(wrap);
      M.CUR = pid;
      M.render();
    });
  },
  render(){
    const M = this;
    let html = '';
    M.DATA[M.CUR].forEach((row,i)=>{
      const [no,src,bs,bp] = row;
      const sCh = M.isChanged(i,'scene'), pCh = M.isChanged(i,'plot');
      html += '<tr><td class="cyno">'+no+'</td><td class="cysrc">'+esc(src)+'</td>'
        + '<td class="cyunit">'
        + '<span class="cyrow '+(sCh?'cyed':'')+'" onclick="MOD.ciyuan.startEdit('+i+',\'scene\')"><span class="cyulab sc">景</span>'+M.tagsHTML(M.curVal(i,'scene'),'scene',bs,sCh)+'</span>'
        + '<span class="cyrow '+(pCh?'cyed':'')+'" onclick="MOD.ciyuan.startEdit('+i+',\'plot\')"><span class="cyulab pl">剧</span>'+M.tagsHTML(M.curVal(i,'plot'),'plot',bp,pCh)+'</span>'
        + '</td></tr>';
    });
    document.getElementById('cyTb').innerHTML = html;
    const n = Object.keys(EDITS[M.CUR] || {}).length;
    const el = document.getElementById('cyStat');
    if(el) el.textContent = n>0 ? '已修改 '+n+' 行' : '尚未修改';
  },
  tagsHTML(val,type,base,edited){
    if(val==='') return '<span class="cyempty">＋ 点击填写</span>';
    let out = '';
    if(edited && base!=='') out += '<span class="cyold">'+esc(base)+'</span>';
    out += val.split(/[,，]/).map(u=>u.trim()).filter(Boolean).map(u=>'<span class="cytag '+type+'">'+esc(u)+'</span>').join('');
    return out;
  },
  startEdit(i,t){
    if(CYEDI.i===i && CYEDI.t===t) return;
    _cyLastSel = '';
    if(CYEDI.i>=0) this.commitEdit(false);
    CYEDI = {i, t};
    const val = this.curVal(i,t);
    const label = t==='scene' ? '场景词元' : '剧情词元';
    const td = document.querySelectorAll('#cyTb td.cyunit')[i];
    const urow = td.querySelectorAll('.cyrow')[t==='scene'?0:1];
    urow.innerHTML = '<textarea class="cyeditor" id="cyEd" placeholder="多个词元用逗号隔开；留空＝无">'+esc(val)+'</textarea>'
      + '<div class="cyeditbar">'
      + '<button class="cybtn cypri cysm" onclick="event.stopPropagation();MOD.ciyuan.commitEdit(true)">✓ 保存·下一个</button>'
      + '<button class="cybtn cysm" onclick="event.stopPropagation();MOD.ciyuan.cancelEdit()">✕ 取消</button>'
      + '<span class="cyhint">行'+this.DATA[this.CUR][i][0]+' · '+label+' · 逗号隔开 · Ctrl+Enter保存</span></div>';
    const ta = urow.querySelector('.cyeditor');
    ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
    ta.onkeydown = e => { if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){ e.preventDefault(); this.commitEdit(true); } };
  },
  commitEdit(saveJump){
    const {i,t} = CYEDI;
    if(i<0) return;
    const ta = document.getElementById('cyEd');
    const nv = ta ? ta.value.trim() : this.curVal(i,t);
    CYEDI = {i:-1, t:null};
    const base = this.baseVal(i,t);
    if(nv === base){
      if(EDITS[this.CUR] && EDITS[this.CUR][i]){ delete EDITS[this.CUR][i][t]; if(Object.keys(EDITS[this.CUR][i]).length===0) delete EDITS[this.CUR][i]; }
    } else {
      if(!EDITS[this.CUR]) EDITS[this.CUR] = {};
      if(!EDITS[this.CUR][i]) EDITS[this.CUR][i] = {};
      EDITS[this.CUR][i][t] = nv;
    }
    localStorage.setItem('ciyuan_edits_v3', JSON.stringify(EDITS));
    this.render();
    if(saveJump && i+1 < this.DATA[this.CUR].length) this.startEdit(i+1, t);
  },
  cancelEdit(){ CYEDI = {i:-1, t:null}; _cyLastSel = ''; this.render(); },
  clearEdits(){
    if(!confirm('清空本轮全部修改（恢复AI初筛版）？')) return;
    EDITS = {}; localStorage.setItem('ciyuan_edits_v3', JSON.stringify(EDITS)); this.render(); toast('已清空');
  },
  baseVal(i,t){ return t==='scene' ? this.DATA[this.CUR][i][2] : this.DATA[this.CUR][i][3]; },
  curVal(i,t){ const e = EDITS[this.CUR] && EDITS[this.CUR][i]; return (e && (t in e)) ? e[t] : this.baseVal(i,t); },
  isChanged(i,t){ const e = EDITS[this.CUR] && EDITS[this.CUR][i]; return !!(e && (t in e)); },
  openExport(){
    const ids = Object.keys(EDITS[this.CUR] || {}).map(Number).sort((a,b)=>a-b);
    const body = document.getElementById('cyExpBody');
    if(ids.length===0){ body.innerHTML = '<div class="cyexpl">本轮没有修改。点击右侧「景/剧」行进行修改，保存后再导出。</div>'; }
    else {
      body.innerHTML = ids.map(i=>{
        const e = EDITS[this.CUR][i];
        let out = '<div class="cyexpl"><b>行'+this.DATA[this.CUR][i][0]+'</b>〔'+esc(this.DATA[this.CUR][i][1].slice(0,16))+'…〕';
        if('scene' in e) out += '<br><span class="cyulab sc">景</span>'+(this.baseVal(i,'scene')?'<span class="cyold">'+esc(this.baseVal(i,'scene'))+'</span> → ':'（原空）→ ')+(e['scene']===''?'（清空）':esc(e['scene']));
        if('plot' in e) out += '<br><span class="cyulab pl">剧</span>'+(this.baseVal(i,'plot')?'<span class="cyold">'+esc(this.baseVal(i,'plot'))+'</span> → ':'（原空）→ ')+(e['plot']===''?'（清空）':esc(e['plot']));
        return out+'</div>';
      }).join('');
    }
    document.getElementById('cyExpSel').value = this.expText();
    document.getElementById('cyExpSel').style.display = 'none';
    document.getElementById('cyMask').classList.add('show');
  },
  closeExport(){ document.getElementById('cyMask').classList.remove('show'); },
  expText(){
    const ids = Object.keys(EDITS[this.CUR] || {}).map(Number).sort((a,b)=>a-b);
    const head = '《'+this.META[this.CUR].book+'》词元校对 · '+this.META[this.CUR].label+' · '+this.META[this.CUR].status+' · 共'+ids.length+'行修改';
    if(ids.length===0) return head+'\n（无修改）';
    return head + '\n' + ids.map(i=>{
      const e = EDITS[this.CUR][i], parts = [];
      if('scene' in e) parts.push('景：'+(this.baseVal(i,'scene')||'（原空）')+' → '+(e['scene']||'（清空）'));
      if('plot' in e) parts.push('剧：'+(this.baseVal(i,'plot')||'（原空）')+' → '+(e['plot']||'（清空）'));
      return '行'+this.DATA[this.CUR][i][0]+'｜'+parts.join(' ； ');
    }).join('\n');
  },
  copyExp(){
    const t = this.expText();
    const sel = document.getElementById('cyExpSel');
    const done = ()=>toast('已复制 ' + idsLen() + ' 行');
    const fail = ()=>{ sel.style.display = 'block'; sel.focus(); sel.select(); toast('自动复制不可用——文字已全选，请长按选区复制'); };
    const tryExec = ()=>{
      try{
        sel.style.display = 'block'; sel.value = t; sel.focus(); sel.select();
        if(document.execCommand('copy')){ sel.style.display = 'none'; done(); return; }
        fail();
      }catch(e){ fail(); }
    };
    if(navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext){
      navigator.clipboard.writeText(t).then(done, tryExec);
    } else tryExec();
  },
  selAll(){
    const sel = document.getElementById('cyExpSel');
    sel.style.display = 'block'; sel.focus(); sel.select();
    toast('已全选——长按选区复制');
  },

};
/* 模块级状态 */
function idsLen(){ return Object.keys(EDITS[MOD.ciyuan.CUR] || {}).length; }
/* ---- 划选摘字（方案B）：编辑态时左侧原文系统选词→自动加入右格 ---- */
let _cySelTimer = null, _cyLastSel = '';
function cyInsertSel(sel){
  const ta = document.getElementById('cyEd');
  if(!ta) return;
  const pos = ta.selectionStart || ta.value.length;
  const before = ta.value.slice(0, pos).replace(/\s+$/, '');
  const addComma = before !== '' && !/[，,]$/.test(before);
  const ins = (addComma ? '，' : '') + sel;
  const end = ta.selectionEnd || pos;
  ta.value = ta.value.slice(0, pos) + ins + ta.value.slice(end);
  const np = pos + ins.length;
  try{ ta.setSelectionRange(np, np); }catch(e){}
  toast('已加入：' + sel);
}
document.addEventListener('selectionchange', function(){
  if(CYEDI.i < 0) return;
  clearTimeout(_cySelTimer);
  _cySelTimer = setTimeout(function(){
    try{
      const sn = window.getSelection();
      if(!sn || sn.isCollapsed) return;
      const sel = sn.toString().trim();
      if(!sel || sel === _cyLastSel) return;
      const srcCell = document.querySelectorAll('#cyTb td.cysrc')[CYEDI.i];
      const anchor = sn.anchorNode;
      if(!srcCell || !anchor || !srcCell.contains(anchor)) return;
      _cyLastSel = sel;
      cyInsertSel(sel);
    }catch(e){}
  }, 450);
});
let EDITS = {}, CYEDI = {i:-1, t:null};
try { EDITS = JSON.parse(localStorage.getItem('ciyuan_edits_v3') || '{}'); } catch(e) { EDITS = {}; }
function fbCopy(t){
  const ta = document.createElement('textarea');
  ta.value = t; document.body.appendChild(ta); ta.select();
  try{ document.execCommand('copy'); toast('已复制'); }catch(e){ toast('复制失败，请手动选择'); }
  document.body.removeChild(ta);
}
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
/* 模块样式注入（cy-前缀防冲突） */
(function(){
  const css = document.createElement('style');
  css.textContent = `
  .cybook{padding:14px 16px;border:1px solid var(--line,#d9d2c0);border-radius:8px;margin:10px 0;cursor:pointer;background:var(--card,#fffdf8)}
  .cybook:hover,.cypart:hover{border-color:var(--gold2,#c9962e)}
  .cybook-t,.cypart-t{font-size:16px;font-weight:600;color:var(--tx,#2d2a24);display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .cybook-d{font-size:12px;color:var(--dim,#8a8272);margin-top:6px;line-height:1.7}
  .cyarrow{font-size:12px;color:var(--gold2,#c9962e);margin-top:6px}
  .cypart{padding:13px 16px;border:1px solid var(--line,#d9d2c0);border-radius:8px;margin:10px 0;cursor:pointer;background:var(--card,#fffdf8)}
  .cybadge{display:inline-block;font-size:11px;border-radius:10px;padding:2px 10px;border:1px solid var(--line,#d9d2c0);color:var(--dim,#8a8272);font-weight:400}
  .cybadge.ok{background:#e2eee6;color:#3a6b4f;border-color:#b7d4c2}
  .cyback{display:inline-block;font-size:12px;color:var(--gold2,#c9962e);cursor:pointer;margin-right:6px}
  .cybar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:0 0 12px}
  .cystat{font-size:13px;color:var(--gold2, #c9962e);font-weight:600}
  .cybtn{border:1px solid var(--line,#d9d2c0);background:transparent;color:var(--tx,#2d2a24);padding:7px 16px;border-radius:6px;font-size:14px;cursor:pointer}
  .cybtn.cypri{background:var(--gold2,#c9962e);border-color:var(--gold2,#c9962e);color:var(--bg,#1d1a14);font-weight:600}
  .cybtn.cysm{padding:4px 12px;font-size:13px}
  .cybtn:active{transform:scale(.97)}
  .cytblwrap{overflow-x:auto}
  .cytbl{width:100%;border-collapse:collapse}
  .cytbl th{position:sticky;top:0;background:var(--card,#efe8d8);font-size:12px;color:var(--dim,#6b6152);padding:8px 6px;text-align:left;z-index:5}
  .cytbl td{border-top:1px solid var(--line,#ece5d4);padding:8px 10px;vertical-align:top;font-size:14px;line-height:1.7}
  .cyno{width:38px;color:var(--dim,#a89c82);font-size:12px;text-align:center;font-family:monospace;padding-top:11px}
  .cysrc{width:40%;color:var(--tx,#4a4438);user-select:text;-webkit-user-select:text}
  .cyunit{min-width:200px;padding:6px 8px}
  .cyrow{display:block;cursor:pointer;border-radius:5px;padding:3px 6px;margin:2px 0}
  .cyrow:hover{background:rgba(201,150,46,.08)}
  .cyrow.cyed{box-shadow:inset 3px 0 0 #c9962e;background:rgba(201,150,46,.1)}
  .cyulab{display:inline-block;font-size:10px;font-weight:700;border-radius:3px;padding:0 5px;margin-right:6px;vertical-align:1px}
  .cyulab.sc{background:#e2eee6;color:#3a6b4f;border:1px solid #b7d4c2}
  .cyulab.pl{background:#f3e4d7;color:#8a4d21;border:1px solid #dcb98f}
  .cytag{display:inline-block;font-size:12px;border-radius:4px;padding:1px 7px;margin:2px 4px 2px 0;vertical-align:1px}
  .cytag.scene{background:#eef5f0;color:#3a6b4f;border:1px solid #c4dccd}
  .cytag.plot{background:#faf1e8;color:#8a4d21;border:1px solid #e5c9a8}
  .cyold{display:inline-block;font-size:11px;color:#b08d4f;text-decoration:line-through;margin-right:4px}
  .cyempty{color:var(--dim,#c9bfa8);font-size:12px}
  .cyeditor{width:100%;border:1.5px solid var(--gold2,#7a5c2e);border-radius:6px;padding:8px;font-size:14px;line-height:1.6;font-family:inherit;resize:vertical;min-height:56px;background:var(--bg,#fff);color:var(--tx,#2d2a24)}
  .cyeditbar{display:flex;gap:8px;margin-top:6px;align-items:center;flex-wrap:wrap}
  .cyhint{font-size:11px;color:var(--dim,#a89c82)}
  .cymask{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:900;display:none;align-items:flex-start;justify-content:center;padding:40px 16px}
  .cymask.show{display:flex}
  .cypanel{background:var(--card,#fffdf8);color:var(--tx,#2d2a24);border-radius:10px;max-width:680px;width:100%;max-height:75vh;display:flex;flex-direction:column;box-shadow:0 8px 30px rgba(0,0,0,.25)}
  .cypanel h2{font-size:15px;padding:14px 18px 8px}
  .cyexpbody{overflow:auto;padding:0 18px 12px}
  .cyexpl{font-size:13px;font-family:monospace;padding:7px 10px;border-bottom:1px dashed var(--line,#e5dcc5);line-height:1.7}
  .cyexpl b{color:var(--gold2,#7a5c2e)}
  .cyfoot{padding:12px 18px;border-top:1px solid var(--line,#ece5d4);display:flex;gap:10px}`;
  document.head.appendChild(css);
  /* 导出层DOM挂body */
  const mask = document.createElement('div');
  mask.className = 'cymask'; mask.id = 'cyMask';
  mask.onclick = function(ev){ if(ev.target===mask) MOD.ciyuan.closeExport(); };
  mask.innerHTML = '<div class="cypanel"><h2>本轮修改导出（只含有更改的格子）</h2><div class="cyexpbody" id="cyExpBody"></div>'
    + '<textarea id="cyExpSel" readonly style="display:none;width:92%;height:180px;margin:0 4%;padding:8px;font-size:13px;font-family:monospace;border:1px solid var(--line,#d9d2c0);border-radius:6px;background:var(--bg,#fff);color:var(--tx,#2d2a24)"></textarea>'
    + '<div class="cyfoot"><button class="cybtn cypri" onclick="MOD.ciyuan.copyExp()">复制全部</button>'
    + '<button class="cybtn" onclick="MOD.ciyuan.selAll()">全选文本</button>'
    + '<button class="cybtn" onclick="MOD.ciyuan.closeExport()">关闭</button></div></div>';
  document.body.appendChild(mask);
})();
