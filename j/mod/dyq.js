/* 导语库模块dyq（2027-01-01：VOL.07上线——例文库全量804本导语，一轮拆分器v1.3.1切割）
   数据：j/data/dyq/dykix.enc=册索引{books:[{id,名,sub,字数}]}；DY01-09.enc=一册一片{name,sub,md}
   阅读：markdown精排 · 续读位置localStorage · 与体系刊物kan同构 */
MOD.dyq = {
  fs: {},
  async route(parts, IX){
    if(parts.length && /^\d+$/.test(parts[0])) return this.read(+parts[0]);
    return this.list();
  },
  async list(){
    let ix;
    try{ ix = await decJSON('j/data/dyq/dykix.enc?v=1'); }catch(e){ ix = {books: []}; }
    window.__dyqId = null;                        // 回刊架=停续读记录
    showSection('导语<em>库</em>', ix.books.length + '册 · 例文库全量804本 · 一轮拆分器v1.3.1切割 · 守恒全过', (L, V) => {
      L.innerHTML = '<div class="scan-note" style="padding:18px 6px 6px">例文库全量导语 · 每100本一册 · 规则号=切割模式（R6独立导语标签/RDUP复写消前/R2NUM章号头/R5H简介段/R-AUTH作者核定）</div>'
        + ix.books.map(b =>
          '<div class="scan-note" style="cursor:pointer;padding:14px 8px;border-bottom:1px solid #ffffff14" onclick="go(\'#/dyq/' + b.id + '\')">'
          + '<b style="font-size:1.05em">' + b.名 + '</b><br><span style="opacity:.72">' + b.sub
          + ' · ' + b.字数 + '字</span><span class="ar" style="float:right">→</span></div>').join('');
    });
  },
  async read(id){
    let o = this.fs[id];
    if(!o){
      try{ o = await decJSON('j/data/dyq/DY' + ('0' + id).slice(-2) + '.enc?v=1'); this.fs[id] = o; }
      catch(e){ showSection('导语<em>库</em>', '加载失败 · 返回刊架重试', (L) => { L.innerHTML = '<div class="scan-note">册加载失败</div>'; }); return; }
    }
    if(!window.__dyqScrollHook){                  // 续读记录：全局单例监听防堆积
      window.__dyqScrollHook = 1;
      window.addEventListener('scroll', () => {
        if(window.__dyqId){ try{ localStorage.setItem('dyqp:' + window.__dyqId, Math.round(scrollY)); }catch(e){} }
      });
    }
    window.__dyqId = id;
    showSection(o.name, o.sub + ' · 导语库', (L, V) => {
      L.style.display = 'none';
      V.style.display = 'block';
      V.innerHTML = '';
      const art = kEl('div'); art.className = 'serif';
      art.style.cssText = 'max-width:680px;margin:0 auto;line-height:1.9;font-size:16px;padding:4px 2px 60px';
      art.append(markdown(o.md));
      V.append(art);
      try{ const y = +(localStorage.getItem('dyqp:' + id) || 0); if(y) scrollTo(0, y); }catch(e){}
    });
  }
};
function kEl(tag, txt, cls){ const e = document.createElement(tag); if(txt != null) e.textContent = txt; if(cls) e.className = cls; return e; }
function kRich(tag, s){
  const e = kEl(tag);
  String(s).split(/(\*\*[^*]+\*\*|`[^`]+`)/).forEach(seg => {
    if(/^\*\*[^*]+\*\*$/.test(seg)) e.append(kEl('b', seg.slice(2, -2)));
    else if(/^`[^`]+`$/.test(seg)) e.append(kEl('code', seg.slice(1, -1)));
    else e.append(document.createTextNode(seg));
  });
  return e;
}
function markdown(source){
  const frag = document.createDocumentFragment();
  const lines = String(source ?? '').split(/\r\n?|\n/);
  const cells = s => s.trim().replace(/^\||\|$/g, '').split('|').map(v => v.trim());
  let list = null;
  for(let i = 0; i < lines.length; i++){
    const line = lines[i].trim();
    const item = line.match(/^(?:[-+*]|(\d+)[.)])\s+(.+)$/);
    if(item){
      const tag = item[1] ? 'ol' : 'ul';
      if(!list || list.localName !== tag){ list = kEl(tag); if(item[1]) list.start = Number(item[1]); frag.append(list); }
      list.append(kRich('li', item[2])); continue;
    }
    list = null;
    if(!line) continue;
    const block = line.match(/^(`{3}|~{3})\s*([\w-]*)/);
    if(block){
      const content = [];
      while(++i < lines.length && lines[i].trim() !== block[1]) content.push(lines[i]);
      const pre = kEl('pre'); const code = kEl('code', content.join('\n'));
      pre.style.cssText = 'overflow-x:auto;background:#0c1a1a;padding:10px;border-radius:6px;font-size:.86em';
      pre.append(code); frag.append(pre); continue;
    }
    if(/^###\s+/.test(line)){ const h = kRich('h3', line.slice(4).trim()); h.style.margin = '1.2em 0 .4em'; frag.append(h); continue; }
    if(/^##\s+/.test(line)){ const h = kRich('h2', line.slice(3).trim()); h.style.cssText = 'margin:1.4em 0 .5em;border-left:3px solid currentColor;padding-left:.5em'; frag.append(h); continue; }
    const divider = line.includes('|') ? cells(lines[i + 1] || '') : [];
    if(divider.length && divider.every(v => /^:?-+:?$/.test(v)) && divider.length === cells(line).length){
      const wrap = kEl('div'); wrap.style.overflowX = 'auto';
      const table = kEl('table'); table.style.cssText = 'border-collapse:collapse;width:100%;font-size:.9em';
      const addRow = (section, tag, text) => {
        const row = section.insertRow();
        cells(text).forEach(v => { const c = kRich(tag, v); c.style.cssText = 'border:1px solid #ffffff22;padding:5px 8px;text-align:left'; row.append(c); });
      };
      addRow(table.createTHead(), 'th', line);
      const tb = table.createTBody();
      i++;
      while(i + 1 < lines.length && lines[i + 1].includes('|')) addRow(tb, 'td', lines[++i]);
      wrap.append(table); frag.append(wrap); continue;
    }
    const p = kRich('p', line); p.style.margin = '.7em 0'; frag.append(p);
  }
  return frag;
}
