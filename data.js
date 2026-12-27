// 221B 合租屋 4 人反差群像档案（各自配独立英国原生神经声线）
window.CAST_DATA = [
  {
    id: "xiaoman",
    name: "林小满",
    role: "研一社恐逆袭",
    voiceLabel: "伦敦女声 · Sonia",
    avatarImg: "assets/ep02_scene.webp",
    color: "#3b5998",
    bio: "研一新生，目标 90 天内从 5.5 憋屈直译逆袭到 7.5+ 拿奖学金与留英实习。",
    perk: "主角成长线 · 解锁全套精准组句大招",
    sampleAudio: "assets/audio/vn_objection_win.mp3",
    sampleLine: "We are working under a tight deadline, and I have already wrapped up my draft."
  },
  {
    id: "harrison",
    name: "Dr. Harrison",
    role: "冷面导师兼房东",
    voiceLabel: "英伦低音 · Ryan",
    avatarImg: "assets/cast_harrison.webp",
    color: "#1e293b",
    bio: "白天在研讨室扣你平时分，晚上穿着格子睡衣在合租屋厨房毒舌吐槽你烤糊的吐司。刀子嘴豆腐心。",
    perk: "好感 Lv.2 解锁私藏 7.5 学术写作金句库",
    sampleAudio: "assets/audio/vn_harrison_kitchen.mp3",
    sampleLine: "Good morning, Miss Lin. If your essay is as burnt as that toast, we are going to have a very long semester."
  },
  {
    id: "chloe",
    name: "Chloe",
    role: "毒舌社牛闺蜜",
    voiceLabel: "伦敦俏皮 · Libby",
    avatarImg: "assets/cast_chloe.webp",
    color: "#db2777",
    bio: "合租屋二楼的英国独立插画师，嘴上吐槽你中式英语，关键时刻最护短，带你伦敦省钱砍价破冰。",
    perk: "好感 Lv.2 解锁伦敦生活省钱隐藏番外",
    sampleAudio: "assets/audio/vn_chloe_warn.mp3",
    sampleLine: "Wait, nobody told you? Our grumpy landlord IS Dr. Harrison!"
  },
  {
    id: "oliver",
    name: "Oliver",
    role: "神秘卷王学长",
    voiceLabel: "英伦青年 · Thomas",
    avatarImg: "assets/cast_oliver.webp",
    color: "#0f766e",
    bio: "同系学霸兼助研竞争对手，表面冷漠毒舌，暗中在查学院一桩学术抄袭案，偶尔拉你当英文破案搭档。",
    perk: "好感 Lv.2 解锁职场面试与辩论反杀剧本",
    sampleAudio: "assets/audio/vn_leo_blame.mp3",
    sampleLine: "Honestly, Dr. Harrison, our literature review is incomplete because Xiaoman fell behind on her part."
  }
];

