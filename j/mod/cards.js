/* 拆文库模块 v2 —— 分析报告库（2026-12-08 V32拍卡退役·新体系上线）
   三级浏览：#/cards 仓库列表 → #/cards/<r> 报告列表 → #/cards/<r>/<t> 报告逐条研读
   数据：j/data/anrl/ 三级碎片——v.txt(库版本号·明文·库索引的缓存键源) + ix.enc(库索引)
        + <仓库>/<报告>.enc（一报告一enc·AES-GCM·m7b3ascb派生·报告缓存键=内容hash存于索引行）
   增量铁律：新仓库/新报告 = 新enc + 索引行（产线：shared/分析报告库产线/gen_anrl.py），
        本模块零结构改动——按索引行渲染，未来情节仓/技巧仓/新书报告自动出现。
   展示：站点原生样式逐条呈现（类别分组 · 原文对照 + 要点 + 分析） */
MOD.cards = {
  cache: {}, IX: null, IXV: null,
  esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); },
  ln(a){ if(!a || !a.length) return '';
    if(a.length === 1) return '行' + a[0];
    const out = []; for(let i = 0; i < a.length; i++){                       /* 连续行号折叠为区间 */
      if(i > 0 && a[i] === a[i-1] + 1){ if(out[out.length-1] !== '–') out.push('–'); }
      else out.push(String(a[i]));
    }
    return '行' + out.join('').replace(/–/g, '-'); },

  async route(parts){
    if(!await this.loadIx()){ this.fail('库索引拉取失败'); return; }
    const r = parts.length && /^\d+$/.test(parts[0]) ? +parts[0] : null;
    if(r == null || !this.IX.repos[r]) return this.list();
    if(parts.length < 2 || !/^\d+$/.test(parts[1])) return this.rlist(r);
    const t = +parts[1];
    if(!this.IX.repos[r].reports[t]){ toast('报告不存在'); return this.rlist(r); }
    return this.report(r, t);
  },

  async loadIx(){                                /* v.txt(明文库版本号) → 索引enc缓存键 → decJSON */
    if(this.IX && this.IXV != null) return true;
    try{
      const v = await this.fetchText('j/data/anrl/v.txt');
      if(v == null || v !== this.IXV){                                          /* 库版本号变=重拉索引 */
        this.IX = await decJSON('j/data/anrl/ix.enc?vs=' + v);
        this.IXV = v; this.cache = {};
      }
      return true;
    }catch(e){ return false; }
  },
  async fetchText(p){                            /* 明文小文件：主源no-store直拉（fetchVer同款模式） */
    const ctl = new AbortController(); const t1 = setTimeout(() => ctl.abort(), 10000);
    try{ const r = await fetch('https://hyyyk0203.github.io/story-tree/' + p + '?ts=' + Date.now(),
        {signal: ctl.signal, cache: 'no-store'});
      clearTimeout(t1); if(!r.ok) throw new Error('http' + r.status);
      return (await r.text()).trim();
    }catch(e){ clearTimeout(t1); return null; }
  },

  fail(msg){
    showSection('拆文<em>库</em>', '分析报告库 · 小仓库分级浏览', (L) => {
      L.innerHTML = '<div class="tempty">' + this.esc(msg) + '</div>'
        + '<div class="endcap serif" onclick="MOD.cards.retry()"><span>〔 重试 〕</span></div>';
    });
  },
  retry(){ this.IX = null; this.IXV = null; this.route([]); },

  list(){                                        /* —— 一级：仓库列表 —— */
    showSection('拆文<em>库</em>', '分析报告库 · ' + this.IX.repos.length + '仓在库 · 新仓库持续建设中', (L) => {
      this.IX.repos.forEach((rp, i) => {
        const n = rp.reports.length;
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dt" style="min-width:40px">仓' + String(i+1).padStart(2,'0') + '</div>'
          + '<div class="dz">' + this.esc(rp.name) + (rp.desc ? ' · ' + this.esc(rp.desc) : '') + '</div>'
          + '<div class="dz" style="flex:0;font-size:11.5px;color:var(--dim)">' + n + '报告</div><div class="go">进入 →</div>';
        d.onclick = () => go('#/cards/' + i);
        L.appendChild(d);
      });
      const tip = document.createElement('div'); tip.className = 'tempty';
      tip.textContent = '—— 情节仓 · 技巧仓 建设中，新仓库 = 新索引行自动入列 ——';
      L.appendChild(tip);
    });
  },

  rlist(r){                                      /* —— 二级：仓库内报告列表 —— */
    const rp = this.IX.repos[r];
    showSection('拆文<em>库</em> · ' + this.esc(rp.name), this.esc(rp.desc || '') + ' · ' + rp.reports.length + '份报告', (L) => {
      rp.reports.forEach((t, ti) => {
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dt" style="min-width:52px">' + this.esc(t.book || '') + '</div>'
          + '<div class="dz">' + this.esc(t.title) + '</div>'
          + '<div class="dz" style="flex:0;font-size:11.5px;color:var(--dim)">' + (t.count || 0) + '条</div><div class="go">研读 →</div>';
        d.onclick = () => go('#/cards/' + r + '/' + ti);
        L.appendChild(d);
      });
    });
  },

  async report(r, ti){                           /* —— 三级：报告逐条研读（127条·类别分组·原文对照+要点+分析）—— */
    const rp = this.IX.repos[r], t = rp.reports[ti];
    let D = this.cache[r + '/' + ti];
    if(!D){
      try{ D = await decJSON('j/data/anrl/' + t.file + '?vs=' + t.vs); this.cache[r + '/' + ti] = D; }
      catch(e){ toast('报告拉取失败，重试中'); return this.report(r, ti); }
    }
    showSection('拆文<em>库</em> · ' + this.esc(rp.name), this.esc(t.title) + ' · ' + this.esc(t.brief || ''), (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      let h = '<div class="scenehead serif"><div class="st">' + this.esc(D.title) + '</div>'
        + '<div class="sm">' + this.esc(D.brief || '') + '</div></div><div class="rule" style="margin:18px 0"></div>';

      /* —— 报告底账（人物与口径信息）—— */
      const M = D.meta || {};
      const mkeys = ['女主', '主要人物', '题材', '行号体系', '来源', '核对方法'];
      h += '<div class="lvl"><div class="lt2">报告底账</div>';
      mkeys.forEach((k) => { if(M[k]) h += '<div class="kv"><div class="kk">' + this.esc(k) + '</div><div class="vv">' + this.esc(M[k]) + '</div></div>'; });
      Object.keys(M).forEach((k) => { if(mkeys.indexOf(k) < 0) h += '<div class="kv"><div class="kk">' + this.esc(k) + '</div><div class="vv">' + this.esc(M[k]) + '</div></div>'; });
      h += '</div>';

      /* —— 逐条研读：按类别分组（原文对照 ▸要点 ◆分析）—— */
      (D.cats || []).forEach((c) => {
        const its = D.items.filter((x) => x['类别'] === c.name);
        h += '<div class="og-title serif" style="margin-top:34px">' + this.esc(c.name)
          + ' <span style="letter-spacing:1px;font-size:11px">' + its.length + '条</span></div>';
        its.forEach((it) => {
          h += '<div class="og-row"><div class="og-meta"><span class="og-no serif">' + this.esc(it['编号']) + '</span>'
            + (it['细分'] ? '<span class="og-type">' + this.esc(it['细分']) + '</span>' : '')
            + (it['行号'] ? '<span class="og-type">' + this.esc(this.ln(it['行号'])) + '</span>' : '')
            + '</div>';
          (it['原文'] || []).forEach((tx) => { h += '<div class="og-text serif">' + this.esc(tx) + '</div>'; });
          if(it['要点']) h += '<div class="og-la">▸ ' + this.esc(it['要点']) + '</div>';
          if(it['分析']) h += '<div class="og-ta">◆ ' + this.esc(it['分析']) + '</div>';
          h += '</div>';
        });
      });

      /* —— 附录：分章覆盖 —— */
      if(D.chapters && D.chapters.length){
        h += '<div class="lvl" style="margin-top:30px"><div class="lt2">分章覆盖</div>';
        D.chapters.forEach((ch) => {
          h += '<div class="kv"><div class="kk">' + this.esc(ch['章节']) + '</div><div class="vv">'
            + this.esc(ch['行区间']) + ' · ' + (ch['条目数'] || 0) + '条 · 命中' + (ch['命中行数'] || 0) + '/' + (ch['区间行数'] || 0) + '行</div></div>';
        });
        h += '</div>';
      }

      h += '<div class="endcap serif" style="display:flex;gap:34px;justify-content:center">'
        + (ti > 0 ? '<span onclick="go(\'#/cards/' + r + '/' + (ti-1) + '\')">〔 上一份 〕</span>' : '')
        + '<span onclick="go(\'#/cards/' + r + '\')">〔 报告列表 〕</span>'
        + (ti < rp.reports.length - 1 ? '<span onclick="go(\'#/cards/' + r + '/' + (ti+1) + '\')">〔 下一份 〕</span>' : '')
        + '</div>';
      V.innerHTML = h;
    });
  }
};
