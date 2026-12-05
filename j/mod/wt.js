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
  try{ window.WTD[lib] = await decJSON('j/data/wt/' + WT_MAP[lib] + '.enc'); }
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
  mat: async () => {
    const d = await wtData('mat'); if(!d){ wtRetry('mat', '素材<em>库</em>'); return; }
    wtSec('素材<em>库</em> · 8框', d.book + ' · 去人名去无意义皆是素材 · 每框一卡', () => {
      const L = $('#listview'); L.innerHTML = '';
      const bar = document.createElement('div'); bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px';
      const frames = ['全部'].concat(d.frames.map(f => f.f));
      let selF = '全部';
      const render = () => {                  // 12-06 02:50卡顿修②：Fragment一次性插入（旧版逐appendChild=90卡90次reflow=点卡卡零点几秒）
        L.querySelectorAll('.wmat').forEach(e => e.remove());
        const FR = document.createDocumentFragment();
        d.frames.forEach(fr => {
          if(selF !== '全部' && fr.f !== selF) return;
          const box = document.createElement('details'); box.className = 'wmat'; box.style.cssText = 'background:rgba(232,220,194,.05);border:1px solid rgba(201,169,97,.18);border-left:3px solid #c9a961;border-radius:6px;padding:12px 14px;margin-bottom:12px';
          let inner = '<summary style="cursor:pointer;font-size:15px;color:#c9a961;font-weight:600">' + fr.f + '<span style="font-size:11px;color:#9a8f78;margin-left:8px">' + fr.desc + ' · ' + fr.items.length + '件</span></summary>';
          fr.items.forEach(it => {
            inner += '<div style="margin-top:10px;background:rgba(232,220,194,.04);border-left:2px solid #c58fb0;border-radius:3px;padding:8px 10px">'
              + '<div style="font-size:13px;color:#e8dcc2"><b>' + it.name + '</b><span style="font-size:10.5px;color:#9a8f78;margin-left:6px">' + it.prop + '</span></div>'
              + '<div style="font-size:11.5px;color:#9a8f78;margin-top:4px">对抗用法：' + it.use + '｜变体：' + it.vars + '</div>'
              + '<div style="font-size:11.5px;color:#e8dcc2;margin-top:4px">原书实例（卡' + it.card + '）：' + it.ex + '</div></div>';
          });
          box.innerHTML = inner;
          FR.appendChild(box);
        });
        L.appendChild(FR);
      };
      frames.forEach(t => {
        const c = document.createElement('span'); c.className = 'tchip'; c.textContent = t;
        if(t === '全部') c.classList.add('on');
        c.onclick = () => { selF = t; bar.querySelectorAll('.tchip').forEach(x => x.classList.remove('on')); c.classList.add('on'); render(); };
        bar.appendChild(c);
      });
      L.appendChild(bar); render();
    });
  },
  loop: async () => {
    const d = await wtData('loop'); if(!d){ wtRetry('loop', '预期循环<em>库</em>'); return; }
    wtSec('预期循环<em>库</em>', d.book + ' · 新边界90卡 · 错认×事实 + 功能位/对抗双标签', () => {
      const L = $('#listview'); L.innerHTML = '';
      const mkLayer = (label, opts, cb) => {
        const lay = document.createElement('div'); lay.className = 'tlayer';
        lay.innerHTML = '<div class="tll">' + label + '</div><div class="tchips"></div>';
        const box = lay.querySelector('.tchips');
        ['全部'].concat(opts).forEach(t => {
          const c = document.createElement('span'); c.className = 'tchip'; c.textContent = t;
          if(t === '全部') c.classList.add('on');
          c.onclick = () => { box.querySelectorAll('.tchip').forEach(x => x.classList.remove('on')); c.classList.add('on'); cb(t === '全部' ? null : t); };
          box.appendChild(c);
        });
        return lay;
      };
      const fS = {e:null, func:null, adv:null};
      const bar = document.createElement('div'); bar.style.marginBottom = '14px';
      bar.appendChild(mkLayer('段', ['E1','E2','E3','E4','E5','E6','E7','E8','E9'], v => { fS.e = v; render(); }));
      bar.appendChild(mkLayer('功能位', ['决断位','落空位','逼应位','话术位','违背位','意外位','站队位','过渡位','内心判词位','收束件位','轻装位','施舍位','拒施位','暗器位','离场收束位','暖过渡位','暗伤链位','暖收位','安眠收位','前置触发位'], v => { fS.func = v; render(); }));
      bar.appendChild(mkLayer('对抗方式', ['名实对抗','误读对抗','模板对抗','自我对抗','量差对抗','断联对抗','位阶反转对抗','模型崩塌对抗','远闻对抗','暖位对抗'], v => { fS.adv = v; render(); }));
      L.appendChild(bar);
      const cnt = document.createElement('div'); cnt.style.cssText = 'font-size:11px;color:#9a8f78;margin-bottom:10px'; L.appendChild(cnt);
      const render = () => {                   // 12-06 02:50卡顿修②：Fragment化
        L.querySelectorAll('.wloop').forEach(e => e.remove());
        const FR = document.createDocumentFragment();
        const sel = d.cards.filter(c => (!fS.e || c.e === fS.e) && (!fS.func || c.func === fS.func) && (!fS.adv || c.adv === fS.adv));
        cnt.innerHTML = '筛选出 <b style="color:#c9a961">' + sel.length + '</b> / ' + d.cards.length + ' 卡';
        sel.forEach(c => {
          const box = document.createElement('details'); box.className = 'wloop'; box.style.cssText = 'background:rgba(232,220,194,.05);border:1px solid rgba(201,169,97,.18);border-left:3px solid #c9a961;border-radius:6px;padding:12px 14px;margin-bottom:10px';
          box.innerHTML =
            '<summary style="cursor:pointer"><span style="color:#b08d57;font-weight:600">卡' + c.n + '</span>'
            + '<span style="color:#e8dcc2;margin-left:8px">' + c.title + '</span>'
            + '<span style="font-size:11px;color:#c9a961;margin-left:8px">' + c.e + '·' + c.pai + '</span>'
            + '<span style="font-size:10.5px;border:1px solid rgba(224,108,159,.5);border-radius:10px;padding:1px 8px;color:#e06c9f;margin-left:8px;white-space:nowrap">' + c.func + '</span>'
            + '<span style="font-size:10.5px;border:1px solid rgba(127,184,201,.5);border-radius:10px;padding:1px 8px;color:#7fb8c9;margin-left:6px;white-space:nowrap">' + c.adv + '</span></summary>'
            + '<div style="margin-top:9px;background:rgba(232,220,194,.04);border-left:2px solid #7fb8c9;border-radius:3px;padding:8px 10px">'
            + '<div style="font-size:11px;color:#7fb8c9"><b>错认 × 事实（对抗本体）</b></div>'
            + '<div style="font-size:12px;color:#e8dcc2;margin-top:4px;line-height:1.7">错认：' + c.mis + '<br>事实：' + c.fact + '</div></div>'
            + '<div style="margin-top:6px;background:rgba(232,220,194,.04);border-left:2px solid #c9a961;border-radius:3px;padding:6px 10px;font-size:11px;color:#c9a961"><b>收口</b>：' + c.close + '</div>'
            + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;font-size:11px;color:#9a8f78">'
            + '<div style="flex:1;min-width:140px;background:rgba(232,220,194,.04);border-left:2px solid #c58fb0;border-radius:3px;padding:6px 8px"><b style="color:#c58fb0">前置</b>：' + c.pre + '</div>'
            + '<div style="flex:1;min-width:140px;background:rgba(232,220,194,.04);border-left:2px solid #e06c9f;border-radius:3px;padding:6px 8px"><b style="color:#e06c9f">切入</b>：' + c.cut + '｜代价：' + c.cost + '｜话术：' + c.talk + '｜锚：' + c.anchor + '</div></div>'
            + '<div style="margin-top:8px;background:rgba(232,220,194,.04);border-left:2px solid #6d6353;border-radius:3px;padding:8px 10px">'
            + '<div style="font-size:11px;color:#9a8f78"><b>原文（' + c.ch + '·零省略）</b></div>'
            + '<div style="font-size:12px;color:#e8dcc2;margin-top:3px;line-height:1.7;white-space:pre-wrap">' + c.text + '</div></div>';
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
