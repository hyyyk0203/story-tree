/* 典籍书库模块v12（12-04 12:05·修三分区中块被误删（zones只剩左右两块·children[1]指向右区））
   结构：bookix.enc=书架索引{books:[{id,名,作者,格式,文件,简介}]}——索引归索引
   内容：j/data/bk/<文件>.enc 一书一文件——内容归内容（更新一本书=只动一个文件·其他字节零变动）
   阅读：txt=行流 · pdf=Blob内嵌原生阅读 · epub/docx=建设位 */
MOD.books12 = {
  bix: null,
  files: {},
  async route(parts, IX){
    const ovOld = document.getElementById('bkov'); if(ovOld){ ovOld.remove(); window.__epr = null; }   // 导航时清残留全屏层
    if(!this.bix){
      try{ this.bix = await decJSON('j/data/bk/bookix.enc?v=2'); }
      catch(e){ this.bix = {books: []}; }
    }
    if(parts.length && /^\d+$/.test(parts[0])) return this.read(+parts[0]);
    this.list(parts[0] || '');
  },
  prog(id){ try{ const v = JSON.parse(localStorage.getItem('bkp:' + id) || 'null'); return v || null; }catch(e){ return null; } },
  list(q){
    const bs = (this.bix && this.bix.books) || [];
    const hits = q ? bs.filter(b => (b.名 || '').includes(q)) : bs;
    showSection('典籍<em>书库</em>', hits.length + '本 · 讲故事的学习典籍' + (q ? ' · 「' + q + '」' : ''), (L) => {
      if(!bs.length){
        L.innerHTML = '<div class="scan-note" style="padding:30px 0;text-align:center">'
          + '书架已立·待首批藏书<br><br>'
          + '—— 把书文件（txt / pdf / epub / docx）发到对话里<br>—— 小影加密入库后这里即亮 ——</div>';
        return;
      }
      const shelf = document.createElement('div');                     // 书架：封面网格（书脊风+进度条）
      shelf.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:6px 0';
      hits.forEach((b, i) => {
        const id = b.id || (i + 1); const p = this.prog(id);
        const bk = document.createElement('div');
        bk.style.cssText = 'cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px';
        const spine = document.createElement('div');                   // 书脊封面（深底+金线+竖书名）
        spine.className = 'serif';
        spine.style.cssText = 'width:100%;height:130px;background:linear-gradient(145deg,#2b2620,#1a1713);border:1px solid #4a4133;border-radius:4px 8px 8px 4px;box-shadow:2px 3px 8px rgba(0,0,0,.45),inset 6px 0 8px -6px rgba(201,168,106,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px 4px;position:relative';
        const nm = (b.名 || ''); const short = nm.length > 7 ? nm.slice(0, 7) : nm;
        spine.innerHTML = '<div style="writing-mode:vertical-rl;letter-spacing:3px;font-size:14px;color:#d8c9a3;max-height:92px;overflow:hidden">' + short + '</div>'
          + '<div style="position:absolute;top:7px;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,#c9a86a,transparent)"></div>'
          + '<div style="position:absolute;bottom:7px;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,#c9a86a,transparent)"></div>';
        const au = document.createElement('div');
        au.style.cssText = 'font-size:10.5px;color:var(--tx3);letter-spacing:1px;white-space:nowrap;overflow:hidden;max-width:100%;text-overflow:ellipsis';
        au.textContent = b.作者 || '';
        const bar = document.createElement('div');                      // 进度条
        bar.style.cssText = 'width:100%;height:3px;border-radius:2px;background:var(--line);overflow:hidden';
        const fill = document.createElement('div');
        fill.style.cssText = 'height:100%;background:linear-gradient(90deg,#c9a86a,#d8c9a3);width:' + (p ? Math.round((p.pct || 0) * 100) : 0) + '%';
        bar.appendChild(fill);
        const pct = document.createElement('div');
        pct.style.cssText = 'font-size:9.5px;color:var(--tx3)';
        pct.textContent = p ? (p.pct ? Math.round(p.pct * 100) + '%' : '未读') : '未读';
        bk.appendChild(spine); bk.appendChild(au); bk.appendChild(bar); bk.appendChild(pct);
        bk.onclick = () => { go('#/books/' + id); };
        shelf.appendChild(bk);
      });
      L.appendChild(shelf);
    });
  },
  async read(id){
    const bs = (this.bix && this.bix.books) || [];
    const b = bs.find(x => x.id === id) || bs[id - 1];
    if(!b) return this.list('');
    const fmt = (b.格式 || 'txt').toLowerCase();
    const prog = this.prog(id);
    if(fmt === 'epub'){
      let buf = this.files[b.文件];
      if(!buf){
        try{
          const eb = new Uint8Array(await fetchAny('j/data/bk/' + b.文件 + '.enc', true));
          buf = await crypto.subtle.decrypt({name: 'AES-GCM', iv: eb.slice(0, 12)}, KEY, eb.slice(12));
          this.files[b.文件] = buf;
        }catch(e){ toast('书文件拉取失败·重试'); return; }
      }
      const loadLib = (u) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = u; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
      try{
        if(!window.JSZip) await loadLib('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js');
        if(!window.ePub) await loadLib('https://cdn.jsdelivr.net/npm/epubjs@0.3.93/dist/epub.min.js');
      }catch(e){ toast('阅读器加载失败·弱网稍后重试'); return; }
      // ===== 全屏阅读模式（11:30用户设计：全屏+三分区点击+工具栏+进度记忆）=====
      const ov = document.createElement('div');
      ov.id = 'bkov';
      ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#141210;display:flex;flex-direction:column';
      const stage = document.createElement('div');
      stage.style.cssText = 'flex:1;position:relative;overflow:hidden';
      const box = document.createElement('div');
      box.style.cssText = 'position:absolute;inset:0';
      stage.appendChild(box);
      // 三分区覆盖层（盖在书页之上收点击——iframe内触摸外层收不到的根治）
      const zones = document.createElement('div');
      zones.style.cssText = 'position:absolute;inset:0;display:flex;z-index:10';
      const zk = (flex, fn) => { const z = document.createElement('div'); z.style.cssText = 'flex:' + flex; z.onclick = fn; return z; };
      zones.appendChild(zk('1', () => { window.__epr && window.__epr.prev(); }));    // 左=上一页
      zones.appendChild(zk('1', () => {}));                                          // 中=空壳（midZ接管绑定·12:05补回被误删的第三块）
      zones.appendChild(zk('1', () => { window.__epr && window.__epr.next(); }));    // 右=下一页
      stage.appendChild(zones);
      // 顶部工具栏（中点呼出）
      const bar = document.createElement('div');
      bar.className = 'serif';
      bar.style.cssText = 'position:absolute;top:0;left:0;right:0;z-index:20;display:flex;gap:14px;align-items:center;padding:12px 18px;background:linear-gradient(180deg,rgba(20,18,16,.96),rgba(20,18,16,0));color:#d8c9a3;font-size:14px;transform:translateY(-100%);transition:transform .25s';
      const bt = (t, fn) => { const x = document.createElement('span'); x.textContent = t; x.style.cssText = 'cursor:pointer;padding:4px 10px;border:1px solid #4a4133;border-radius:12px;font-size:12.5px'; x.onclick = (e) => { e.stopPropagation(); fn(); }; return x; };
      const pctTx = document.createElement('span');
      pctTx.style.cssText = 'margin-left:auto;font-size:11px;color:#8a7d63';
      pctTx.textContent = prog ? (prog.pct ? Math.round(prog.pct * 100) + '%' : '未读') : '未读';
      bar.appendChild(bt('← 退出', () => { ov.remove(); window.__epr = null; history.back(); }));
      bar.appendChild(bt('🏷 标签', () => { tagPanel.style.display = tagPanel.style.display === 'flex' ? 'none' : 'flex'; }));
      bar.appendChild(document.createTextNode('《' + (b.名 || '') + '》'));
      bar.appendChild(pctTx);
      stage.appendChild(bar);
      // 进度拖拽条（工具栏呼出时显示·拉动=章级跳转）
      const seek = document.createElement('input');
      seek.type = 'range'; seek.min = 0; seek.max = 100;
      seek.value = Math.round((prog && prog.pct || 0) * 100);
      seek.style.cssText = 'position:absolute;top:52px;left:10%;right:10%;width:80%;z-index:21;display:none;accent-color:#c9a86a';
      seek.oninput = () => { pctTx.textContent = '拖至' + seek.value + '%'; };
      seek.onchange = () => {
        const items = (book.spine && book.spine.spineItems) || [];
        if(items.length){
          const idx = Math.min(Math.floor(seek.value / 100 * items.length), items.length - 1);
          rend.display(items[idx].href).catch(() => {});
        }
      };
      stage.appendChild(seek);
      // 标签面板（加标签/跳转/删除）
      const tagPanel = document.createElement('div');
      tagPanel.style.cssText = 'position:absolute;top:52px;left:8%;right:8%;z-index:22;display:none;flex-direction:column;gap:6px;background:rgba(24,21,18,.97);border:1px solid #4a4133;border-radius:8px;padding:10px;max-height:42vh;overflow:auto';
      const tagsGet = () => { try{ return JSON.parse(localStorage.getItem('bkt:' + id) || '[]'); }catch(e){ return []; } };
      const tagsSave = (a) => localStorage.setItem('bkt:' + id, JSON.stringify(a));
      const tagRender = () => {
        const arr = tagsGet();
        tagPanel.innerHTML = '';
        const add = document.createElement('span');
        add.className = 'bt-tb'; add.textContent = '＋ 给当前页打标签';
        add.style.cssText = 'align-self:flex-start';
        add.onclick = () => {
          const arr2 = tagsGet();
          const cfi = (JSON.parse(localStorage.getItem('bkp:' + id) || '{}').cfi) || '';
          arr2.push({n: '标记' + (arr2.length + 1), cfi: cfi, t: Date.now()});
          tagsSave(arr2); tagRender(); toast('已打标签·工具栏可跳转');
        };
        tagPanel.appendChild(add);
        arr.forEach((tg) => {
          const row = document.createElement('div');
          row.style.cssText = 'display:flex;gap:10px;align-items:center;color:#d8c9a3;font-size:12.5px;padding:3px 0';
          const nm = document.createElement('span'); nm.textContent = tg.n; nm.style.cssText = 'cursor:pointer;flex:1';
          nm.onclick = () => { if(tg.cfi) rend.display(tg.cfi).catch(() => {}); tagPanel.style.display = 'none'; };
          const del = document.createElement('span'); del.textContent = '删'; del.style.cssText = 'color:#a55;cursor:pointer';
          del.onclick = () => { tagsSave(tagsGet().filter(x => x.t !== tg.t)); tagRender(); };
          row.appendChild(nm); row.appendChild(del);
          tagPanel.appendChild(row);
        });
        if(!arr.length){ const e2 = document.createElement('div'); e2.style.cssText = 'color:#6b6355;font-size:11px'; e2.textContent = '（暂无标签——点上面加）'; tagPanel.appendChild(e2); }
      };
      stage.appendChild(tagPanel);
      // 中点呼出工具栏时同步显示拖拽条
      const midZ = zones.children[1];
      midZ.onclick = () => {
        bar.style.transform = bar.style.transform.indexOf('-100%') >= 0 ? 'translateY(0)' : 'translateY(-100%)';
        const on = bar.style.transform === 'translateY(0)';
        seek.style.display = on ? 'block' : 'none';
        if(on) tagRender();
      };
      ov.appendChild(stage);
      const tip = document.createElement('div');
      tip.style.cssText = 'text-align:center;padding:8px 0 14px;font-size:10.5px;color:#5d5445;letter-spacing:2px';
      tip.textContent = '点左侧上一页 · 点右侧下一页 · 点中间工具栏';
      ov.appendChild(tip);
      document.body.appendChild(ov);
      const book = window.ePub(buf);
      const rend = book.renderTo(box, {width: window.innerWidth, height: window.innerHeight - 40, flow: 'paginated', spread: 'none'});
      window.__epr = rend;
      rend.themes.default({body: {background: '#fbf9f4', color: '#2a2620', 'font-family': 'Georgia, "Songti SC", serif', 'line-height': '1.72', padding: '4px 16px'}, a: {color: '#5d5245', 'text-decoration': 'none'}, 'a:hover': {color: '#8a6d3b'}});   // 12-04 11:40修：书页=正常书样式白底黑字（此前站深色主题穿透iframe=黑底蓝字下划线'阴间'——用户判）
      rend.display(prog && prog.cfi ? prog.cfi : undefined).catch(() => {});
      rend.on('relocated', (loc) => {                                 // 进度记忆（12-04 12:00修：翻一页也要有进度——percentage前几页为0时用spine比例自算·未读改已读）
        try{
          let pct = loc && loc.percentage || 0;
          if(!pct && loc && loc.start && book.spine && book.spine.length){
            pct = (loc.start.index + 0.5) / book.spine.length;
          }
          if(pct < 0.005) pct = 0.005;
          localStorage.setItem('bkp:' + id, JSON.stringify({cfi: (loc && loc.start && loc.start.cfi) || '', pct: pct}));
          pctTx.textContent = '已读' + Math.max(1, Math.round(pct * 100)) + '%';
        }catch(e){}
      });
    } else if(fmt === 'txt'){
      this.readTxt(b, id);
    } else {
      toast(fmt.toUpperCase() + '阅读器建设中·首批该格式书入库时同步上');
    }
  },
  async readTxt(b, id){
    showSection('典籍书库 · ' + (b.名 || '').slice(0, 16), '在线阅读 · TXT', async (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      let txt = this.files[b.文件];
      if(!txt){
        try{
          const eb = new Uint8Array(await fetchAny('j/data/bk/' + b.文件 + '.enc', true));
          const dec = await crypto.subtle.decrypt({name: 'AES-GCM', iv: eb.slice(0, 12)}, KEY, eb.slice(12));
          txt = new TextDecoder().decode(dec); this.files[b.文件] = txt;
        }catch(e){ V.innerHTML = '<div class="scan-note">书文件拉取失败</div>'; return; }
      }
      const lines = txt.split('\n').filter(x => x.trim());
      V.innerHTML = '<h2 class="serif">《' + (b.名 || '') + '》</h2><div class="vmeta">' + (b.作者 || '') + ' · ' + lines.length + '段</div>'
        + lines.map(x => '<p class="serif" style="padding:4px 0;line-height:1.8">' + x.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</p>').join('')
        + '<div class="endcap serif" onclick="history.back()">〔 合卷 〕</div>';
    });
  }
};
