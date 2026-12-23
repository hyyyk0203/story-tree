// sj3.js — 三件卡v3（困境/切入/叙事权回收）· 100本
(function(){
'use strict';
var BOOKS=[]; var CUR=null; var SRC=['https://hyyyk0203.github.io/story-tree/j/data/sj3/p','https://cdn.jsdelivr.net/gh/hyyyk0203/story-tree@main/j/data/sj3/p'];
function $(s){return document.querySelector(s)}
function esc(s){return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
async function fetchPart(i){
  var errs=0;
  for(var t=0;t<2;t++){
    for(var s=0;s<SRC.length;s++){
      try{ var ctl=new AbortController(); var tm=setTimeout(function(){ctl.abort()},12000);
        var r=await fetch(SRC[s]+(i<10?'0'+i:i)+'.js?t='+Date.now(),{signal:ctl.signal,cache:'no-store'});
        clearTimeout(tm); if(!r.ok) throw new Error('http'+r.status);
        var txt=await r.text(); (new Function(txt))();
        if(window.SJ3_DATA&&window.SJ3_DATA.length>=i) return true;
      }catch(e){ errs++; }
    }
    await new Promise(function(r){setTimeout(r,800*(t+1))});
  }
  return false;
}
async function ensureData(status){
  if(window.SJ3_DATA&&window.SJ3_DATA.length===10&&BOOKS.length===100) return true;
  window.SJ3_DATA=[];
  var ok=0;
  var jobs=[];
  for(var i=1;i<=10;i++) jobs.push(fetchPart(i).then(function(r){ if(r)ok++; if(status)status.textContent='数据加载 '+ok+'/10'; return r; }));
  await Promise.all(jobs);
  BOOKS=[];
  (window.SJ3_DATA||[]).forEach(function(seg){ BOOKS=BOOKS.concat(seg); });
  BOOKS.sort(function(a,b){return a.no<b.no?-1:1});
  return BOOKS.length===100;
}
function field(label,val,mono){
  if(!val) return '';
  return '<div style="margin:0 0 10px"><div style="font-size:11px;color:#c9a961;letter-spacing:2px;margin-bottom:3px">'+label+'</div><div style="font-size:13.5px;line-height:1.9;color:'+(mono?'#e8dfc8':'#e8dfc8')+'">'+(mono?'<span style="font-family:var(--m,monospace);color:#d8c89a">'+esc(val)+'</span>':esc(val))+'</div></div>';
}
function anchorBlock(list){
  if(!list||!list.length) return '';
  return list.map(function(a){return '<div style="font-size:13px;line-height:1.95;color:#f0e6cf;border-left:2px solid #c9a96155;padding-left:10px;margin:0 0 6px">'+esc(a)+'</div>'}).join('');
}
function secCard(title,color,inner){
  return '<div style="background:#1c1a14;border:1px solid #3a352a;border-radius:10px;padding:16px 18px;margin:0 0 14px"><div style="font-size:12px;color:'+color+';letter-spacing:3px;margin-bottom:12px;border-bottom:1px solid #3a352a33;padding-bottom:8px">'+title+'</div>'+inner+'</div>';
}
function renderDetail(no){
  var x=BOOKS.find(function(b){return b.no===no});
  if(!x){ return '<div style="color:#888;padding:40px;text-align:center">未找到</div>'; }
  var g=x.困境||{},q=x.切入||{},r=x.回收||{};
  var ev=r.事件||[];
  var html='<div style="max-width:860px;margin:0 auto;padding:18px 14px 60px">';
  html+='<div style="margin:0 0 16px"><button onclick="MO.sj3.back()" style="background:none;border:1px solid #4a4538;color:#c9a961;padding:6px 14px;border-radius:6px;font-size:12px;cursor:pointer">← 返回书架</button></div>';
  html+='<div style="margin-bottom:18px"><div style="font-size:22px;font-weight:700;color:#f0e6cf;letter-spacing:2px">'+esc(x.no)+'</div></div>';
  html+=secCard('导语','#8fae8b','<div style="font-size:13.5px;line-height:2.1;color:#e8dfc8">'+esc(x.dy).replace(/\n/g,'<br>')+'</div>');
  html+=secCard('困境卡 · T［A→B］','#c96a4a',
    '<div style="margin-bottom:10px"><div style="font-size:11px;color:#c9a961;letter-spacing:2px;margin-bottom:3px">锚句</div>'+anchorBlock(g.锚句||[])+'</div>'
    +field('困境详情',g.详情)
    +field('损失了什么 B',g['损失了什么'])
    +field('怎么损失的 A',g['怎么损失的'])
    +field('技巧 T（放大器）',g.技巧)
    +field('公式',g.公式,true));
  html+=secCard('切入卡 · P＋F','#5a8ab5',
    '<div style="margin-bottom:10px"><div style="font-size:11px;color:#c9a961;letter-spacing:2px;margin-bottom:3px">锚句</div>'+anchorBlock(q.锚句||[])+'</div>'
    +field('切入详情',q.详情)
    +field('困境切口 P',q.切口)
    +field('第一动 F',q.第一动)
    +field('公式',q.公式,true));
  var evHtml='';
  ev.forEach(function(e){
    evHtml+='<div style="border:1px solid #3a352a66;border-radius:8px;padding:12px 14px;margin:0 0 10px">'
      +'<div style="font-size:11px;color:#c9a961;margin-bottom:6px">'+esc(e.ID||'')+'（'+esc((e.来源||[]).join(','))+'）</div>'
      +'<div style="margin-bottom:8px">'+anchorBlock(e.锚句||[])+'</div>'
      +field('回收详情',e.详情)
      +field('收回了什么 R',e['收回了什么'])
      +field('怎么收回的 M',e['怎么收回的'])
      +field('技巧 T',e.技巧)
      +field('公式',e.公式,true)
      +'</div>';
  });
  html+=secCard('叙事权回收卡 · T［M→R］ · '+ev.length+'处','#b58f5a',evHtml||'<div style="color:#888">本篇无独立回收事件</div>');
  html+='</div>';
  return html;
}
function renderList(){
  var st=document.createElement('div');
  st.id='sj3root';
  st.innerHTML='<div style="max-width:1080px;margin:0 auto;padding:10px 14px 80px">'
    +'<div id="sj3-status" style="text-align:center;color:#c9a961;font-size:12px;padding:30px 0;letter-spacing:2px">数据加载 0/10</div>'
    +'<div id="sj3-grid" style="display:none;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px"></div>'
    +'</div>';
  var V=$('#viewer')||st.parentNode||document.body;
  return st;
}
window.MO=window.MO||{};
MO.sj3={
  route:async function(parts){
    var host=$('#section'); var L=$('#listview'),V=$('#viewer');
    if(parts&&parts[0]){ // 详情
      L.style.display='none'; V.style.display='block';
      if(!await ensureData(V.querySelector('#sj3-status')||V)) {}
      V.innerHTML=renderDetail(parts[0]);
      return;
    }
    // 列表
    L.style.display='block'; V.style.display='none';
    L.innerHTML='<div style="max-width:1080px;margin:0 auto;padding:6px 10px 80px">'
      +'<div id="sj3-status" style="text-align:center;color:#c9a961;font-size:12px;padding:30px 0;letter-spacing:2px">数据加载 0/10</div>'
      +'<div id="sj3-grid" style="display:none;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px"></div></div>';
    var ok=await ensureData(L.querySelector('#sj3-status'));
    var grid=L.querySelector('#sj3-grid');
    if(!ok){ grid.style.display='block'; grid.innerHTML='<div style="color:#a66;padding:20px">数据加载失败，请刷新重试</div>'; return; }
    grid.style.display='grid';
    grid.innerHTML=BOOKS.map(function(x){
      return '<div onclick="MO.sj3.open(\''+x.no+'\')" style="cursor:pointer;background:#1c1a14;border:1px solid #3a352a;border-radius:8px;padding:12px 10px;transition:border-color .2s" onmouseover="this.style.borderColor=\'#c9a961\'" onmouseout="this.style.borderColor=\'#3a352a\'">'
        +'<div style="font-size:15px;font-weight:700;color:#c9a961;letter-spacing:1px">'+esc(x.no)+'</div>'
        +'<div style="font-size:11.5px;line-height:1.7;color:#9a917c;margin-top:6px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical">'+esc((x.dy||'').split('\n')[0].slice(0,40))+'</div>'
        +'<div style="font-size:10px;color:#6a6252;margin-top:8px">回收 '+(x.回收&&x.回收.事件?x.回收.事件.length:0)+' 处</div>'
        +'</div>';
    }).join('');
  },
  open:function(no){ go('#/sj3/'+no); },
  back:function(){ go('#/sj3'); }
};
})();
