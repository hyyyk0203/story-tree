/* 预期循环库模块 v4（2026-12-03 15:24用户令·全本105卡句级全覆盖版）
   刀法（用户14:06/14:39/14:52/15:24教导定稿）：卡=事实句+错认句双件齐；锚点句单独成卡（高权重·前置位之前）；前置位归下一卡；每卡注释
   数据：YQ02.enc（新CDN键·分片铁律）·渲染=节拍卡同逻辑：大卡→小卡（事实/错认）→折叠展开（注释+前置位+原文全量） */
window.YQD = null;
async function ensureYQ(){
  if(window.YQD) return window.YQD;
  try{ window.YQD = await decJSON('j/data/yq/YQ02.enc?v=' + VER); }catch(e){ window.YQD = null; }
  return window.YQD;
}
const YQKC = {'预期卡': '#b08d57', '锚点卡': '#e06c9f'};   // 锚点卡高权重·亮色
const YQLC = {'离开线': '#7fb8c9', '还爱线': '#e8a0a4', '无法挽回线': '#8f9296', '审判线': '#d93050', '新关系线': '#8ce99a'};
const YQTYPEC = p => {   // 类型色（按关键词路由）
  if(p.indexOf('锚点') === 0) return '#e06c9f';
  if(p.indexOf('合理化') > -1) return '#ff6a7a';
  if(p.indexOf('贬闹') > -1 || p.indexOf('脾气') > -1) return '#ffa94d';
  if(p.indexOf('轻重') > -1 || p.indexOf('孕妇') > -1) return '#6aa1ff';
  if(p.indexOf('定罪') > -1 || p.indexOf('归罪') > -1) return '#d93050';
  if(p.indexOf('错认') > -1 || p.indexOf('错读') > -1) return '#c084fc';
  if(p.indexOf('还爱') > -1 || p.indexOf('守望') > -1 || p.indexOf('告白') > -1) return '#e8a0a4';
  if(p.indexOf('判决') > -1 || p.indexOf('清算') > -1 || p.indexOf('掴') > -1) return '#d93050';
  if(p.indexOf('离开') > -1 || p.indexOf('切断') > -1) return '#7fb8c9';
  return '#b08d57';
};
MOD.yq = {
  route(parts, IX){
    if(parts[0] && /^\d+$/.test(parts[0])) return this.book(+parts[0]);
    this.list();
  },
  list(){                                        // #/yq 书列表
    showSection('预期<em>循环库</em>', '句级全覆盖 · 卡=事实+错认双件 · 锚点句单独成卡 · 点开看原文怎么构建', async (L) => {
      L.innerHTML = '<div class="tempty">载入中…</div>';
      const d = await ensureYQ();
      if(!d){ L.innerHTML = '<div class="tempty">YQ02 数据尚未入藏</div>'; return; }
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
  book(bi){                                     // #/yq/0 大卡流（105卡·按章分组）
    showSection('预期<em>循环</em> · 爱意离港', '105卡句级全覆盖 · 大卡（事实vs错认）→展开=注释+前置位+原文全量', async (L) => {
      L.innerHTML = '<div class="tempty">载入中…</div>';
      const d = await ensureYQ();
      if(!d || !d.cards){ L.innerHTML = '<div class="tempty">YQ02 数据尚未入藏</div>'; return; }
      L.innerHTML = '';
      let curCh = -1;
      d.cards.forEach(r => {
        if(r.ch !== curCh){                       // 章分组行
          curCh = r.ch;
          const hd = document.createElement('div'); hd.className = 'scan-note';
          hd.style.cssText = 'margin:18px 0 6px;font-size:13px;letter-spacing:2px;color:var(--gold2);border-bottom:1px solid var(--line);padding-bottom:4px';
          hd.textContent = '〔 ' + (r.chT || ('第' + (r.ch+1) + '章')) + ' 〕';
          L.appendChild(hd);
        }
        const isA = r.kind === '锚点卡';
        const kc = YQKC[r.kind] || '#b08d57';
        const el = document.createElement('div'); el.className = 'beat';
        el.style.cursor = 'pointer';
        if(isA) el.style.borderLeft = '3px solid ' + kc;   // 锚点卡高权重标识
        const tc = YQTYPEC(r.type || '');
        const ln = (r.line || '').split('×')[0];
        const lc2 = YQLC[ln] || '#b08d57';
        let h = '<div class="bh">'
          + '<span class="bn" style="font-size:14px">' + String(r.n).padStart(3, '0') + '</span>'
          + '<span style="font-size:11.5px;color:' + kc + ';border:1px solid ' + kc + '77;border-radius:3px;padding:1px 9px">' + (r.kind || '预期卡') + '</span>'
          + (r.type ? '<span style="font-size:11.5px;color:' + tc + ';border:1px solid ' + tc + '55;border-radius:3px;padding:1px 9px">' + r.type + '</span>' : '')
          + (r.line && r.line !== '—' ? '<span style="font-size:11.5px;color:' + lc2 + '">｜' + r.line + '</span>' : '')
          + '<span class="by">' + (r.chT || '') + '</span>'
        + '</div>';
        if(isA && r.anchor){                     // 锚点卡：前半=主线上 / 后半=拉回切入
          h += '<div style="margin:10px 0 0;display:grid;gap:7px">'
            + '<div style="font-size:13.5px;color:#7fb8c9"><b>前半·主线上：</b>' + r.anchor.aS + '</div>'
            + '<div style="font-size:13.5px;color:#e06c9f"><b>后半·拉回切入：</b>' + r.anchor.aE + '</div>'
            + '</div>';
        } else {
          h += '<div style="margin:10px 0 0;display:grid;gap:7px">'
            + '<div style="font-size:13.5px;color:#7fb8c9"><b>事实：</b>' + (r.fact || '') + '</div>'
            + '<div style="font-size:13.5px;color:#e8a0a4"><b>错误认知' + (r.misBy ? '·' + r.misBy : '') + '：</b>' + (r.mis || '') + '</div>'
            + '</div>';
        }
        h += '<div class="by" style="margin-top:6px">▾ 展开：注释+前置位+原文全量</div>';
        el.innerHTML = h;
        const rj = document.createElement('div');   // 折叠展开区
        rj.style.cssText = 'display:none;margin-top:14px;border-top:1px dashed var(--line);padding-top:12px';
        if(r.bS){                                    // 边界
          const bb = document.createElement('div'); bb.style.cssText = 'font-size:12px;color:var(--gold2);margin-bottom:10px';
          bb.innerHTML = '<b>边界：</b>' + r.bS + ' →（到）' + r.bE;
          rj.appendChild(bb);
        }
        if(r.note){                                  // 注释
          const nb = document.createElement('div'); nb.style.cssText = 'font-size:12.5px;color:var(--soft);line-height:1.7;margin-bottom:12px;border-left:2px solid var(--goldborder);padding-left:10px';
          nb.innerHTML = '<b style="color:var(--gold2)">注释：</b>' + r.note;
          rj.appendChild(nb);
        }
        if(r.pre && r.pre.length){                   // 前置位（分类标签）
          const pb = document.createElement('div'); pb.style.cssText = 'margin-bottom:12px';
          let ph = '<div style="font-size:12px;color:var(--gold2);margin-bottom:5px"><b>前置位</b></div>';
          r.pre.forEach(p => {
            ph += '<div style="font-size:12.5px;color:var(--beata);line-height:1.7;margin-bottom:6px">'
              + '<span style="font-size:11px;color:#c58fb0;border:1px solid #c58fb055;border-radius:3px;padding:0 7px;margin-right:8px">' + (p.c || '') + '</span>'
              + p.x + '</div>';
          });
          pb.innerHTML = ph; rj.appendChild(pb);
        }
        const FL = (r.full && r.full.length) ? r.full : ((r.anchor && r.anchor.full) || []);   // 锚点卡原文全量在anchor.full里
        if(FL.length){                              // 原文全量
          const fb = document.createElement('div'); fb.style.cssText = 'border-top:1px dashed var(--line);padding-top:10px';
          let fh = '<div style="font-size:12px;color:var(--gold2);margin-bottom:6px"><b>原文全量</b>（前置位+卡内·零省略）</div>';
          FL.forEach(x => {
            fh += '<div style="font-size:13px;color:var(--beata);line-height:1.8">' + x + '</div>';
          });
          fb.innerHTML = fh; rj.appendChild(fb);
        }
        el.appendChild(rj);
        el.onclick = () => { rj.style.display = rj.style.display === 'none' ? 'block' : 'none'; };
        L.appendChild(el);
      });
    });
  }
};
