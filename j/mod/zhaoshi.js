/* 写作库模块 v2（12-06 21:10·原生重写·用户20:52裁决）
   碎片化：一赛道一enc（j/data/zhaoshi/lg.enc·wq.enc·AES-GCM·decJSON同站密钥）
   结构：赛道tab → 三层（招式卡·四层筛 / 谱系·链路时间线 / 规律）
   大类归并：19碎类→6大类（夺/贬/胁/武/战/顺） */
MOD.zhaoshi = {
  trk: 0, lyr: 0, f: {}, D: null,
  async route(parts, IX){
    if(parts && parts.length && /^\d+$/.test(parts[0])) this.trk = +parts[0];
    this.f = {};
    await this.load();
    this.render();
  },
  async load(){
    const code = this.trk === 0 ? 'lg' : 'wq';
    this.D = await decJSON('j/data/zhaoshi/' + code + '.enc?vs1');
  },
  swTrk(t){ this.trk = t; this.f = {}; history.replaceState(null,'','#/zhaoshi/'+t); this.load().then(()=>this.render()); },
  swLyr(i){ this.lyr = i; this.f = {}; this.render(); },
  chip(k, v, n){
    const on = this.f[k] === v;
    return '<span class="tchip' + (on ? ' on' : '') + '" onclick="MOD.zhaoshi.pick(\'' + k + '\',' + (v === undefined ? 'undefined' : "'" + v + "'") + ')">' + v + (n !== undefined && v !== undefined ? '<span class="tn">' + n + '</span>' : '') + '</span>';
  },
  allChip(k, n){ const on = this.f[k] === undefined;
    return '<span class="tchip' + (on ? ' on' : '') + '" onclick="MOD.zhaoshi.pick(\'' + k + '\',undefined)">全部' + (n !== undefined ? '<span class="tn">' + n + '</span>' : '') + '</span>'; },
  pick(k, v){ if(v === undefined || this.f[k] === v) delete this.f[k]; else this.f[k] = v; this.render(); },
  render(){
    const D = this.D, self = this;
    showSection('写作<em>库</em>', D.赛道 + ' · 招式卡 / 谱系 / 规律 · 原文对照', (L) => {
      const css = document.createElement('style');
      css.textContent = '.zsbar{display:flex;flex-wrap:wrap;gap:8px;padding:4px 0 10px;align-items:center}'
        + '.zsfk{font-size:11px;color:var(--dim2);margin-right:2px;letter-spacing:1px}'
        + '.zsrow{display:flex;flex-wrap:wrap;gap:6px;padding:3px 0}'
        + '.zscard{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px 18px 14px;margin:10px 0}'
        + '.zsn{font-size:12px;color:var(--gold);letter-spacing:1px;opacity:.8}'
        + '.zst{font-size:16px;color:var(--gold);letter-spacing:1px;margin:2px 0 4px}'
        + '.zsm{font-size:12px;color:var(--dim2);letter-spacing:.5px}'
        + '.zssrc{margin:9px 0 0;background:var(--card2);border-left:2px solid var(--goldborder2);padding:8px 12px}'
        + '.zsl{font-size:14px;color:var(--tx);line-height:1.9;letter-spacing:.4px}'
        + '.zsl b{font-weight:normal;color:var(--dim2);font-size:11px;margin-right:7px}'
        + '.zsann{margin-top:8px;font-size:13px;color:var(--dim);line-height:1.75;letter-spacing:.3px}'
        + '.zsann::before{content:"◈ ";color:var(--gold)}'
        + '.zsstep{display:flex;gap:9px;padding:5px 0;border-bottom:1px dashed var(--line)}'
        + '.zsno{font-size:11px;color:var(--gold);padding-top:4px;letter-spacing:1px}'
        + '.zstag{display:inline-block;font-size:11px;color:#141417;background:var(--gold);padding:1px 7px;border-radius:3px;margin-bottom:3px;letter-spacing:1px}'
        + '.zsyk{margin-top:10px;background:var(--card2);border-left:2px solid var(--gold);padding:8px 12px}'
        + '.zyk{font-size:11px;color:var(--gold);letter-spacing:2px;margin-bottom:3px}'
        + '.zsempty{padding:34px 0;text-align:center;color:var(--dim2);font-size:13px;letter-spacing:2px}';
      L.appendChild(css);

      const bar = document.createElement('div'); bar.className = 'zsbar';
      bar.innerHTML = '<span class="zsfk">赛道</span>'
        + '<span class="tchip' + (this.trk === 0 ? ' on' : '') + '" onclick="MOD.zhaoshi.swTrk(0)">' + (D.赛道 || '追妻火葬场') + '</span>'
        + '<span style="width:10px"></span><span class="zsfk">层</span>'
        + ['招式卡','谱系','规律'].map((n, i) =>
          '<span class="tchip' + (this.lyr === i ? ' on' : '') + '" onclick="MOD.zhaoshi.swLyr(' + i + ')">' + n + '</span>').join('');
      L.appendChild(bar);

      const box = document.createElement('div');
      L.appendChild(box);
      this.body(box);
    });
  },
  vals(arr, k){ const s = new Set(); arr.forEach(x => { if(x[k] != null) s.add(x[k]); }); return [...s].sort(); },
  cnt(arr, k){ const m = {}; arr.forEach(x => { if(x[k] != null) m[x[k]] = (m[x[k]] || 0) + 1; }); return m; },
  body(box){
    const D = this.D;
    if(this.lyr === 0){
      const pool = D.招式;
      const c1 = this.cnt(pool, '位'), c2 = this.cnt(pool, '大类'), c3 = this.cnt(pool, '招名'), c4 = this.cnt(pool, '场景');
      box.innerHTML = '<div class="zsrow">'
        + '<span class="zsfk">位</span>' + this.allChip('位', pool.length) + this.vals(pool,'位').map(v => this.chip('位', v, c1[v])).join('')
        + '</div><div class="zsrow">'
        + '<span class="zsfk">大类</span>' + this.allChip('大类', pool.length) + this.vals(pool,'大类').map(v => this.chip('大类', v, c2[v])).join('')
        + '</div><div class="zsrow">'
        + '<span class="zsfk">招式</span>' + this.allChip('招名') + this.vals(pool,'招名').map(v => this.chip('招名', v, c3[v])).join('')
        + '</div><div class="zsrow">'
        + '<span class="zsfk">场景</span>' + this.allChip('场景') + this.vals(pool,'场景').map(v => this.chip('场景', v, c4[v])).join('')
        + '</div>';
      const hits = pool.filter(a => ['位','大类','招名','场景'].every(k => this.f[k] === undefined || a[k] === this.f[k]));
      const fl = document.createElement('div');
      if(!hits.length) fl.innerHTML = '<div class="zsempty">此筛选组合下暂无招式卡</div>';
      hits.forEach(a => {
        const esc = s => (s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
        fl.innerHTML += '<div class="zscard"><div class="zsn">' + a.编号 + '</div>'
          + '<div class="zst">' + esc(a.招名) + '<span style="font-size:12px;color:var(--dim2)">　' + esc(a.位) + ' · ' + esc(a.大类) + ' · ' + esc(a.场景) + '</span></div>'
          + '<div class="zssrc">' + a.原文.map((t, i) => '<div class="zsl"><b>行' + a.行[i] + '</b>' + esc(t) + '</div>').join('') + '</div>'
          + '<div class="zsann">' + esc(a.标注) + '</div></div>';
      });
      box.appendChild(fl);
    } else if(this.lyr === 1){
      const pool = D.谱;
      const cS = this.cnt(pool, '阶段'), cT = this.cnt(pool, '型');
      box.innerHTML = '<div class="zsrow">'
        + '<span class="zsfk">阶段</span>' + this.allChip('阶段') + this.vals(pool,'阶段').map(v => this.chip('阶段', v, cS[v])).join('')
        + '</div><div class="zsrow">'
        + '<span class="zsfk">型</span>' + this.allChip('型') + this.vals(pool,'型').map(v => this.chip('型', v, cT[v])).join('') + '</div>';
      const hits = pool.filter(p => ['阶段','型'].every(k => this.f[k] === undefined || p[k] === this.f[k]));
      const fl = document.createElement('div');
      if(!hits.length) fl.innerHTML = '<div class="zsempty">此筛选组合下暂无谱系卡</div>';
      hits.forEach(p => {
        const esc = s => (s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
        fl.innerHTML += '<div class="zscard"><div class="zsn">谱 ' + p.谱号 + '</div>'
          + '<div class="zst">' + esc(p.谱名) + '<span style="font-size:11px;color:var(--gold);border:1px solid var(--goldborder2);padding:1px 7px;border-radius:3px;margin-left:9px">' + esc(p.胜负) + '</span><span style="font-size:12px;color:var(--dim2)">　' + esc(p.阶段) + ' · ' + esc(p.型) + '</span></div>'
          + '<div style="margin-top:8px">' + p.链.map((s, i) =>
            '<div class="zsstep"><span class="zsno">' + (i+1) + '</span><div><span class="zstag">' + esc(s.招) + '</span>'
            + '<div class="zsl"><b>行' + s.行 + '</b>' + esc(s.原文) + '</div></div></div>').join('') + '</div>'
          + '<div class="zsyk"><div class="zyk">—— 应对 · 原文</div>'
          + p.应原文.map((t, i) => '<div class="zsl"><b>行' + p.应对行[i] + '</b>' + esc(t) + '</div>').join('') + '</div>'
          + '<div class="zsann">' + esc(p.标注) + '</div>'
          + ((p.前谱 || p.后谱) ? '<div style="margin-top:8px;font-size:12px;color:var(--dim2)">前后谱：' + (p.前谱 ? '前' + p.前谱 + '　' : '') + (p.后谱 ? '后' + p.后谱 : '') + '</div>' : '')
          + '</div>';
      });
      box.appendChild(fl);
    } else {
      const pool = D.规律 || [];
      const cG = this.cnt(pool, '标签');
      box.innerHTML = '<div class="zsrow"><span class="zsfk">标签</span>'
        + this.allChip('标签') + this.vals(pool,'标签').map(v => this.chip('标签', v, cG[v])).join('') + '</div>';
      const hits = this.f['标签'] === undefined ? pool : pool.filter(g => g['标签'] === this.f['标签']);
      const fl = document.createElement('div');
      if(!hits.length) fl.innerHTML = '<div class="zsempty">暂无规律卡</div>';
      hits.forEach(g => {
        const esc = s => (s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
        fl.innerHTML += '<div class="zscard"><div class="zst">' + esc(g.名) + '<span style="font-size:11px;color:var(--gold);border:1px solid var(--goldborder2);padding:1px 7px;border-radius:3px;margin-left:9px">' + esc(g['标签']) + '</span></div>'
          + '<div class="zsann">' + esc(g.内容) + '</div>'
          + (g.验证 ? '<div style="margin-top:8px;font-size:12px;color:var(--dim2)">验证：' + esc(g.验证) + '</div>' : '') + '</div>';
      });
      box.appendChild(fl);
    }
  }
};