// 《221B 合租屋》第一季 EP 01 - EP 10 完整商业 V1 数据集
// 词源精选自工作区 4 份雅思权威词库（04 口语8分200搭配 + 03 7-9分100表达 + 02 ACL学术搭配 + 01 AWL570）
window.SEASON_DATA = [
  {
    id: "ep01",
    num: "EP 01",
    title: "凌晨 3:15 · 论文还差 800 字",
    free: true,
    location: "伦敦 · 24h 街角咖啡馆",
    hookTag: "第 1 集 · 赶 Due 惊魂",
    openingHook: "伦敦雨夜凌晨 3:15，9 点交稿，Word 突然卡了一下。先点画面词签热身，再决定怎么给英国导师发邮件。",
    nextTeaser: "下集预告：银行卡只剩 £12.40，明天伦敦超市结账社死现场……",
    sceneImg: "assets/ep01_scene1.webp",
    crisisImg: "assets/ep01_crisis.webp",
    // 双分镜连环看图点词（每幕只放 4 个词，画面通透、剧情连贯！）
    storyboards: [
      {
        title: "分镜 1/2 · 凌晨咖啡馆",
        img: "assets/ep01_scene1.webp",
        caption: "凌晨 3:15，窗外下着伦敦小雨，靠咖啡和意志力硬撑 9 点死线。",
        ids: ["ep01_1", "ep01_2", "ep01_3", "ep01_5"]
      },
      {
        title: "分镜 2/2 · 闪退危机",
        img: "assets/ep01_crisis.webp",
        caption: "凌晨 3:22，Word 突然闪退！厚厚文献还没啃完，要不要给导师发延期邮件？",
        ids: ["ep01_4", "ep01_6", "ep01_7", "ep01_8"]
      }
    ],
    hotspots: [
      {
        id: "ep01_1", phrase: "pull an all-nighter", phonetic: "/pʊl ən ˌɔːlˈnaɪtər/", cn: "熬通宵赶工", tag: "口语高频",
        band55: "I stayed up all night to finish my paper.",
        band75: "I had to pull an all-nighter to wrap up my dissertation draft before nine.",
        highlight: "pull an all-nighter",
        synonyms: [{ en: "burn the midnight oil", cn: "挑灯夜战" }, { en: "work around the clock", cn: "连轴转" }],
        tip: "别老说 stay up late，口语里说赶作业熬通宵，母语者几乎都用 pull an all-nighter。",
        audioPhrase: "assets/audio/p1_phrase.mp3", audioSent: "assets/audio/p1_sent.mp3",
        dotX: 22, dotY: 26, labelX: 29, labelY: 11
      },
      {
        id: "ep01_2", phrase: "boost concentration", phonetic: "/buːst ˌkɒnsnˈtreɪʃn/", cn: "提神专注 / 提高注意力", tag: "精准搭配",
        band55: "Drinking coffee helps me focus more when I study.",
        band75: "A strong cup of coffee helps me boost concentration during late-night study sessions.",
        highlight: "boost concentration",
        synonyms: [{ en: "stay focused", cn: "保持专注" }, { en: "sharpen my focus", cn: "集中注意力" }],
        tip: "boost concentration 精准自然，雅思口语和写作大作文都能直接套用。",
        audioPhrase: "assets/audio/p2_phrase.mp3", audioSent: "assets/audio/p2_sent.mp3",
        dotX: 21, dotY: 61, labelX: 23, labelY: 43
      },
      {
        id: "ep01_3", phrase: "tight deadline", phonetic: "/taɪt ˈdedlaɪn/", cn: "紧迫的截止日期", tag: "口语写作通用",
        band55: "I have very little time left to finish my essay.",
        band75: "Working under a tight deadline forces me to stay disciplined and avoid distractions.",
        highlight: "tight deadline",
        synonyms: [{ en: "strict deadline", cn: "严格死线" }, { en: "pressing schedule", cn: "紧张日程" }],
        tip: "英语里说截止期紧，最地道的动宾/偏正搭配是 under a tight deadline，比 short time 准确得多。",
        audioPhrase: "assets/audio/p3_phrase.mp3", audioSent: "assets/audio/p3_sent.mp3",
        dotX: 43, dotY: 70, labelX: 41, labelY: 55
      },
      {
        id: "ep01_4", phrase: "wade through dense literature", phonetic: "/weɪd θruː dens ˈlɪtrətʃər/", cn: "硬啃晦涩文献", tag: "学术口语",
        band55: "I have to read many hard academic books.",
        band75: "Graduate students spend half their week wading through dense academic literature.",
        highlight: "wading through dense academic literature",
        synonyms: [{ en: "digest complex readings", cn: "啃懂文献" }, { en: "sift through sources", cn: "筛查资料" }],
        tip: "wade 本意是蹚深水艰难前行，形容硬啃英文论文画面感拉满。",
        audioPhrase: "assets/audio/p4_phrase.mp3", audioSent: "assets/audio/p4_sent.mp3",
        dotX: 91, dotY: 73, labelX: 79, labelY: 61
      },
      {
        id: "ep01_5", phrase: "grab a quick bite", phonetic: "/ɡræb ə kwɪk baɪt/", cn: "随便垫一口", tag: "日常必用",
        band55: "I only had time to eat a small bread fast.",
        band75: "I barely had time to grab a quick bite before my morning seminar started.",
        highlight: "grab a quick bite",
        synonyms: [{ en: "eat on the go", cn: "边走边吃" }, { en: "fuel up", cn: "补充能量" }],
        tip: "赶早八匆忙吃口面包，别说 eat breakfast quickly，直接说 grab a quick bite。",
        audioPhrase: "assets/audio/p5_phrase.mp3", audioSent: "assets/audio/p5_sent.mp3",
        dotX: 34, dotY: 89, labelX: 23, labelY: 76
      },
      {
        id: "ep01_6", phrase: "request a brief extension", phonetic: "/rɪˈkwest ə briːf ɪkˈstenʃn/", cn: "申请短暂延期", tag: "留学救命",
        band55: "Can you give me two more days for homework?",
        band75: "Would it be possible to request a brief extension due to unexpected technical issues?",
        highlight: "request a brief extension",
        synonyms: [{ en: "push back the deadline", cn: "推迟截止期" }, { en: "mitigating circumstances", cn: "特殊情况申报" }],
        tip: "给英国导师发邮件千万别写 give me more time，用 request a brief extension 才得体。",
        audioPhrase: "assets/audio/p6_phrase.mp3", audioSent: "assets/audio/p6_sent.mp3",
        dotX: 64, dotY: 91, labelX: 69, labelY: 81
      },
      {
        id: "ep01_7", phrase: "feel overwhelmed", phonetic: "/fiːl ˌəʊvəˈwelmd/", cn: "感到不堪重负 / 压力过大", tag: "7.5 精准词",
        band55: "I felt very stressed because there were too many tasks.",
        band75: "It is completely normal to feel overwhelmed when several assignments fall in the same week.",
        highlight: "feel overwhelmed",
        synonyms: [{ en: "under heavy pressure", cn: "承受巨大压力" }, { en: "stretched thin", cn: "分身乏术" }],
        tip: "overwhelmed 是雅思口语和写作表达“忙不过来、压得喘不过气”最准确的高分核心词。",
        audioPhrase: "assets/audio/p7_phrase.mp3", audioSent: "assets/audio/p7_sent.mp3",
        dotX: 52, dotY: 16, labelX: 74, labelY: 12
      },
      {
        id: "ep01_8", phrase: "wrap up a draft", phonetic: "/ræp ʌp ə drɑːft/", cn: "收尾初稿 / 完成草稿", tag: "高频实操",
        band55: "I need one more hour to finish writing my paper.",
        band75: "I just need one more hour to wrap up the final draft before submitting it online.",
        highlight: "wrap up the final draft",
        synonyms: [{ en: "finalize a report", cn: "定稿报告" }, { en: "polish the conclusion", cn: "润色结尾" }],
        tip: "比泛泛的 finish writing 更精准具体，留学写论文、职场写报告天天用。",
        audioPhrase: "assets/audio/p8_phrase.mp3", audioSent: "assets/audio/p8_sent.mp3",
        dotX: 88, dotY: 42, labelX: 82, labelY: 32
      }
    ],
    // 《221B 合租屋》终极融合互动剧（4角色原声 + 大脑三声部 + 一键中英 + 逆转裁判式精准组句反杀！）
    storyGraph: {
      startNode: "start",
      totalBadEnds: 3,
      nodes: {
        start: {
          img: "assets/ep01_crisis.webp",
          mood: "neutral",
          badge: "第 1 幕 · 凌晨闪退",
          time: "03:22 AM · 伦敦雨夜咖啡馆",
          speaker: "林小满（脑内三声部激烈吵架）",
          enLine: "My laptop just froze and wiped 500 words — five hours before a tight deadline!",
          text: "完蛋！Word 闪退丢了刚写的 500 字，离 9 点交稿只剩 5 个多小时。你脑子里的三个小人瞬间吵了起来——听谁的？",
          choices: [
            { tag: "🔵 理性学术脑", tagType: "logic", text: "冷静给冷面导师 Dr. Harrison 发邮件，礼貌申请 24 小时延期", next: "email_draft", profDelta: 5, energyDelta: 0 },
            { tag: "🟠 毒舌社牛脑", tagType: "bold", text: "不发邮件！直接敲开二楼室友 Chloe 的门，一边吃宵夜一边硬刚", next: "kitchen_twist", profDelta: 0, energyDelta: -10 },
            { tag: "🔴 社恐摆烂脑", tagType: "panic", text: "不吃不喝狂灌三杯美式，闭着眼睛硬扛到天亮！", next: "bad_caffeine", profDelta: 0, energyDelta: -40 }
          ]
        },
        email_draft: {
          img: "assets/ep01_scene1.webp",
          mood: "neutral",
          badge: "第 2 幕 · 邮件生死局",
          time: "03:28 AM · 发给冷面导师",
          speaker: "收件人：Dr. Harrison",
          enLine: "Choose the most accurate, polite email opening to request an extension.",
          text: "英国老教授出了名严格。邮件正文第一句怎么写，才能既精准又不踩雷？",
          choices: [
            { tag: "🔵 理性学术脑 · 精准礼貌", tagType: "logic", text: "Dear Dr. Harrison, would it be possible to request a brief extension due to unexpected technical issues?", next: "kitchen_twist", profDelta: 20, energyDelta: 10 },
            { tag: "🔴 社恐摆烂脑 · 中式直译", tagType: "panic", text: "Teacher, my computer broken and I am very tired. Please give me one more day.", next: "bad_email", profDelta: -30, energyDelta: -10 }
          ]
        },
        bad_email: {
          img: "assets/ep01_fail.webp",
          mood: "bad",
          badEndId: "be1",
          badge: "💀 翻车彩蛋 1/3 · 教授秒拒",
          time: "03:35 AM · 收到冷漠回复",
          speaker: "Dr. Harrison（居然还没睡）",
          audio: "assets/audio/vn_harrison_cold.mp3",
          enLine: "Please refer to the module handbook. Late submissions incur a 10% penalty per day.",
          text: "大学里绝对不能叫教授 Teacher，please give me 更像命令。你手一抖，连咖啡都打翻在桌上……",
          choices: [
            { tag: "↺ 错题本回溯", text: "时光倒流！用精准礼貌的 request a brief extension 重发", next: "email_draft", profDelta: 30, energyDelta: 10 }
          ]
        },
        bad_caffeine: {
          img: "assets/ep01_fail.webp",
          mood: "bad",
          badEndId: "be2",
          badge: "💀 翻车彩蛋 2/3 · 咖啡因过载",
          time: "06:10 AM · 趴桌阵亡",
          speaker: "系统警报 · 精力归零",
          enLine: "Three espressos on an empty stomach left you completely overwhelmed.",
          text: "空腹三杯浓缩直接心悸手抖，还没收尾初稿就趴在键盘上睡着了……",
          choices: [
            { tag: "↺ 错题本回溯", text: "读档重来！听理性脑的话，稳妥处理", next: "start", profDelta: 0, energyDelta: 40 }
          ]
        },
        kitchen_twist: {
          img: "assets/ep06_scene.webp",
          mood: "good",
          badge: "221B 厨房 · 意外撞见",
          time: "08:05 AM · 合租屋公共厨房",
          speaker: "新房东竟然是 Dr. Harrison！",
          audio: "assets/audio/vn_harrison_kitchen.mp3",
          enLine: "Good morning, Miss Lin. If your essay is as burnt as that toast, we are going to have a very long semester.",
          text: "你顶着黑眼圈下楼烤吐司，一抬头彻底石化——穿着格子睡衣端着红茶的新房东，竟然就是你的冷面导师 Dr. Harrison！旁边 Chloe 赶紧凑过来小声救场：",
          extraAudio: "assets/audio/vn_chloe_warn.mp3",
          extraSpeaker: "🔊 听 Chloe 偷偷吐槽",
          choices: [
            { tag: "🔵 理性应对 · 稳住阵脚", tagType: "logic", text: "Good morning, Dr. Harrison! I've wrapped up the draft — just grabbing a quick bite before your seminar.", next: "objection_battle", profDelta: 15, energyDelta: 15 },
            { tag: "🟠 社牛自嘲 · 化解尴尬", tagType: "bold", text: "Coffee helps me boost concentration, Dr. Harrison — promise my essay is much better than my toast!", next: "objection_battle", profDelta: 20, energyDelta: 15 }
          ]
        },
        objection_battle: {
          img: "assets/ep07_scene.webp",
          mood: "neutral",
          isObjection: true,
          badge: "⚖️ 逆转反击时刻 · 课堂甩锅",
          time: "09:12 AM · 大学玻璃研讨室",
          speaker: "摆烂队友 Leo 当众甩锅给你！",
          audio: "assets/audio/vn_leo_blame.mp3",
          enLine: "Honestly, Dr. Harrison, our literature review is incomplete because Xiaoman fell behind on her part.",
          text: "早八研讨课上，昨晚全程刷手机的队友居然反咬一口，当着全班和房东导师的面说你拖了后腿！把下面的英文词块按正确语序组好，当场回击。",
          objectionHint: "拼出反击金句：我们正面临紧迫的死线，但我已经收尾了自己的初稿。",
          objectionAnswer: "We are working under a tight deadline, and I have already wrapped up my draft.",
          objectionAudio: "assets/audio/vn_objection_win.mp3",
          objectionChunks: ["We are working", "under a tight deadline,", "and I have already", "wrapped up my draft."],
          nextOnWin: "ending_true",
          nextOnFail: "bad_seminar"
        },
        bad_seminar: {
          img: "assets/ep01_fail.webp",
          mood: "bad",
          badEndId: "be3",
          badge: "💀 翻车彩蛋 3/3 · 没接住反击",
          time: "09:14 AM · 空气突然安静",
          speaker: "全班目光齐刷刷看向你",
          enLine: "Hesitating in a seminar lets a slacker steal credit for your hard work.",
          text: "语序一乱没说出口，队友得意地挑了挑眉，Dr. Harrison 皱着眉在成绩单上画了个问号……",
          choices: [
            { tag: "↺ 重新拍桌反击！", text: "深吸一口气，精准组句把锅甩回去！", next: "objection_battle", profDelta: 0, energyDelta: 10 }
          ]
        },
        ending_true: {
          img: "assets/ep10_scene.webp",
          mood: "good",
          isEnding: true,
          badge: "🏆 逆转通关 · 导师破例点头",
          time: "10:15 AM · 伦敦雨过天晴",
          speaker: "Dr. Harrison 罕见赞许",
          audio: "assets/audio/vn_harrison_praise.mp3",
          enLine: "Well articulated, Miss Lin. That is the kind of precision I expect in my seminar. See me in the kitchen later.",
          text: "话音刚落全班安静了两秒，Dr. Harrison 嘴角微不可察地上扬了一毫米：“晚上厨房见。”——下集预告：晚上交房租发现卡里只剩 £12.40，Chloe 带你去超市极限省钱，却意外撞见 Oliver 藏在文件夹里的神秘举报信……",
          choices: []
        }
      }
    },
    crisisSteps: [],
    // 24 题翻倍深度强化：同一核心表达在 3~4 个不同场景与句型中反复激活（4 波次 × 6 题）
    bossQuestions: [
      // Wave 1 (6题): 3 题听音选原词 + 3 题明确标注的同义转换 (5.5->7.5)
      { wave: 1, type: "listen", cnHint: "Wave 1 · 听音选原词", answer: "boost concentration", audio: "assets/audio/p2_phrase.mp3", choices: ["boost concentration", "tight deadline", "feel overwhelmed", "wrap up a draft"] },
      { wave: 1, type: "listen", cnHint: "Wave 1 · 听音选原词", answer: "feel overwhelmed", audio: "assets/audio/p7_phrase.mp3", choices: ["grab a quick bite", "feel overwhelmed", "pull an all-nighter", "request a brief extension"] },
      { wave: 1, type: "listen", cnHint: "Wave 1 · 听音选原词", answer: "wrap up a draft", audio: "assets/audio/p8_phrase.mp3", choices: ["boost concentration", "wade through dense literature", "wrap up a draft", "tight deadline"] },
      { wave: 1, type: "upgrade", prompt55: "I have very little time left to finish my work", cnHint: "紧迫的截止日期", answer: "tight deadline", audio: "assets/audio/p3_phrase.mp3", choices: ["tight deadline", "short clock", "fast calendar", "small schedule"] },
      { wave: 1, type: "upgrade", prompt55: "Can you give me two more days for my essay?", cnHint: "礼貌申请短暂延期", answer: "request a brief extension", audio: "assets/audio/p6_phrase.mp3", choices: ["ask more time", "request a brief extension", "push the homework", "borrow extra days"] },
      { wave: 1, type: "upgrade", prompt55: "I have to read many hard academic books", cnHint: "硬啃晦涩学术文献", answer: "wade through dense literature", audio: "assets/audio/p4_phrase.mp3", choices: ["watch heavy books", "wade through dense literature", "walk in the library", "open big articles"] },

      // Wave 2 (6题): 多场景语境填空（同一核心表达换到实习/留学/考场/出行全新语境！）
      { wave: 2, type: "cloze", sentenceBefore: "Our internship team is working under a ", sentenceAfter: " to launch the client report.", cnHint: "职场实习场景：截止日期很紧", answer: "tight deadline", audio: "assets/audio/ep01_cz01.mp3", choices: ["tight deadline", "quick bite", "brief extension", "dense literature"] },
      { wave: 2, type: "cloze", sentenceBefore: "Moving to a new country alone can make anyone ", sentenceAfter: " at first.", cnHint: "留学适应场景：起初不堪重负", answer: "feel overwhelmed", audio: "assets/audio/ep01_cz02.mp3", choices: ["boost concentration", "feel overwhelmed", "wrap up a draft", "pull an all-nighter"] },
      { wave: 2, type: "cloze", sentenceBefore: "Taking a ten-minute walk outside really helps ", sentenceAfter: " before an exam.", cnHint: "备考提神场景：出门散步提高专注力", answer: "boost concentration", audio: "assets/audio/ep01_cz03.mp3", choices: ["boost concentration", "request a brief extension", "feel overwhelmed", "grab a quick bite"] },
      { wave: 2, type: "cloze", sentenceBefore: "I plan to ", sentenceAfter: " tonight so I can proofread it tomorrow.", cnHint: "写作规划场景：今晚先收尾终稿", answer: "wrap up the final draft", audio: "assets/audio/ep01_cz04.mp3", choices: ["pull an all-nighter", "wrap up the final draft", "wade through literature", "feel overwhelmed"] },
      { wave: 2, type: "cloze", sentenceBefore: "She had to ", sentenceAfter: " to prepare for her morning presentation.", cnHint: "答辩前夜场景：不得不熬通宵准备", answer: "pull an all-nighter", audio: "assets/audio/ep01_cz05.mp3", choices: ["grab a quick bite", "boost concentration", "pull an all-nighter", "request an extension"] },
      { wave: 2, type: "cloze", sentenceBefore: "We only had fifteen minutes to ", sentenceAfter: " at the train station.", cnHint: "车站赶车场景：只来得及随便垫一口", answer: "grab a quick bite", audio: "assets/audio/ep01_cz06.mp3", choices: ["wrap up a draft", "grab a quick bite", "feel overwhelmed", "boost concentration"] },

      // Wave 3 (6题): 用词组句 · 校园/论文核心场景 (6句)
      { wave: 3, type: "build", cnHint: "组句 1/12（论文场景）：我不得不熬通宵写完论文。", answer: "I had to pull an all-nighter to finish my essay.", audio: "assets/audio/ep01_sb01.mp3", chunks: ["I had to", "pull an all-nighter", "to finish", "my essay."] },
      { wave: 3, type: "build", cnHint: "组句 2/12（熬夜场景）：深夜喝咖啡能帮我提神专注。", answer: "Coffee helps me boost concentration late at night.", audio: "assets/audio/ep01_sb02.mp3", chunks: ["Coffee helps me", "boost concentration", "late at", "night."] },
      { wave: 3, type: "build", cnHint: "组句 3/12（死线场景）：我们这周的截止日期非常紧迫。", answer: "We are working under a very tight deadline this week.", audio: "assets/audio/ep01_sb03.mp3", chunks: ["We are working", "under a very", "tight deadline", "this week."] },
      { wave: 3, type: "build", cnHint: "组句 4/12（学术场景）：研究生经常需要阅读晦涩的学术文献。", answer: "Graduate students often read dense academic literature.", audio: "assets/audio/ep01_sb04.mp3", chunks: ["Graduate students", "often read", "dense academic", "literature."] },
      { wave: 3, type: "build", cnHint: "组句 5/12（早八场景）：上课前我几乎没时间随便垫一口。", answer: "I barely had time to grab a quick bite before class.", audio: "assets/audio/ep01_sb05.mp3", chunks: ["I barely", "had time", "to grab a quick bite", "before class."] },
      { wave: 3, type: "build", cnHint: "组句 6/12（邮件场景）：请问可以申请短暂延期吗？", answer: "Would it be possible to request a brief extension?", audio: "assets/audio/ep01_sb06.mp3", chunks: ["Would it be", "possible to", "request a", "brief extension?"] },

      // Wave 4 (6题): 用词组句 · 同词变体与全新场景迁移 (6句 — 真正举一反三！)
      { wave: 4, type: "build", cnHint: "组句 7/12（效率场景）：短暂休息比刷手机更能提高专注力。", answer: "Short breaks can boost concentration far better than scrolling.", audio: "assets/audio/ep01_sb11.mp3", chunks: ["Short breaks", "can boost concentration", "far better", "than scrolling."] },
      { wave: 4, type: "build", cnHint: "组句 8/12（变体迁移）：他对突如其来的日程变动感到不堪重负。", answer: "He felt overwhelmed by the sudden change in schedule.", audio: "assets/audio/ep01_sb12.mp3", chunks: ["He felt overwhelmed", "by the", "sudden change", "in schedule."] },
      { wave: 4, type: "build", cnHint: "组句 9/12（过去式变体）：我们赶在截止期前收尾了初稿。", answer: "We wrapped up the draft right before the deadline.", audio: "assets/audio/ep01_sb13.mp3", chunks: ["We wrapped up", "the draft", "right before", "the deadline."] },
      { wave: 4, type: "build", cnHint: "组句 10/12（第三人称变体）：她通过邮件礼貌地申请了短暂延期。", answer: "She politely requested a brief extension by email.", audio: "assets/audio/ep01_sb14.mp3", chunks: ["She politely", "requested a", "brief extension", "by email."] },
      { wave: 4, type: "build", cnHint: "组句 11/12（职场迁移）：在紧迫的死线下工作需要清晰的优先级。", answer: "Working under a tight deadline requires clear priorities.", audio: "assets/audio/ep01_sb15.mp3", chunks: ["Working under", "a tight deadline", "requires", "clear priorities."] },
      { wave: 4, type: "build", cnHint: "组句 12/12（出行迁移）：趁火车发车前我们先随便垫一口吧。", answer: "Let us grab a quick bite before the train leaves.", audio: "assets/audio/ep01_sb16.mp3", chunks: ["Let us", "grab a quick bite", "before the", "train leaves."] }
    ],
    // STEP 4: 考场实战包（60秒 Part 2 范答 + Task 2 书面替换 + 变速跟读录音）
    examPack: {
      part2Topic: "Describe a time when you had to work under a tight deadline.",
      part2TopicCn: "描述一次你顶着紧迫截止期完成任务的经历（雅思口语 Part 2 高频真题）",
      part2Audio: "assets/audio/ep01_part2_model.mp3",
      part2Highlights: [
        "tight deadline", "feel overwhelmed", "wade through dense literature",
        "request a brief extension", "grab a quick bite", "boost concentration",
        "pull an all-nighter", "wrap up the final draft"
      ],
      part2Text: "I'd like to talk about a time last winter when I had to work under a very tight deadline for my postgraduate dissertation proposal in London. To be honest, I started to feel overwhelmed earlier that week because I had to wade through dense literature from dozens of journals while still attending morning seminars. The worst moment came at three in the morning when my laptop suddenly froze and wiped five hundred words. At first, I considered emailing my supervisor to request a brief extension due to unexpected technical issues. However, I decided to grab a quick bite, make a strong cup of coffee to boost concentration, and pull an all-nighter to recover the missing section. By seven o'clock, I finally managed to wrap up the final draft and submit it on time. Looking back, it taught me how important clear planning is when you are working under pressure.",
      part2Outline: "① 交代背景（去年冬天伦敦写开题报告，死线很紧）→ ② 铺垫压力（边上早课边啃文献，开始不堪重负）→ ③ 冲突高潮（凌晨三点电脑闪退丢 500 字，纠结是否申请延期）→ ④ 解决与收尾（吃点东西喝咖啡提神熬通宵，七点定稿按时提交，收获时间规划感悟）。",
      task2Pairs: [
        { spoken: "pull an all-nighter", written: "experience severe sleep deprivation" },
        { spoken: "tight deadline", written: "meet stringent academic deadlines" },
        { spoken: "feel overwhelmed", written: "cope with excessive academic pressure" },
        { spoken: "boost concentration", written: "enhance cognitive focus and productivity" }
      ],
      task2Sentence: "While working under stringent academic deadlines can foster time-management skills, excessive workloads often cause university students to feel overwhelmed and suffer from sleep deprivation, which ultimately undermines their cognitive focus and long-term productivity.",
      task2Audio: "assets/audio/ep01_task2_sent.mp3",
      shadowLines: [
        { en: "We are working under a very tight deadline this week.", cn: "我们这周的截止日期非常紧迫。", audio: "assets/audio/ep01_sb03.mp3" },
        { en: "Would it be possible to request a brief extension?", cn: "请问可以申请短暂延期吗？", audio: "assets/audio/ep01_sb06.mp3" },
        { en: "Short breaks can boost concentration far better than scrolling.", cn: "短暂休息比刷手机更能提高专注力。", audio: "assets/audio/ep01_sb11.mp3" }
      ]
    }
  },

  {
    id: "ep02",
    num: "EP 02",
    title: "月底吃土 · 伦敦超市账单惊魂",
    free: true,
    location: "伦敦 · 街区超市生鲜区",
    hookTag: "第 2 集 · 钱包警报",
    openingHook: "交完房租银行卡只剩 £12.40，结账前盯着一盒进口草莓陷入沉思——这集学会关于花钱和省钱的 6 组高分表达。",
    nextTeaser: "下集预告：深夜饥肠辘辘，街角小馆一碗热汤面直接救活……",
    sceneImg: "assets/ep02_scene.webp",
    crisisImg: "assets/ep02_scene.webp",
    hotspots: [
      {
        id: "ep02_1", phrase: "flat broke", phonetic: "/flæt brəʊk/", cn: "身无分文 / 月底吃土", tag: "口语8分",
        band55: "I have no money left at the end of the month.",
        band75: "After paying London rent, I'm completely flat broke until my next transfer arrives.",
        highlight: "flat broke",
        synonyms: [{ en: "tight on a budget", cn: "预算紧张" }, { en: "strapped for cash", cn: "手头拮据" }],
        tip: "比 I have no money 地道十倍，聊消费和学生生活必用。",
        audioPhrase: "assets/audio/ep02_1_p.mp3", audioSent: "assets/audio/ep02_1_s.mp3",
        dotX: 30, dotY: 48, labelX: 25, labelY: 13
      },
      {
        id: "ep02_2", phrase: "cost an arm and a leg", phonetic: "/kɒst ən ɑːm ənd ə leɡ/", cn: "贵到离谱 / 贵得要命", tag: "高频习语",
        band55: "Imported fruit in London is very expensive.",
        band75: "A tiny box of imported berries can cost an arm and a leg here.",
        highlight: "cost an arm and a leg",
        synonyms: [{ en: "prohibitively expensive", cn: "贵得望而却步（写作）" }, { en: "break the bank", cn: "掏空钱包" }],
        tip: "口语说贵得离谱用 cost an arm and a leg，大作文换成 prohibitively expensive。",
        audioPhrase: "assets/audio/ep02_2_p.mp3", audioSent: "assets/audio/ep02_2_s.mp3",
        dotX: 76, dotY: 28, labelX: 74, labelY: 14
      },
      {
        id: "ep02_3", phrase: "budget-friendly", phonetic: "/ˈbʌdʒɪt ˈfrendli/", cn: "平价实惠 / 性价比高", tag: "口语8分",
        band55: "I want to buy cheap food that is still good.",
        band75: "Yellow-sticker aisles are a lifesaver when you're hunting for budget-friendly groceries.",
        highlight: "budget-friendly",
        synonyms: [{ en: "cost-effective", cn: "划算的" }, { en: "affordable", cn: "负担得起的" }],
        tip: "cheap 有时候带“廉价劣质”感，夸东西平价好用一定说 budget-friendly。",
        audioPhrase: "assets/audio/ep02_3_p.mp3", audioSent: "assets/audio/ep02_3_s.mp3",
        dotX: 25, dotY: 82, labelX: 25, labelY: 66
      },
      {
        id: "ep02_4", phrase: "high-end products", phonetic: "/ˌhaɪ ˈend ˈprɒdʌkts/", cn: "高端商品 / 轻奢货", tag: "写作通用",
        band55: "Those are very expensive luxury things.",
        band75: "Supermarkets always place high-end products right at eye level to tempt shoppers.",
        highlight: "high-end products",
        synonyms: [{ en: "upmarket goods", cn: "高档商品" }, { en: "premium items", cn: "高端单品" }],
        tip: "口语和写作聊消费主义时高频出现，精准又高级。",
        audioPhrase: "assets/audio/ep02_4_p.mp3", audioSent: "assets/audio/ep02_4_s.mp3",
        dotX: 84, dotY: 50, labelX: 76, labelY: 42
      },
      {
        id: "ep02_5", phrase: "weigh up the pros and cons", phonetic: "/weɪ ʌp ðə prəʊz ənd kɒnz/", cn: "权衡利弊", tag: "7-9分核心",
        band55: "I think about the good and bad sides before buying.",
        band75: "I always weigh up the pros and cons before making any impulse purchase.",
        highlight: "weigh up the pros and cons",
        synonyms: [{ en: "think twice", cn: "三思" }, { en: "evaluate the trade-offs", cn: "评估取舍" }],
        tip: "Part 3 聊决策、购物、选专业都能无缝套用的万能高分短语。",
        audioPhrase: "assets/audio/ep02_5_p.mp3", audioSent: "assets/audio/ep02_5_s.mp3",
        dotX: 52, dotY: 64, labelX: 46, labelY: 54
      },
      {
        id: "ep02_6", phrase: "make ends meet", phonetic: "/meɪk endz miːt/", cn: "勉强收支平衡", tag: "留学必备",
        band55: "It is hard to have enough money for daily life.",
        band75: "Many students take part-time shifts just to make ends meet in big cities.",
        highlight: "make ends meet",
        synonyms: [{ en: "get by", cn: "勉强应付" }, { en: "keep living costs down", cn: "压低生活成本" }],
        tip: "聊大城市生活成本高、学生兼职，用 make ends meet 瞬间像母语者。",
        audioPhrase: "assets/audio/ep02_6_p.mp3", audioSent: "assets/audio/ep02_6_s.mp3",
        dotX: 76, dotY: 86, labelX: 74, labelY: 74
      }
    ],
    crisisSteps: [
      {
        time: "19:45 PM · 超市货架前", sender: "朋友问你为什么盯着打折面包",
        situation: "朋友看到你把进口草莓放回货架，拿了打折吐司，笑着问：“最近怎么这么省？”怎么回最地道？",
        options: [
          { text: "Because I have zero money and that fruit is very much expensive.", tag: "中式平庸", isCorrect: false, replySender: "朋友", replyText: "Haha 'very much expensive'? Tough month huh!", feedback: "very much expensive 是典型语法错，直接用 flat broke + cost an arm and a leg。" },
          { text: "Honestly, I'm flat broke after rent! Those berries cost an arm and a leg, so I'm sticking to budget-friendly stuff.", tag: "地道满分", isCorrect: true, replySender: "朋友", replyText: "Tell me about it! London prices are wild. Let's split a big pack of pasta.", feedback: "三连击自然流畅，完全没有背模板的僵硬感。" }
        ]
      }
    ],
    bossQuestions: [
      { type: "upgrade", prompt55: "have no money left at all", cnHint: "身无分文", answer: "flat broke", audio: "assets/audio/ep02_1_p.mp3", choices: ["flat broke", "zero coin", "empty hand", "poor pocket"] },
      { type: "listen", cnHint: "盲听选出你听到的短语", answer: "cost an arm and a leg", audio: "assets/audio/ep02_2_p.mp3", choices: ["make ends meet", "cost an arm and a leg", "budget-friendly", "high-end products"] },
      { type: "build", cnHint: "点词块拼出：在买之前我会先权衡利弊。", answer: "I always weigh up the pros and cons", audio: "assets/audio/ep02_5_s.mp3", chunks: ["I always", "weigh up", "the pros", "and cons"] }
    ]
  },

  {
    id: "ep03",
    num: "EP 03",
    title: "深夜干饭 · 街角小馆的热汤救赎",
    free: true,
    location: "伦敦唐人街 · 深夜拉面馆",
    hookTag: "第 3 集 · 深夜治愈",
    openingHook: "忙完一整天推开街角小馆的门，热气扑面而来。这集把“好吃、氛围暖、常去宝藏店”的地道说法一次打包。",
    nextTeaser: "下集预告：终于等到周末！本想去健身房，结果在沙发上刷剧停不下来……",
    sceneImg: "assets/ep03_scene.webp",
    crisisImg: "assets/ep03_scene.webp",
    hotspots: [
      {
        id: "ep03_1", phrase: "wolf something down", phonetic: "/wʊlf ˈsʌmθɪŋ daʊn/", cn: "狼吞虎咽地吃", tag: "口语8分",
        band55: "I was so hungry that I ate my noodles very fast.",
        band75: "I was starving after class, so I wolfed down the whole bowl in five minutes.",
        highlight: "wolfed down",
        synonyms: [{ en: "devour", cn: "大快朵颐" }, { en: "polish off", cn: "光盘扫光" }],
        tip: "wolf 当动词用，像狼一样吞下去，讲美食故事画面感直接拉满。",
        audioPhrase: "assets/audio/ep03_1_p.mp3", audioSent: "assets/audio/ep03_1_s.mp3",
        dotX: 52, dotY: 74, labelX: 48, labelY: 59
      },
      {
        id: "ep03_2", phrase: "scrumptious", phonetic: "/ˈskrʌmpʃəs/", cn: "绝美好吃 / 垂涎欲滴", tag: "替换 delicious",
        band55: "The broth and soft egg are very delicious.",
        band75: "The rich broth was absolutely scrumptious on a freezing rainy night.",
        highlight: "scrumptious",
        synonyms: [{ en: "mouth-watering", cn: "令人垂涎" }, { en: "to die for", cn: "好吃到爆" }],
        tip: "考官一天听 50 遍 delicious，换个 scrumptious 立刻耳朵一亮。",
        audioPhrase: "assets/audio/ep03_2_p.mp3", audioSent: "assets/audio/ep03_2_s.mp3",
        dotX: 42, dotY: 84, labelX: 25, labelY: 74
      },
      {
        id: "ep03_3", phrase: "go-to place", phonetic: "/ˈɡəʊ tuː pleɪs/", cn: "常去的首选宝藏地", tag: "口语必用",
        band55: "This is the restaurant I always like to go to.",
        band75: "Whenever I'm stressed, this tiny noodle bar is my go-to place.",
        highlight: "go-to place",
        synonyms: [{ en: "regular hangout", cn: "常驻据点" }, { en: "hidden gem", cn: "宝藏小店" }],
        tip: "聊最喜欢的咖啡馆、餐厅、自习室，用 my go-to place 极其地道。",
        audioPhrase: "assets/audio/ep03_3_p.mp3", audioSent: "assets/audio/ep03_3_s.mp3",
        dotX: 22, dotY: 22, labelX: 26, labelY: 12
      },
      {
        id: "ep03_4", phrase: "warm ambience", phonetic: "/wɔːm ˈæmbiəns/", cn: "温馨的氛围感", tag: "高级名词",
        band55: "The restaurant has a very nice and warm feeling.",
        band75: "Soft lantern light gives the diner such a cozy, warm ambience.",
        highlight: "warm ambience",
        synonyms: [{ en: "inviting vibe", cn: "让人放松的氛围" }, { en: "cozy atmosphere", cn: "舒适气氛" }],
        tip: "ambience 专门形容餐厅、咖啡馆的灯光与环境格调。",
        audioPhrase: "assets/audio/ep03_4_p.mp3", audioSent: "assets/audio/ep03_4_s.mp3",
        dotX: 20, dotY: 45, labelX: 23, labelY: 34
      },
      {
        id: "ep03_5", phrase: "caught my eye", phonetic: "/kɔːt maɪ aɪ/", cn: "一下子吸引我注意", tag: "高频动词",
        band55: "I saw this shop and I noticed it immediately.",
        band75: "The glowing window caught my eye the moment I turned the corner.",
        highlight: "caught my eye",
        synonyms: [{ en: "grab my attention", cn: "吸引眼球" }, { en: "stand out", cn: "脱颖而出" }],
        tip: "Part 2 讲“偶遇一家店/一件商品”，用 caught my eye 开头极其自然。",
        audioPhrase: "assets/audio/ep03_5_p.mp3", audioSent: "assets/audio/ep03_5_s.mp3",
        dotX: 78, dotY: 24, labelX: 75, labelY: 13
      },
      {
        id: "ep03_6", phrase: "swarming with", phonetic: "/ˈswɔːmɪŋ wɪð/", cn: "挤满了 / 人山人海", tag: "替换 crowded",
        band55: "The small restaurant is always very crowded with people.",
        band75: "Even at ten at night, the place is swarming with hungry students.",
        highlight: "swarming with",
        synonyms: [{ en: "packed to the brim", cn: "挤得满满当当" }, { en: "bustling with", cn: "熙熙攘攘" }],
        tip: "形容热门餐厅或景点人多，别只会说 very crowded。",
        audioPhrase: "assets/audio/ep03_6_p.mp3", audioSent: "assets/audio/ep03_6_s.mp3",
        dotX: 84, dotY: 56, labelX: 76, labelY: 44
      }
    ],
    crisisSteps: [
      {
        time: "22:15 PM · 小红书探店推荐", sender: "同学问你这家店值不值得去",
        situation: "同学私信问：“你发的那家拉面馆怎么样？值不值得大老远坐地铁去吃？”怎么安利最带感？",
        options: [
          { text: "It is very good and delicious, and many people are inside, very nice feeling.", tag: "平淡无味", isCorrect: false, replySender: "同学", replyText: "听起来好普通，那我还是点外卖吧……", feedback: "good / delicious / nice 连用毫无画面感，试试刚学的三个高分搭配。" },
          { text: "It's my go-to place! The warm ambience is unbeatable and the broth is scrumptious — just go early because it's swarming with students.", tag: "种草成功", isCorrect: true, replySender: "同学", replyText: "被你安利到了！明天晚上一起去！", feedback: "go-to place + warm ambience + scrumptious + swarming with，雅思口语 Describe a restaurant 直接 8 分起跳。" }
        ]
      }
    ],
    bossQuestions: [
      { type: "upgrade", prompt55: "eat food very fast because you're starving", cnHint: "狼吞虎咽", answer: "wolf something down", audio: "assets/audio/ep03_1_p.mp3", choices: ["wolf something down", "eat like a bird", "drink fast food", "bite quickly"] },
      { type: "listen", cnHint: "盲听选出你听到的词", answer: "scrumptious", audio: "assets/audio/ep03_2_p.mp3", choices: ["swarming with", "scrumptious", "warm ambience", "go-to place"] },
      { type: "build", cnHint: "点词块拼出：这家小馆是我常去的首选地。", answer: "This tiny diner is my go-to place", audio: "assets/audio/ep03_3_s.mp3", chunks: ["This tiny", "diner is", "my", "go-to place"] }
    ]
  },

  {
    id: "ep04",
    num: "EP 04",
    title: "周末摆烂 · 从刷剧到健身房",
    free: false,
    location: "伦敦学生公寓 · 客厅沙发",
    hookTag: "第 4 集 · 躺平与自律",
    openingHook: "周五立誓周末去健身，周六下午 3 点还裹着毯子在沙发刷剧。健康、减压、久坐话题的 6 组必考表达全在这。",
    nextTeaser: "下集预告：房东通知涨房租，被迫踏上伦敦看房踩坑之路……",
    sceneImg: "assets/ep04_scene.webp",
    crisisImg: "assets/ep04_scene.webp",
    hotspots: [
      {
        id: "ep04_1", phrase: "binge-watch", phonetic: "/ˈbɪndʒ wɒtʃ/", cn: "一口气通宵刷剧", tag: "口语高频",
        band55: "I watched many episodes of a TV show all weekend.",
        band75: "I ended up binge-watching an entire thriller series over the weekend.",
        highlight: "binge-watching",
        synonyms: [{ en: "stay glued to the screen", cn: "黏在屏幕前" }, { en: "marathon a show", cn: "连刷剧集" }],
        tip: "聊休闲、看剧、熬夜，binge-watch 是每个考鸭必备动词。",
        audioPhrase: "assets/audio/ep04_1_p.mp3", audioSent: "assets/audio/ep04_1_s.mp3",
        dotX: 52, dotY: 56, labelX: 48, labelY: 42
      },
      {
        id: "ep04_2", phrase: "laze around", phonetic: "/leɪz əˈraʊnd/", cn: "躺平摆烂 / 虚度时光", tag: "地道动词",
        band55: "I just stayed on the sofa and did nothing.",
        band75: "After finals, all I wanted to do was laze around in my pajamas.",
        highlight: "laze around",
        synonyms: [{ en: "be a couch potato", cn: "当沙发土豆" }, { en: "recharge my batteries", cn: "给自己充电" }],
        tip: "比 be lazy 自然得多，带着轻松可爱的自嘲感。",
        audioPhrase: "assets/audio/ep04_2_p.mp3", audioSent: "assets/audio/ep04_2_s.mp3",
        dotX: 24, dotY: 32, labelX: 25, labelY: 14
      },
      {
        id: "ep04_3", phrase: "sedentary lifestyle", phonetic: "/ˈsedntri ˈlaɪfstaɪl/", cn: "久坐不动的生活方式", tag: "写作核心",
        band55: "Sitting too much every day is bad for health.",
        band75: "A sedentary lifestyle can gradually take a toll on both physical and mental health.",
        highlight: "sedentary lifestyle",
        synonyms: [{ en: "lack of physical activity", cn: "缺乏运动" }, { en: "desk-bound routine", cn: "整天伏案" }],
        tip: "雅思大作文健康类话题的顶级高频搭配，几乎场场能用。",
        audioPhrase: "assets/audio/ep04_3_p.mp3", audioSent: "assets/audio/ep04_3_s.mp3",
        dotX: 82, dotY: 82, labelX: 74, labelY: 69
      },
      {
        id: "ep04_4", phrase: "put my feet up", phonetic: "/pʊt maɪ fiːt ʌp/", cn: "翘起脚彻底放松", tag: "口语8分",
        band55: "I like to sit down and relax after work.",
        band75: "There's nothing better than putting my feet up with a mug of herbal tea.",
        highlight: "putting my feet up",
        synonyms: [{ en: "unwind", cn: "放松身心" }, { en: "chill out", cn: "放空一下" }],
        tip: "比 relax 具体生动得多，一听就有画面感。",
        audioPhrase: "assets/audio/ep04_4_p.mp3", audioSent: "assets/audio/ep04_4_s.mp3",
        dotX: 30, dotY: 76, labelX: 25, labelY: 64
      },
      {
        id: "ep04_5", phrase: "relieve everyday stress", phonetic: "/rɪˈliːv ˈevrideɪ stres/", cn: "缓解日常压力", tag: "口语写作",
        band55: "Doing fun things helps me feel less stressed.",
        band75: "Even twenty minutes of light stretching helps me relieve everyday stress.",
        highlight: "relieve everyday stress",
        synonyms: [{ en: "blow off steam", cn: "释放压力" }, { en: "ease anxiety", cn: "舒缓焦虑" }],
        tip: "relieve stress 是最标准的动宾搭配，不要错用 reduce stress。",
        audioPhrase: "assets/audio/ep04_5_p.mp3", audioSent: "assets/audio/ep04_5_s.mp3",
        dotX: 78, dotY: 26, labelX: 74, labelY: 14
      },
      {
        id: "ep04_6", phrase: "mental wellness", phonetic: "/ˈmentl ˈwelnəs/", cn: "心理健康 / 精神状态", tag: "8分热点",
        band55: "Taking a break is good for my brain and mood.",
        band75: "Stepping away from screens is crucial for protecting our mental wellness.",
        highlight: "mental wellness",
        synonyms: [{ en: "emotional well-being", cn: "情绪健康" }, { en: "peace of mind", cn: "内心平静" }],
        tip: "近年雅思口语写作超高频词，比 mental health 更有现代质感。",
        audioPhrase: "assets/audio/ep04_6_p.mp3", audioSent: "assets/audio/ep04_6_s.mp3",
        dotX: 22, dotY: 88, labelX: 25, labelY: 82
      }
    ],
    crisisSteps: [
      {
        time: "15:30 PM · 健身搭子催你出门", sender: "健身搭子发来灵魂拷问",
        situation: "搭子发消息：“说好下午去举铁呢？你不会还在沙发躺平吧？”怎么体面挽尊？",
        options: [
          { text: "Sorry I am very lazy and watching TV all day, I want to relax.", tag: "毫无说服力", isCorrect: false, replySender: "健身搭子", replyText: "你这周第三次放我鸽子了！", feedback: "直白说 very lazy 容易挨骂，换个更地道的“心理恢复”借口。" },
          { text: "Guilty! I've been lazing around binge-watching a show to relieve everyday stress — give me 20 minutes, I'll ditch this sedentary lifestyle right now!", tag: "机智过关", isCorrect: true, replySender: "健身搭子", replyText: "算你会说！健身房门口等你！", feedback: "自然串起 3 个高分表达，既幽默又地道。" }
        ]
      }
    ],
    bossQuestions: [
      { type: "upgrade", prompt55: "watch many episodes in one sitting", cnHint: "一口气刷剧", answer: "binge-watch", audio: "assets/audio/ep04_1_p.mp3", choices: ["binge-watch", "fast-look", "long-see", "screen-run"] },
      { type: "listen", cnHint: "盲听选出你听到的搭配", answer: "sedentary lifestyle", audio: "assets/audio/ep04_3_p.mp3", choices: ["mental wellness", "sedentary lifestyle", "put my feet up", "laze around"] },
      { type: "build", cnHint: "点词块拼出：轻度拉伸能帮我缓解日常压力。", answer: "Light stretching helps me relieve everyday stress", audio: "assets/audio/ep04_5_s.mp3", chunks: ["Light stretching", "helps me", "relieve", "everyday stress"] }
    ]
  },

  {
    id: "ep05",
    num: "EP 05",
    title: "伦敦租房 · 和中介极限拉扯",
    free: false,
    location: "伦敦二区 · 维多利亚老式公寓",
    hookTag: "第 5 集 · 看房避坑",
    openingHook: "网上照片像皇宫，现场看房头顶灯泡还在闪……居住、城市、交通高频词一网打尽。",
    nextTeaser: "下集预告：终于安顿下来，今晚宿舍迎新派对能否破冰交到好朋友？",
    sceneImg: "assets/ep05_scene.webp",
    crisisImg: "assets/ep05_scene.webp",
    hotspots: [
      {
        id: "ep05_1", phrase: "real-estate agent", phonetic: "/ˈrɪəl ɪˌsteɪt ˈeɪdʒənt/", cn: "房产/租房中介", tag: "场景必备",
        band55: "The house seller showed me a small room.",
        band75: "The real-estate agent insisted the tiny studio had 'vintage charm'.",
        highlight: "real-estate agent",
        synonyms: [{ en: "letting agent", cn: "英国租房中介" }, { en: "landlord", cn: "房东" }],
        tip: "英式租房也常说 letting agent，美式和通用考试说 real-estate agent。",
        audioPhrase: "assets/audio/ep05_1_p.mp3", audioSent: "assets/audio/ep05_1_s.mp3",
        dotX: 74, dotY: 42, labelX: 75, labelY: 26
      },
      {
        id: "ep05_2", phrase: "the hustle and bustle", phonetic: "/ðə ˈhʌsl ənd ˈbʌsl/", cn: "城市的喧嚣繁华", tag: "口语8分",
        band55: "The city street outside is very noisy and busy.",
        band75: "I enjoy the hustle and bustle of London, though I still need quiet nights.",
        highlight: "the hustle and bustle",
        synonyms: [{ en: "vibrant city life", cn: "充满活力的都市生活" }, { en: "non-stop energy", cn: "永不停歇的节奏" }],
        tip: "Part 1 聊家乡或大城市生活，用 the hustle and bustle 几乎必加分。",
        audioPhrase: "assets/audio/ep05_2_p.mp3", audioSent: "assets/audio/ep05_2_s.mp3",
        dotX: 20, dotY: 46, labelX: 25, labelY: 32
      },
      {
        id: "ep05_3", phrase: "a short stroll from", phonetic: "/ə ʃɔːt strəʊl frɒm/", cn: "步行几分钟就到", tag: "地段描写",
        band55: "The apartment is very near the subway station.",
        band75: "Luckily, the flat is just a short stroll from the Underground station.",
        highlight: "a short stroll from",
        synonyms: [{ en: "within walking distance", cn: "步行可达" }, { en: "a stone's throw from", cn: "咫尺之遥" }],
        tip: "别老用 very near / close to，换成 a short stroll from 优雅十倍。",
        audioPhrase: "assets/audio/ep05_3_p.mp3", audioSent: "assets/audio/ep05_3_s.mp3",
        dotX: 22, dotY: 20, labelX: 27, labelY: 11
      },
      {
        id: "ep05_4", phrase: "in the middle of nowhere", phonetic: "/ɪn ðə ˈmɪdl əv ˈnəʊweə/", cn: "偏僻前不着村后不着店", tag: "口语神词",
        band55: "The cheaper house is too far away from the city.",
        band75: "I'd rather pay a bit more than live in the middle of nowhere.",
        highlight: "in the middle of nowhere",
        synonyms: [{ en: "out in the sticks", cn: "偏远郊区" }, { en: "remote and isolated", cn: "偏僻孤立" }],
        tip: "形容地方偏僻超有画面感，聊租房和旅行都好用。",
        audioPhrase: "assets/audio/ep05_4_p.mp3", audioSent: "assets/audio/ep05_4_s.mp3",
        dotX: 24, dotY: 74, labelX: 25, labelY: 62
      },
      {
        id: "ep05_5", phrase: "a blackout", phonetic: "/ə ˈblækaʊt/", cn: "突然停电", tag: "意外事件",
        band55: "All the lights suddenly turned off without electricity.",
        band75: "The old wiring made me worry we'd have a blackout every winter.",
        highlight: "a blackout",
        synonyms: [{ en: "a power outage", cn: "断电" }, { en: "flickering lights", cn: "闪烁的灯光" }],
        tip: "口语里说停电直接说 a blackout 或 a power cut，简洁精准。",
        audioPhrase: "assets/audio/ep05_5_p.mp3", audioSent: "assets/audio/ep05_5_s.mp3",
        dotX: 52, dotY: 16, labelX: 64, labelY: 11
      },
      {
        id: "ep05_6", phrase: "settle down", phonetic: "/ˈsetl daʊn/", cn: "安顿下来 / 定居", tag: "高频动词",
        band55: "I just want to unpack and start living comfortably.",
        band75: "Once I unpacked my boxes, I finally started to settle down in London.",
        highlight: "settle down",
        synonyms: [{ en: "feel at home", cn: "有家的感觉" }, { en: "find my footing", cn: "站稳脚跟" }],
        tip: "搬新家、出国安顿、未来定居都可以用 settle down。",
        audioPhrase: "assets/audio/ep05_6_p.mp3", audioSent: "assets/audio/ep05_6_s.mp3",
        dotX: 78, dotY: 84, labelX: 74, labelY: 72
      }
    ],
    crisisSteps: [
      {
        time: "14:20 PM · 看房现场砍价", sender: "中介疯狂吹捧偏僻老破小",
        situation: "中介说这套房虽然离地铁远，但特别安静。你不想住荒郊野外，怎么礼貌回绝？",
        options: [
          { text: "No, this place is too far and has nothing, I don't like.", tag: "太生硬", isCorrect: false, replySender: "中介", replyText: "Well, good luck finding anything cheaper in Zone 2.", feedback: "直接说 has nothing 语气太冲，用地道表达说出你的真实需求。" },
          { text: "On second thoughts, it feels a bit in the middle of nowhere — I'm really looking for somewhere a short stroll from the station.", tag: "优雅拿捏", isCorrect: true, replySender: "中介", replyText: "Fair point! Let me show you another flat right near the Tube.", feedback: "On second thoughts 缓冲语气 + in the middle of nowhere + a short stroll from，专业极了。" }
        ]
      }
    ],
    bossQuestions: [
      { type: "upgrade", prompt55: "very far away from everything", cnHint: "偏僻鸟不拉屎", answer: "in the middle of nowhere", audio: "assets/audio/ep05_4_p.mp3", choices: ["in the middle of nowhere", "a short stroll from", "the hustle and bustle", "a blackout"] },
      { type: "listen", cnHint: "盲听选出你听到的短语", answer: "the hustle and bustle", audio: "assets/audio/ep05_2_p.mp3", choices: ["real-estate agent", "the hustle and bustle", "settle down", "a blackout"] },
      { type: "build", cnHint: "点词块拼出：公寓离地铁站步行几分钟就到。", answer: "The flat is a short stroll from the station", audio: "assets/audio/ep05_3_s.mp3", chunks: ["The flat is", "a short stroll", "from", "the station"] }
    ]
  },

  {
    id: "ep06",
    num: "EP 06",
    title: "破冰社交 · 派对遇上灵魂好友",
    free: false,
    location: "伦敦宿舍 · 迎新暖灯派对",
    hookTag: "第 6 集 · 社交破冰",
    openingHook: "刚出国最怕英语社交冷场？这集带你拿下“开派对、逗笑别人、倾诉心事、跨过语言障碍”的 6 组高分表达。",
    nextTeaser: "下集预告：开心不过三天，小组作业遇上彻底摆烂的队友……",
    sceneImg: "assets/ep06_scene.webp",
    crisisImg: "assets/ep06_scene.webp",
    hotspots: [
      {
        id: "ep06_1", phrase: "throw a party", phonetic: "/θrəʊ ə ˈpɑːti/", cn: "举办一场派对", tag: "地道搭配",
        band55: "Our dorm decided to have a welcome party.",
        band75: "Our hall committee threw a cozy welcome party to help freshers mingle.",
        highlight: "threw a cozy welcome party",
        synonyms: [{ en: "host a get-together", cn: "组织聚会" }, { en: "give a farewell party", cn: "办欢送会" }],
        tip: "办派对母语者最常用 throw a party，别总用 have / hold。",
        audioPhrase: "assets/audio/ep06_1_p.mp3", audioSent: "assets/audio/ep06_1_s.mp3",
        dotX: 50, dotY: 18, labelX: 50, labelY: 10
      },
      {
        id: "ep06_2", phrase: "bump into", phonetic: "/bʌmp ˈɪntuː/", cn: "偶遇 / 碰巧撞见", tag: "口语高频",
        band55: "I met my classmate by accident at the party.",
        band75: "I bumped into a classmate from my seminar while grabbing a slice of pizza.",
        highlight: "bumped into",
        synonyms: [{ en: "run into", cn: "偶然碰到" }, { en: "cross paths with", cn: "不期而遇" }],
        tip: "说偶遇某人，bump into 比 meet by accident 自然十倍。",
        audioPhrase: "assets/audio/ep06_2_p.mp3", audioSent: "assets/audio/ep06_2_s.mp3",
        dotX: 74, dotY: 42, labelX: 76, labelY: 28
      },
      {
        id: "ep06_3", phrase: "crack someone up", phonetic: "/kræk ˈsʌmwʌn ʌp/", cn: "把人逗得哈哈大笑", tag: "口语8分",
        band55: "Her jokes made me laugh very loudly.",
        band75: "Her dry British humor cracked me up within five minutes of meeting.",
        highlight: "cracked me up",
        synonyms: [{ en: "burst into laughter", cn: "突然爆笑" }, { en: "have a great sense of humor", cn: "很有幽默感" }],
        tip: "Describe a funny person 必备神词，考官听了会心一笑。",
        audioPhrase: "assets/audio/ep06_3_p.mp3", audioSent: "assets/audio/ep06_3_s.mp3",
        dotX: 28, dotY: 42, labelX: 25, labelY: 28
      },
      {
        id: "ep06_4", phrase: "confide in", phonetic: "/kənˈfaɪd ɪn/", cn: "向某人吐露心事", tag: "高级动词",
        band55: "I can tell my secret problems to her because I trust her.",
        band75: "It's rare to meet someone you can genuinely confide in so quickly.",
        highlight: "confide in",
        synonyms: [{ en: "open up to", cn: "敞开心扉" }, { en: "heart-to-heart talk", cn: "推心置腹" }],
        tip: "聊挚友、家人关系的高级加分词，精准传达“信任并倾诉”。",
        audioPhrase: "assets/audio/ep06_4_p.mp3", audioSent: "assets/audio/ep06_4_s.mp3",
        dotX: 52, dotY: 64, labelX: 50, labelY: 54
      },
      {
        id: "ep06_5", phrase: "build rapport", phonetic: "/bɪld ræˈpɔː/", cn: "建立默契与融洽关系", tag: "8分词汇",
        band55: "We quickly became very friendly with each other.",
        band75: "Sharing funny study stories helped us build rapport effortlessly.",
        highlight: "build rapport",
        synonyms: [{ en: "hit it off", cn: "一见如故" }, { en: "click instantly", cn: "一拍即合" }],
        tip: "注意 rapport 结尾的 t 不发音，读 /ræˈpɔː/，职场和社交都能用。",
        audioPhrase: "assets/audio/ep06_5_p.mp3", audioSent: "assets/audio/ep06_5_s.mp3",
        dotX: 25, dotY: 82, labelX: 25, labelY: 72
      },
      {
        id: "ep06_6", phrase: "the language barrier", phonetic: "/ðə ˈlæŋɡwɪdʒ ˈbæriə/", cn: "语言障碍", tag: "留学高频",
        band55: "It is hard to talk because we speak different languages.",
        band75: "At first I worried about the language barrier, but everyone was super approachable.",
        highlight: "the language barrier",
        synonyms: [{ en: "cultural differences", cn: "文化差异" }, { en: "break the ice", cn: "打破僵局" }],
        tip: "聊出国留学、旅行交流障碍时的标准高频表达。",
        audioPhrase: "assets/audio/ep06_6_p.mp3", audioSent: "assets/audio/ep06_6_s.mp3",
        dotX: 78, dotY: 80, labelX: 75, labelY: 70
      }
    ],
    crisisSteps: [
      {
        time: "21:10 PM · 宿舍派对聊天", sender: "新朋友问你怎么评价她室友",
        situation: "新朋友笑着问：“刚才跟我室友聊得怎么样？是不是觉得她有点冷？”你怎么自然夸她？",
        options: [
          { text: "No, she is very funny and makes me laugh, we are good friends fast.", tag: "有点平淡", isCorrect: false, replySender: "新朋友", replyText: "Aw that's nice to hear!", feedback: "语法没错但太像初中英文，换成 crack me up + build rapport 立刻地道。" },
          { text: "Not at all! Her jokes cracked me up — I was nervous about the language barrier, but we built rapport right away.", tag: "高情商破冰", isCorrect: true, replySender: "新朋友", replyText: "Haha she'll love hearing that! Come grab another drink with us!", feedback: "既有真实情绪又丝滑带出三组高分表达。" }
        ]
      }
    ],
    bossQuestions: [
      { type: "upgrade", prompt55: "make someone laugh a lot", cnHint: "把人逗得大笑", answer: "crack someone up", audio: "assets/audio/ep06_3_p.mp3", choices: ["crack someone up", "bump into", "throw a party", "confide in"] },
      { type: "listen", cnHint: "盲听选出你听到的短语", answer: "build rapport", audio: "assets/audio/ep06_5_p.mp3", choices: ["the language barrier", "build rapport", "bump into", "throw a party"] },
      { type: "build", cnHint: "点词块拼出：我在派对上偶遇了一位同班同学。", answer: "I bumped into a classmate at the party", audio: "assets/audio/ep06_2_s.mp3", chunks: ["I bumped into", "a classmate", "at", "the party"] }
    ]
  },

  {
    id: "ep07",
    num: "EP 07",
    title: "小组作业 · 遇上摆烂队友",
    free: false,
    location: "大学图书馆 · 小组讨论室",
    hookTag: "第 7 集 · 血压飙升",
    openingHook: "明天就要上台汇报，队友还在旁边刷手机。职场协作与情绪管理高频表达，气到冒烟也能说得高级。",
    nextTeaser: "下集预告：走出讨论室忘了带伞，伦敦突降暴雨直接淋成落汤鸡……",
    sceneImg: "assets/ep07_scene.webp",
    crisisImg: "assets/ep07_scene.webp",
    hotspots: [
      {
        id: "ep07_1", phrase: "up to my ears in", phonetic: "/ʌp tuː maɪ ɪəz ɪn/", cn: "忙得焦头烂额", tag: "口语8分",
        band55: "I am extremely busy with too much group work.",
        band75: "I'm up to my ears in slides and data while my teammate scrolls on his phone.",
        highlight: "up to my ears in",
        synonyms: [{ en: "buried in work", cn: "埋在作业堆里" }, { en: "swamped with", cn: "忙得不可开交" }],
        tip: "作业/工作堆到耳朵边了，形容忙疯了极其传神。",
        audioPhrase: "assets/audio/ep07_1_p.mp3", audioSent: "assets/audio/ep07_1_s.mp3",
        dotX: 25, dotY: 74, labelX: 24, labelY: 62
      },
      {
        id: "ep07_2", phrase: "boil with rage", phonetic: "/bɔɪl wɪð reɪdʒ/", cn: "气炸了 / 怒火中烧", tag: "情绪描写",
        band55: "I felt very angry when he didn't do his part.",
        band75: "Inside I was boiling with rage, though I tried to keep my voice steady.",
        highlight: "boiling with rage",
        synonyms: [{ en: "lose my temper", cn: "发脾气" }, { en: "furious", cn: "暴怒" }],
        tip: "比 very angry 高级两个段位，讲冲突类故事必备。",
        audioPhrase: "assets/audio/ep07_2_p.mp3", audioSent: "assets/audio/ep07_2_s.mp3",
        dotX: 78, dotY: 44, labelX: 76, labelY: 30
      },
      {
        id: "ep07_3", phrase: "cool-headed", phonetic: "/ˌkuːl ˈhedɪd/", cn: "头脑冷静的", tag: "人物性格",
        band55: "I tried to stay calm and solve the problem.",
        band75: "Staying cool-headed is the only way to save a messy group project.",
        highlight: "cool-headed",
        synonyms: [{ en: "level-headed", cn: "理智冷静的" }, { en: "keep my cool", cn: "保持镇定" }],
        tip: "夸人冷静沉着，比 calm 更有画面感和词汇深度。",
        audioPhrase: "assets/audio/ep07_3_p.mp3", audioSent: "assets/audio/ep07_3_s.mp3",
        dotX: 30, dotY: 32, labelX: 26, labelY: 14
      },
      {
        id: "ep07_4", phrase: "jump to a conclusion", phonetic: "/dʒʌmp tuː ə kənˈkluːʒn/", cn: "草率下结论", tag: "逻辑高频",
        band55: "Don't decide too quickly before knowing the facts.",
        band75: "I didn't want to jump to a conclusion before hearing his side of the story.",
        highlight: "jump to a conclusion",
        synonyms: [{ en: "make hasty judgments", cn: "仓促评判" }, { en: "assume the worst", cn: "往最坏处想" }],
        tip: "口语 Part 3 和写作讨论争议问题时的黄金搭配。",
        audioPhrase: "assets/audio/ep07_4_p.mp3", audioSent: "assets/audio/ep07_4_s.mp3",
        dotX: 74, dotY: 18, labelX: 74, labelY: 11
      },
      {
        id: "ep07_5", phrase: "show somebody the ropes", phonetic: "/ʃəʊ ˈsʌmbədi ðə rəʊps/", cn: "手把手带人入门", tag: "职场神词",
        band55: "I taught him how to use the slide software.",
        band75: "Instead of arguing, I sat down to show him the ropes on the formatting tool.",
        highlight: "show him the ropes",
        synonyms: [{ en: "walk someone through", cn: "带人走一遍流程" }, { en: "guide a newcomer", cn: "指导新手" }],
        tip: "源自航海拉绳索，指教新人熟悉门道，职场和学习话题通吃。",
        audioPhrase: "assets/audio/ep07_5_p.mp3", audioSent: "assets/audio/ep07_5_s.mp3",
        dotX: 52, dotY: 76, labelX: 48, labelY: 64
      },
      {
        id: "ep07_6", phrase: "easier said than done", phonetic: "/ˈiːziə sed ðən dʌn/", cn: "说起来容易做起来难", tag: "万能金句",
        band55: "It sounds easy to talk about, but doing it is hard.",
        band75: "Staying patient with a slacker is definitely easier said than done.",
        highlight: "easier said than done",
        synonyms: [{ en: "no walk in the park", cn: "绝非易事" }, { en: "a tall order", cn: "艰巨任务" }],
        tip: "口语里表达“知易行难”最自然的母语习惯用语。",
        audioPhrase: "assets/audio/ep07_6_p.mp3", audioSent: "assets/audio/ep07_6_s.mp3",
        dotX: 82, dotY: 82, labelX: 75, labelY: 74
      }
    ],
    crisisSteps: [
      {
        time: "17:10 PM · 汇报前夜", sender: "摆烂队友说“别慌，明天肯定能弄完”",
        situation: "队友还在刷手机说：“放轻松啦，明天早上一起改就行。”你快气炸了，怎么冷静且有压迫感地回应？",
        options: [
          { text: "You make me very angry! I am too busy and you do nothing!", tag: "容易吵崩", isCorrect: false, replySender: "摆烂队友", replyText: "Whoa chill, why are you yelling at me?", feedback: "情绪化指责反而让对方摆烂，试试冷静定规矩。" },
          { text: "Staying cool-headed is easier said than done when I'm up to my ears in slides — let me show you the ropes on your part right now so we finish tonight.", tag: "降维打击", isCorrect: true, replySender: "摆烂队友", replyText: "Okay fair enough, pass me the laptop, I'll knock out section three now.", feedback: "既表达了底线又不失风度，还顺手把活派了出去。" }
        ]
      }
    ],
    bossQuestions: [
      { type: "upgrade", prompt55: "extremely busy with too much work", cnHint: "忙得焦头烂额", answer: "up to my ears in", audio: "assets/audio/ep07_1_p.mp3", choices: ["up to my ears in", "boil with rage", "cool-headed", "easier said than done"] },
      { type: "listen", cnHint: "盲听选出你听到的短语", answer: "show somebody the ropes", audio: "assets/audio/ep07_5_p.mp3", choices: ["jump to a conclusion", "show somebody the ropes", "boil with rage", "cool-headed"] },
      { type: "build", cnHint: "点词块拼出：保持冷静说起来容易做起来难。", answer: "Staying cool-headed is easier said than done", audio: "assets/audio/ep07_6_s.mp3", chunks: ["Staying", "cool-headed", "is easier", "said than done"] }
    ]
  },

  {
    id: "ep08",
    num: "EP 08",
    title: "英国鬼天气 · 暴雨没带伞社死",
    free: false,
    location: "伦敦街头 · 商店屋檐下",
    hookTag: "第 8 集 · 突降暴雨",
    openingHook: "出门大太阳，走出图书馆直接暴雨倾盆！天气、意外、出行高频词，一幕全记住。",
    nextTeaser: "下集预告：熬过整个学期，明天早上 9 点终于要出期末成绩了……",
    sceneImg: "assets/ep08_scene.webp",
    crisisImg: "assets/ep08_scene.webp",
    hotspots: [
      {
        id: "ep08_1", phrase: "torrential rain", phonetic: "/təˈrenʃl reɪn/", cn: "倾盆大雨 / 瓢泼暴雨", tag: "替换 heavy rain",
        band55: "It started to rain very heavily all of a sudden.",
        band75: "Out of nowhere, torrential rain started lashing down on the street.",
        highlight: "torrential rain",
        synonyms: [{ en: "a sudden downpour", cn: "突降骤雨" }, { en: "pouring cats and dogs", cn: "倾盆大雨" }],
        tip: "比 heavy rain 画面感强太多，Part 2 天气/意外事件必杀词。",
        audioPhrase: "assets/audio/ep08_1_p.mp3", audioSent: "assets/audio/ep08_1_s.mp3",
        dotX: 22, dotY: 22, labelX: 26, labelY: 12
      },
      {
        id: "ep08_2", phrase: "as wet as a drowned rat", phonetic: "/æz wet æz ə draʊnd ræt/", cn: "淋成落汤鸡", tag: "口语8分",
        band55: "My clothes and hair were completely wet.",
        band75: "By the time I reached the awning, I was as wet as a drowned rat.",
        highlight: "as wet as a drowned rat",
        synonyms: [{ en: "soaked to the skin", cn: "浑身湿透" }, { en: "drenched", cn: "湿漉漉的" }],
        tip: "中文“落汤鸡”在英文里就是 drowned rat，地道又幽默。",
        audioPhrase: "assets/audio/ep08_2_p.mp3", audioSent: "assets/audio/ep08_2_s.mp3",
        dotX: 52, dotY: 56, labelX: 46, labelY: 44
      },
      {
        id: "ep08_3", phrase: "the worst-case scenario", phonetic: "/ðə ˌwɜːst keɪs səˈnɑːriəʊ/", cn: "最坏的情况", tag: "口语写作",
        band55: "The worst thing that could happen actually happened.",
        band75: "Forgetting my umbrella with my laptop in a cloth tote was the worst-case scenario.",
        highlight: "the worst-case scenario",
        synonyms: [{ en: "everything went south", cn: "全乱套了" }, { en: "a complete disaster", cn: "彻底翻车" }],
        tip: "讲意外、做计划、讨论风险，用 the worst-case scenario 非常专业。",
        audioPhrase: "assets/audio/ep08_3_p.mp3", audioSent: "assets/audio/ep08_3_s.mp3",
        dotX: 74, dotY: 66, labelX: 75, labelY: 54
      },
      {
        id: "ep08_4", phrase: "be taken aback", phonetic: "/biː ˈteɪkən əˈbæk/", cn: "大吃一惊 / 猝不及防", tag: "替换 surprised",
        band55: "I was really surprised by how fast the weather changed.",
        band75: "I was completely taken aback when sunny skies turned pitch black in five minutes.",
        highlight: "taken aback",
        synonyms: [{ en: "caught off guard", cn: "措手不及" }, { en: "stunned", cn: "惊呆了" }],
        tip: "比 surprised 高级不止一点，特别适合表达意外震惊。",
        audioPhrase: "assets/audio/ep08_4_p.mp3", audioSent: "assets/audio/ep08_4_s.mp3",
        dotX: 78, dotY: 22, labelX: 75, labelY: 12
      },
      {
        id: "ep08_5", phrase: "hectic", phonetic: "/ˈhektɪk/", cn: "忙乱拥挤的 / 混乱的", tag: "替换 busy",
        band55: "The street was very busy and everyone was running.",
        band75: "Rush hour gets ridiculously hectic the second it starts raining in London.",
        highlight: "hectic",
        synonyms: [{ en: "chaotic", cn: "一片混乱" }, { en: "frantic", cn: "手忙脚乱的" }],
        tip: "形容日程满、晚高峰混乱，用 hectic 替代 busy 瞬间提档。",
        audioPhrase: "assets/audio/ep08_5_p.mp3", audioSent: "assets/audio/ep08_5_s.mp3",
        dotX: 25, dotY: 84, labelX: 25, labelY: 72
      },
      {
        id: "ep08_6", phrase: "make one's way to", phonetic: "/meɪk wʌnz weɪ tuː/", cn: "费力前往 / 赶往某地", tag: "地道动词",
        band55: "I walked slowly to the nearest bus stop.",
        band75: "Dodging giant puddles, I slowly made my way to the nearest Tube entrance.",
        highlight: "made my way to",
        synonyms: [{ en: "head over to", cn: "动身去" }, { en: "dash for cover", cn: "冲去躲雨" }],
        tip: "在人群或恶劣天气里艰难往前走，用 make one's way to 特别有叙事感。",
        audioPhrase: "assets/audio/ep08_6_p.mp3", audioSent: "assets/audio/ep08_6_s.mp3",
        dotX: 74, dotY: 88, labelX: 74, labelY: 76
      }
    ],
    crisisSteps: [
      {
        time: "18:05 PM · 屋檐下发语音", sender: "室友问你怎么还没到家",
        situation: "室友发消息：“外卖到了！你怎么还没回来？”怎么生动吐槽这场伦敦暴雨？",
        options: [
          { text: "It is raining very big and I am all wet, I walk to subway now.", tag: "中式平庸", isCorrect: false, replySender: "室友", replyText: "好吧，那你慢点走。", feedback: "raining very big 是中式直译，英语说暴雨用 torrential rain。" },
          { text: "I was taken aback by this torrential rain! I'm as wet as a drowned rat, slowly making my way to the Tube now.", tag: "画面拉满", isCorrect: true, replySender: "室友", replyText: "惨哈哈哈！我先把姜茶给你煮上！", feedback: "三组 8 分表达一气呵成，讲故事的质感拉满。" }
        ]
      }
    ],
    bossQuestions: [
      { type: "upgrade", prompt55: "extremely heavy rain", cnHint: "倾盆大雨", answer: "torrential rain", audio: "assets/audio/ep08_1_p.mp3", choices: ["torrential rain", "big water", "hectic sky", "strong drop"] },
      { type: "listen", cnHint: "盲听选出你听到的短语", answer: "be taken aback", audio: "assets/audio/ep08_4_p.mp3", choices: ["hectic", "be taken aback", "make one's way to", "torrential rain"] },
      { type: "build", cnHint: "点词块拼出：我浑身湿透淋成了落汤鸡。", answer: "I was as wet as a drowned rat", audio: "assets/audio/ep08_2_s.mp3", chunks: ["I was", "as wet as", "a drowned", "rat"] }
    ]
  },

  {
    id: "ep09",
    num: "EP 09",
    title: "期末出分 · 从发抖到高分通关",
    free: false,
    location: "大学图书馆 · 阳光窗边",
    hookTag: "第 9 集 · 查分时刻",
    openingHook: "点开成绩单前的 3 秒心跳飙到 140——结果出来那一刻直接想欢呼！考试、成就与成长高频词全覆盖。",
    nextTeaser: "下集大结局：考完试终于解放！背上相机去英国童话小镇来场说走就走的旅行……",
    sceneImg: "assets/ep09_scene.webp",
    crisisImg: "assets/ep09_scene.webp",
    hotspots: [
      {
        id: "ep09_1", phrase: "nerve-racking", phonetic: "/ˈnɜːv rækɪŋ/", cn: "令人提心吊胆的", tag: "替换 nervous",
        band55: "Waiting for the exam results made me very nervous.",
        band75: "Refreshing the grade portal was the most nerve-racking five minutes of my year.",
        highlight: "nerve-racking",
        synonyms: [{ en: "on pins and needles", cn: "如坐针毡" }, { en: "nail-biting", cn: "扣人心弦" }],
        tip: "描述查分、面试、等结果时的紧张感，nerve-racking 直接满分。",
        audioPhrase: "assets/audio/ep09_1_p.mp3", audioSent: "assets/audio/ep09_1_s.mp3",
        dotX: 25, dotY: 22, labelX: 26, labelY: 12
      },
      {
        id: "ep09_2", phrase: "pass with flying colors", phonetic: "/pɑːs wɪð ˈflaɪɪŋ ˈkʌləz/", cn: "高分出色通过", tag: "口语8分",
        band55: "I passed all my exams with very high scores.",
        band75: "Against all odds, I managed to pass every single module with flying colors.",
        highlight: "pass every single module with flying colors",
        synonyms: [{ en: "ace the exam", cn: "考得极好" }, { en: "exceed expectations", cn: "超出预期" }],
        tip: "讲考试高分通过最经典的 8 分习语，考官极度熟悉且认可。",
        audioPhrase: "assets/audio/ep09_2_p.mp3", audioSent: "assets/audio/ep09_2_s.mp3",
        dotX: 60, dotY: 66, labelX: 50, labelY: 54
      },
      {
        id: "ep09_3", phrase: "a sense of accomplishment", phonetic: "/ə sens əv əˈkʌmplɪʃmənt/", cn: "满满的成就感", tag: "口语写作",
        band55: "I felt very proud of myself after finishing.",
        band75: "Seeing that Distinction gave me an overwhelming sense of accomplishment.",
        highlight: "sense of accomplishment",
        synonyms: [{ en: "take pride in", cn: "引以为傲" }, { en: "rewarding", cn: "很有回报的" }],
        tip: "聊克服困难、完成目标、学新技能时的万能结尾升华句。",
        audioPhrase: "assets/audio/ep09_3_p.mp3", audioSent: "assets/audio/ep09_3_s.mp3",
        dotX: 78, dotY: 28, labelX: 75, labelY: 16
      },
      {
        id: "ep09_4", phrase: "ease my mind", phonetic: "/iːz maɪ maɪnd/", cn: "让我安心 / 放下心来", tag: "情绪动词",
        band55: "The good news made me stop worrying.",
        band75: "Finally seeing my grades really eased my mind after weeks of stress.",
        highlight: "eased my mind",
        synonyms: [{ en: "a huge weight off my shoulders", cn: "如释重负" }, { en: "breathe a sigh of relief", cn: "松一口气" }],
        tip: "放下心来别只会说 not worried anymore，ease my mind 简洁优雅。",
        audioPhrase: "assets/audio/ep09_4_p.mp3", audioSent: "assets/audio/ep09_4_s.mp3",
        dotX: 24, dotY: 50, labelX: 24, labelY: 38
      },
      {
        id: "ep09_5", phrase: "arduous", phonetic: "/ˈɑːdʒuəs/", cn: "艰苦费力的", tag: "替换 hard",
        band55: "The semester was very hard and tiring.",
        band75: "It was an arduous semester, yet every late night paid off in the end.",
        highlight: "arduous",
        synonyms: [{ en: "demanding", cn: "要求极高的" }, { en: "grueling", cn: "累人至极的" }],
        tip: "口语写作都能直接替换 hard / difficult 的高阶形容词。",
        audioPhrase: "assets/audio/ep09_5_p.mp3", audioSent: "assets/audio/ep09_5_s.mp3",
        dotX: 24, dotY: 78, labelX: 25, labelY: 68
      },
      {
        id: "ep09_6", phrase: "catch up on", phonetic: "/kætʃ ʌp ɒn/", cn: "补回落下的（觉/剧/进度）", tag: "日常必用",
        band55: "Now I can sleep more to make up for lost sleep.",
        band75: "First thing tomorrow, I'm going to catch up on all the sleep I missed.",
        highlight: "catch up on",
        synonyms: [{ en: "make up for lost time", cn: "弥补失去的时间" }, { en: "take a well-earned break", cn: "好好歇一歇" }],
        tip: "补觉 catch up on sleep、补课 catch up on lectures，高频实用。",
        audioPhrase: "assets/audio/ep09_6_p.mp3", audioSent: "assets/audio/ep09_6_s.mp3",
        dotX: 78, dotY: 82, labelX: 75, labelY: 72
      }
    ],
    crisisSteps: [
      {
        time: "09:05 AM · 成绩单刷新成功", sender: "妈妈发微信问期末考得怎么样",
        situation: "妈妈发来消息：“宝贝出分了吗？你前阵子天天熬夜，妈都担心死了！”怎么报喜？",
        options: [
          { text: "Mom I passed with high marks, I am happy and want to sleep now.", tag: "太简略", isCorrect: false, replySender: "妈妈", replyText: "太好了！早点休息啊！", feedback: "虽然没毛病，但换成 8 分表达瞬间更有感染力。" },
          { text: "It was nerve-racking, but I passed with flying colors! That really eased my mind — time to catch up on sleep!", tag: "高分报喜", isCorrect: true, replySender: "妈妈", replyText: "太棒啦！赶紧好好睡一觉，想去哪玩妈妈赞助！", feedback: "nerve-racking + pass with flying colors + ease my mind + catch up on，四个高分表达自然串起一整段话。" }
        ]
      }
    ],
    bossQuestions: [
      { type: "upgrade", prompt55: "pass an exam with very high marks", cnHint: "高分出色通过", answer: "pass with flying colors", audio: "assets/audio/ep09_2_p.mp3", choices: ["pass with flying colors", "nerve-racking", "catch up on", "ease my mind"] },
      { type: "listen", cnHint: "盲听选出你听到的词", answer: "nerve-racking", audio: "assets/audio/ep09_1_p.mp3", choices: ["arduous", "nerve-racking", "catch up on", "ease my mind"] },
      { type: "build", cnHint: "点词块拼出：我要把之前欠的觉全补回来。", answer: "I am going to catch up on sleep", audio: "assets/audio/ep09_6_s.mp3", chunks: ["I am", "going to", "catch up", "on sleep"] }
    ]
  },

  {
    id: "ep10",
    num: "EP 10",
    title: "假期出逃 · 阳光童话小镇漫游",
    free: false,
    location: "英国科茨沃尔德 · 鲜花石桥",
    hookTag: "第 10 集 · 季终治愈",
    openingHook: "考完试背上相机逃离城市！鲜花盛开、人少景美的宝藏小镇——旅游与自然类高分表达一次收官。",
    nextTeaser: "第一季 10 集完结！更多伦敦实习、租车自驾、学术答辩剧集每周持续更新中……",
    sceneImg: "assets/ep10_scene.webp",
    crisisImg: "assets/ep10_scene.webp",
    hotspots: [
      {
        id: "ep10_1", phrase: "well-trodden area", phonetic: "/ˌwel ˈtrɒdn ˈeəriə/", cn: "游客扎堆的热门打卡区", tag: "旅游8分",
        band55: "A tourist place where too many people always go.",
        band75: "We skipped the well-trodden areas and took a quiet train to the countryside.",
        highlight: "well-trodden areas",
        synonyms: [{ en: "off the beaten track", cn: "小众冷门路线" }, { en: "tourist trap", cn: "游客坑点" }],
        tip: "聊旅行对比“热门景点 vs 小众路线”的绝佳高级词。",
        audioPhrase: "assets/audio/ep10_1_p.mp3", audioSent: "assets/audio/ep10_1_s.mp3",
        dotX: 22, dotY: 22, labelX: 26, labelY: 12
      },
      {
        id: "ep10_2", phrase: "a hidden gem", phonetic: "/ə ˈhɪdn dʒem/", cn: "小众宝藏地", tag: "口语高频",
        band55: "A very nice secret place that few people know.",
        band75: "This honey-stone village is a true hidden gem just two hours from London.",
        highlight: "hidden gem",
        synonyms: [{ en: "a tranquil hideaway", cn: "宁静世外桃源" }, { en: "undiscovered spot", cn: "未被发掘之地" }],
        tip: "Describe a place you visited 几乎必用的高分亮点词。",
        audioPhrase: "assets/audio/ep10_2_p.mp3", audioSent: "assets/audio/ep10_2_s.mp3",
        dotX: 78, dotY: 28, labelX: 75, labelY: 15
      },
      {
        id: "ep10_3", phrase: "bucket list", phonetic: "/ˈbʌkɪt lɪst/", cn: "人生必做清单", tag: "热门词组",
        band55: "A list of places I really want to visit in my life.",
        band75: "Visiting the English countryside in spring has been on my bucket list for years.",
        highlight: "bucket list",
        synonyms: [{ en: "dream destination", cn: "梦想目的地" }, { en: "once-in-a-lifetime trip", cn: "此生必去" }],
        tip: "聊梦想旅行、人生目标时极其地道。",
        audioPhrase: "assets/audio/ep10_3_p.mp3", audioSent: "assets/audio/ep10_3_s.mp3",
        dotX: 52, dotY: 62, labelX: 48, labelY: 50
      },
      {
        id: "ep10_4", phrase: "in full blossom", phonetic: "/ɪn fʊl ˈblɒsəm/", cn: "鲜花怒放 / 繁花似锦", tag: "自然描写",
        band55: "All the spring flowers on the trees are open.",
        band75: "Every cherry tree along the creek was in full blossom under the blue sky.",
        highlight: "in full blossom",
        synonyms: [{ en: "picturesque scenery", cn: "风景如画" }, { en: "breathtaking view", cn: "美到窒息" }],
        tip: "描写春天公园和乡村风景的诗意 8 分短语。",
        audioPhrase: "assets/audio/ep10_4_p.mp3", audioSent: "assets/audio/ep10_4_s.mp3",
        dotX: 22, dotY: 46, labelX: 24, labelY: 34
      },
      {
        id: "ep10_5", phrase: "be in awe of", phonetic: "/biː ɪn ɔː əv/", cn: "由衷惊叹 / 叹为观止", tag: "情绪升华",
        band55: "I was really amazed by the beautiful view.",
        band75: "Standing on the stone bridge, I was completely in awe of how peaceful it felt.",
        highlight: "in awe of",
        synonyms: [{ en: "blown away by", cn: "被震撼到" }, { en: "mesmerized by", cn: "陶醉其中" }],
        tip: "比 amazed / surprised 更有震撼力，形容美景和敬佩之人都适用。",
        audioPhrase: "assets/audio/ep10_5_p.mp3", audioSent: "assets/audio/ep10_5_s.mp3",
        dotX: 78, dotY: 64, labelX: 75, labelY: 54
      },
      {
        id: "ep10_6", phrase: "take a stroll", phonetic: "/teɪk ə strəʊl/", cn: "悠闲散步 / 漫步", tag: "替换 walk",
        band55: "I walked slowly along the river.",
        band75: "There's nothing better than taking a slow stroll by the stream after exams.",
        highlight: "taking a slow stroll",
        synonyms: [{ en: "wander around", cn: "闲逛漫步" }, { en: "soak up the sunshine", cn: "享受阳光" }],
        tip: "悠闲地逛街或散步，用 take a stroll 比 walk 画面优雅得多。",
        audioPhrase: "assets/audio/ep10_6_p.mp3", audioSent: "assets/audio/ep10_6_s.mp3",
        dotX: 30, dotY: 84, labelX: 26, labelY: 74
      }
    ],
    crisisSteps: [
      {
        time: "15:10 PM · 石桥发朋友圈", sender: "配一段全英文旅行文案",
        situation: "阳光正好、樱花盛开，你想发一条克制又高级的英文朋友圈纪念第一季通关，选哪句？",
        options: [
          { text: "Today I walk in a nice village with many flowers, very beautiful!", tag: "游客照文案", isCorrect: false, replySender: "朋友圈", replyText: "收到 2 个礼貌点赞。", feedback: "nice / beautiful 太常见，用刚学的宝藏小镇表达瞬间拉高格调。" },
          { text: "Skipped the well-trodden areas for this hidden gem — taking a stroll while everything is in full blossom. Truly in awe of this view!", tag: "点赞收割机", isCorrect: true, replySender: "朋友圈", replyText: "10 分钟收获 48 个赞，评论区全在问定位！", feedback: "四组旅游高分表达自然融合，既有画面感又完全不显摆。" }
        ]
      }
    ],
    bossQuestions: [
      { type: "upgrade", prompt55: "a wonderful secret place few tourists know", cnHint: "小众宝藏地", answer: "a hidden gem", audio: "assets/audio/ep10_2_p.mp3", choices: ["a hidden gem", "well-trodden area", "bucket list", "take a stroll"] },
      { type: "listen", cnHint: "盲听选出你听到的短语", answer: "in full blossom", audio: "assets/audio/ep10_4_p.mp3", choices: ["be in awe of", "in full blossom", "bucket list", "a hidden gem"] },
      { type: "build", cnHint: "点词块拼出：这个小镇一直在我的人生必去清单上。", answer: "This village has been on my bucket list", audio: "assets/audio/ep10_3_s.mp3", chunks: ["This village", "has been", "on my", "bucket list"] }
    ]
  }
];
