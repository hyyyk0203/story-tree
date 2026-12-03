/* 预期循环库模块（2026-12-03 13:09用户令·节拍卡→预期卡）
   架构：独立YQ分片（j/data/yq/YQ01.enc·一册一片·旧片永不重写——分轮装配铁律）
   功能：#/yq=书列表 · #/yq/0=预期卡流（轮号+八型徽章+他觉得vs真实对抗+构建配方+兑现→点开展开原文锚） */
window.YQD = null;
async function ensureYQ(){
  if(window.YQD) return window.YQD;
  try{ window.YQD = await decJSON('j/data/yq/YQ01.enc?v=' + VER); }catch(e){ window.YQD = null; }
  return window.YQD;
}
const YQTC = {'状态差':'#6aa1ff','价值差+动机差':'#ff6a7a','归因差+动机差':'#ffa94d','价值差':'#ff6a7a','归因差':'#ffa94d','动机差':'#e0b25c','模式差（新）':'#c084fc','行为-自我认知差（新）':'#8ce99a','状态差·大兑现':'#d93050','真相差':'#5f9ea0','轻嗯差（新）':'#d4bf8a','终审差':'#d93050','归因差（圈套）':'#ffa94d','时效差（新）':'#8b7fb8','状态差·终兑现':'#d93050','反转差（新）':'#c58fb0'};
MOD.yq = {
  route(parts, IX){
    if(parts[0] && /^\d+$/.test(parts[0])) return this.book(+parts[0]);
    this.list();
  },
  list(){                                        // #/yq 书列表
    showSection('预期<em>循环库</em>', '信息差八型 · 每轮「他觉得vs真实」对抗卡 · 点开看原文怎么构建预期循环', async (L) => {
      L.innerHTML = '<div class="tempty">预期循环册载入中…</div>';
      const d = await ensureYQ();
      if(!d){ L.innerHTML = '<div class="tempty">YQ01 数据尚未入藏</div>'; return; }
      L.innerHTML = '';
      const it = document.createElement('div'); it.className = 'item serif';
      it.innerHTML = '<div class="dt" style="min-width:76px">' + d.book + '</div>'
        + '<div class="dz">' + d.n + '轮预期循环 · 元差1个贯穿 · 他觉得vs真实对抗卡 · 点开原文</div>'
        + '<div class="go">进卡流 →</div>';
      it.onclick = () => go('#/yq/0');
      L.appendChild(it);
    });
  },
  book(bi){                                      // #/yq/0 预期卡流（20轮）
    showSection('预期<em>循环</em> · 爱意离港', '20轮 · 元差：他以为她离不开 vs 她已在走 →累积→大兑现→终清算', async (L) => {
      L.innerHTML = '<div class="tempty">载入中…</div>';
      const d = await ensureYQ();
      if(!d || !d.rounds){ L.innerHTML = '<div class="tempty">YQ01 数据尚未入藏</div>'; return; }
      L.innerHTML = '';
      d.rounds.forEach(r => {
        const tc = YQTC[r.type] || '#b08d57';
        const el = document.createElement('div'); el.className = 'beat';
        el.style.cursor = 'pointer';
        el.innerHTML =
          '<div class="bh">'
            + '<span class="bn" style="font-size:15px">轮' + String(r.n).padStart(2,'0') + '</span>'
            + '<span style="font-size:12px;color:' + tc + ';border:1px solid ' + tc + '66;border-radius:3px;padding:1px 10px;letter-spacing:1px">' + r.type + '</span>'
            + '<span class="by">第' + (r.ch+1) + '章「' + (r.chT || '') + '」· ' + r.bp + '</span>'
          + '</div>'
          + '<div style="margin:10px 0 0;display:grid;gap:8px">'
            + '<div style="font-size:13.5px;color:#e8a0a4"><b>他觉得：</b>' + r.he + '</div>'
            + '<div style="font-size:13.5px;color:#7fb8c9"><b>真实：</b>' + r.truth + '</div>'
            + '<div style="font-size:12.5px;color:var(--soft)"><b>构建：</b>' + r.build + '</div>'
            + '<div style="font-size:12.5px;color:var(--gold2)"><b>兑现：</b>' + r.cash + '</div>'
            + '<div class="by" style="margin-top:4px">▾ 点开看原文怎么写这轮</div>'
          + '</div>';
        const rj = document.createElement('div');
        rj.style.cssText = 'display:none;margin-top:14px;border-top:1px dashed var(--line);padding-top:12px';
        (r.raw || []).forEach(x => {
          const p = document.createElement('div'); p.style.marginBottom = '10px';
          p.innerHTML = '<div style="font-size:11.5px;color:var(--gold2);margin-bottom:3px">' + x.p + '</div>'
            + '<div style="font-size:13px;color:var(--beata);line-height:1.75">' + x.x + '</div>';
          rj.appendChild(p);
        });
        el.appendChild(rj);
        el.onclick = () => { rj.style.display = rj.style.display === 'none' ? 'block' : 'none'; };
        L.appendChild(el);
      });
    });
  }
};
