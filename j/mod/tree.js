/* 节拍树模块（2026-12-03新站v2·第1步骨架——用户改名：剧情树→节拍树）
   结构：IX.beats = [{f:'B01.enc', book:'爱意离港', nb:159}]——一本一册、旧册永不改
   功能：四层漏斗（发出者→槽→组→式）+ 节拍卡折叠/展开 + iframe树——第5步充实 */
MOD.tree = {
  route(parts, IX){
    const beats = (IX && IX.beats) || [];
    showSection('节拍<em>树</em>', beats.length + '本 · 发出者→槽→组→式 四层漏斗', (L) => {
      if(!beats.length){ L.innerHTML = '<div class="tempty">节拍树暂未入藏——拍卡册入藏后此处即现</div>'
        + '<div class="tempty" style="padding-top:0">（树+漏斗+节拍卡渲染逻辑待第5步数据入藏时充实）</div>'; return; }
      beats.forEach((b, i) => {
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dt">' + (b.book || '书') + '</div>'
          + '<div class="dz">' + (b.nb || 0) + '拍 · 四层漏斗</div><div class="go">→</div>';
        d.onclick = () => toast('漏斗/树渲染第5步充实');
        L.appendChild(d);
      });
    });
  }
};
