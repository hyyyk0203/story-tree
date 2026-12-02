/* 拆文库模块（2026-12-03 01:38用户拍板：场详情渲染照搬旧版vault模板——用户认证舒服那套）
   结构：IX.cards = [{f:'C01.enc', name:'爱意离港', nv:40}]——一本一册、旧册永不改 */
const hl = s => String(s).replace(/【([^】]+)】/g, '<b>【$1】</b>');   // 【】加粗高亮（旧版同款）
MOD.cards = {
  cache: {},
  route(parts, IX){
    if(parts.length >= 2 && /^\\d+$/.test(parts[0]) && /^\\d+$/.test(parts[1])) return this.scene(+parts[0], +parts[1]);
    if(parts.length && /^\\d+$/.test(parts[0])) return this.book(+parts[0]);
    this.list();
  },
  list(){
    const cards = (IX && IX.cards) || [];
    showSection('拆文<em>库</em>', 'V32拍卡在线研读 · 拍级四槽 × 场级升维 · 原生网页渲染', (L) => {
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
        + '<div class="endcap serif" onclick="MOD.cards.book(' + i + ')"><span>〔 重试 〕</span></div>'; return; }
      b.scenes.forEach((sc, si) => {
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dt" style="min-width:48px">场' + String(sc.no).padStart(2, '0') + '</div>'
          + '<div class="dz" style="flex:1">《' + (sc['题'] || '') + '》</div>'
          + '<div class="dz" style="flex:0;font-size:11.5px;color:var(--dim)">' + (sc['规格'] || '') + '</div><div class="go">→</div>';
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
      let html = '<div class="scenehead serif"><div class="st">场' + String(sc.no).padStart(2, '0') + ' 《' + (sc['题'] || '') + '》</div>'
        + '<div class="sm">' + (sc['场景'] || '') + '</div></div><div class="rule" style="margin:18px 0"></div>';
      if(sc['镜头'] && sc['镜头'].length){
        html += '<div class="og-title serif">原文全景 · 镜头流</div>';
        sc['镜头'].forEach((m) => {
          const no = m[0], type = m[1] || '', text = m[3] || '', la = m[4] || '', ta = m[5] || '';
          html += '<div class="og-row"><div class="og-meta"><span class="og-no serif">镜' + no + '</span>'
            + (type ? '<span class="og-type">' + type + '</span>' : '') + '</div>'
            + '<div class="og-text serif">' + text + '</div>'
            + (la ? '<div class="og-la">▸ ' + la + '</div>' : '')
            + (ta ? '<div class="og-ta">◆ ' + ta + '</div>' : '')
            + '</div>';
        });
      }
      if(sc.beats && sc.beats.length){
        html += '<div class="og-title serif" style="margin-top:34px">拍级 · 招式说明书</div>';
        sc.beats.forEach((bt) => {
          html += '<div class="beat"><div class="bh"><div class="bn serif">拍' + bt.n + '</div>'
            + '<div class="bt2">' + (bt['类型'] || '') + '</div><div class="by">行' + (bt['行'] || '') + '</div></div>';
          for(const k of ['事件', '天平', '预期', '账本']){
            if(bt[k]) html += '<div class="slot"><div class="sk serif">' + k + '</div><div class="sv">' + hl(bt[k]) + '</div></div>';
          }
          html += '</div>';
        });
      }
      if(sc['升维'] && sc['升维'].length){
        html += '<div class="lvl"><div class="lt2">场级升维 · 组合战报</div>';
        sc['升维'].forEach((kv) => { html += '<div class="kv"><div class="kk">' + kv[0] + '</div><div class="vv">' + hl(kv[1]) + '</div></div>'; });
        html += '</div>';
      }
      html += '<div class="endcap serif" style="display:flex;gap:34px;justify-content:center">'
        + (si > 0 ? '<span onclick="go(\'#/cards/' + i + '/' + (si - 1) + '\')">〔 上一场 〕</span>' : '')
        + '<span onclick="history.back()">〔 场列表 〕</span>'
        + (si < b.scenes.length - 1 ? '<span onclick="go(\'#/cards/' + i + '/' + (si + 1) + '\')">〔 下一场 〕</span>' : '') + '</div>';
      V.innerHTML = html;
    });
  }
};
