/* 原文库模块（2026-12-03新站v2·第1步骨架）
   结构：IX.lib = [{f:'L01.enc', books:[{t,k,d}]}]——一册多书、册文件永不改字节
   功能：搜索+列表+点书读全文（按需拉册enc） */
MOD.lib = {
  cache: {},
  async route(parts, IX){
    if(parts.length && /^\d+$/.test(parts[0]) && parts[0].indexOf('.') < 0){
      return this.readBook(+parts[0]);
    }
    this.list(parts[0] || '');
  },
  list(q){
    const libs = (IX && IX.lib) || [];
    const books = [];
    libs.forEach(m => (m.books || []).forEach(b => books.push(b)));
    showSection('原文<em>库</em>', books.length + '本 · 按入库时间倒序 · 书名搜索' + (q ? ' · 「' + q + '」' : ''), (L, V) => {
      const bar = document.createElement('div'); bar.className = 'libsearch';
      bar.innerHTML = '<input id="libq" placeholder="搜索书名关键词…" value="' + (q || '').replace(/"/g, '&quot;') + '">';
      L.appendChild(bar);
      setTimeout(() => { const e = document.getElementById('libq');
        if(e) e.addEventListener('keydown', ev => { if(ev.key === 'Enter'){ MOD.lib.route([e.value.trim()], IX); } }); }, 0);
      const kw = (q || '').toLowerCase();
      const hits = kw ? books.filter(b => b.t.toLowerCase().includes(kw)) : books;
      const cap = document.createElement('div'); cap.className = 'vmeta';
      cap.textContent = kw ? ('命中 ' + hits.length + ' / ' + books.length + ' 本') : (books.length + ' 本');
      L.appendChild(cap);
      if(!books.length){ L.innerHTML += '<div class="tempty">原文库暂未入藏——册子入藏后此处即现</div>'; return; }
      hits.forEach((b) => {
        const gi = books.indexOf(b);
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dz" style="flex:1;font-size:14.5px">《' + b.t + '》</div>'
          + '<div class="dz" style="flex:0;font-size:11.5px;color:var(--dim)">' + (b.d || '') + '</div>'
          + '<div class="dz" style="flex:0;font-size:11.5px;color:var(--dim)">' + (b.k || '?') + '千字</div><div class="go">读</div>';
        d.onclick = () => go('#/lib/' + gi);
        L.appendChild(d);
      });
      if(!hits.length) L.innerHTML += '<div class="tempty">无命中书目</div>';
    });
  },
  flat(){
    const books = [];
    ((IX && IX.lib) || []).forEach(m => (m.books || []).forEach(b => books.push(Object.assign({m}, b))));
    return books;
  },
  async readBook(gi){
    const books = this.flat();
    const b = books[gi]; if(!b){ toast('书目不存在'); return; }
    let d = this.cache[gi];
    if(!d){
      try{ d = await decJSON('j/data/lib/' + b.m.f); this.cache[gi] = d; }
      catch(e){ d = null; }
    }
    const book = d ? {t: d.title, k: d.kchars, b: d.body} : null;   // 12-03第2步：b/册字段映射（title/kchars/body→t/k/b——原册字节零改动）
    showSection('原文<em>库</em> · ' + (b.t || '').slice(0, 12), '在线全文 · 约' + (b.k || '?') + '千字', (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      if(!book){ V.innerHTML = '<div class="scan-note">正文拉取失败</div>'
        + '<div class="endcap serif" onclick="MOD.lib.readBook(' + gi + ')">〔 重试 〕</div>'; return; }
      V.innerHTML = '<h2 class="serif">《' + book.t + '》</h2><div class="vmeta">在线全文 · 约' + book.k + '千字</div>'
        + book.b
        + '<div class="endcap serif" onclick="history.back()">〔 合卷 〕</div>';
    });
  }
};
