/* 典籍书库模块v5（12-04 11:10·display挂死真凶=JSZip漏载：epub.js依赖JSZip全局库·CDN版不带——补双库链（jszip先+epub后））
   结构：bookix.enc=书架索引{books:[{id,名,作者,格式,文件,简介}]}——索引归索引
   内容：j/data/bk/<文件>.enc 一书一文件——内容归内容（更新一本书=只动一个文件·其他字节零变动）
   阅读：txt=行流 · pdf=Blob内嵌原生阅读 · epub/docx=建设位 */
MOD.books5 = {
  bix: null,
  files: {},
  async route(parts, IX){
    if(!this.bix){
      try{ this.bix = await decJSON('j/data/bk/bookix.enc?v=2'); }
      catch(e){ this.bix = {books: []}; }
    }
    if(parts.length && /^\d+$/.test(parts[0])) return this.read(+parts[0]);
    this.list(parts[0] || '');
  },
  list(q){
    const bs = (this.bix && this.bix.books) || [];
    const hits = q ? bs.filter(b => (b.名 || '').includes(q)) : bs;
    showSection('典籍<em>书库</em>', hits.length + '本 · 讲故事的学习典籍 · 按入库序' + (q ? ' · 「' + q + '」' : ''), (L) => {
      if(!bs.length){
        L.innerHTML = '<div class="scan-note" style="padding:30px 0;text-align:center">'
          + '书架已立·待首批藏书<br><br>'
          + '—— 把书文件（txt / pdf / epub / docx）发到对话里<br>—— 小影加密入库后这里即亮 ——</div>';
        return;
      }
      const grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:1fr;gap:10px';
      hits.forEach((b, i) => {
        const c = document.createElement('div'); c.className = 'matc serif'; c.style.cssText = 'border-left:3px solid #c9a86a;padding:10px 12px;cursor:pointer';
        c.innerHTML = '<div class="mc-top"><span class="mc-loc" style="color:var(--gold2);font-size:15px">' + String(b.id || (i + 1)).padStart(2, '0') + '</span>'
          + '<span class="mc-loc3"><i style="color:var(--gold2)">' + (b.名 || '') + '</i></span>'
          + '<span class="mc-loc3"><i style="color:#c9a86a">' + (b.格式 || 'txt') + '</i></span></div>'
          + '<div style="font-size:12.5px;color:var(--tx3);padding:3px 0">' + (b.作者 || '') + ' · ' + (b.简介 || '').slice(0, 60) + '</div>';
        c.onclick = () => { go('#/books/' + (b.id || (i + 1))); };
        grid.appendChild(c);
      });
      L.appendChild(grid);
    });
  },
  async read(id){
    const bs = (this.bix && this.bix.books) || [];
    const b = bs.find(x => x.id === id) || bs[id - 1];
    if(!b) return this.list('');
    const fmt = (b.格式 || 'txt').toLowerCase();
    showSection('典籍书库 · ' + (b.名 || '').slice(0, 16), '在线阅读 · ' + fmt.toUpperCase(), async (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      if(fmt === 'pdf'){
        let buf = this.files[b.文件];
        if(!buf){
          try{
            const eb = new Uint8Array(await fetchAny('j/data/bk/' + b.文件 + '.enc', true));
            buf = await crypto.subtle.decrypt({name: 'AES-GCM', iv: eb.slice(0, 12)}, KEY, eb.slice(12));
            this.files[b.文件] = buf;
          }catch(e){ V.innerHTML = '<div class="scan-note">书文件拉取失败</div><div class="endcap serif" onclick="MOD.books5.read(' + id + ')">〔 重试 〕</div>'; return; }
        }
        const url = URL.createObjectURL(new Blob([buf], {type: 'application/pdf'}));
        V.innerHTML = '<iframe src="' + url + '" style="width:100%;height:calc(100vh - 130px);border:0;border-radius:6px"></iframe>'
          + '<div class="endcap serif" onclick="history.back()">〔 合卷 〕</div>';
      } else if(fmt === 'epub'){
        let buf = this.files[b.文件];
        if(!buf){
          try{
            const eb = new Uint8Array(await fetchAny('j/data/bk/' + b.文件 + '.enc', true));
            buf = await crypto.subtle.decrypt({name: 'AES-GCM', iv: eb.slice(0, 12)}, KEY, eb.slice(12));
            this.files[b.文件] = buf;
          }catch(e){ V.innerHTML = '<div class="scan-note">书文件拉取失败</div><div class="endcap serif" onclick="MOD.books5.read(' + id + ')">〔 重试 〕</div>'; return; }
        }
        const loadLib = (u) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = u; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
        if(!window.JSZip){                                    // epub.js的zip解析依赖JSZip全局库（CDN版不带——漏载=display永久挂死·11:10真凶）
          try{ await loadLib('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'); }
          catch(e){ V.innerHTML = '<div class="scan-note">JSZip加载失败——弱网稍后重试</div><div class="endcap serif" onclick="MOD.books5.read(' + id + ')">〔 重试 〕</div>'; return; }
        }
        if(!window.ePub){
          try{ await loadLib('https://cdn.jsdelivr.net/npm/epubjs@0.3.93/dist/epub.min.js'); }
          catch(e){ V.innerHTML = '<div class="scan-note">EPUB阅读器（epub.js）加载失败——弱网稍后重试</div><div class="endcap serif" onclick="MOD.books5.read(' + id + ')">〔 重试 〕</div>'; return; }
        }
        const url = URL.createObjectURL(new Blob([buf], {type: 'application/epub+zip'}));
        const book = window.ePub(url);
        V.innerHTML = '<h2 class="serif">《' + (b.名 || '') + '》</h2><div class="vmeta">EPUB在线读 · ' + (b.作者 || '') + '</div>'
          + '<div id="epubv" style="height:calc(100vh - 230px)"></div>'
          + '<div style="display:flex;gap:16px;justify-content:center;padding:8px 0;font-size:11.5px;color:var(--tx3)">左滑下一页 · 右滑上一页</div>'
          + '<div style="display:flex;gap:16px;justify-content:center;padding:2px 0 10px">'
          + '<span class="bt-tb" onclick="history.back()">〔 合卷 〕</span></div>';
        const el = document.getElementById('epubv');
        const rend = book.renderTo(el, {width: el.offsetWidth || window.innerWidth, height: el.offsetHeight || (window.innerHeight - 220), flow: 'paginated', spread: 'none'});
        window.__epr = rend;                     // 立即绑（不等display——大书解析慢不能阻塞翻页）
        rend.display().catch(() => {});          // 渲染后台走（首次出书几秒·之后秒开）
        let sx = 0;
        el.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, {passive: true});
        el.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if(dx < -50) rend.next(); else if(dx > 50) rend.prev(); }, {passive: true});
        el.addEventListener('mousedown', (e) => { sx = e.clientX; });
        el.addEventListener('mouseup', (e) => { const dx = e.clientX - sx; if(dx < -50) rend.next(); else if(dx > 50) rend.prev(); });
      } else if(fmt === 'txt'){
        let txt = this.files[b.文件];
        if(!txt){
          try{
            const eb = new Uint8Array(await fetchAny('j/data/bk/' + b.文件 + '.enc', true));
            const dec = await crypto.subtle.decrypt({name: 'AES-GCM', iv: eb.slice(0, 12)}, KEY, eb.slice(12));
            txt = new TextDecoder().decode(dec); this.files[b.文件] = txt;
          }catch(e){ V.innerHTML = '<div class="scan-note">书文件拉取失败</div><div class="endcap serif" onclick="MOD.books5.read(' + id + ')">〔 重试 〕</div>'; return; }
        }
        const lines = txt.split('\n').filter(x => x.trim());
        V.innerHTML = '<h2 class="serif">《' + (b.名 || '') + '》</h2><div class="vmeta">' + (b.作者 || '') + ' · ' + lines.length + '段</div>'
          + lines.map(x => '<p class="serif" style="padding:4px 0;line-height:1.8">' + x.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</p>').join('')
          + '<div class="endcap serif" onclick="history.back()">〔 合卷 〕</div>';
      } else {
        V.innerHTML = '<div class="scan-note" style="padding:30px 0;text-align:center">' + fmt.toUpperCase() + '格式阅读器建设中<br><br>—— 第一批该格式书入库时同步上 ——</div>'
          + '<div class="endcap serif" onclick="history.back()">〔 返回书架 〕</div>';
      }
    });
  }
};
