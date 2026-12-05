/* wt.js 写作区（12-06 01:15 v2双壳版）
   双壳兼容：v2.html（三参showSection·route(parts,IX)·无_vq）+ vault.html（两参showSection·route(sub)）
   碎片化：数据一库一文件（j/data/wt/{lib}_YQ2.enc·一本一文件·更新=新册文件不改旧册字节） */
window.MOD = window.MOD || {};
window.WTD = {};
const WT_LIBS = [
  ['mat', '素材库', '8框素材卡 · 日期/事件/物件/话术/状态/场景/关系/身份——去人名去无意义皆是素材'],
  ['loop', '预期循环库', '新边界循环卡90张 · 错认×事实对抗本体 + 功能位/对抗方式双标签 + 配件层 + 原文全量'],
  ['story', '故事模型', '链路9种 · 功能位序列走向 · 一段一链（尽失单本实测）'],
  ['intro', '导语分析', '导语单独研究 · 伤害堆三连+决断拍'],
  ['big', '大故事模型', '链路上升功能位→整本大循环 · 顶格→恢复→维持→对抗→加注→清算→自我→终审→收卷 + 锚链']
];
const WT_MAP = {mat:'mat_YQ2', loop:'loop_YQ2', story:'story_YQ2', intro:'intro_YQ2', big:'big_YQ2'};

/* wt样式自足注入（12-06 02:10修'卡是裸字符没格子'根因）：宿主v2的.card系CSS限定#cards容器罩不住#listview，vault缺tchip系——模块自带全套，两宿主统一 */
(function(){
  if(document.getElementById('wtstyle')) return;
  const st = document.createElement('style'); st.id = 'wtstyle';
  st.textContent = [
    '#listview .card{position:relative;background:var(--card,rgba(232,220,194,.045));border:1px solid var(--line,rgba(201,169,97,.18));border-radius:10px;padding:20px 18px;margin-bottom:14px;cursor:pointer;transition:background .2s}',
    '#listview .card:active{background:var(--cardh,rgba(232,220,194,.085))}',
    '#listview .card .no{position:absolute;right:16px;top:12px;font-size:12px;color:var(--tx3,#6d6353);letter-spacing:2px}',
    '#listview .card .t{font-size:18px;letter-spacing:3px;color:var(--paper,#e8dcc2)}',
    '#listview .card .t em{font-style:normal;color:var(--gold,#c9a961)}',
    '#listview .card .t .badge{font-size:11px;color:var(--gold2,#b08d57);margin-left:10px;letter-spacing:1px}',
    '#listview .card .d{font-size:12.5px;color:var(--dim,#9a8f78);margin-top:9px;line-height:1.7}',
    '#listview .card .arrow{font-size:13px;color:var(--gold2,#b08d57);margin-top:11px}',
    '.tlayer{display:flex;gap:12px;padding:9px 0;border-bottom:1px dashed var(--line,rgba(201,169,97,.18))}',
    '.tll{flex:none;font-size:12px;color:var(--gold,#c9a961);letter-spacing:2px;min-width:56px;padding-top:5px}',
    '.tchips{display:flex;flex-wrap:wrap;gap:6px;flex:1}',
    '.tchip{font-size:12px;letter-spacing:1px;padding:3px 11px;border:1px solid var(--goldborder2,rgba(201,169,97,.2));border-radius:13px;cursor:pointer;color:var(--dim,#9a8f78);user-select:none;background:transparent}',
    '.tchip.on{background:var(--gold,#c9a961);color:#141417;border-color:var(--gold,#c9a961)}'
  ].join('\n');
  document.head.appendChild(st);
})();

