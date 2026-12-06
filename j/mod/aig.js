/* 爱意拆卡库模块 v1（12-07 ·需求#003整本拆卡上站）
   数据：j/data/aig/01.enc（爱意离港·214卡·AES-GCM·m7b3ascb派生·一册一enc——后续爱意系列他书=同目录02-07.enc增量）
   形态照定稿样：一选项一卡·两态折叠/展开·4主+1辅筛选层（卡型→招式(⇄调度层)→句式→段(书·行段)＋场景辅）·类在书前·⇄调度跳分类筛选视图·屏上零数字（档位=数据层字段） */
MOD.aig = {
  f: {}, open: {}, D: null,
  async route(parts, IX){ this.f = {}; this.open = {}; await this.load(); this.render(); },
  async load(){ this.D = await decJSON('j/data/aig/01.enc?vs1'); },

  esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); },
  seg(c){ const a = c.行段 && c.行段[0]; if(a == null) return null; return a <= 124 ? '批1·行1-124' : a <= 269 ? '批2·行125-269' : a <= 410 ? '批3·行270-410' : '批4·行411-552'; },
  js(c){ if(c.骨架句式) return c.骨架句式.split(/[（「]/)[0];
         const m = /句式:([^ ·]+)/.exec(c.分类标签 || ''); return m ? m[1] : null; },
  ln(c){ const a = c.行段; if(!a) return '—'; return a[0] === a[1] ? '行' + a[0] : '行' + a[0] + '-' + a[1]; },

  pick(k, v){ if(v === null){ delete this.f[k]; } else if(this.f[k] === v){ delete this.f[k]; } else { this.f[k] = v; } this.render(); },
  jump(z){ this.f = {招式: z}; this.render(); },                      /* ⇄调度出口②：跳招式分类筛选视图 */
  jumpType(t){ this.f = {卡型: t}; this.render(); },                   /* 出口①：跳卡型筛选视图 */
  toggle(id){ this.open[id] = !this.open[id]; this.render(); },

  hits(){ const D = this.D, self = this;
    return D.cards.filter(c => {
      if(self.f.卡型 && c.卡型 !== self.f.卡型) return false;
      if(self.f.招式 && c.招式 !== self.f.招式) return false;
      const js = self.js(c); if(self.f.句式 && js !== self.f.句式) return false;
      if(self.f.段 && self.seg(c) !== self.f.段) return false;
      if(self.f.场景 && c.场景 !== self.f.场景) return false;
      return true; }); },

  chip(k, v, n){ const on = this.f[k] === v;
    return '<span class="tchip' + (on ? ' on' : '') + '" onclick="MOD.aig.pick(\'' + k + '\',\'' + this.esc(v) + '\')">' + this.esc(v) + (n != null ? '<i class="tn">' + n + '</i>' : '') + '</span>'; },
  allChip(k, total){ const on = !(k in this.f);
    return '<span class="tchip' + (on ? ' on' : '') + '" onclick="MOD.aig.pick(\'' + k + '\',null)">全部<i class="tn">' + total + '</i></span>'; },

  render(){
    const D = this.D, self = this;
    showSection('爱意拆<em>卡库</em>', '爱意离港 · 整本553行 · 214卡 · 一选项一卡 · 原文零手抄', (L) => {
      const css = document.createElement('style');
      css.textContent =
         '.agbar{display:flex;flex-wrap:wrap;gap:8px;padding:2px 0 8px;align-items:center}'
        + '.agfk{font-size:11px;color:var(--dim2);margin-right:2px;letter-spacing:1px}'
        + '.agrow{display:flex;flex-wrap:wrap;gap:6px;padding:3px 0;align-items:center}'
        + '.agsepline{border-top:1px dashed var(--line);margin:7px 0}'
        + '.agcard{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:13px 16px 11px;margin:10px 0}'
        + '.agcard.open{background:var(--cardh);border-color:var(--goldborder2)}'
        + '.agtags{display:flex;flex-wrap:wrap;gap:5px;align-items:center;font-size:11px;color:var(--dim2)}'
        + '.agno{font-size:11px;color:var(--gold);letter-spacing:1px;opacity:.85}'
        + '.agchip{font-size:11px;color:var(--dim2);border:1px solid var(--line);border-radius:3px;padding:1px 6px}'
        + '.agq{font-size:11px;color:var(--gold);border:1px solid var(--goldborder2);border-radius:3px;padding:1px 6px;cursor:pointer}'
        + '.agsc{font-size:11px;color:#141417;background:var(--gold);border-radius:3px;padding:1px 7px;letter-spacing:1px}'
        + '.agstep{font-size:11px;color:var(--gold);opacity:.9}'
        + '.agtitle{font-size:16px;color:var(--gold);letter-spacing:1px;margin:7px 0 3px;line-height:1.5}'
        + '.agstar{font-size:11px;color:#141417;background:var(--gold);padding:1px 7px;border-radius:3px;margin-left:9px;letter-spacing:1px}'
        + '.aglock{font-size:11px;color:var(--paper);background:#6d6353;padding:1px 7px;border-radius:3px;margin-left:9px;letter-spacing:1px}'
        + '.agprev{font-size:14px;color:var(--tx);line-height:1.85;letter-spacing:.4px;margin-top:5px}'
        + '.agprev b{font-weight:normal;color:var(--dim2);font-size:11px;margin-right:8px}'
        + '.agfold{font-size:11px;color:var(--dim2);letter-spacing:1px;margin-top:7px;cursor:pointer}'
        + '.agx{margin-top:9px;border-top:1px dashed var(--line);padding-top:9px}'
        + '.agdl{font-size:12px;color:var(--dim);line-height:1.9;letter-spacing:.3px}'
        + '.agdl b{font-weight:normal;color:var(--gold);font-size:11px;letter-spacing:1px;margin-right:6px}'
        + '.agsrc{margin-top:9px;background:var(--card2);border-left:2px solid var(--goldborder2);padding:8px 12px}'
        + '.agsrcl{font-size:14px;color:var(--tx);line-height:1.9;letter-spacing:.4px}'
        + '.agsrcl b{font-weight:normal;color:var(--dim2);font-size:11px;margin-right:7px}'
        + '.agann{margin-top:8px;font-size:13px;color:var(--dim);line-height:1.75;letter-spacing:.3px}'
        + '.agann::before{content:"◈ ";color:var(--gold)}'
        + '.agsib{margin-top:8px;font-size:12px;color:var(--dim2);line-height:1.8}'
        + '.agsib::before{content:"└ ";color:var(--gold)}'
        + '.agdispatch{margin-top:8px;font-size:12px;color:var(--gold);line-height:1.8;border-left:2px solid var(--gold);padding:4px 10px;background:var(--card2)}'
        + '.agempty{padding:34px 0;text-align:center;color:var(--dim2);font-size:13px;letter-spacing:2px}'
        + '.agcnt{font-size:12px;color:var(--dim2);padding:4px 0 10px;letter-spacing:.5px}';
      L.appendChild(css);

      /* —— 4主+1辅筛选层（卡型→招式⇄→句式→段(书·行段)＋场景辅）—— */
      const cnt = (k) => { const m = {}; D.cards.forEach(c => { const v = k === '句式' ? self.js(c) : k === '段' ? self.seg(c) : c[k]; if(v != null) m[v] = (m[v] || 0) + 1; }); return m; };
      const c卡 = cnt('卡型'), c招 = cnt('招式'), c句 = cnt('句式'), c段 = cnt('段'), c场 = cnt('场景');
      const bar = document.createElement('div'); bar.className = 'agbar';
      let bh = '<div class="agrow"><span class="agfk">卡型</span>' + this.allChip('卡型', D.cards.length)
        + Object.keys(c卡).sort((x,y) => c卡[y] - c卡[x]).map(v => this.chip('卡型', v, c卡[v])).join('') + '</div>'
        + '<div class="agrow"><span class="agfk">招式<↻⇄></span>' + this.allChip('招式', D.cards.length)
        + Object.keys(c招).filter(v => c招[v] >= 2).sort((x,y) => c招[y] - c招[x]).map(v => this.chip('招式', v, c招[v])).join('')
        + '<span class="agchip" style="cursor:default">⇄单卡式不入行——点卡上↻招式⇄直达同招列表</span></div>'
        + '<div class="agrow"><span class="agfk">句式</span>' + this.allChip('句式', D.cards.length)
        + Object.keys(c句).sort((x,y) => c句[y] - c句[x]).map(v => this.chip('句式', v, c句[v])).join('') + '</div>'
        + '<div class="agrow"><span class="agfk">段·书行</span>' + this.allChip('段', D.cards.length)
        + ['批1·行1-124','批2·行125-269','批3·行270-410','批4·行411-552'].map(v => this.chip('段', v, c段[v] || 0)).join('') + '</div>'
        + '<div class="agrow"><span class="agfk">辅·场景</span>' + this.allChip('场景', D.cards.length)
        + Object.keys(c场).sort((x,y) => c场[y] - c场[x]).map(v => this.chip('场景', v, c场[v])).join('') + '</div>'
        + '<div class="agsepline"></div>';
      bar.innerHTML = bh;
      L.appendChild(bar);

      const hits = this.hits();
      const fl = document.createElement('div');
      const active = Object.keys(this.f).map(k => k + '=' + this.f[k]).join(' · ') || '未筛（全部214卡）';
      fl.innerHTML = '<div class="agcnt">命中 ' + hits.length + ' 张卡 ｜ ' + this.esc(active) + '</div>';
      if(!hits.length){
        fl.innerHTML += '<div class="agempty">此筛选组合下暂无卡</div>';
      } else {
        hits.forEach(c => { fl.innerHTML += this.cardHTML(c); });
      }
      L.appendChild(fl);
    });
  },

  cardHTML(c){
    const id = c.卡编号, on = !!this.open[id];
    const head = '<div class="agtags"><span class="agno">' + this.esc(c.no) + '</span>'
      + '<span class="agchip" style="cursor:pointer" onclick="MOD.aig.jumpType(\'' + this.esc(c.卡型) + '\')">' + this.esc(c.卡型) + '</span>'
      + (c.步 || c.部位 ? '<span class="agstep">' + this.esc(c.步 || c.部位) + '</span>' : '')
      + (c.招式 ? '<span class="agq" onclick="MOD.aig.jump(\'' + this.esc(c.招式) + '\')">↻' + this.esc(c.招式) + '⇄</span>' : '')
      + '<span class="agchip">爱意离港·' + this.esc(this.ln(c)) + '</span>'
      + (c.场景 ? '<span class="agchip">' + this.esc(c.场景) + '</span>' : '')
      + (c.收编自 ? '<span class="agsc">定稿样收编</span>' : '') + '</div>';
    const star = c.原作选择 ? '<span class="agstar">★原作选它</span>' : '';
    const lock = (c.状态 && String(c.状态).indexOf('配平拦截') >= 0) ? '<span class="aglock">配平拦截·本轮不出现</span>' : '';
    const title = '<div class="agtitle">' + this.esc(c.牌类 || c.类型 || c.骨架句 || c.性质 || '') + star + lock + '</div>';
    const prev = c.整个原文 && c.整个原文.length
      ? '<div class="agprev"><b>[' + c.整个原文[0].行 + ']</b>' + this.esc(c.整个原文[0].文) + (c.整个原文.length > 1 ? '</div><div class="agfold" onclick="MOD.aig.toggle(\'' + id + '\')">▸ 展开看全 ' + c.整个原文.length + ' 行原文＋槽位/档位/适用效果' + (on ? '（当前已展开）' : '') + '</div>' : '</div>')
      : '<div class="agfold" onclick="MOD.aig.toggle(\'' + id + '\')">▸ 展开看规则判据</div>';
    if(!on){ return '<div class="agcard">' + head + title + prev + '</div>'; }
    /* —— 展开态：数据层全量 —— */
    const dl = [];
    if(c.决策点) dl.push(['决策点', c.决策点]);
    if(c.函数签名) dl.push(['函数签名', c.函数签名]);
    if(c.槽位) dl.push(['槽位', Object.keys(c.槽位).map(k => k + ':' + c.槽位[k]).join(' · ')]);
    if(c.档位) dl.push(['档位', c.档位]);
    if(c.骨架句式) dl.push(['骨架句式', c.骨架句式]);
    if(c.拦截条件) dl.push(['拦截条件', c.拦截条件]);
    if(c.状态) dl.push(['状态', c.状态]);
    if(c.来源行) dl.push(['来源行', c.来源行]);
    if(c.填空模板) dl.push(['填空模板', c.填空模板]);
    let x = '<div class="agx">';
    dl.forEach(p => { x += '<div class="agdl"><b>' + this.esc(p[0]) + '</b>' + this.esc(p[1]) + '</div>'; });
    if(c.双书证) x += '<div class="agdl"><b>双书证</b>本书：' + this.esc(c.双书证.本书) + ' ｜ 他书：' + this.esc(c.双书证.他书) + '</div>';
    if(c.渲染对照) x += '<div class="agdl"><b>渲染对照·参数集1</b>' + this.esc(c.渲染对照.参数集1_成句) + '（' + this.esc(c.渲染对照.参数集1_校验) + '）</div>'
      + '<div class="agdl"><b>渲染对照·参数集2</b>' + this.esc(c.渲染对照.参数集2_成句) + '（' + this.esc(c.渲染对照.参数集2_跨书检索) + '）</div>';
    if(c.整个原文 && c.整个原文.length){
      x += '<div class="agsrc">' + c.整个原文.map(t => '<div class="agsrcl"><b>[' + t.行 + ']</b>' + this.esc(t.文) + '</div>').join('') + '</div>';
    }
    if(c.五档){
      x += '<div class="agsrc">' + c.五档.map(p => '<div class="agsrcl"><b>' + this.esc(p.档) + '</b>' + this.esc(p.判据) + (p.实例索引 ? '　—　' + this.esc(p.实例索引) : '') + (p.四形态 ? '<br><span style="color:var(--dim2);font-size:12px">' + this.esc(p.四形态) + '</span>' : '') + '</div>').join('') + '</div>';
    }
    if(c.记账规则) x += '<div class="agsrc">' + c.记账规则.map(r => '<div class="agsrcl">' + this.esc(r) + '</div>').join('') + '</div>';
    if(c.实例卡索引) x += '<div class="agdl"><b>实例卡索引</b>' + this.esc(c.实例卡索引) + '</div>';
    if(c.本点其余选项) x += '<div class="agsib">本点其余选项：' + c.本点其余选项.map(s => this.esc(s)).join('　｜　') + '</div>';
    if(c.跨书同骨皮) x += '<div class="agsib">跨书同骨皮：' + this.esc(c.跨书同骨皮) + '</div>';
    if(c.配套贴纸) x += '<div class="agsib">配套贴纸：' + this.esc(c.配套贴纸) + '</div>';
    if(c.同族) x += '<div class="agsib">同族贴纸：' + this.esc(c.同族) + '</div>';
    if(c.管什么) x += '<div class="agann">' + this.esc(c.管什么) + '</div>';
    if(c['调度⇄']) x += '<div class="agdispatch">' + this.esc(c['调度⇄']) + (c.招式 ? '　<span style="cursor:pointer;border-bottom:1px dashed" onclick="MOD.aig.jump(\'' + this.esc(c.招式) + '\')">↻' + this.esc(c.招式) + '⇄ 去分类</span>' : '') + '</div>';
    x += '<div class="agfold" onclick="MOD.aig.toggle(\'' + id + '\')">▾ 收起</div></div>';
    return '<div class="agcard open">' + head + title + prev + x + '</div>';
  }
};
