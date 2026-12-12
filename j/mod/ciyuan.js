/* 词元校对器模块（2026-12-13上线·V1）
   结构：j/data/ciyuan/C01.enc = {book, range, n, rows:[[行号,原文,场景词元,剧情词元],...]}
   功能：原文×词元左右一行对一行 · 景/剧双轨 · 逗号隔开 · AI初筛+人工复核 · localStorage持久 · 一键导出本轮修改
   流程：AI筛→作者改（黄标留痕）→导出发回→合并进enc→重推 */
MOD.ciyuan = {
  DATA: null, META: null,
  async route(parts, IX){
    if(!this.DATA){
      try{
        const d = await decJSON('j/data/ciyuan/C01.enc?vs=1');
        this.DATA = d.rows; this.META = {book: d.book, range: d.range};
      }catch(e){ toast('词元数据加载失败'); return; }
    }
    this.main();
  },
  main(){
    const M = this;
    showSection('词元<em>校对</em>', M.META.book + ' · ' + M.META.range + ' · ' + M.DATA.length + '行 · 上＝场景 下＝剧情 · 逗号隔开 · 点行修改 · 保存自动跳下一格', (L, V) => {
      const wrap = document.createElement('div'); wrap.className = 'cywrap';
      wrap.innerHTML = `
        <div class="cybar">
          <span class="cystat" id="cyStat"></span>
          <button class="cybtn cypri" onclick="MOD.ciyuan.openExport()">一键导出修改</button>
          <button class="cybtn" onclick="MOD.ciyuan.clearEdits()">清空本轮修改</button>
        </div>
        <div class="cytblwrap"><table class="cytbl">
          <thead><tr><th>行</th><th>原文</th><th>词元（景＝场景 · 剧＝剧情 · 可空）</th></tr></thead>
          <tbody id="cyTb"></tbody>
        </table></div>`;
      L.appendChild(wrap);
      M.render();
    });
  },
  render(){
    const M = this;
    let html = '';
    M.DATA.forEach((row,i)=>{
      const [no,src,bs,bp] = row;
      const sCh = M.isChanged(i,'scene'), pCh = M.isChanged(i,'plot');
      html += '<tr><td class="cyno">'+no+'</td><td class="cysrc">'+esc(src)+'</td>'
        + '<td class="cyunit">'
        + '<span class="cyrow '+(sCh?'cyed':'')+'" onclick="MOD.ciyuan.startEdit('+i+',\'scene\')"><span class="cyulab sc">景</span>'+M.tagsHTML(M.curVal(i,'scene'),'scene',bs,sCh)+'</span>'
        + '<span class="cyrow '+(pCh?'cyed':'')+'" onclick="MOD.ciyuan.startEdit('+i+',\'plot\')"><span class="cyulab pl">剧</span>'+M.tagsHTML(M.curVal(i,'plot'),'plot',bp,pCh)+'</span>'
        + '</td></tr>';
    });
    document.getElementById('cyTb').innerHTML = html;
    const n = Object.keys(EDITS).length;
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
      + '<span class="cyhint">行'+this.DATA[i][0]+' · '+label+' · 逗号隔开 · Ctrl+Enter保存</span></div>';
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
      if(EDITS[i]){ delete EDITS[i][t]; if(Object.keys(EDITS[i]).length===0) delete EDITS[i]; }
    } else {
      if(!EDITS[i]) EDITS[i] = {};
      EDITS[i][t] = nv;
    }
    localStorage.setItem('ciyuan_edits_v2', JSON.stringify(EDITS));
    this.render();
    if(saveJump && i+1 < this.DATA.length) this.startEdit(i+1, t);
  },
  cancelEdit(){ CYEDI = {i:-1, t:null}; this.render(); },
  clearEdits(){
    if(!confirm('清空本轮全部修改（恢复AI初筛版）？')) return;
    EDITS = {}; localStorage.removeItem('ciyuan_edits_v2'); this.render(); toast('已清空');
  },
  baseVal(i,t){ return t==='scene' ? this.DATA[i][2] : this.DATA[i][3]; },
  curVal(i,t){ const e = EDITS[i]; return (e && (t in e)) ? e[t] : this.baseVal(i,t); },
  isChanged(i,t){ const e = EDITS[i]; return !!(e && (t in e)); },
  openExport(){
    const ids = Object.keys(EDITS).map(Number).sort((a,b)=>a-b);
    const body = document.getElementById('cyExpBody');
    if(ids.length===0){ body.innerHTML = '<div class="cyexpl">本轮没有修改。点击右侧「景/剧」行进行修改，保存后再导出。</div>'; }
    else {
      body.innerHTML = ids.map(i=>{
        const e = EDITS[i];
        let out = '<div class="cyexpl"><b>行'+this.DATA[i][0]+'</b>〔'+esc(this.DATA[i][1].slice(0,16))+'…〕';
        if('scene' in e) out += '<br><span class="cyulab sc">景</span>'+(this.baseVal(i,'scene')?'<span class="cyold">'+esc(this.baseVal(i,'scene'))+'</span> → ':'（原空）→ ')+(e['scene']===''?'（清空）':esc(e['scene']));
        if('plot' in e) out += '<br><span class="cyulab pl">剧</span>'+(this.baseVal(i,'plot')?'<span class="cyold">'+esc(this.baseVal(i,'plot'))+'</span> → ':'（原空）→ ')+(e['plot']===''?'（清空）':esc(e['plot']));
        return out+'</div>';
      }).join('');
    }
    document.getElementById('cyMask').classList.add('show');
  },
  closeExport(){ document.getElementById('cyMask').classList.remove('show'); },
  expText(){
    const ids = Object.keys(EDITS).map(Number).sort((a,b)=>a-b);
    const head = '《'+this.META.book+'》词元校对 · '+this.META.range+' · 共'+ids.length+'行修改';
    if(ids.length===0) return head+'\n（无修改）';
    return head + '\n' + ids.map(i=>{
      const e = EDITS[i], parts = [];
      if('scene' in e) parts.push('景：'+(this.baseVal(i,'scene')||'（原空）')+' → '+(e['scene']||'（清空）'));
      if('plot' in e) parts.push('剧：'+(this.baseVal(i,'plot')||'（原空）')+' → '+(e['plot']||'（清空）'));
      return '行'+this.DATA[i][0]+'｜'+parts.join(' ； ');
    }).join('\n');
  },
  copyExp(){
    const t = this.expText();
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(t).then(()=>toast('已复制'),()=>fbCopy(t));
    } else fbCopy(t);
  },
  downloadExp(){
    const blob = new Blob([this.expText()], {type:'text/plain;charset=utf-8'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '词元校对_' + this.META.book + '_' + this.META.range + '.txt';
    a.click(); URL.revokeObjectURL(a.href);
  }
};
/* 模块级状态 */
let EDITS = {}, CYEDI = {i:-1, t:null};
try { EDITS = JSON.parse(localStorage.getItem('ciyuan_edits_v2') || '{}'); } catch(e) { EDITS = {}; }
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
  .cysrc{width:40%;color:var(--tx,#4a4438)}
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
    + '<div class="cyfoot"><button class="cybtn cypri" onclick="MOD.ciyuan.copyExp()">复制全部</button>'
    + '<button class="cybtn" onclick="MOD.ciyuan.downloadExp()">下载txt</button>'
    + '<button class="cybtn" onclick="MOD.ciyuan.closeExport()">关闭</button></div></div>';
  document.body.appendChild(mask);
})();
