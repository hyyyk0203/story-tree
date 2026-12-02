/* 每日扫榜模块（2026-12-03新站v2·第1步骨架）
   结构：IX.scan = [{f:'S01.enc', date:'11.27', ev:true, nb:12, t:'标题'}]——一晚一册、旧册永不改 */
MOD.scan = {
  cache: {},
  route(parts, IX){
    if(parts.length && /^\d+$/.test(parts[0])) return this.detail(+parts[0]);
    this.list();
  },
  list(){
    const scans = (IX && IX.scan) || [];
    showSection('每日<em>扫榜</em>', '每晚 23:33 更新 · 按日期归档 · 最新在最上', (L) => {
      if(!scans.length){ L.innerHTML = '<div class="tempty">扫榜暂未入藏——每晚扫完扔一册，此处即现</div>'; return; }
      scans.forEach((s, i) => {
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dt">' + s.date + (s.ev ? '<span class="go" style="font-size:10px;margin-left:6px">晚场</span>' : '') + '</div>'
          + '<div class="dz">' + (s.ev ? '晚场·扫当天' : '早场·扫前一天') + ' · ' + (s.nb || 0) + '本导语</div><div class="go">→</div>';
        d.onclick = () => go('#/scan/' + i);
        L.appendChild(d);
      });
    });
  },
  async detail(i){
    const s = IX.scan[i]; if(!s){ toast('期号不存在'); return; }
    let body = this.cache[i];
    if(!body){ try{ body = await decJSON('j/data/scan/' + s.f); this.cache[i] = body; }catch(e){ body = null; } }
    showSection('每日<em>扫榜</em> · ' + s.date, (s.ev ? '晚场·扫当天 · ' : '早场 · ') + (s.nb || 0) + '本导语', (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      if(!body){ V.innerHTML = '<div class="scan-note">该期拉取失败</div>'
        + '<div class="endcap serif" onclick="MOD.scan.detail(' + i + ')">〔 重试 〕</div>'; return; }
      V.innerHTML = body.b + '<div class="endcap serif" onclick="history.back()">〔 合卷 〕</div>';
    });
  }
};
