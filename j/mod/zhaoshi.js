/* 出招接招库模块 v1（12-06 20:52·挂静态zhaoshi.html·墨金风自含页）
   结构：赛道入口（追妻火葬场/世情爽文）→ 三层（招式卡·四层筛 / 谱系·链路时间线 / 规律）
   原文：zhaoshi.html内嵌b64轻加密+前端解码（站内无明文原文·行号可查） */
MOD.zhaoshi = {
  async route(parts, IX){
    showSection('出招<em>接招</em>库', '赛道入口 · 招式卡 / 谱系 / 规律 · 原文对照研读', (L) => {
      const f = document.createElement('iframe');
      f.style.cssText = 'width:100%;height:calc(100vh - 150px);min-height:560px;border:0;display:block';
      f.src = 'zhaoshi.html';
      L.appendChild(f);
    });
  }
};
