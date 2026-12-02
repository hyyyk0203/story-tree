/* 节拍树模块（2026-12-03 01:54第5步·两棵树）
   分类列表：#/tree → 两分类卡（追妻火葬场有树·新人设虐爽空态等拆文树化）
   树渲染：#/tree/i → iframe嵌树HTML（Blob URL·满宽贴边·夜模式反色滤镜——12-02用户拍板iframe方案） */
MOD.tree = {
  blob: null,
  route(parts, IX){
    if(parts.length && /^\d+$/.test(parts[0])) return this.show(+parts[0]);
    this.list();
  },
  list(){
    const cats = (IX && IX.beats) || [];
    showSection('节拍<em>树</em>', '发出者→槽→组→式 四层漏斗 · 按流派分树入藏', (L) => {
      if(!cats.length){ L.innerHTML = '<div class="tempty">节拍树暂未入藏</div>'; return; }
      cats.forEach((c, i) => {
        const d = document.createElement('div'); d.className = 'item serif';
        d.innerHTML = '<div class="dt" style="min-width:56px">树' + (i + 1) + '</div>'
          + '<div class="dz">『' + c.name + '』' + c.d + '</div>'
          + (c.n ? '<div class="dz" style="flex:0">' + c.n + '条</div><div class="go">进树 →</div>' : '<div class="dz" style="flex:0;color:var(--dim)">待藏</div>');
        d.onclick = () => { if(c.f) go('#/tree/' + i); else toast('该树暂未入藏——拆文树化后自动现'); };
        L.appendChild(d);
      });
    });
  },
  async show(i){
    const c = IX.beats[i]; if(!c || !c.f){ toast('该树未入藏'); return; }
    showSection('节拍<em>树</em> · ' + c.name, c.n + '条素材 · 四层漏斗筛选 · 点条目看原料', async (L, V) => {
      L.style.display = 'none'; V.style.display = 'block';
      V.innerHTML = '<div class="scan-note" style="text-align:center;padding:30px 0">树卷取用中…（首开约1-3秒，之后永久缓存）</div>';
      let html = this.blob;
      if(!html){
        try{
          const b = await fetchAny('j/data/tree/' + c.f);
          const pt = await crypto.subtle.decrypt({name:'AES-GCM', iv:new Uint8Array(b,0,12)}, KEY, b.slice(12));   // 02:01修：树卷是密文必须解密（此前直接当HTML用=全屏乱码——截图没肉眼看的代价）
          html = new TextDecoder().decode(pt);
          this.blob = html;                      // 解密后的HTML进内存（会话内秒开）
        }catch(e){ V.innerHTML = '<div class="scan-note">树卷拉取失败</div>'
          + '<div class="endcap serif" onclick="MOD.tree.show(' + i + ')">〔 重试 〕</div>'; return; }
      }
      const url = URL.createObjectURL(new Blob([html], {type: 'text/html'}));
      V.innerHTML = '<iframe class="treeframe" src="' + url + '"></iframe>';
    });
  }
};
