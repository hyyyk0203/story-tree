/* 体系刊物模块 v1 —— 叙事账本体系刊（2026-12-13 拆文库改版·体系1.0创刊号）
   单文件自包含：刊物全文内嵌（科研论文规格·SVG配图），数据域零新增，无enc依赖
   路由：#/cards 创刊号全文 */
MOD.cards = {
  esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); },

  async route(parts){ return this.issue(); },

  issue(){
    showSection('体系<em>刊物</em>', '叙事账本体系刊 · 创刊号 · 体系1.0 · 2026-12-13', (L, V) => {
      L.innerHTML = this.paper();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },

  paper(){
    const G = '#c9a961', DIM = '#9a8f78', LINE = 'rgba(201,169,97,.25)';
    /* —— 配图1：三层架构 —— */
    const fig1 = '<svg viewBox="0 0 640 300" style="width:100%;max-width:640px;display:block;margin:14px auto">'
      + '<rect x="20" y="20" width="600" height="70" rx="6" fill="none" stroke="' + G + '" stroke-width="1.2"/>'
      + '<text x="40" y="50" fill="' + G + '" font-size="16" letter-spacing="2">顶层 · 卖点</text>'
      + '<text x="40" y="74" fill="' + DIM + '" font-size="12">画面 · 人设 · 装置 · 信息差 —— 决定这本卖什么</text>'
      + '<rect x="20" y="115" width="600" height="70" rx="6" fill="none" stroke="' + G + '" stroke-width="1.2"/>'
      + '<text x="40" y="145" fill="' + G + '" font-size="16" letter-spacing="2">中层 · 六模型</text>'
      + '<text x="40" y="169" fill="' + DIM + '" font-size="12">记账 · 追悔 · 扑空 · 觉醒 · 新生 · 翻案 —— 决定戏怎么演</text>'
      + '<rect x="20" y="210" width="600" height="70" rx="6" fill="none" stroke="' + G + '" stroke-width="1.2"/>'
      + '<text x="40" y="240" fill="' + G + '" font-size="16" letter-spacing="2">底层 · 十四账格 + 两连接件</text>'
      + '<text x="40" y="264" fill="' + DIM + '" font-size="12">账格管入账 · 连接管缝合 —— 决定一笔账怎么落</text>'
      + '<path d="M320 90 L320 115 M320 185 L320 210" stroke="' + G + '" stroke-width="1.2"/>'
      + '<text x="340" y="107" fill="' + DIM + '" font-size="11">落到</text>'
      + '<text x="340" y="202" fill="' + DIM + '" font-size="11">体现</text>'
      + '</svg>';
    /* —— 配图2：六模型A/B端流转 —— */
    const fig2 = '<svg viewBox="0 0 640 340" style="width:100%;max-width:640px;display:block;margin:14px auto">'
      + '<text x="40" y="36" fill="' + G + '" font-size="15" letter-spacing="2">A端（卡点前）</text>'
      + '<rect x="40" y="52" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="52" y="76" fill="#e8dcc2" font-size="13">记账模型</text><text x="52" y="96" fill="' + DIM + '" font-size="11">他记恶</text>'
      + '<rect x="238" y="52" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="250" y="76" fill="#e8dcc2" font-size="13">觉醒模型</text><text x="250" y="96" fill="' + DIM + '" font-size="11">她记死心</text>'
      + '<rect x="436" y="52" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="448" y="76" fill="#e8dcc2" font-size="13">翻案模型</text><text x="448" y="96" fill="' + DIM + '" font-size="11">偶发</text>'
      + '<text x="40" y="150" fill="' + G + '" font-size="15" letter-spacing="2">卡点 = 记账主体转换点</text>'
      + '<path d="M320 110 L320 165" stroke="' + G + '" stroke-width="1.4"/>'
      + '<text x="40" y="195" fill="' + G + '" font-size="15" letter-spacing="2">B端（卡点后）</text>'
      + '<rect x="40" y="210" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="52" y="234" fill="#e8dcc2" font-size="13">追悔模型</text><text x="52" y="254" fill="' + DIM + '" font-size="10">他记愧·对称执行为其形态</text>'
      + '<rect x="238" y="210" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="250" y="234" fill="#e8dcc2" font-size="13">翻案模型</text><text x="250" y="254" fill="' + DIM + '" font-size="11">集中爆发·账变性</text>'
      + '<rect x="436" y="210" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="448" y="234" fill="#e8dcc2" font-size="13">新生模型</text><text x="448" y="254" fill="' + DIM + '" font-size="11">她记新生</text>'
      + '<rect x="110" y="292" width="420" height="30" rx="15" fill="none" stroke="' + G + '" stroke-width="1.2"/>'
      + '<text x="176" y="312" fill="' + G + '" font-size="13">扑空模型 —— 唯一贯穿A/B端的主引擎</text>'
      + '</svg>';
    /* —— 配图3：卖点四类 —— */
    const fig3 = '<svg viewBox="0 0 640 240" style="width:100%;max-width:640px;display:block;margin:14px auto">'
      + '<circle cx="320" cy="120" r="58" fill="none" stroke="' + G + '" stroke-width="1.4"/>'
      + '<text x="288" y="116" fill="' + G + '" font-size="14">信息差</text><text x="272" y="136" fill="' + DIM + '" font-size="11">放大器·9/10</text>'
      + '<rect x="60" y="30" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="76" y="52" fill="#e8dcc2" font-size="13">画面</text><text x="76" y="70" fill="' + DIM + '" font-size="11">账格密集排布·场景浓度</text>'
      + '<rect x="400" y="30" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="416" y="52" fill="#e8dcc2" font-size="13">人设</text><text x="416" y="70" fill="' + DIM + '" font-size="11">执行者换位·位差新鲜度</text>'
      + '<rect x="60" y="158" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="76" y="180" fill="#e8dcc2" font-size="13">装置</text><text x="76" y="198" fill="' + DIM + '" font-size="11">机制=信息差机器 / 实物=账载体</text>'
      + '<rect x="400" y="158" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="416" y="180" fill="#e8dcc2" font-size="13">信息差</text><text x="416" y="198" fill="' + DIM + '" font-size="11">谁知道什么·独立第四类</text>'
      + '<path d="M240 56 L270 92 M400 56 L370 92 M240 184 L270 148 M400 184 L370 148" stroke="' + DIM + '" stroke-width="1" stroke-dasharray="4 3"/>'
      + '</svg>';

    const sec = (no, t) => '<div class="og-title serif" style="margin-top:38px">第' + no + '章 · ' + t + '</div>';
    const p = (s) => '<p style="font-size:14px;line-height:1.95;color:var(--paper);margin:10px 0">' + s + '</p>';
    const pf = (s) => '<p style="font-size:13px;line-height:1.9;color:var(--metac);margin:8px 0 16px">' + s + '</p>';
    const box = (s) => '<div style="border-left:3px solid ' + G + ';padding:10px 14px;margin:14px 0;background:rgba(201,169,97,.06);font-size:13.5px;line-height:1.85;color:#e8dcc2">' + s + '</div>';

    let h = ''
      + '<div style="text-align:center;margin:20px 0 6px"><div class="serif" style="font-size:26px;letter-spacing:6px;color:' + G + '">叙事账本体系刊</div>'
      + '<div style="font-size:12px;letter-spacing:3px;color:var(--metac);margin-top:8px">创刊号 · 体系 1.0 · 2026-12-13 · 学术论文规格</div></div>'
      + '<div style="border-top:1px solid ' + LINE + ';border-bottom:1px solid ' + LINE + ';padding:14px 4px;margin:18px 0">'
      + '<div style="font-size:12px;letter-spacing:3px;color:' + G + ';margin-bottom:8px">摘要</div>'
      + p('本刊收录「叙事账本体系」完整定版。体系以<b style="color:' + G + '">「账」</b>为唯一叙事货币：底层十四账格承担入账动作，中层六模型承担拍型框架，顶层四类卖点承担市场定位。模型用账格体现，账格以账目为纲——核心定律一句话：<b style="color:' + G + '">账永不清，只有记。</b>')
      + '</div>'

      + sec('一', '体系总纲') + pf('关键词：三层架构 · 单一货币 · 每拍双标签')
      + fig1
      + p('<b>分层职责</b>：顶层卖点决定「这本卖什么」；中层六模型决定「戏怎么演」；底层账格决定「一笔账怎么落」。三层共用同一套账本口径——<b style="color:' + G + '">模型用账格来体现</b>，任何一拍都可双标签定位：模型×账格。')
      + box('统一口径（作者拍板）：模型不单独立分类，模型=若干账格拍的状态闭环。研究模型=研究它由哪些账格拍按什么序构成。')

      + sec('二', '底层 · 十四账格与两连接件') + pf('关键词：只记不清 · 账位 · 缝合件')
      + p('<b>十四账格</b>分三区：记账区五格（剥夺／打压／排除／惯例化／错币）——他的恶入账；清账区五格（宣言／退物／行动／仪式／无视）——她的死心宣告<b style="color:' + G + '">记账</b>；还账区四格（验证落空／身体付／真心付／位差）——他的无效挽回<b style="color:' + G + '">记账</b>。')
      + box('铁律（作者纠正实录）：女主把镯子给出去≠清账——索镯的债一分没少，她只是死心了（觉醒记账）；男主送包≠清账——无效挽回不冲抵任何债务（错币记账）。账格名保留「清账/还账」，功能一律是「记」。')
      + p('<b>两连接件</b>（不入账的缝合件，仅两类）：<b>时间跳</b>——切场景控节奏，A端密（跳着受难）B端疏（连续追悔）；<b>延迟揭示钩</b>——信息差前置，为B端翻案供弹（「直到寿宴过后第五天，他才查到我已出国」）。')
      + box('排除项（作者裁决）：舆论镜面（群像嘲笑／公司传闲话）<b>入账</b>——他做错事导致她成笑话，是他的债的连带伤害；章节收束句（「那天之后，我再没开过口」）<b>入账</b>——她的觉醒账目。气氛渲染融在拍内，不列独立件。')

      + sec('三', '中层 · 六模型与卡点定律') + pf('关键词：记账主体转换 · 状态闭环 · 贯穿引擎')
      + fig2
      + p('<b>六模型</b>：记账模型（他记恶·A端）／追悔模型（他记愧·B端）／扑空模型（他记无效·贯穿引擎）／觉醒模型（她记死心·A端）／新生模型（她记新生·B端）／翻案模型（账变性·B端主力）。')
      + p('<b>卡点定律</b>：卡点=记账主体转换点。A端他记恶、她记死心；卡点之后他记愧、她记新生；扑空贯穿全程——落空等级随付出升级：物（奶茶）→身（跪／刺青）→命（跳楼／濒死电话），她的回应同步升级：无视→终审→「所有事情归律师管」。')
      + p('<b>模型边界</b>：一笔账的状态闭环。缺环=不是该模型；换序=另一个模型。每拍双标签：模型×账格。')
      + box('考题实证（作者出题）：①男主惩罚女配讨好女主→<b>扑空</b>——惩罚女配是他的挽回筹码，她「这与我无关」，且代清她的债=错币；②惩罚女配→女配反咬「当年出轨不你也同意了吗」→<b>翻案</b>——男主从惩戒者翻成共犯，旧账重定性。判据：同一开场，女配回不回嘴=分水岭；看账面动什么——无新定性→扑空，旧账变性→翻案。')

      + sec('四', '顶层 · 卖点四类') + pf('关键词：画面 · 人设 · 装置 · 信息差放大器')
      + fig3
      + p('<b>画面</b>——经典场景群：受难场景的浓度×新奇度（离港：出轨带回家＋索镯＋滑雪场扒衣＋灌酒流产＋婚礼打脸）。画面丰富=账格密集排布＋错币花样多。')
      + p('<b>人设</b>——关系位差新鲜度：人设一变，十四账格的执行者换人，老账格写出新戏（尽失：儿子动家法，母子位差倒转；西沉：小叔错认，辈分禁忌；NPD母亲：现实心理型）。')
      + p('<b>装置</b>——超日常机制，两支：<b>机制类</b>（重生／时空当铺／命格规则——信息差机器）与<b>实物类</b>（平安镯／兔子先生／婚内财产协议／假结婚证——账的物理载体）。爱意系列实物类为主，市场新势能机制类抬头。')
      + p('<b>信息差</b>——谁知道什么（作者拍板独立成类）。抽样10本出现率9/10：画面靠新奇、人设靠位差、装置靠规则，最后都要靠「读者知道而他不知道」引爆——<b style="color:' + G + '">信息差是所有卖点的放大器</b>。')
      + pf('抽样实证：苍太子斩桃花（笨蛋美人＋重生）／送子观音（民俗怪谈规则＋猎奇画面）／NPD妈妈（心理人设＋伞偏画面）／港圈顶罪（黑手党千金身份差）／时空当铺（装置＋偶遇仇人）／女儿重生救母（对象反转）／WiFi诅咒（命格规则反杀）／双绝育三胞胎（怀孕之谜）／假结婚证（双重揭底）／驸马外室（长公主位差＋十七年案匣）。')

      + sec('五', '写作动线') + pf('关键词：从卖点到成稿的一条线')
      + p('①定卖点（四类选型·信息差放大）→②定人设位差（执行者就位）→③排账格（十四格选位·错币花样）→④六模型轮转（A端记恶死心→卡点→B端追悔翻案新生）→⑤连接件缝合（时间跳切场·揭示钩埋翻案）→⑥终局：<b style="color:' + G + '">她带着账走</b>。')
      + box('一拍=模型×账格。账格管内容，连接件管缝合。写每一拍前自问：这一拍，谁的账面动了？')

      + sec('六', '核心定律汇编') + pf('全本验证5册·2314行·跨书定律沉淀')
      + p('<b>定律一</b>　账永不清，只有记——他记恶、他扑空、她死心、账翻案，四种拍型轮转，账面只增不清。<br>'
        + '<b>定律二</b>　卡点=记账主体转换点——账本观的分水岭。<br>'
        + '<b>定律三</b>　扑空=唯一贯穿A/B端的引擎——她带着账走的原因。<br>'
        + '<b>定律四</b>　翻案集中B端——真相一个接一个翻，账面变性地爆。<br>'
        + '<b>定律五</b>　舆论镜面A端传恶、B端传悔——同一张眼线网络两用，且入账。<br>'
        + '<b>定律六</b>　对称执行=追悔的顶格形态——120对车祸，他用她受的刑刑自己。')

      + '<div style="border-top:1px solid ' + LINE + ';margin-top:34px;padding-top:14px">'
      + pf('底账：体系实操/十四桶验证/拆解底账.md（全程逐版留痕）· 五册全本验证：离港／尽失／已空／诀别／成碑<br>卖点卡库：追妻线 40 本（原文库 24 ＋ 导语库 16）· 星标主卖点 · 账格预登记 · <a href="maidianka.html" target="_blank" style="color:' + G + '">进入卖点卡库 ↗</a><br>叙事账本体系刊 · 创刊号 · 完</div>');
      return h;
    }
};
