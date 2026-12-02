/* 拆文库模块（2026-12-03新站v2·第1步骨架）
   结构：IX.cards = [{f:'C01.enc', name:'爱意离港', nv:40}]——一本一册、旧册永不改
   渲染：书列表→场列表→场详情（镜头流+拍级四槽+升维）——第3步充实 */
MOD.cards = {
  cache: {},
  route(parts, IX){
    if(parts.length >= 2 && /^\d+$/.test(parts[0]) && /^\d+$/.test(parts[1])) return this.scene(+parts[0], +parts[1]);
    if(parts.length && /^\d+$/.test(parts[0])) return this.book(+parts[0]);
    this.list();
  },
  list(){
    const cards = (IX && IX.cards) || [];
    showSection('拆文<em>库</em>', 'V32拍卡在线研读 · 拍级四槽（事件/天平/预期/账本）× 场级升维', (L) => {
      if(!cards.length){ L.innerHTML = '<div class="tempty">拆文库暂未入藏——册子入藏后此处即现</div>'; return; }
      cards.forEach((c, i) => {
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dt" style="min-width:40px">V32</div>'
          + '<div class="dz">《' + c.name + '》全书拍卡</div>'
          + '<div class="dz" style="flex:0">' + (c.nv || 0) + '场</div><div class="go">研读 →</div>';
        d.onclick = () => go('#/cards/' + i);
        L.appendChild(d);
      });
    });
  },
  async book(i){
    let b = this.cache['b' + i];
    if(!b){ try{ b = await decJSON('j/data/cards/' + IX.cards[i].f); this.cache['b' + i] = b; }catch(e){ b = null; } }
    showSection('拆文<em>库</em> · ' + (IX.cards[i].name || ''), 'V32全书拍卡 · ' + (b ? b.scenes.length : (IX.cards[i].nv || 0)) + '场 · 点场进拍卡研读', (L) => {
      if(!b){ L.innerHTML = '<div class="tempty">该册拉取失败</div>'
        + '<div class="endcap serif" onclick="MOD.cards.book(' + i + ')">〔 重试 〕</div>'; return; }
      b.scenes.forEach((sc, si) => {
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dt" style="min-width:48px">场' + String(sc.no).padStart(2, '0') + '</div>'
          + '<div class="dz" style="flex:1">《' + (sc['题'] || '') + '》</div>'
          + '<div class="dz" style="flex:0;font-size:11.5px;color:var(--dim)">' + (sc['规格'] || '') + ' · ' + sc.beats.length + '拍</div><div class="go">→</div>';
        d.onclick = () => go('#/cards/' + i + '/' + si);
        L.appendChild(d);
      });
    });
  },
  async scene(i, si){
    let b = this.cache['b' + i];
    if(!b){ try{ b = await decJSON('j/data/cards/' + IX.cards[i].f); this.cache['b' + i] = b; }catch(e){ b = null; } }
    const sc = b && b.scenes[si]; if(!sc){ toast('场不存在'); return; }
    showSection('拆文<em>库</em> · ' + (IX.cards[i].name || '') + ' · 场' + String(sc.no).padStart(2, '0'),
      '《' + (sc['题'] || '') + '》 · ' + (sc['规格'] || ''), (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      let h = '<h2 class="serif">场' + String(sc.no).padStart(2, '0') + ' 《' + (sc['题'] || '') + '》</h2>';
      h += '<div class="vmeta">' + (sc['场景'] || '') + '</div>';
      if(sc['镜头'] && sc['镜头'].length){
        h += '<div class="scan-sec">原文全景 · 镜头流</div>';
        sc['镜头'].forEach((m) => {
          h += '<div class="scan-book" style="margin-bottom:8px"><div class="bt" style="font-size:12px;color:var(--gold2)">镜' + m[0] + (m[1] ? ' · ' + m[1] : '') + '</div>'
            + '<p>' + (m[3] || '') + '</p>'
            + (m[4] ? '<p style="font-size:12px;color:var(--gold2)">▸ ' + m[4] + '</p>' : '')
            + (m[5] ? '<p style="font-size:12px;color:var(--tx3)">◆ ' + m[5] + '</p>' : '') + '</div>';
        });
      }
      if(sc.beats && sc.beats.length){
        h += '<div class="scan-sec">拍级 · 招式说明书</div>';
        sc.beats.forEach((bt) => {
          h += '<div class="scan-book"><div class="bt">拍' + bt.n + (bt['类型'] ? ' · ' + bt['类型'] : '') + (bt['行'] ? ' · 行' + bt['行'] : '') + '</div>';
          ['事件', '天平', '预期', '账本'].forEach((k) => { if(bt[k]) h += '<p>' + k + '：' + bt[k] + '</p>'; });
          h += '</div>';
        });
      }
      if(sc['升维'] && sc['升维'].length){
        h += '<div class="scan-sec">场级升维 · 组合战报</div>';
        sc['升维'].forEach((kv) => { h += '<div class="scan-book"><div class="bt" style="font-size:13px">' + kv[0] + '</div><p>' + kv[1] + '</p></div>'; });
      }
      h += '<div class="endcap serif" style="display:flex;gap:34px;justify-content:center">'
        + (si > 0 ? '<span onclick="go(\'#/cards/' + i + '/' + (si - 1) + '\')">〔 上一场 〕</span>' : '')
        + '<span onclick="history.back()">〔 场列表 〕</span>'
        + (si < b.scenes.length - 1 ? '<span onclick="go(\'#/cards/' + i + '/' + (si + 1) + '\')">〔 下一场 〕</span>' : '') + '</div>';
      V.innerHTML = h;
    });
  }
};
