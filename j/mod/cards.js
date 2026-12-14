/* 体系刊物模块 v2 —— 刊架模式（2026-12-13 改版）
   #/cards = 刊架 · #/cards/1 = 创刊号 · #/cards/2 = 第二期（导语分析体系全标准）
   单文件自包含：两期刊全文内嵌，数据域零新增，无enc依赖 */
MOD.cards = {
  esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); },

  async route(parts){
    if(parts && parts[0] === '1') return this.issue1();
    if(parts && parts[0] === '2') return this.issue2();
    if(parts && parts[0] === '3') return this.issue3();
    if(parts && parts[0] === '4') return this.issue4();
    return this.shelf();
  },

  issue1(){
    showSection('体系<em>刊物</em>', '叙事账本体系刊 · 创刊号 · 体系1.0 · 2026-12-13', (L, V) => {
      L.innerHTML = this.paper1();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },

  issue2(){
    showSection('体系<em>刊物</em>', '体系刊物 · 第二期 · 导语分析体系全标准', (L, V) => {
      L.innerHTML = this.paper2();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },

  issue3(){
    showSection('体系<em>刊物</em>', '体系刊物 · 第三期 · 流量池双锚体系', (L, V) => {
      L.innerHTML = this.paper3();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },


  issue4(){
    showSection('体系<em>刊物</em>', '体系刊物 · 第四期 · 心跳模型论+画面论', (L, V) => {
      L.innerHTML = this.paper4();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },

  paper4(){
    const G = 'var(--gold)', DIM = 'var(--tx3)';
    const h2 = (t) => '<div style="margin:26px 0 10px;font-size:16px;color:var(--paper);font-weight:600;letter-spacing:1px;border-left:3px solid ' + G + ';padding-left:10px">' + t + '</div>';
    const p = (t) => '<div style="font-size:12.5px;line-height:2.1;color:var(--dim);margin:6px 0">' + t + '</div>';
    const li = (t) => '<div style="font-size:12.5px;line-height:2;color:var(--dim);margin:4px 0;padding-left:14px;position:relative"><span style="position:absolute;left:0;color:' + G + '">·</span>' + t + '</div>';
    const tb = (head, rows) => '<div style="border:1px solid rgba(var(--gold-rgb,201,169,97),.2);border-radius:8px;overflow:hidden;margin:10px 0"><table style="width:100%;border-collapse:collapse;font-size:12px;color:var(--dim)"><tr style="background:rgba(var(--gold-rgb,201,169,97),.08)">' + head.map((x) => '<td style="padding:7px 10px;color:' + G + '">' + x + '</td>').join('') + '</tr>' + rows.map((r) => '<tr style="border-top:1px solid rgba(var(--gold-rgb,201,169,97),.1)">' + r.map((c, i) => '<td style="padding:7px 10px;' + (i === 0 ? 'color:var(--paper)' : '') + '">' + c + '</td>').join('') + '</tr>').join('') + '</table></div>';
    return '<div style="max-width:720px;margin:0 auto;padding:6px 2px 30px">'
      + '<div style="text-align:center;padding:16px 0 8px"><div style="font-size:11px;letter-spacing:5px;color:' + DIM + '">体 系 刊 物 · 第 四 期</div>'
      + '<div style="font-size:22px;color:' + G + ';letter-spacing:3px;margin:10px 0">心跳模型论 + 画面论</div>'
      + '<div style="font-size:12px;color:' + DIM + '">底色/模型二分 · 出招接招 · 契合链 · 混装 · 画面解耦 · 严格拆v2 · 三级词库 · 爱意离港41单元</div></div>'

      + h2('总纲')
      + p('<b style="color:var(--paper)">底色是底色，模型是模型。</b>底色＝构建人物行动的内在逻辑（方方面面，条目多——解释“他为什么这样”；遇到什么招用什么接属于底色层）；模型＝不断重复的行为习惯（条目少——记录“他这样走了几步”，如压力模型＝伤害→感慨→回忆→行动）。')
      + p('<b style="color:' + G + '">单元与叙事模型同边界；接招的人是主导的。</b>谁出招不限——可能是任何人物，也可能是世界（巧合与外部事件：镯子碎、医生到、警察路过）；出招→接招＝一个完整模型＝一个单元。衔接律：上一个模型的结尾常是下一个模型的开始（她的祝福＝单元1接招收尾＝单元2出招开场）。')

      + h2('一、心跳模型论六条')
      + li('<b style="color:var(--paper)">单元=叙事模型同边界</b>：出招→接招＝一个完整模型＝一个单元；接招者主导，出招者不限（人物/世界/巧合）。')
      + li('<b style="color:var(--paper)">衔接律与观众</b>：上一模型的结尾常是下一模型的开始（你的后半段接我的前半段）；围观者的反应入格（旁人好笑=压力的一部分）；被截断的接招=下一单元的张力来源。')
      + li('<b style="color:var(--paper)">内部分类</b>：模型不止压力一种——已立压力/希望/日常三类。压力=遭受压力时的反应（女主的压力来自男主的伤害，男主的压力来自女配的需求）；希望=看到出路的反应（触发→行动加速）；日常=非冲突走位（端粥问冷暖——日常里见排序，排序里见伤害）。')
      + li('<b style="color:var(--paper)">契合链</b>：她的反应是他的输入，他的反应又是她的输入。已验最硬一条：<b style="color:' + G + '">她的超预期顺从=他的恼怒触发器</b>——他期待哭闹挽留（旧模型验证九年），她给平静顺从，他的模型读不懂，只能恼怒。卡点后整条链反向转。')
      + li('<b style="color:var(--paper)">混装论</b>：主模型之下可局部借用别的模型。规律：首次伤害走全套，重复伤害走捷径——验证在第一波做完，账验过的场景跳过感慨回忆（触决式混装）。边界：只动表层路径，不动底层逻辑。')
      + li('<b style="color:var(--paper)">画面解耦</b>：画面不归属模型，归属由触发条件定。同一画面换模型走=新剧情，不用新素材。')

      + h2('二、契合链实证（爱意离港）')
      + tb(['她的反应', '他的对应反应', '验次'], [
        ['超出预期顺从（180度鞠躬道满三遍歉）', '恼怒：“装这副恶心至极的可怜样给谁看”', '一验·单元3'],
        ['超出预期顺从（"抽吧，抽完就让我离开"）', '冷怒+想逼问"闹够没有"', '二验·单元4'],
        ['平静祝福（"祝你孩子平平安安"）', '赏赐式给台阶："我的孩子就是你的孩子"', '单元1'],
        ['疏远（"我自己来"/"你不认识"）', '怔住→恼怒："给你点颜色开染坊"', '单元5'],
        ['不接电话不回短信', '烦躁+反复点开信箱"学会摆谱拿乔了"', '单元10'],
        ['朋友圈祝福评论', '立刻打电话（她不接）', '单元6']])

      + h2('三、画面解耦实证（一只平安镯·四种模型走过）')
      + tb(['模型', '触发', '画面用法'], [
        ['压力转移', '女配做噩梦', '要镯——"你开个价"'],
        ['赏赐框架', '她交出镯子（顺从达标）', '"我的孩子就是你的孩子"'],
        ['惩罚升级', '镯子碎了（她背锅）', '拖跪玉石碎片上道歉'],
        ['诀别祝福（她的模型）', '她决定走', '"祝你肚子里的孩子，平平安安"']])
      + p('画面与模型解耦的建库推论：画面库按实物/场景收，矩阵式挂模型——写文时先定模型再挑画面，同一画面换模型走就是新剧情。')

      + h2('四、严格拆七格口径')
      + p('单元边界=<b style="color:' + G + '">张力输入→释放落点</b>（张力输入=新伤害/新信息/新压力进场；释放落点=这一波张力被接住的位置）。导语不拆，正文从第一章起。每单元必齐：')
      + li('①行区间（原文可回查）②边界 ③原文全铺零省略')
      + li('④模型分析（本单元走了什么模型+谁主导+路径四槽标注）⑤底色（男主/女主/女配/其他各人的行为逻辑条·白话·只写逻辑不评作用）⑥观众（有围观时入格）')
      + li('⑦热点画面（导语热词逻辑：画面+热在哪）')
      + p('条目三态：已有条目（引用名）／新条目（当场立定义）／混装（标借了谁+为什么）。')

      + h2('五、三级标准词库')
      + p('<b style="color:var(--paper)">一级·模型名</b>（思考层）：男主系——压力转移/惩罚升级/赏赐框架/撒娇误读/日常关怀/压力源反转/否认/降级清算/赎罪自虐/竞争失措/终局乞求；女主系——伤害感慨回忆行动/超预期顺从/希望/诀别祝福/暗线撤离/清账仪式/新生/触决式混装；女配系——娇弱触发/挑衅试探/暴力孤注。')
      + p('<b style="color:var(--paper)">二级·路径判定</b>（落格层）：完整走/缺感慨/缺回忆/触决式/契合验次/功能拍/主导交接。')
      + p('<b style="color:var(--paper)">三级·画面热标</b>（入库层）：遗物亲情物/金钱羞辱/性暴力前科/实物扣押/座位政治/信物易主/公开处刑/身体付账。')

      + h2('六、实拆成果')
      + p('《爱意离港》全书576行拆为<b style="color:' + G + '">41单元</b>，全部入库拆文库（站内02卡）。底色条目100+条、模型41个单元全落主导、契合链6对、热点画面40+条——每条挂原文行号可回查。')
      + '<div style="text-align:center;padding:18px 0;font-size:11px;color:var(--tx3);letter-spacing:2px">— 第四期完 · 标准随拆随立 · 新条目跑书验证后入库 —</div></div>';
  },

  shelf(){
    showSection('体系<em>刊物</em>', '刊架 · 四期 · 标准固化——走偏时回来翻', (L, V) => {
      L.innerHTML = this.shelfHtml();
      V.style.display = 'none';
      window.scrollTo(0, 0);
    });
  },
  shelfHtml(){
    const G = 'var(--gold)', DIM = 'var(--tx3)';
    const card = (no, sub, title, desc, chapters, route) => (
      '<a href="#/' + route + '" style="display:block;border:1px solid rgba(201,169,97,.4);border-radius:10px;background:var(--card);margin-bottom:18px;text-decoration:none;overflow:hidden">'
      + '<div style="display:flex;align-items:center;gap:12px;padding:15px 16px;border-bottom:1px solid rgba(201,169,97,.15)">'
      + '<div style="width:44px;height:58px;border:1.5px solid ' + G + ';border-radius:3px;display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;background:linear-gradient(160deg,rgba(201,169,97,.15),rgba(201,169,97,.03))">'
      + '<div style="font-size:17px;color:' + G + ';font-weight:600">' + no + '</div>'
      + '<div style="font-size:9px;color:' + DIM + ';letter-spacing:1px">期</div></div>'
      + '<div style="flex:1;min-width:0">'
      + '<div style="font-size:15px;color:var(--paper);font-weight:600;line-height:1.5">' + title + '</div>'
      + '<div style="font-size:11px;color:' + DIM + ';margin-top:3px">' + sub + '</div></div>'
      + '<div style="color:' + G + ';font-size:16px">→</div></div>'
      + '<div style="padding:10px 16px 13px;font-size:12px;color:#4a4238;line-height:1.9">' + desc
      + '<div style="font-size:11px;color:' + DIM + ';margin-top:6px">' + chapters + '</div></div></a>');
    return '<div style="max-width:680px;margin:0 auto;padding:6px 14px 30px">'
      + '<div style="text-align:center;padding:14px 0 20px">'
      + '<div style="font-size:11px;letter-spacing:6px;color:' + DIM + '">体 系 刊 物</div>'
      + '<div style="font-size:13px;color:' + DIM + ';margin-top:8px;line-height:1.9">定期出刊 · 每期固化一套完整标准<br>往后研究走偏时，回刊对表</div></div>'
      + card('01', '叙事账本体系 · 体系1.0', '叙事账本体系刊 · 创刊号', '三层体系（卖点→六模型→账格+连接件）· 核心定律：他记恶、他扑空、她死心、账翻案 · 五册全本验证', '含三层架构图 · 账格全表 · 跨书定律', 'cards/1')
      + card('02', '导语分析体系 · 全标准', '导语分析体系 · 第二期', '一本导语＝一笔账＝一张卡 · 账/图/笔三层 · 流量池三问 · 成长词库四柜 · 每日SOP · 双遍对照法', '十一章全标准 · 全部附示范', 'cards/2')
      + card('03', '流量池双锚体系 · 全标准', '流量池双锚体系 · 第三期', '导语=短剧投流素材 · 词锚四条 · 画面锚两类 · 人性三钩 · 一级思考/二级判定/三级入库 · 三本实跑示范', '三级标准 · 已收词库 · 实跑全文', 'cards/3')
      + card('04', '心跳模型论+画面论 · 全标准', '心跳模型论 · 第四期', '底色/模型二分 · 出招接招定边界 · 契合链 · 混装论 · 画面解耦 · 严格拆七格v2 · 三级词库 · 爱意离港41单元实拆', '理论+标准+词库+实拆', 'cards/4')
      + '</div>';
  },


  paper3(){
    const G = 'var(--gold)', DIM = 'var(--tx3)';
    const h = '<div style="max-width:680px;margin:0 auto;padding:6px 14px 30px">'
      + '<div style="text-align:center;padding:18px 0 8px">'
      + '<div style="font-size:11px;letter-spacing:6px;color:' + DIM + '">体 系 刊 物</div>'
      + '<div style="font-size:25px;letter-spacing:5px;color:' + G + ';font-weight:600;margin:10px 0">流量池双锚体系 · 词锚与画面锚</div>'
      + '<div style="font-size:12px;color:' + DIM + ';letter-spacing:1px;line-height:1.9">第三期 · 2026-12-15<br>导语拿什么抓人——本刊把流量池的标准完整固化：一级怎么想、二级怎么判、三级跑过入库</div>'
      + '</div>'

      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第一章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">定性 · 导语就是短剧投流素材</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">导语与短视频、短剧投流素材同构：<span style=\"color:var(--gold)\">3秒决定去留，停留决定流量</span>。行业验证过的规律——前3秒必出强冲突；认知负荷必须接近零（约定词自带全民联想）；标题必须带具体物或金额（院子/火锅/七块五，0.3秒要一个具体画面）；人性底层是<span style=\"color:var(--gold)\">越禁忌越引流、冲突最值钱、情绪最带量</span>。导语几百字就是一屏素材：这一面抓不住人，这本就是废导语。</div></div>"

      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第二章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">一级标准 · 怎么想</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">思考核心一句话：<span style=\"color:var(--gold)\">这个词/画面扔出去，读者脑子里能不能自动放电影</span>。能放=流量锚，不能=废词。<br><br>每个词过三问：<br>① 挂没挂<span style=\"color:var(--gold)\">人性钩</span>？——性、暴力、爽，三钩之一。<br>② 有没有<span style=\"color:var(--gold)\">零解释成本</span>？——不用上下文，一秒懂。<br>③ 是不是<span style=\"color:var(--gold)\">具体物/动作/金额</span>？——拒绝抽象主题。<br><br>三钩总库：<span style=\"color:var(--gold)\">性</span>=禁忌、侍寝、暧昧、婚嫁、争宠；<span style=\"color:var(--gold)\">暴力</span>=器物伤害、身体伤害、羞辱动作、死亡实物；<span style=\"color:var(--gold)\">爽</span>=金额、反击、身份反差、打脸。</div></div>"

      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第三章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">二级标准 · 怎么判</div><div style=\"font-size:13px;line-height:2;color:#4a4238\"><span style=\"color:var(--gold)\">词锚四条</span>（全过才算）：①挂三钩之一 ②零解释成本（约定词优先：翻牌子✓，翻一块铜牌✗）③具体物/动作/金额优先 ④禁抽象评价（温柔刀✗）禁元叙述（两个字✗）。<br><br><span style=\"color:var(--gold)\">词锚格式</span>：俗词 · 原文具体说法——俗词抓人，具体说法保原文（例：哑巴老公·缄默症）。<br><br><span style=\"color:var(--gold)\">画面锚两类</span>（能引发联想即过）：<br>冲突型——情绪最高点一瞬（打翻药碗/当众喂虾/推回火场）；<br>满足型——补偿幻想（四季恩爱/送桃花酥，被偏爱的代入感本身留人）。<br><br><span style=\"color:var(--gold)\">配置量</span>：每卡词锚2-4个+画面锚2-3个。<br><br><span style=\"color:var(--gold)\">钩位规则</span>：引爆点不限于开头（3秒钩、最后一行钩都行），但全篇必须有一个引爆点，且引爆点前不许泄气。</div></div>"

      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第四章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">三级标准 · 跑过入库</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">每按一级思考、二级判定跑完一本书：合格词锚进对应子类、合格画面进画面库，<span style=\"color:var(--gold)\">每条标注出处书名</span>（可回查原文）。新卡跑词先查库——同钩同子类有现成词可复用，没有再新造。库越跑越厚，词不偏移。<br><br>已收词库：<br><span style=\"color:var(--gold)\">性·禁忌</span>=共侍一夫｜<span style=\"color:var(--gold)\">性·侍寝机制</span>=翻牌子｜<span style=\"color:var(--gold)\">性·暧昧驱逐</span>=挡桃花｜<span style=\"color:var(--gold)\">性·婚嫁</span>=花轿、和亲<br><span style=\"color:var(--gold)\">暴力·器物</span>=洗脚水、下药｜<span style=\"color:var(--gold)\">暴力·身体</span>=偷心脏、尸骨｜<span style=\"color:var(--gold)\">暴力·羞辱动作</span>=当众喂虾、推回火场<br><span style=\"color:var(--gold)\">爽·金额</span>=五千万、八位数支票｜<span style=\"color:var(--gold)\">爽·反击</span>=砸镜头、换锁｜<span style=\"color:var(--gold)\">爽·身份反差</span>=哑巴老公·缄默症</div></div>"

      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第五章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">实跑示范 · 三本两型</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">"
      + "<span style=\"color:var(--gold)\">《我等梨花开》</span>（3秒钩+蓄力双打）——词锚：共侍一夫（性·禁忌）/翻牌子（性·零解释）/下药（暴力）/开春（死亡倒计时）；画面锚：四季恩爱（满足型）/打翻药碗（冲突型）/桃花酥（错币）/铜牌沉池（死心仪式）。第1句挂人、2-4句零成本立规则、第5句拉信息缺口，三句各干一件事。<br><br>"
      + "<span style=\"color:var(--gold)\">《哑巴老公》</span>（3秒人设钩+爽点密度）——词锚：哑巴老公·缄默症（身份反差）/嘴替（零解释约定词）/挡桃花（性）/五千万（具体金额）；画面锚：砸记者镜头（爽）/手语女人整理袖口（反转不着一字）/兴冲冲结跑路费（悲情变喜剧）。<br><br>"
      + "<span style=\"color:var(--gold)\">《北境三年》</span>（悬念蓄力+最后一行引爆）——词锚：和亲/登基/尸骨/花轿（花轿与尸骨的组合是全篇最大反差）；画面锚：城门笑成一团（笑声越暖越刺）/一根手指不许碰（讽刺）/尸骨摆在花轿里（引爆点）。钩不在开头在结尾——对应行业悬念型（素材钩子占比51%的最大类）。</div></div>"

      + "<div style=\"margin:30px 0 0;padding:14px 16px;border:1px solid rgba(var(--gold-rgb,201,169,97),.25);border-radius:10px;background:var(--card);font-size:12.5px;line-height:2;color:var(--dim)\">本刊标准来源：短剧投流投放规律＋短视频黄金3秒方法论＋三本导语实跑验证。走偏时回来翻：先过三问，再查词库，最后才新造。</div>"

      + '</div>';
    return h;
  },

  paper1(){
    const G = 'var(--gold)', DIM = 'var(--tx3)', LINE = 'rgba(var(--gold-rgb,201,169,97),.25)';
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
      + '<rect x="40" y="52" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="52" y="76" fill="var(--paper)" font-size="13">记账模型</text><text x="52" y="96" fill="' + DIM + '" font-size="11">他记恶</text>'
      + '<rect x="238" y="52" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="250" y="76" fill="var(--paper)" font-size="13">觉醒模型</text><text x="250" y="96" fill="' + DIM + '" font-size="11">她记死心</text>'
      + '<rect x="436" y="52" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="448" y="76" fill="var(--paper)" font-size="13">翻案模型</text><text x="448" y="96" fill="' + DIM + '" font-size="11">偶发</text>'
      + '<text x="40" y="150" fill="' + G + '" font-size="15" letter-spacing="2">卡点 = 记账主体转换点</text>'
      + '<path d="M320 110 L320 165" stroke="' + G + '" stroke-width="1.4"/>'
      + '<text x="40" y="195" fill="' + G + '" font-size="15" letter-spacing="2">B端（卡点后）</text>'
      + '<rect x="40" y="210" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="52" y="234" fill="var(--paper)" font-size="13">追悔模型</text><text x="52" y="254" fill="' + DIM + '" font-size="10">他记愧·对称执行为其形态</text>'
      + '<rect x="238" y="210" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="250" y="234" fill="var(--paper)" font-size="13">翻案模型</text><text x="250" y="254" fill="' + DIM + '" font-size="11">集中爆发·账变性</text>'
      + '<rect x="436" y="210" width="165" height="58" rx="6" fill="none" stroke="' + DIM + '"/><text x="448" y="234" fill="var(--paper)" font-size="13">新生模型</text><text x="448" y="254" fill="' + DIM + '" font-size="11">她记新生</text>'
      + '<rect x="110" y="292" width="420" height="30" rx="15" fill="none" stroke="' + G + '" stroke-width="1.2"/>'
      + '<text x="176" y="312" fill="' + G + '" font-size="13">扑空模型 —— 唯一贯穿A/B端的主引擎</text>'
      + '</svg>';
    /* —— 配图3：卖点四类 —— */
    const fig3 = '<svg viewBox="0 0 640 240" style="width:100%;max-width:640px;display:block;margin:14px auto">'
      + '<circle cx="320" cy="120" r="58" fill="none" stroke="' + G + '" stroke-width="1.4"/>'
      + '<text x="288" y="116" fill="' + G + '" font-size="14">信息差</text><text x="272" y="136" fill="' + DIM + '" font-size="11">放大器·9/10</text>'
      + '<rect x="60" y="30" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="76" y="52" fill="var(--paper)" font-size="13">画面</text><text x="76" y="70" fill="' + DIM + '" font-size="11">账格密集排布·场景浓度</text>'
      + '<rect x="400" y="30" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="416" y="52" fill="var(--paper)" font-size="13">人设</text><text x="416" y="70" fill="' + DIM + '" font-size="11">执行者换位·位差新鲜度</text>'
      + '<rect x="60" y="158" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="76" y="180" fill="var(--paper)" font-size="13">装置</text><text x="76" y="198" fill="' + DIM + '" font-size="11">机制=信息差机器 / 实物=账载体</text>'
      + '<rect x="400" y="158" width="180" height="52" rx="6" fill="none" stroke="' + DIM + '"/><text x="416" y="180" fill="var(--paper)" font-size="13">信息差</text><text x="416" y="198" fill="' + DIM + '" font-size="11">谁知道什么·独立第四类</text>'
      + '<path d="M240 56 L270 92 M400 56 L370 92 M240 184 L270 148 M400 184 L370 148" stroke="' + DIM + '" stroke-width="1" stroke-dasharray="4 3"/>'
      + '</svg>';

    const sec = (no, t) => '<div class="og-title serif" style="margin-top:38px">第' + no + '章 · ' + t + '</div>';
    const p = (s) => '<p style="font-size:14px;line-height:1.95;color:var(--paper);margin:10px 0">' + s + '</p>';
    const pf = (s) => '<p style="font-size:13px;line-height:1.9;color:var(--metac);margin:8px 0 16px">' + s + '</p>';
    const box = (s) => '<div style="border-left:3px solid ' + G + ';padding:10px 14px;margin:14px 0;background:rgba(201,169,97,.06);font-size:13.5px;line-height:1.85;color:var(--paper)">' + s + '</div>';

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
      + pf('底账：体系实操/十四桶验证/拆解底账.md（全程逐版留痕）· 五册全本验证：离港／尽失／已空／诀别／成碑<br>叙事账本体系刊 · 创刊号 · 完</div>');
      return h;
    }
,

  paper2(){
    const G = 'var(--gold)', DIM = 'var(--tx3)', LINE = 'rgba(var(--gold-rgb,201,169,97),.25)';
    const h = '<div style="max-width:680px;margin:0 auto;padding:6px 14px 30px">'
      + '<div style="text-align:center;padding:18px 0 8px">'
      + '<div style="font-size:11px;letter-spacing:6px;color:' + DIM + '">体 系 刊 物</div>'
      + '<div style="font-size:25px;letter-spacing:5px;color:' + G + ';font-weight:600;margin:10px 0">' + this.esc("\u5c9b\u5c7f\u5bfc\u8bed\u5206\u6790\u4f53\u7cfb \u00b7 \u5168\u6807\u51c6") + '</div>'
      + '<div style="font-size:12px;color:' + DIM + ';letter-spacing:1px;line-height:1.9">第二期 · 2026-12-13<br>本期把导语分析整套体系完整固化——标准在此，走偏时回头再看</div>'
      + '</div>'
      + "<div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第一章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">总纲 · 一本导语＝一笔账＝一张卡</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">一张全书卡分三层，各管各的：<br><br><span style=\"color:var(--gold)\">账</span>——发生了什么。情节、动作、每一拍的账格与拍型。账上的东西挂<span style=\"color:var(--gold)\">事件标</span>（动作形态）。<br><br><span style=\"color:var(--gold)\">图</span>——信息怎么排给读者：什么顺序、什么时机、<span style=\"color:var(--gold)\">从谁嘴里出</span>。这是全书级的叙事选择（XF），一本书三到五个。<br><br><span style=\"color:var(--gold)\">笔</span>——每一句怎么落笔：修辞（句内）／镜头（拍内）／台词（句内）。这拍真用了刀法才挂<span style=\"color:var(--gold)\">技巧标</span>。<br><br>判断只问一句话：问<span style=\"color:var(--gold)\">\"这句／这画面写得狠不狠\"</span>→笔；问<span style=\"color:var(--gold)\">\"这个信息放在这个位置、让这个人说，对不对\"</span>→图；问<span style=\"color:var(--gold)\">\"发生了什么\"</span>→账。<br><br>情节动作（如\"他对我好\"）既不是笔也不是图，是<span style=\"color:var(--gold)\">账</span>——永远不许挂技巧标。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第二章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">定账 · 一句话账面＋四支柱</div><div style=\"font-size:13px;line-height:2;color:#4a4238\"><span style=\"color:var(--gold)\">一句话账面</span>：把这本书的账用一句话说清，<span style=\"color:var(--gold)\">因果链不许吞中间步</span>——错币动作必须写出来（\"他对我好\"不许省，因为没有这一步，后面的翻案就不成立）。<br><br><span style=\"color:var(--gold)\">四支柱</span>：画面／人设／装置／信息差，各引原句作证。四支柱回答\"这本书卖什么\"。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第三章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">流量池 · 词级钩子</div><div style=\"font-size:13px;line-height:2;color:#4a4238\"><span style=\"color:var(--gold)\">定义</span>：先天自带冲突、自带流量、自带焦点的词。不用上下文帮忙，词本身摆出来读者就想看。导语是流量词密度最高的地方，收集价值极高。<br><br><span style=\"color:var(--gold)\">判定三问</span>：<br>① 对照检验——把这个词换成中性词，流量掉不掉？掉＝流量词（\"死对头\"→\"另一个人\"：掉，是；\"铜牌\"→\"牌子\"：不掉，不是）。<br>② 自带冲突——不用解释，词本身装着对立/禁忌/悬念（\"共侍一夫\"四字摆出来冲突已在场）。<br>③ 调用联想——一词调用一整片现成画面库（\"翻牌子\"三字把宫廷/选择权整个联想包冲进脑海，哪怕原文写\"翻一块铜牌\"）。<br><br><span style=\"color:var(--gold)\">与卖点的分界</span>：流量词是<span style=\"color:var(--gold)\">词级</span>——拆出来单放依然带流量；卖点是<span style=\"color:var(--gold)\">结构级</span>——离开这本书就失效。词自己会说话＝流量词；结构在卖东西＝卖点。<br><br><span style=\"color:var(--gold)\">收集规格</span>：每词记三条——词＋为什么带流量（一句）＋例句锚（书·拍）。YC-05亲判示范：死对头（先天对立）／共侍一夫（反人伦关系奇观）／翻牌子（宫廷选择权联想包）——其余铜牌/补药是装置不入池，宁缺毋滥。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第四章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">原文纪律 · 一字不动按原书逐行</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">原文区是全卡基准：完整导语<span style=\"color:var(--gold)\">一字不动</span>，<span style=\"color:var(--gold)\">原书怎么换行就怎么换行</span>——不许把导语合并挤成一坨。全卡每个标签都必须能回指原文行。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第五章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">账链 · 逐拍切</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">逐拍拆：每拍＝原文＋<span style=\"color:var(--gold)\">账格</span>（十四账格：剥夺/打压/排除/惯例化/错币/宣言/退物/行动/仪式/无视/验证落空/身体付/真心付/位差）＋<span style=\"color:var(--gold)\">拍型</span>（六模型：记账/追悔/扑空/觉醒/新生/翻案）。<br><br><span style=\"color:var(--gold)\">事件标</span>＝这拍的动作形态（如翻铜牌/宠爱假象/医证翻案/错币回填/铜牌沉池）。挂标纪律：<span style=\"color:var(--gold)\">只从成长词库已验证归属挂</span>，库锚落在哪拍就挂哪拍，不凭印象。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第六章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">写法 · 图（信息怎么排）</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">本书命中的叙事选择各一条：<span style=\"color:var(--gold)\">编号＋选择理由（换了会怎样）＋例句锚</span>。<br><br>示范（YC-05）：对照开场——开场先堆三年假象蓄力，直接写毒杀就没有翻案落差；实物揭晓——翻案不借口供，药碗一翻账的定性当场成立；<span style=\"color:var(--gold)\">第三方验证</span>——真相借三叔伯（医生）之口出，换成她自己发现就成了自说自话。图管的就是\"从谁嘴里出\"。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第七章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">场景 · 实写三件</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">场景区必须写<span style=\"color:var(--gold)\">本书的空间实分析</span>，三件套：<span style=\"color:var(--gold)\">空间清单＋调度手法＋装置位</span>。禁拿\"库未命中\"当内容。<br><br>示范（YC-05）：空间1她的院子（梨花侧，三年空置）；空间2萧紫嫣的房（海棠侧，一墙之隔）；调度手法——<span style=\"color:var(--gold)\">不切空间·声音穿墙同框</span>（\"耳朵听着他们在隔壁说笑打闹\"——镜头不跟去隔壁，让隔壁的声音进她的院子：他在墙那边笑，她在这边沉铜牌，一墙之隔＝账面之差）；装置位——铜牌＝空间选择器，牌沉池＝她关掉自己这侧的开关。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第八章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">技巧 · 笔（三类刀法）</div><div style=\"font-size:13px;line-height:2;color:#4a4238\"><span style=\"color:var(--gold)\">修辞类（句内）</span>：排比等——改句式的整齐度和堆叠力度。排比要点：骨架相同＋≥3组＋排比后紧接翻转拍（堆得越高摔得越狠）。修辞类<span style=\"color:var(--gold)\">单例即可立卡</span>（修辞是语言常识，不需要跨书证明）。<br><br><span style=\"color:var(--gold)\">镜头类（拍内）</span>：同框对照、静物反差——改画面的组织方式。<br><br><span style=\"color:var(--gold)\">台词类（句内）</span>：语气反差、伪装句法——改台词的温度包装。伪装句法<span style=\"color:var(--gold)\">必须是引号内的真台词</span>（叙述句写的是情节不是技巧）。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第九章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">成长词库 · 四柜</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">四柜：<span style=\"color:var(--gold)\">人设柜／事件柜／技巧柜／流量词柜</span>。纪律：<span style=\"color:var(--gold)\">只增不改，名字定了永不换</span>——保证跨书对得上。<br><br><span style=\"color:var(--gold)\">新词处置流程</span>：新书出现候选词→四柜逐查→是旧词就归位认领（下次认得出\"这是静物反差\"）→不是就立新词：取名＋定义一句＋判例锚，入柜。每词必写<span style=\"color:var(--gold)\">近义边界</span>（和哪个词容易混、怎么分）——词库靠边界长大，不靠数量长大。</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第十章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">每日SOP · 七步</div><div style=\"font-size:13px;line-height:2;color:#4a4238\">扫榜后追妻文<span style=\"color:var(--gold)\">一本一张全书卡</span>：<br>⓪ 识别追妻文：A/B端承诺判定（她记恶死心走＝A端／他追悔＝B端），反击文剔（既不走A也不走B＝非追妻，不做卡）。<br>① 定账＋流量池：一句话账面（不吞步）＋四支柱＋流量词三问筛。<br>② 原文：一字不动逐行。<br>③ 账链：逐拍账格＋拍型，事件标查柜归位，技巧标只挂笔。<br>④ 写法：XF＋选择理由＋例句锚。<br>⑤ 场景：空间清单＋调度手法＋装置位，必写实分析。<br>⑥ 入库＋日记：新词走四柜流程；当晚写研究日记——只记认知级（新词/标准修正/作者裁决），核心思考路径沉淀进底层。<br><br><span style=\"color:var(--gold)\">交付前质检三问</span>：因果链吞步没？挂标全来自四柜已验证归属（无编造）没？场景实写（无\"未命中\"糊弄）没？</div></div><div style=\"margin:26px 0 0\"><div style=\"font-size:12px;color:var(--gold);letter-spacing:2px\">第十一章</div><div style=\"font-size:16.5px;color:var(--paper);font-weight:600;margin:4px 0 10px\">双遍对照检查法</div><div style=\"font-size:13px;line-height:2;color:#4a4238\"><span style=\"color:var(--gold)\">不许自己检查自己</span>——刚做完就自查等于自己糊弄自己。正确做法：<span style=\"color:var(--gold)\">跑两遍，对结果</span>。第一遍跑完落盘；第二遍不看第一遍的结果重新跑；然后把两遍产出逐项对照，差异处回到原始数据裁决（如词级优先：自带冲突的词收，事件描述不收）。40本首跑实测：骨架（拍数/账格/挂标）双源零差异；分析项（流量词）21本有差异，其中16本是同义表述、4处真分歧裁决归一。</div></div>"
      + '<div style="border-top:1px solid ' + LINE + ';margin-top:34px;padding-top:14px">'
      + '<div style="font-size:11px;color:' + DIM + ';line-height:2">底账：流量词标准v1 · 成长词库v1 · 导语每日SOP v2 · 全书卡40本（双遍对照版）<br>体系刊物 · 第二期 · 完</div></div>';
    return h;
  }
};