const WT_HEAD = {write:'', wt:'', w:'', mat:'mat', wmat:'mat', loop:'loop', wloop:'loop', story:'story', wstory:'story', intro:'intro', wintro:'intro', big:'big', wbig:'big'};
async function wtData(lib){
  if(window.WTD[lib]) return window.WTD[lib];
  try{ const wv = await fetch('j/wtver.txt', {cache:'no-store'}).then(r => r.text()).then(t => (t.match(/(\d+\.\d+)/) || ['v0'])[0]).catch(() => 'v0');
    window.WTD[lib] = await decJSON('j/data/wt/' + WT_MAP[lib] + '.enc?v=' + wv); }   // 12-06 04:35根治：缓存键挂wtver.txt独立版本（wt数据更新必升wtver=键必换新数据必拉——主VER拉取失败落v0致旧数据永驻的根因拔除）
  catch(e){ delete window.WTD[lib]; }        // 12-06 01:55修毒缓存：失败不存null（旧版null一缓存=永远'数据缓存中'只有字没框——用户01:48报障根因），删键下次进自动重拉
  return window.WTD[lib];
}
function wtRetry(lib, t){                    // 数据未到页：给手动重试按钮（点击即重拉+重渲染）
  wtSec(t, '数据未载入', () => {
    const L = $('#listview');
    L.innerHTML = '<div style="padding:24px;text-align:center">'
      + '<div style="color:var(--gold2);font-size:14px;margin-bottom:14px">数据未载入——点击下方按钮重试</div>'
      + '<button style="background:#c9a961;color:#1a1108;border:none;border-radius:6px;padding:10px 26px;font-size:14px;font-weight:600;cursor:pointer">点此重试</button></div>';
    const b = L.querySelector('button');
    b.onclick = () => { b.disabled = true; b.textContent = '拉取中…'; window.MOD.wt[lib](); };
  });
}
function wtSec(t, s, f){                       // 双壳showSection适配（v2三参/vault两参）
  if(typeof showSection === 'function' && showSection.length === 3){ showSection(t, s, f); }
  else{ showSection(t, () => { $('#sec-title').innerHTML = t; $('#sec-sub').textContent = s || ''; f(); }); }
}
window.MOD.wt = {
  route: async (p) => {
    window.__wtKick = location.hash || '';          // 12-06 01:50修闪：记已渲染hash——自踢判重用（见文件末wtAutoKick）
    let head = p;
    if(Array.isArray(p)) head = p[0] || '';      // v2: parts.slice(1)
    head = String(head || '');
    const lib = WT_HEAD[head];
    if(lib === undefined){ window.MOD.wt.home(); return; }
    if(!lib){ window.MOD.wt.home(); return; }
    if(lib === 'mat'){ await window.MOD.wt.mat(); return; }      // 12-06 02:05修闪真凶：全改await——旧版fire&forget不等渲染就返回，v2路由先回位scroll、渲染完又scrollTo(0,0)双重跳=用户报'点进去画面闪烁'
    if(lib === 'loop'){ await window.MOD.wt.loop(); return; }
    if(lib === 'story'){ await window.MOD.wt.story(); return; }
    if(lib === 'intro'){ await window.MOD.wt.intro(); return; }
    if(lib === 'big'){ await window.MOD.wt.big(); return; }
    window.MOD.wt.home();
  },
  home: () => {
    wtSec('写作<em>区</em>', '五入口 · 先跑一本（爱意尽失）· 分类+卡流', () => {
      const L = $('#listview'); L.innerHTML = '';
      WT_LIBS.forEach(c => {
        const d = document.createElement('div'); d.className = 'card serif';
        d.innerHTML = '<div class="no">' + c[0] + '</div><div class="t">' + c[1] + '<span class="badge">' + (c[0]==='loop'?'90卡':c[0]==='mat'?'8框':c[0]==='story'?'9链':c[0]==='big'?'9位大循环':'导语') + '</span></div>'
          + '<div class="d">' + c[2] + '</div><div class="arrow">进入 →</div>';
        d.onclick = () => go('#/wt/' + c[0]);
        L.appendChild(d);
      });
    });
  },
  mat: async () => {                       // V4：一类小分类一张卡·胶囊列同类·点胶囊出原文（12-06 03:30重跑）
    const d = await wtData('mat'); if(!d){ wtRetry('mat', '素材<em>库</em>'); return; }
    wtSec('素材<em>库</em>', d.book + ' · 小分类一卡 · 点胶囊出原文', () => {
      const L = $('#listview'); L.innerHTML = '';
      const FR = document.createDocumentFragment();
      d.cats.forEach(cat => {
        const box = document.createElement('details'); box.className = 'wmat';
        box.style.cssText = 'background:rgba(232,220,194,.05);border:1px solid rgba(201,169,97,.18);border-left:3px solid #c9a961;border-radius:6px;padding:12px 14px;margin-bottom:12px';
        let h = '<summary style="cursor:pointer;font-size:15px;color:#c9a961;font-weight:600">' + cat.cat
          + '<span style="font-size:11px;color:#9a8f78;margin-left:8px">' + cat.items.length + '件</span></summary>'
          + '<div style="font-size:11px;color:#9a8f78;margin:6px 0 10px">标准：' + cat.std + '</div>';
        h += '<div style="display:flex;flex-wrap:wrap;gap:6px">';
        cat.items.forEach(it => {
          h += '<span class="tchip mchip" data-src="' + (it.src||'').replace(/"/g,'') + '" data-card="' + it.card + '" style="cursor:pointer">' + it.v + '</span>';
        });
        h += '</div><div class="msrc" style="display:none;font-size:11.5px;color:#e8dcc2;background:rgba(232,220,194,.04);border-left:2px solid #c58fb0;border-radius:3px;padding:8px 10px;margin-top:10px"></div>';
        box.innerHTML = h;
        box.querySelectorAll('.mchip').forEach(ch => {
          ch.onclick = (ev) => { ev.stopPropagation();
            const src = box.querySelector('.msrc');
            box.querySelectorAll('.mchip').forEach(x => x.classList.remove('on'));
            if(src.style.display === 'block' && src.dataset.cur === ch.dataset.src){ src.style.display = 'none'; return; }
            ch.classList.add('on');
            src.style.display = 'block'; src.dataset.cur = ch.dataset.src;
            src.innerHTML = '<b style="color:#c9a961">卡' + ch.dataset.card + ' 原文：</b>' + (ch.dataset.src || '（源数据未带原文——下轮补）');
          };
        });
        FR.appendChild(box);
      });
      L.appendChild(FR);
    });
  },
  loop: async () => {                      // 05:10改版：折叠态直显三卡（无summary收起）+调度抽屉（同对抗模式卡·再点收起·无则提示无）
    const d = await wtData('loop'); if(!d){ wtRetry('loop', '预期循环<em>库</em>'); return; }
    wtSec('预期循环<em>库</em>', d.book + ' · 纯原文真跑 · ' + d.cards.length + '卡', () => {
      const L = $('#listview'); L.innerHTML = '';
      const fS = {e:null, iat:null, sk:null};
      const uniq = a => a.filter((v,i,x) => x.indexOf(v) === i);
      const mkLayer = (label, opts, cb) => {
        const lay = document.createElement('div'); lay.className = 'tlayer';
        lay.innerHTML = '<div class="tll">' + label + '</div><div class="tchips"></div>';
        const bx = lay.querySelector('.tchips');
        ['全部'].concat(opts).forEach(t => {
          const c = document.createElement('span'); c.className = 'tchip'; c.textContent = t;
          if(t === '全部') c.classList.add('on');
          c.onclick = () => { bx.querySelectorAll('.tchip').forEach(x => x.classList.remove('on')); c.classList.add('on'); cb(t === '全部' ? null : t); };
          bx.appendChild(c);
        });
        return lay;
      };
      const bar = document.createElement('div'); bar.style.marginBottom = '14px';
      bar.appendChild(mkLayer('段', uniq(d.cards.map(c => c.e)), v => { fS.e = v; render(); }));
      bar.appendChild(mkLayer('信息位类型', uniq(d.cards.map(c => c.ia.a[0]).concat(d.cards.map(c => c.ia.b[0]))), v => { fS.iat = v; render(); }));
      bar.appendChild(mkLayer('技巧模型', uniq(d.cards.map(c => c.skill)), v => { fS.sk = v; render(); }));
      L.appendChild(bar);
      const cnt = document.createElement('div'); cnt.style.cssText = 'font-size:11px;color:#9a8f78;margin-bottom:10px'; L.appendChild(cnt);
      const drawer = document.createElement('div');
      drawer.style.cssText = 'display:none;position:fixed;left:0;right:0;bottom:0;max-height:60vh;overflow:auto;background:#15130f;border-top:2px solid #c9a961;padding:14px 16px 20px;z-index:60;box-shadow:0 -8px 30px rgba(0,0,0,.5)';
      drawer.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span id="dw-title" style="color:#c9a961;font-weight:600;font-size:13px"></span><span id="dw-close" style="cursor:pointer;color:#9a8f78;font-size:12px;border:1px solid rgba(201,169,97,.3);border-radius:12px;padding:2px 10px">收起 ×</span></div><div id="dw-body"></div>';
      document.body.appendChild(drawer);
      drawer.querySelector('#dw-close').onclick = () => { drawer.style.display = 'none'; };
      const openDrawer = (title, cards) => {
        const body = drawer.querySelector('#dw-body');
        drawer.querySelector('#dw-title').textContent = title;
        if(!cards.length){ body.innerHTML = '<div style="color:#9a8f78;font-size:12px;padding:8px 0">没有同型卡</div>'; }
        else {
          body.innerHTML = cards.map(c => '<div style="background:rgba(232,220,194,.05);border-left:2px solid #c9a961;border-radius:3px;padding:8px 10px;margin-bottom:6px"><span style="color:#b08d57;font-weight:600">卡' + c.n + '</span> <span style="color:#e8dcc2">' + c.t + '</span> <span style="color:#9a8f78;font-size:11px">' + c.e + '</span><div style="font-size:11.5px;color:#e8dcc2;margin-top:4px;white-space:pre-wrap">' + c.exp.slice(0, 120) + (c.exp.length > 120 ? '…' : '') + '</div><div style="font-size:11px;color:#7fb8c9;margin-top:3px">' + c.ia.a[0] + '×' + c.ia.b[0] + ' · ' + c.skill + '</div></div>').join('');
        }
        drawer.style.display = 'block';
        drawer.onclick = () => { if(event.target === drawer){ drawer.style.display = 'none'; } };
      };
      const render = () => {
        L.querySelectorAll('.wloop').forEach(e => e.remove());
        const FR = document.createDocumentFragment();
        const sel = d.cards.filter(c => (!fS.e || c.e === fS.e) && (!fS.iat || c.ia.a[0] === fS.iat || c.ia.b[0] === fS.iat) && (!fS.sk || c.skill === fS.sk));
        cnt.innerHTML = '筛选出 <b style="color:#c9a961">' + sel.length + '</b> / ' + d.cards.length + ' 卡 · 源=纯原文';
        sel.forEach(c => {
          const box = document.createElement('div'); box.className = 'wloop';
          box.style.cssText = 'background:rgba(232,220,194,.05);border:1px solid rgba(201,169,97,.18);border-left:3px solid #c9a961;border-radius:6px;padding:12px 14px;margin-bottom:12px';
          let h = '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;margin-bottom:9px"><span style="color:#b08d57;font-size:16px;font-weight:600">' + String(c.n).padStart(3, '0') + '</span><span style="font-size:14px;color:#e8dcc2;font-weight:600">' + c.t + '</span><span class="tchip">' + c.e + '</span><span style="font-size:11px;color:#c9a961">' + c.skill + '</span></div>';
          h += '<div style="display:flex;gap:8px;flex-wrap:wrap">';
          h += '<div style="flex:1;min-width:210px;background:rgba(232,220,194,.04);border-left:2px solid #c9a961;border-radius:3px;padding:8px 10px"><div style="font-size:11px;color:#c9a961"><b>预期原文</b></div><div style="font-size:12px;color:#e8dcc2;line-height:1.7;margin-top:4px;white-space:pre-wrap">' + c.exp + '</div></div>';
          h += '<div style="flex:1;min-width:210px;background:rgba(232,220,194,.04);border-left:2px solid #7fb8c9;border-radius:3px;padding:8px 10px;position:relative"><div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:11px;color:#7fb8c9"><b>信息位对抗</b></span><span class="dw-btn" style="font-size:10.5px;border:1px solid rgba(0,183,255,.45);border-radius:10px;padding:1px 9px;color:#7fb8c9;cursor:pointer;white-space:nowrap">调度⇄</span></div><div style="font-size:12px;color:#e8dcc2;margin-top:4px">' + c.ia.a[0] + '：' + c.ia.a[1] + '<br>' + c.ia.b[0] + '：' + c.ia.b[1] + '</div></div>';
          h += '<div style="flex:1;min-width:210px;background:rgba(232,220,194,.04);border-left:2px solid #e06c9f;border-radius:3px;padding:8px 10px"><div style="font-size:11px;color:#e06c9f"><b>循环技巧</b></div><div style="font-size:12.5px;color:#c9a961;margin-top:4px;font-weight:600">' + c.skill + '</div><div style="font-size:11.5px;color:#e8dcc2;margin-top:3px">' + (c.skillx||'') + '</div><div style="font-size:11px;color:#9a8f78;margin-top:4px">收效：' + c.res + '</div></div>';
          h += '</div>';
          h += '<details style="margin-top:8px"><summary style="cursor:pointer;font-size:11px;color:#6d6353;letter-spacing:2px">▼ 展开看（锚点/前置/切入/全量原文）</summary><div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">';
          if(c.anchor) h += '<div style="flex:2;min-width:210px;background:rgba(232,220,194,.04);border-left:2px solid #d4a017;border-radius:3px;padding:8px 10px"><div style="font-size:11px;color:#d4a017"><b>锚点句</b></div><div style="font-size:12px;color:#e8dcc2;margin-top:3px">' + c.anchor + '</div></div>';
          if(c.pre) h += '<div style="flex:1;min-width:160px;background:rgba(232,220,194,.04);border-left:2px solid #c58fb0;border-radius:3px;padding:8px 10px"><div style="font-size:11px;color:#c58fb0"><b>前置位</b></div><div style="font-size:12px;color:#e8dcc2;margin-top:3px">' + c.pre + '</div></div>';
          if(c.pre && c.pre_cut) h += '<div style="flex:1;min-width:160px;background:rgba(232,220,194,.04);border-left:2px solid #c58fb0;border-radius:3px;padding:8px 10px"><div style="font-size:11px;color:#c58fb0"><b>前置位切入</b></div><div style="font-size:12px;color:#e8dcc2;margin-top:3px">' + c.pre_cut + '</div></div>';
          h += '<div style="flex:1;min-width:160px;background:rgba(232,220,194,.04);border-left:2px solid #e06c9f;border-radius:3px;padding:8px 10px"><div style="font-size:11px;color:#e06c9f"><b>预期切入</b></div><div style="font-size:12px;color:#e8dcc2;margin-top:3px">' + c.cut + '</div></div>';
          h += '</div><div style="margin-top:8px;background:rgba(232,220,194,.04);border-left:2px solid #6d6353;border-radius:3px;padding:8px 10px"><div style="font-size:11px;color:#9a8f78"><b>全量原文（本卡区间·零省略）</b></div><div style="font-size:12px;color:#e8dcc2;margin-top:3px;line-height:1.7;white-space:pre-wrap">' + c.exp + '</div></div></details>';
          box.innerHTML = h;
          const db = box.querySelector('.dw-btn');
          if(db) db.onclick = (ev) => { ev.stopPropagation();
            const same = d.cards.filter(x => x.n !== c.n && x.ia.a[0] === c.ia.a[0] && x.ia.b[0] === c.ia.b[0]);
            openDrawer('同对抗模式：' + c.ia.a[0] + '×' + c.ia.b[0], same); };
          FR.appendChild(box);
        });
        L.appendChild(FR);
      };
      render();
    });
  },
  story: async () => {
    const d = await wtData('story'); if(!d){ wtRetry('story', '故事<em>模型</em>'); return; }
    wtSec('故事<em>模型</em> · 链路9种', d.book + ' · 功能位序列走向 · 一段一链', () => {
      const L = $('#listview'); L.innerHTML = '';
      d.links.forEach(l => {
        const box = document.createElement('div'); box.className = 'card serif'; box.style.marginBottom = '16px';
        box.innerHTML = '<div class="no">' + l.band + '</div>'
          + '<div class="t">' + l.name + '<span class="badge">' + l.e + ' · ' + l.cards + '</span></div>'
          + '<div class="d">链走向：' + l.seq + '</div>'
          + '<div class="meta">' + l.desc + '</div><div class="arrow">链路位 · ' + l.band + '</div>';
        box.onclick = () => go('#/wt/loop');
        L.appendChild(box);
      });
    });
  },
  intro: async () => {
    const d = await wtData('intro'); if(!d){ wtRetry('intro', '导语<em>分析</em>'); return; }
    wtSec('导语<em>分析</em>', d.book + ' · ' + d.ch + ' · 单独研究位', () => {
      const L = $('#listview'); L.innerHTML = '';
      const box = document.createElement('div'); box.style.cssText = 'background:rgba(232,220,194,.05);border:1px solid rgba(201,169,97,.18);border-left:3px solid #c9a961;border-radius:6px;padding:14px;margin-bottom:12px';
      box.innerHTML = '<div style="font-size:11px;color:#c9a961"><b>导语原文</b></div>'
        + '<div style="font-size:12.5px;color:#e8dcc2;margin-top:6px;line-height:1.8;white-space:pre-wrap">' + d.text + '</div>';
      L.appendChild(box);
      d.steps.forEach(s => {
        const c = document.createElement('div'); c.style.cssText = 'background:rgba(232,220,194,.04);border-left:2px solid #e06c9f;border-radius:3px;padding:10px 12px;margin-bottom:10px';
        c.innerHTML = '<div style="font-size:12.5px;color:#e8dcc2"><b style="color:#e06c9f">步' + s.s + '·' + s.name + '</b><span style="font-size:11px;color:#9a8f78;margin-left:8px">' + s.pai + '</span></div>'
          + '<div style="font-size:11.5px;color:#e8dcc2;margin-top:4px;line-height:1.6">' + s.desc + '</div>';
        L.appendChild(c);
      });
      const n = document.createElement('div'); n.style.cssText = 'font-size:11px;color:#9a8f78;padding:6px'; n.textContent = d.note;
      L.appendChild(n);
    });
  },
  big: async () => {
    const d = await wtData('big'); if(!d){ wtRetry('big', '大故事<em>模型</em>'); return; }
    wtSec('大故事<em>循环模型</em>', d.book + ' · 链路上升功能位→整本一个大循环', () => {
      const L = $('#listview'); L.innerHTML = '';
      const flow = document.createElement('div'); flow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:16px';
      d.loop.forEach((b, i) => {
        const s = document.createElement('span');
        s.style.cssText = 'font-size:11.5px;border:1px solid rgba(201,169,97,.4);border-radius:10px;padding:3px 10px;color:#c9a961;white-space:nowrap' + (i === 0 || i === d.loop.length - 1 ? ';border-color:rgba(224,108,159,.5);color:#e06c9f' : '');
        s.textContent = b;
        flow.appendChild(s);
        if(i < d.loop.length - 1){ const a = document.createElement('span'); a.style.cssText = 'color:#6d6353;font-size:11px'; a.textContent = '→'; flow.appendChild(a); }
      });
      L.appendChild(flow);
      d.loopMap.forEach(m => {
        const c = document.createElement('div'); c.className = 'item serif';
        c.innerHTML = '<div class="dt">' + m.band + '<span class="badge">' + m.e + '</span></div>'
          + '<div class="dz">' + m.link + '　·　' + m.pai + '</div><div class="go">→</div>';
        c.onclick = () => go('#/wt/loop');
        L.appendChild(c);
      });
      const ah = document.createElement('div'); ah.style.cssText = 'margin-top:14px;font-size:11px;color:#c9a961'; ah.innerHTML = '<b>锚链</b>';
      L.appendChild(ah);
      d.anchors.forEach(a => {
        const c = document.createElement('div'); c.style.cssText = 'background:rgba(232,220,194,.04);border-left:2px solid #d4a017;border-radius:3px;padding:6px 10px;margin-bottom:6px;font-size:11.5px;color:#e8dcc2';
        c.innerHTML = '<b style="color:#d4a017">' + a.a + '</b>　' + a.x + '（卡' + a.card + '）';
        L.appendChild(c);
      });
      const dn = document.createElement('div'); dn.style.cssText = 'font-size:11px;color:#9a8f78;padding:10px 6px'; dn.textContent = d.desc;
      L.appendChild(dn);
    });
  }
};

/* wtAutoKick：v2异步时序兜底（12-06 01:40）——模块注册完400ms后自查hash，#/wt系列且页面仍空=主动渲染（幂等，v2正常route链不受影响） */
setTimeout(function wtAutoKick(){     // 12-06 01:50修闪：route已为当前hash渲染过（__wtKick同值）=跳过——旧版无条件重渲染=用户报"点进去画面闪烁"根因
  try{
    const h = location.hash || '';
    if(h.indexOf('#/wt') === 0 && window.__wtKick !== h){
      const lib = h.replace('#/wt', '').split('/').filter(Boolean)[0] || '';
      window.MOD.wt.route([lib]);
    }
  }catch(e){}
}, 400);
