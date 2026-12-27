// 第一季 EP 02 - EP 10 全量满配扩展包（零“制作中”占位，每集均含完整 STEP 2 221B多分支 + STEP 3 12题混合闯关 + STEP 4 考场实战包）
(() => {
  const EXTRAS = {
    ep02: {
      storyGraph: {
        startNode: "start",
        totalBadEnds: 2,
        nodes: {
          start: {
            img: "assets/ep02_scene.webp",
            mood: "neutral",
            badge: "第 1 幕 · 钱包警报",
            time: "19:30 PM · 伦敦街区超市",
            speaker: "Chloe 拉着你逛生鲜区",
            enLine: "After paying Dr. Harrison's rent, I'm completely flat broke!",
            text: "刚给房东导师转完房租，银行卡只剩 £12.40。你在生鲜货架前盯着 £8 一盒的进口草莓咽口水，Chloe 在旁边笑你。怎么回应？",
            choices: [
              { tag: "🔵 理性省钱脑", tagType: "logic", text: "Honestly, I'm flat broke after rent — let's stick to budget-friendly groceries today.", next: "oliver_clue", profDelta: 10, energyDelta: 5 },
              { tag: "🔴 冲动消费脑", tagType: "panic", text: "Whatever! Buy the high-end strawberries and worry about rent later!", next: "bad_broke", profDelta: -10, energyDelta: -15 }
            ]
          },
          bad_broke: {
            img: "assets/ep01_fail.webp",
            mood: "bad",
            badEndId: "ep02_be1",
            badge: "💀 翻车彩蛋 · 刷卡失败",
            time: "19:42 PM · 自助结账台",
            speaker: "收银机响起红色提示音",
            enLine: "Card declined. Insufficient funds.",
            text: "后面排起长队，你红着脸把草莓默默放回货架……早知道买之前先权衡利弊了。",
            choices: [{ tag: "↺ 重新挑选", text: "退回货架，换平价实惠的食材！", next: "start", profDelta: 10, energyDelta: 15 }]
          },
          oliver_clue: {
            img: "assets/ep07_scene.webp",
            mood: "neutral",
            isObjection: true,
            badge: "⚖️ 意外交锋 · 偶遇 Oliver",
            time: "19:50 PM · 超市收银出口",
            speaker: "卷王学长 Oliver 掉出一份文件夹",
            enLine: "Wait — you shouldn't be spending money on snacks when living costs are this high.",
            text: "你帮 Oliver 捡起掉落的文件夹，无意间瞥见里面夹着一封学院学术举报草稿！他脸色一变，故意用省钱话题岔开注意力。用精准整句体面回应他！",
            objectionHint: "拼出整句：在大城市生活，买东西前我总会权衡利弊。",
            objectionAnswer: "I always weigh up the pros and cons before buying.",
            objectionAudio: "assets/audio/ep02_sb05.mp3",
            objectionChunks: ["I always", "weigh up", "the pros and cons", "before buying."],
            nextOnWin: "ending_true",
            nextOnFail: "bad_broke"
          },
          ending_true: {
            img: "assets/ep03_scene.webp",
            mood: "good",
            isEnding: true,
            badge: "🏆 本集通关 · 发现主线伏笔",
            time: "20:15 PM · 走出超市",
            speaker: "Oliver 看了你一眼，压低声音",
            enLine: "Smart answer. Meet me at the corner noodle diner tonight — there's something about Dr. Harrison's module you should know.",
            text: "Oliver 居然主动约你去街角拉面馆，说有关于 Dr. Harrison 课程的秘密要告诉你……下集预告：深夜拉面馆密谈！",
            choices: []
          }
        }
      },
      bossQuestions: [
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "flat broke", audio: "assets/audio/ep02_1_p.mp3", choices: ["flat broke", "budget-friendly", "make ends meet", "high-end products"] },
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "budget-friendly", audio: "assets/audio/ep02_3_p.mp3", choices: ["cost an arm and a leg", "budget-friendly", "flat broke", "make ends meet"] },
        { wave: 1, type: "upgrade", prompt55: "Imported fruit is very expensive in London", cnHint: "贵到离谱", answer: "cost an arm and a leg", audio: "assets/audio/ep02_2_p.mp3", choices: ["cost an arm and a leg", "flat broke", "budget-friendly", "make ends meet"] },
        { wave: 1, type: "upgrade", prompt55: "Think about the good and bad sides before buying", cnHint: "权衡利弊", answer: "weigh up the pros and cons", audio: "assets/audio/ep02_5_p.mp3", choices: ["make ends meet", "weigh up the pros and cons", "high-end products", "flat broke"] },
        { wave: 2, type: "cloze", sentenceBefore: "Many students take part-time jobs just to ", sentenceAfter: " in expensive cities.", cnHint: "勉强收支平衡", answer: "make ends meet", audio: "assets/audio/ep02_6_s.mp3", choices: ["make ends meet", "flat broke", "high-end products", "budget-friendly"] },
        { wave: 2, type: "cloze", sentenceBefore: "Supermarkets put ", sentenceAfter: " at eye level to attract shoppers.", cnHint: "高端商品", answer: "high-end products", audio: "assets/audio/ep02_4_s.mp3", choices: ["flat broke", "high-end products", "make ends meet", "cost an arm and a leg"] },
        { wave: 3, type: "build", cnHint: "组句 1/6：交完房租后我彻底身无分文了。", answer: "I am completely flat broke after paying rent.", audio: "assets/audio/ep02_sb01.mp3", chunks: ["I am completely", "flat broke", "after", "paying rent."] },
        { wave: 3, type: "build", cnHint: "组句 2/6：进口水果在伦敦贵得离谱。", answer: "Imported fruit can cost an arm and a leg.", audio: "assets/audio/ep02_sb02.mp3", chunks: ["Imported fruit", "can cost", "an arm", "and a leg."] },
        { wave: 3, type: "build", cnHint: "组句 3/6：我们正在找平价实惠的食材。", answer: "We are looking for budget-friendly groceries.", audio: "assets/audio/ep02_sb03.mp3", chunks: ["We are", "looking for", "budget-friendly", "groceries."] },
        { wave: 4, type: "build", cnHint: "组句 4/6：我买东西前总会权衡利弊。", answer: "I always weigh up the pros and cons before buying.", audio: "assets/audio/ep02_sb05.mp3", chunks: ["I always", "weigh up", "the pros and cons", "before buying."] },
        { wave: 4, type: "build", cnHint: "组句 5/6：很多学生做兼职来维持收支平衡。", answer: "Many students work part-time to make ends meet.", audio: "assets/audio/ep02_sb04.mp3", chunks: ["Many students", "work part-time", "to make", "ends meet."] },
        { wave: 4, type: "build", cnHint: "组句 6/6：年轻人有时会冲动购买高端商品。", answer: "Young people sometimes buy high-end products on impulse.", audio: "assets/audio/ep02_sb06.mp3", chunks: ["Young people", "sometimes buy", "high-end products", "on impulse."] }
      ],
      examPack: {
        part2Topic: "Describe a time when you had to save money for something important.",
        part2TopicCn: "描述一次你为了重要目标省钱的经历（雅思口语 Part 2 高频真题）",
        part2Audio: "assets/audio/ep02_part2.mp3",
        part2Highlights: ["flat broke", "cost an arm and a leg", "budget-friendly", "high-end products", "weigh up the pros and cons", "make ends meet"],
        part2Text: "I'd like to talk about my first semester in London, when I realized how quickly rent and groceries could leave a student completely flat broke. Eating out every day can cost an arm and a leg, so I had to learn how to make ends meet without lowering my quality of life. Instead of impulse-buying high-end products at eye level in the supermarket, I started to weigh up the pros and cons before putting anything into my basket. I also discovered several budget-friendly local markets where fresh vegetables were half the price. By the end of the term, I had saved enough for a spring trip across the UK.",
        part2Outline: "① 引入背景（刚到伦敦发现房租餐饮开销巨大，容易吃土）→ ② 转变策略（拒绝高端冲动消费，购物前权衡利弊）→ ③ 具体行动（发掘平价本地市集维持收支平衡）→ ④ 收获结果（期末存够了英国春季旅行基金）。",
        task2Pairs: [
          { spoken: "flat broke", written: "face severe financial constraints" },
          { spoken: "cost an arm and a leg", written: "be prohibitively expensive" },
          { spoken: "budget-friendly", written: "cost-effective and affordable" },
          { spoken: "make ends meet", written: "cover essential living expenses" }
        ],
        task2Sentence: "Because urban housing has become prohibitively expensive, many young graduates face severe financial constraints and struggle to cover essential living expenses without working extra hours.",
        task2Audio: "assets/audio/ep02_task2.mp3",
        shadowLines: [
          { en: "I always weigh up the pros and cons before buying.", cn: "我买东西前总会权衡利弊。", audio: "assets/audio/ep02_sb05.mp3" },
          { en: "Many students work part-time to make ends meet.", cn: "很多学生做兼职来维持收支平衡。", audio: "assets/audio/ep02_sb04.mp3" },
          { en: "We are looking for budget-friendly groceries.", cn: "我们正在找平价实惠的食材。", audio: "assets/audio/ep02_sb03.mp3" }
        ]
      }
    },

    ep03: {
      storyGraph: {
        startNode: "start",
        totalBadEnds: 1,
        nodes: {
          start: {
            img: "assets/ep03_scene.webp",
            mood: "good",
            badge: "第 1 幕 · 深夜拉面密谈",
            time: "21:30 PM · 唐人街街角小馆",
            speaker: "Oliver 推给你一碗热气腾腾的拉面",
            enLine: "This tiny noodle bar is my go-to place whenever I need to clear my head.",
            text: "窗外还在飘雨，小馆里暖灯氤氲，人声鼎沸。你饿了一整天，先怎么夸这家宝藏小店？",
            choices: [
              { tag: "🟠 自然夸赞", tagType: "bold", text: "The warm ambience caught my eye immediately — and this broth is absolutely scrumptious!", next: "secret_reveal", profDelta: 15, energyDelta: 20 },
              { tag: "🔴 社恐直译", tagType: "panic", text: "It is very good and delicious, many people inside.", next: "secret_reveal", profDelta: 0, energyDelta: 10 }
            ]
          },
          secret_reveal: {
            img: "assets/ep07_scene.webp",
            mood: "neutral",
            isObjection: true,
            badge: "⚖️ 主线伏笔 · 学术疑云",
            time: "21:50 PM · 拉面馆角落",
            speaker: "Oliver 压低声音说出真相",
            enLine: "Someone copied Dr. Harrison's unpublished data for next week's seminar. Are you in to help me verify the sources?",
            text: "原来 Oliver 一直暗中保护 Dr. Harrison 的研究成果！他问你敢不敢加入调查。先用英文自然回应这份邀请：",
            objectionHint: "拼出整句：这家小馆是我压力大时常去的首选地。",
            objectionAnswer: "This tiny diner is my go-to place when stressed.",
            objectionAudio: "assets/audio/ep03_sb03.mp3",
            objectionChunks: ["This tiny diner", "is my", "go-to place", "when stressed."],
            nextOnWin: "ending_true",
            nextOnFail: "start"
          },
          ending_true: {
            img: "assets/ep03_scene.webp",
            mood: "good",
            isEnding: true,
            badge: "🏆 结盟成功 · 第一季主线开启",
            time: "22:15 PM · 吃饱喝足",
            speaker: "你和 Oliver 击掌约定",
            enLine: "Deal. First, finish your noodles before they get cold — then we tackle the weekend.",
            text: "免费试玩前三集主线正式合拢！下集预告：周末本来立誓去健身房，结果在 221B 客厅沙发上刷剧停不下来……",
            choices: []
          }
        }
      },
      bossQuestions: [
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "scrumptious", audio: "assets/audio/ep03_2_p.mp3", choices: ["scrumptious", "warm ambience", "swarming with", "go-to place"] },
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "warm ambience", audio: "assets/audio/ep03_4_p.mp3", choices: ["caught my eye", "warm ambience", "wolf something down", "go-to place"] },
        { wave: 1, type: "upgrade", prompt55: "Eat food very fast because you are starving", cnHint: "狼吞虎咽", answer: "wolf something down", audio: "assets/audio/ep03_1_p.mp3", choices: ["wolf something down", "go-to place", "warm ambience", "swarming with"] },
        { wave: 1, type: "upgrade", prompt55: "Always very crowded with lots of people", cnHint: "挤满了人", answer: "swarming with", audio: "assets/audio/ep03_6_p.mp3", choices: ["caught my eye", "swarming with", "scrumptious", "go-to place"] },
        { wave: 2, type: "cloze", sentenceBefore: "The glowing lantern window ", sentenceAfter: " the moment I turned the corner.", cnHint: "吸引我注意", answer: "caught my eye", audio: "assets/audio/ep03_5_s.mp3", choices: ["caught my eye", "wolfed down", "swarming with", "warm ambience"] },
        { wave: 2, type: "cloze", sentenceBefore: "Whenever I feel stressed, this quiet cafe is my ", sentenceAfter: ".", cnHint: "常去首选地", answer: "go-to place", audio: "assets/audio/ep03_3_s.mp3", choices: ["go-to place", "warm ambience", "scrumptious", "swarming with"] },
        { wave: 3, type: "build", cnHint: "组句 1/6：下课后我饿坏了，狼吞虎咽吃光了面条。", answer: "I wolfed down the noodles after class.", audio: "assets/audio/ep03_sb01.mp3", chunks: ["I wolfed down", "the noodles", "after", "class."] },
        { wave: 3, type: "build", cnHint: "组句 2/6：这碗热汤在雨夜里简直太美味了。", answer: "The warm broth was absolutely scrumptious.", audio: "assets/audio/ep03_sb02.mp3", chunks: ["The warm broth", "was", "absolutely", "scrumptious."] },
        { wave: 3, type: "build", cnHint: "组句 3/6：这家小馆是我压力大时常去的首选地。", answer: "This tiny diner is my go-to place when stressed.", audio: "assets/audio/ep03_sb03.mp3", chunks: ["This tiny diner", "is my", "go-to place", "when stressed."] },
        { wave: 4, type: "build", cnHint: "组句 4/6：柔和的灯光给餐厅营造了温馨的氛围。", answer: "Soft lighting gives the diner a warm ambience.", audio: "assets/audio/ep03_sb04.mp3", chunks: ["Soft lighting", "gives the diner", "a warm", "ambience."] },
        { wave: 4, type: "build", cnHint: "组句 5/6：橱窗里精致的甜点一下子吸引了我的目光。", answer: "The pastry display caught my eye immediately.", audio: "assets/audio/ep03_sb05.mp3", chunks: ["The pastry display", "caught my eye", "immediately."] },
        { wave: 4, type: "build", cnHint: "组句 6/6：周末晚上这家小店挤满了饥肠辘辘的学生。", answer: "The shop is swarming with hungry students tonight.", audio: "assets/audio/ep03_sb06.mp3", chunks: ["The shop is", "swarming with", "hungry students", "tonight."] }
      ],
      examPack: {
        part2Topic: "Describe a favourite restaurant or café you like to visit.",
        part2TopicCn: "描述一家你最常去的餐厅或咖啡馆（雅思口语 Part 2 高频真题）",
        part2Audio: "assets/audio/ep03_part2.mp3",
        part2Highlights: ["go-to place", "caught my eye", "warm ambience", "swarming with", "scrumptious", "wolfed down"],
        part2Text: "My absolute go-to place in London is a tiny noodle diner tucked away near Chinatown. Its glowing paper lanterns caught my eye one freezing rainy evening after a long lecture. As soon as you push open the door, the warm ambience makes you forget how exhausted you are. Even at ten o'clock at night, the counter is usually swarming with hungry university students. The first time I went, the rich broth was so scrumptious that I wolfed down the entire bowl in less than ten minutes. Whenever I want comfort food without spending too much, that little diner never lets me down.",
        part2Outline: "① 点名宝藏小店（唐人街旁常去的小面馆）→ ② 偶遇契机（雨夜下课被暖光灯笼吸引）→ ③ 环境氛围（推门即暖、深夜仍挤满学生）→ ④ 美食体验（汤头绝美狼吞虎咽光盘，成为解压首选）。",
        task2Pairs: [
          { spoken: "warm ambience", written: "an inviting dining environment" },
          { spoken: "swarming with", written: "heavily frequented by" },
          { spoken: "go-to place", written: "a preferred social venue" },
          { spoken: "scrumptious", written: "high-quality culinary offerings" }
        ],
        task2Sentence: "Independent local eateries often provide a more inviting dining environment than global fast-food chains, which explains why they remain heavily frequented by urban residents.",
        task2Audio: "assets/audio/ep03_task2.mp3",
        shadowLines: [
          { en: "Soft lighting gives the diner a warm ambience.", cn: "柔和的灯光给餐厅营造了温馨的氛围。", audio: "assets/audio/ep03_sb04.mp3" },
          { en: "The shop is swarming with hungry students tonight.", cn: "今晚小店挤满了饥肠辘辘的学生。", audio: "assets/audio/ep03_sb06.mp3" },
          { en: "This tiny diner is my go-to place when stressed.", cn: "这家小馆是我压力大时常去的首选地。", audio: "assets/audio/ep03_sb03.mp3" }
        ]
      }
    },

    ep04: {
      storyGraph: {
        startNode: "start", totalBadEnds: 1,
        nodes: {
          start: {
            img: "assets/ep04_scene.webp", mood: "neutral", badge: "第 1 幕 · 周末沙发",
            time: "15:10 PM · 221B 客厅沙发", speaker: "Chloe 敲门喊你去健身房",
            enLine: "Didn't you swear you'd ditch that sedentary lifestyle and hit the gym today?",
            text: "周五立誓周末去举铁，周六下午三点你还在毯子里通宵刷剧。Chloe 站在门口似笑非笑看着你，怎么体面挽尊？",
            choices: [
              { tag: "🟠 社牛自嘲", tagType: "bold", text: "Guilty! I've been lazing around to relieve everyday stress — give me 20 minutes!", next: "obj_node", profDelta: 10, energyDelta: 10 },
              { tag: "🔴 摆烂到底", tagType: "panic", text: "I am too lazy today, I want to lie on the sofa until Monday.", next: "bad_1", profDelta: -10, energyDelta: -15 }
            ]
          },
          bad_1: {
            img: "assets/ep01_fail.webp", mood: "bad", badEndId: "ep04_be1", badge: "💀 翻车彩蛋 · 沙发封印",
            time: "23:55 PM · 周日深夜", speaker: "精力彻底耗尽",
            enLine: "Binge-watching all weekend left you even more exhausted on Monday morning.",
            text: "连刷两天剧脖子僵硬、周一早课差点睡过头……果然还是得劳逸结合。",
            choices: [{ tag: "↺ 重新选择", text: "掀开毯子，换上运动鞋出门动一动！", next: "start", profDelta: 10, energyDelta: 15 }]
          },
          obj_node: {
            img: "assets/ep06_scene.webp", mood: "neutral", isObjection: true, badge: "⚖️ 现场接招 · 健康平衡",
            time: "15:35 PM · 公园慢跑道", speaker: "Chloe 边拉伸边问你解压秘诀",
            enLine: "Honestly, how do you protect your mental wellness during deadline week?",
            text: "Chloe 认真请教你赶论文周怎么调节心态，用刚学的精准表达拼出整句回答：",
            objectionHint: "拼出整句：轻度拉伸能帮我缓解日常压力。",
            objectionAnswer: "Light stretching helps me relieve everyday stress.",
            objectionAudio: "assets/audio/ep04_sb03.mp3",
            objectionChunks: ["Light stretching", "helps me", "relieve", "everyday stress."],
            nextOnWin: "ending_true", nextOnFail: "bad_1"
          },
          ending_true: {
            img: "assets/ep04_scene.webp", mood: "good", isEnding: true, badge: "🏆 本集通关 · 劳逸平衡",
            time: "17:00 PM · 221B 客厅", speaker: "Chloe 给你递来热花茶",
            enLine: "Now you've truly earned the right to put your feet up!",
            text: "跑完步洗个热水澡再窝回沙发，整个人满血复活！", choices: []
          }
        }
      },
      bossQuestions: [
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "binge-watch", audio: "assets/audio/ep04_1_p.mp3", choices: ["binge-watch", "laze around", "mental wellness", "put my feet up"] },
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "sedentary lifestyle", audio: "assets/audio/ep04_3_p.mp3", choices: ["relieve everyday stress", "sedentary lifestyle", "mental wellness", "laze around"] },
        { wave: 1, type: "upgrade", prompt55: "Sit down and relax completely after work", cnHint: "翘起脚彻底放松", answer: "put my feet up", audio: "assets/audio/ep04_4_p.mp3", choices: ["put my feet up", "binge-watch", "sedentary lifestyle", "laze around"] },
        { wave: 1, type: "upgrade", prompt55: "Help me feel less stressed every day", cnHint: "缓解日常压力", answer: "relieve everyday stress", audio: "assets/audio/ep04_5_p.mp3", choices: ["laze around", "relieve everyday stress", "binge-watch", "put my feet up"] },
        { wave: 2, type: "cloze", sentenceBefore: "Stepping away from screens is essential for protecting our ", sentenceAfter: ".", cnHint: "心理健康", answer: "mental wellness", audio: "assets/audio/ep04_6_s.mp3", choices: ["mental wellness", "sedentary lifestyle", "binge-watch", "laze around"] },
        { wave: 2, type: "cloze", sentenceBefore: "After finals, all I wanted to do was ", sentenceAfter: " in my pajamas.", cnHint: "躺平放松", answer: "laze around", audio: "assets/audio/ep04_2_s.mp3", choices: ["laze around", "mental wellness", "sedentary lifestyle", "relieve everyday stress"] },
        { wave: 3, type: "build", cnHint: "组句 1/6：我周末一口气刷完了整部悬疑剧。", answer: "I binge-watched an entire thriller series this weekend.", audio: "assets/audio/ep04_sb01.mp3", chunks: ["I binge-watched", "an entire", "thriller series", "this weekend."] },
        { wave: 3, type: "build", cnHint: "组句 2/6：久坐不动的生活方式对健康有害。", answer: "A sedentary lifestyle can harm your long-term health.", audio: "assets/audio/ep04_sb02.mp3", chunks: ["A sedentary lifestyle", "can harm", "your long-term", "health."] },
        { wave: 3, type: "build", cnHint: "组句 3/6：轻度拉伸能帮我缓解日常压力。", answer: "Light stretching helps me relieve everyday stress.", audio: "assets/audio/ep04_sb03.mp3", chunks: ["Light stretching", "helps me", "relieve", "everyday stress."] },
        { wave: 4, type: "build", cnHint: "组句 4/6：忙碌一周后我只想翘起脚放松一下。", answer: "I just want to put my feet up after a busy week.", audio: "assets/audio/ep04_sb04.mp3", chunks: ["I just want", "to put my feet up", "after a", "busy week."] },
        { wave: 4, type: "build", cnHint: "组句 5/6：规律睡眠对心理健康至关重要。", answer: "Regular sleep is crucial for mental wellness.", audio: "assets/audio/ep04_sb05.mp3", chunks: ["Regular sleep", "is crucial", "for", "mental wellness."] },
        { wave: 4, type: "build", cnHint: "组句 6/6：偶尔在沙发上躺平放空也很解压。", answer: "Lazing around on the sofa occasionally feels great.", audio: "assets/audio/ep04_sb06.mp3", chunks: ["Lazing around", "on the sofa", "occasionally", "feels great."] }
      ],
      examPack: {
        part2Topic: "Describe a healthy habit or way you like to relax on weekends.",
        part2TopicCn: "描述你周末喜欢的放松方式或健康习惯（雅思口语 Part 2 高频真题）",
        part2Audio: "assets/audio/ep04_part2.mp3",
        part2Highlights: ["laze around", "binge-watching", "sedentary lifestyle", "put my feet up", "relieve everyday stress", "mental wellness"],
        part2Text: "On Saturday mornings after a hectic week at university, I love to laze around for an hour and put my feet up with a warm cup of herbal tea. I used to spend entire weekends binge-watching dramas on my laptop, but I soon noticed that such a sedentary lifestyle left me feeling even more exhausted. Now I balance rest with twenty minutes of stretching or a brisk walk in the park. It is a simple routine, yet it helps me relieve everyday stress and plays a huge role in protecting my mental wellness.",
        part2Outline: "① 周末起手式（先躺平喝茶放松）→ ② 反思过去（整天刷剧久坐反而更累）→ ③ 现在平衡（结合轻度拉伸或散步）→ ④ 积极影响（有效解压并守护心理健康）。",
        task2Pairs: [
          { spoken: "binge-watch", written: "excessive screen consumption" },
          { spoken: "laze around", written: "engage in passive leisure" },
          { spoken: "relieve everyday stress", written: "alleviate chronic stress" },
          { spoken: "mental wellness", written: "psychological well-being" }
        ],
        task2Sentence: "Replacing passive leisure and excessive screen consumption with moderate exercise is one of the most effective ways to alleviate chronic stress and improve psychological well-being.",
        task2Audio: "assets/audio/ep04_task2.mp3",
        shadowLines: [
          { en: "A sedentary lifestyle can harm your long-term health.", cn: "久坐不动的生活方式对健康有害。", audio: "assets/audio/ep04_sb02.mp3" },
          { en: "Regular sleep is crucial for mental wellness.", cn: "规律睡眠对心理健康至关重要。", audio: "assets/audio/ep04_sb05.mp3" },
          { en: "Light stretching helps me relieve everyday stress.", cn: "轻度拉伸能帮我缓解日常压力。", audio: "assets/audio/ep04_sb03.mp3" }
        ]
      }
    },

    ep05: {
      storyGraph: {
        startNode: "start", totalBadEnds: 1,
        nodes: {
          start: {
            img: "assets/ep05_scene.webp", mood: "neutral", badge: "第 1 幕 · 伦敦看房",
            time: "14:20 PM · 伦敦二区老公寓", speaker: "房产中介疯狂吹捧偏僻老破小",
            enLine: "This charming studio is a steal — who cares if the Tube is twenty minutes away?",
            text: "中介试图把一套离地铁站极远、灯光还一闪一闪的公寓租给你。怎么礼貌而坚定地回绝？",
            choices: [
              { tag: "🔵 理性谈判", tagType: "logic", text: "On second thoughts, it feels in the middle of nowhere — I need somewhere a short stroll from the station.", next: "obj_node", profDelta: 15, energyDelta: 10 },
              { tag: "🔴 委屈签字", tagType: "panic", text: "Okay I guess it is fine, I will sign the contract now.", next: "bad_1", profDelta: -15, energyDelta: -20 }
            ]
          },
          bad_1: {
            img: "assets/ep01_fail.webp", mood: "bad", badEndId: "ep05_be1", badge: "💀 翻车彩蛋 · 停电荒郊",
            time: "21:00 PM · 搬入第一晚", speaker: "头顶灯泡啪地灭了",
            enLine: "A sudden blackout in the middle of nowhere — what a nightmare!",
            text: "第一晚就遭遇停电，周围连便利店都没有……还好可以读档重来！",
            choices: [{ tag: "↺ 重新谈判", text: "果断拒绝，坚持要地铁口好房！", next: "start", profDelta: 15, energyDelta: 20 }]
          },
          obj_node: {
            img: "assets/ep05_scene.webp", mood: "neutral", isObjection: true, badge: "⚖️ 砍价反击 · 明确底线",
            time: "14:35 PM · 另一套维多利亚公寓", speaker: "中介拿出压箱底的好房源",
            enLine: "Alright, I have one room near the Tube — tell me what matters most to you.",
            text: "中介终于拿出 221B 附近的好房源，用精准英语句型亮明你的居住需求：",
            objectionHint: "拼出整句：公寓离地铁站步行几分钟就到。",
            objectionAnswer: "The flat is a short stroll from the station.",
            objectionAudio: "assets/audio/ep05_sb01.mp3",
            objectionChunks: ["The flat is", "a short stroll", "from", "the station."],
            nextOnWin: "ending_true", nextOnFail: "bad_1"
          },
          ending_true: {
            img: "assets/ep05_scene.webp", mood: "good", isEnding: true, badge: "🏆 本集通关 · 顺利安顿",
            time: "16:00 PM · 拿到铜钥匙", speaker: "终于在伦敦安顿下来",
            enLine: "Welcome home — close to the hustle and bustle, yet peaceful at night.",
            text: "成功签下地铁口阳光好房，正式在伦敦安顿下来！", choices: []
          }
        }
      },
      bossQuestions: [
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "the hustle and bustle", audio: "assets/audio/ep05_2_p.mp3", choices: ["the hustle and bustle", "a short stroll from", "a blackout", "settle down"] },
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "in the middle of nowhere", audio: "assets/audio/ep05_4_p.mp3", choices: ["real-estate agent", "in the middle of nowhere", "a short stroll from", "settle down"] },
        { wave: 1, type: "upgrade", prompt55: "Very near the subway station on foot", cnHint: "步行几分钟就到", answer: "a short stroll from", audio: "assets/audio/ep05_3_p.mp3", choices: ["a short stroll from", "in the middle of nowhere", "a blackout", "real-estate agent"] },
        { wave: 1, type: "upgrade", prompt55: "Unpack and start living comfortably in a new city", cnHint: "安顿下来", answer: "settle down", audio: "assets/audio/ep05_6_p.mp3", choices: ["a blackout", "settle down", "the hustle and bustle", "real-estate agent"] },
        { wave: 2, type: "cloze", sentenceBefore: "The ", sentenceAfter: " insisted the tiny studio had vintage charm.", cnHint: "房产中介", answer: "real-estate agent", audio: "assets/audio/ep05_1_s.mp3", choices: ["real-estate agent", "blackout", "short stroll", "hustle and bustle"] },
        { wave: 2, type: "cloze", sentenceBefore: "The old wiring made us worry about having ", sentenceAfter: " in winter.", cnHint: "突然停电", answer: "a blackout", audio: "assets/audio/ep05_5_s.mp3", choices: ["a blackout", "settle down", "a short stroll", "the hustle and bustle"] },
        { wave: 3, type: "build", cnHint: "组句 1/6：公寓离地铁站步行几分钟就到。", answer: "The flat is a short stroll from the station.", audio: "assets/audio/ep05_sb01.mp3", chunks: ["The flat is", "a short stroll", "from", "the station."] },
        { wave: 3, type: "build", cnHint: "组句 2/6：我喜欢伦敦城市的喧嚣与繁华。", answer: "I enjoy the hustle and bustle of London.", audio: "assets/audio/ep05_sb02.mp3", chunks: ["I enjoy", "the hustle and bustle", "of", "London."] },
        { wave: 3, type: "build", cnHint: "组句 3/6：我宁可多付一点也不想住荒郊野外。", answer: "I would rather not live in the middle of nowhere.", audio: "assets/audio/ep05_sb03.mp3", chunks: ["I would rather", "not live", "in the middle", "of nowhere."] },
        { wave: 4, type: "build", cnHint: "组句 4/6：拆完行李箱后我终于在伦敦安顿下来了。", answer: "I finally started to settle down in London.", audio: "assets/audio/ep05_sb04.mp3", chunks: ["I finally", "started to", "settle down", "in London."] },
        { wave: 4, type: "build", cnHint: "组句 5/6：房产中介带我们看了三套老式公寓。", answer: "The real-estate agent showed us three flats.", audio: "assets/audio/ep05_sb05.mp3", chunks: ["The real-estate agent", "showed us", "three", "flats."] },
        { wave: 4, type: "build", cnHint: "组句 6/6：昨晚整条街遭遇了一次短暂的停电。", answer: "The whole street had a brief blackout last night.", audio: "assets/audio/ep05_sb06.mp3", chunks: ["The whole street", "had a brief", "blackout", "last night."] }
      ],
      examPack: {
        part2Topic: "Describe a flat or house you would like to live in.",
        part2TopicCn: "描述一套你想居住的公寓或房子（雅思口语 Part 2 高频真题）",
        part2Audio: "assets/audio/ep05_part2.mp3",
        part2Highlights: ["real-estate agent", "in the middle of nowhere", "a short stroll from", "the hustle and bustle", "settle down"],
        part2Text: "When I first searched for housing in London, a real-estate agent showed me a cheap room that felt like it was in the middle of nowhere. I quickly realized that location matters far more than size. Ideally, I want a bright flat just a short stroll from an Underground station, close enough to enjoy the hustle and bustle of the city yet quiet at night. Having reliable heating and good natural light makes it so much easier to settle down and feel truly at home abroad.",
        part2Outline: "① 踩坑经历（中介带看偏僻便宜房）→ ② 明确诉求（地段比面积更重要）→ ③ 理想居所（步行到地铁，闹中取静）→ ④ 情感落点（采光暖气好才能真正安顿下来）。",
        task2Pairs: [
          { spoken: "the hustle and bustle", written: "vibrant metropolitan life" },
          { spoken: "a short stroll from", written: "convenient access to public transit" },
          { spoken: "in the middle of nowhere", written: "geographically isolated suburbs" },
          { spoken: "settle down", written: "establish long-term residence" }
        ],
        task2Sentence: "Convenient access to public transit allows residents to enjoy vibrant metropolitan life without being forced into geographically isolated suburbs.",
        task2Audio: "assets/audio/ep05_task2.mp3",
        shadowLines: [
          { en: "The flat is a short stroll from the station.", cn: "公寓离地铁站步行几分钟就到。", audio: "assets/audio/ep05_sb01.mp3" },
          { en: "I enjoy the hustle and bustle of London.", cn: "我喜欢伦敦城市的喧嚣与繁华。", audio: "assets/audio/ep05_sb02.mp3" },
          { en: "I finally started to settle down in London.", cn: "我终于在伦敦安顿下来了。", audio: "assets/audio/ep05_sb04.mp3" }
        ]
      }
    },

    ep06: {
      storyGraph: {
        startNode: "start", totalBadEnds: 1,
        nodes: {
          start: {
            img: "assets/ep06_scene.webp", mood: "good", badge: "第 1 幕 · 迎新派对",
            time: "20:40 PM · 宿舍暖灯派对", speaker: "Chloe 端着气泡水凑过来",
            enLine: "So, are you surviving your first British welcome party, or hiding by the pizza table?",
            text: "刚来伦敦第一场社交派对，起初你还有点担心语言障碍，怎么自然接住 Chloe 的玩笑？",
            choices: [
              { tag: "🟠 幽默破冰", tagType: "bold", text: "To be honest, I worried about the language barrier, but your jokes already cracked me up!", next: "obj_node", profDelta: 15, energyDelta: 15 },
              { tag: "🔴 社恐冷场", tagType: "panic", text: "I don't know what to say, I want to go back to my room.", next: "bad_1", profDelta: -10, energyDelta: -10 }
            ]
          },
          bad_1: {
            img: "assets/ep01_fail.webp", mood: "bad", badEndId: "ep06_be1", badge: "💀 翻车彩蛋 · 提前离场",
            time: "20:55 PM · 独自回宿舍", speaker: "错过了神仙闺蜜",
            enLine: "Walking away early meant missing out on a great friendship.",
            text: "其实大家都一样紧张，迈出开口第一步就能破冰！",
            choices: [{ tag: "↺ 重回派对", text: "深吸一口气，笑着接住 Chloe 的梗！", next: "start", profDelta: 10, energyDelta: 10 }]
          },
          obj_node: {
            img: "assets/ep06_scene.webp", mood: "neutral", isObjection: true, badge: "⚖️ 社交破冰 · 建立默契",
            time: "21:10 PM · 派对露台", speaker: "Chloe 问你今晚最大的收获",
            enLine: "See? British humour isn't that scary once you break the ice!",
            text: "你和 Chloe 一见如故，拼出整句夸赞今晚建立的默契：",
            objectionHint: "拼出整句：分享趣事帮我们迅速建立了默契。",
            objectionAnswer: "Sharing funny stories helped us build rapport.",
            objectionAudio: "assets/audio/ep06_sb03.mp3",
            objectionChunks: ["Sharing funny stories", "helped us", "build", "rapport."],
            nextOnWin: "ending_true", nextOnFail: "bad_1"
          },
          ending_true: {
            img: "assets/ep06_scene.webp", mood: "good", isEnding: true, badge: "🏆 本集通关 · 收获挚友",
            time: "22:00 PM · 派对散场", speaker: "Chloe 热情挽住你的胳膊",
            enLine: "If you ever need someone to confide in, knock on my door anytime!",
            text: "跨过了语言障碍，正式收获 221B 最靠谱的毒舌闺蜜！", choices: []
          }
        }
      },
      bossQuestions: [
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "build rapport", audio: "assets/audio/ep06_5_p.mp3", choices: ["build rapport", "bump into", "throw a party", "confide in"] },
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "the language barrier", audio: "assets/audio/ep06_6_p.mp3", choices: ["crack someone up", "the language barrier", "bump into", "build rapport"] },
        { wave: 1, type: "upgrade", prompt55: "Make someone laugh very loudly", cnHint: "把人逗得大笑", answer: "crack someone up", audio: "assets/audio/ep06_3_p.mp3", choices: ["crack someone up", "confide in", "bump into", "throw a party"] },
        { wave: 1, type: "upgrade", prompt55: "Tell personal secrets to someone you trust", cnHint: "向某人吐露心事", answer: "confide in", audio: "assets/audio/ep06_4_p.mp3", choices: ["bump into", "confide in", "throw a party", "build rapport"] },
        { wave: 2, type: "cloze", sentenceBefore: "Our dorm committee decided to ", sentenceAfter: " for new students.", cnHint: "举办派对", answer: "throw a party", audio: "assets/audio/ep06_1_s.mp3", choices: ["throw a party", "bump into", "confide in", "crack someone up"] },
        { wave: 2, type: "cloze", sentenceBefore: "I happened to ", sentenceAfter: " a classmate from my seminar.", cnHint: "偶遇", answer: "bump into", audio: "assets/audio/ep06_2_s.mp3", choices: ["bump into", "build rapport", "throw a party", "confide in"] },
        { wave: 3, type: "build", cnHint: "组句 1/6：我在派对上偶遇了一位同班同学。", answer: "I bumped into a classmate at the party.", audio: "assets/audio/ep06_sb01.mp3", chunks: ["I bumped into", "a classmate", "at", "the party."] },
        { wave: 3, type: "build", cnHint: "组句 2/6：她的英式冷幽默一下子把我逗笑了。", answer: "Her dry British humor cracked me up.", audio: "assets/audio/ep06_sb02.mp3", chunks: ["Her dry", "British humor", "cracked", "me up."] },
        { wave: 3, type: "build", cnHint: "组句 3/6：分享趣事帮我们迅速建立了默契。", answer: "Sharing funny stories helped us build rapport.", audio: "assets/audio/ep06_sb03.mp3", chunks: ["Sharing funny stories", "helped us", "build", "rapport."] },
        { wave: 4, type: "build", cnHint: "组句 4/6：能遇到一位可以倾诉心事的朋友很难得。", answer: "It is rare to find someone you can confide in.", audio: "assets/audio/ep06_sb04.mp3", chunks: ["It is rare", "to find someone", "you can", "confide in."] },
        { wave: 4, type: "build", cnHint: "组句 5/6：起初我很担心出国后的语言障碍。", answer: "At first I worried about the language barrier.", audio: "assets/audio/ep06_sb05.mp3", chunks: ["At first", "I worried about", "the language", "barrier."] },
        { wave: 4, type: "build", cnHint: "组句 6/6：我们宿舍决定给新生办一场迎新派对。", answer: "Our dorm decided to throw a welcome party.", audio: "assets/audio/ep06_sb06.mp3", chunks: ["Our dorm", "decided to", "throw a", "welcome party."] }
      ],
      examPack: {
        part2Topic: "Describe a friend you met recently who made a strong impression on you.",
        part2TopicCn: "描述一位你最近认识且印象深刻的朋友（雅思口语 Part 2 高频真题）",
        part2Audio: "assets/audio/ep06_part2.mp3",
        part2Highlights: ["threw a welcome party", "the language barrier", "bumped into", "cracked me up", "build rapport", "confide in"],
        part2Text: "During my first week in London, our hall committee threw a welcome party for international students. At first I felt shy because of the language barrier, until I bumped into Chloe by the snack table. Her dry British humour cracked me up within minutes, and swapping awkward study stories helped us build rapport almost effortlessly. Even though we have only known each other for a few months, she is already someone I can genuinely confide in whenever life abroad gets tough.",
        part2Outline: "① 相识场合（宿舍迎新派对，起初怕语言障碍）→ ② 破冰瞬间（零食桌偶遇 Chloe，被她幽默逗笑）→ ③ 关系升温（聊学习糗事迅速建立默契）→ ④ 挚友价值（成为在国外真正能倾诉的人）。",
        task2Pairs: [
          { spoken: "build rapport", written: "foster interpersonal trust" },
          { spoken: "the language barrier", written: "linguistic and cultural obstacles" },
          { spoken: "confide in", written: "seek emotional support from" },
          { spoken: "throw a party", written: "organise community social events" }
        ],
        task2Sentence: "Organising community social events helps international students overcome linguistic and cultural obstacles and foster lasting interpersonal trust.",
        task2Audio: "assets/audio/ep06_task2.mp3",
        shadowLines: [
          { en: "Sharing funny stories helped us build rapport.", cn: "分享趣事帮我们迅速建立了默契。", audio: "assets/audio/ep06_sb03.mp3" },
          { en: "It is rare to find someone you can confide in.", cn: "能遇到可以倾诉心事的朋友很难得。", audio: "assets/audio/ep06_sb04.mp3" },
          { en: "At first I worried about the language barrier.", cn: "起初我很担心语言障碍。", audio: "assets/audio/ep06_sb05.mp3" }
        ]
      }
    },

    ep07: {
      storyGraph: {
        startNode: "start", totalBadEnds: 1,
        nodes: {
          start: {
            img: "assets/ep07_scene.webp", mood: "neutral", badge: "第 1 幕 · 小组危机",
            time: "17:10 PM · 玻璃自习室", speaker: "摆烂队友边刷手机边敷衍",
            enLine: "Relax! We can just throw the slides together tomorrow morning.",
            text: "明天就要上台汇报，你忙得焦头烂额，队友却还在刷手机。怎么冷静且有压迫感地拿捏他？",
            choices: [
              { tag: "🔵 冷静控场", tagType: "logic", text: "Staying cool-headed is easier said than done when I'm up to my ears in slides — let me show you the ropes right now.", next: "obj_node", profDelta: 15, energyDelta: 10 },
              { tag: "🔴 当场爆发", tagType: "panic", text: "You make me so angry! I will never talk to you again!", next: "bad_1", profDelta: -15, energyDelta: -20 }
            ]
          },
          bad_1: {
            img: "assets/ep01_fail.webp", mood: "bad", badEndId: "ep07_be1", badge: "💀 翻车彩蛋 · 小组崩盘",
            time: "17:20 PM · 不欢而散", speaker: "队友直接摔门走了",
            enLine: "Losing your temper left you doing the entire presentation alone.",
            text: "吵翻之后所有活全压到你一个人身上……还是冷静派活更管用。",
            choices: [{ tag: "↺ 重新沟通", text: "深吸一口气，冷静带他上手分担任务！", next: "start", profDelta: 15, energyDelta: 20 }]
          },
          obj_node: {
            img: "assets/ep07_scene.webp", mood: "neutral", isObjection: true, badge: "⚖️ 现场定规矩 · 冷静反击",
            time: "17:25 PM · 讨论室白板前", speaker: "队友尴尬承认不会做数据图表",
            enLine: "Actually, I didn't touch it because I don't know how to format the charts.",
            text: "原来他不是故意摆烂而是不会用软件！用理性英语句型表态：",
            objectionHint: "拼出整句：了解事实之前别急着草率下结论。",
            objectionAnswer: "Do not jump to a conclusion before checking the facts.",
            objectionAudio: "assets/audio/ep07_sb03.mp3",
            objectionChunks: ["Do not", "jump to a conclusion", "before checking", "the facts."],
            nextOnWin: "ending_true", nextOnFail: "bad_1"
          },
          ending_true: {
            img: "assets/ep07_scene.webp", mood: "good", isEnding: true, badge: "🏆 本集通关 · 团队逆袭",
            time: "20:00 PM · 汇报完美定稿", speaker: "队友由衷道谢",
            enLine: "Thanks for showing me the ropes — I'll finish the summary tonight!",
            text: "既守住了底线又高效完成了汇报，Dr. Harrison 对你的领导力刮目相看！", choices: []
          }
        }
      },
      bossQuestions: [
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "up to my ears in", audio: "assets/audio/ep07_1_p.mp3", choices: ["up to my ears in", "cool-headed", "boil with rage", "easier said than done"] },
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "show somebody the ropes", audio: "assets/audio/ep07_5_p.mp3", choices: ["jump to a conclusion", "show somebody the ropes", "cool-headed", "boil with rage"] },
        { wave: 1, type: "upgrade", prompt55: "Stay calm and rational during a conflict", cnHint: "头脑冷静的", answer: "cool-headed", audio: "assets/audio/ep07_3_p.mp3", choices: ["cool-headed", "boil with rage", "up to my ears in", "jump to a conclusion"] },
        { wave: 1, type: "upgrade", prompt55: "Decide too quickly before knowing the facts", cnHint: "草率下结论", answer: "jump to a conclusion", audio: "assets/audio/ep07_4_p.mp3", choices: ["easier said than done", "jump to a conclusion", "cool-headed", "show somebody the ropes"] },
        { wave: 2, type: "cloze", sentenceBefore: "Inside I was ", sentenceAfter: ", though I kept my voice steady.", cnHint: "怒火中烧", answer: "boiling with rage", audio: "assets/audio/ep07_2_s.mp3", choices: ["boiling with rage", "cool-headed", "easier said than done", "up to my ears in"] },
        { wave: 2, type: "cloze", sentenceBefore: "Staying patient with a slacker is ", sentenceAfter: ".", cnHint: "说起来容易做起来难", answer: "easier said than done", audio: "assets/audio/ep07_6_s.mp3", choices: ["easier said than done", "up to my ears in", "boil with rage", "cool-headed"] },
        { wave: 3, type: "build", cnHint: "组句 1/6：保持冷静说起来容易做起来难。", answer: "Staying cool-headed is easier said than done.", audio: "assets/audio/ep07_sb01.mp3", chunks: ["Staying cool-headed", "is easier", "said than", "done."] },
        { wave: 3, type: "build", cnHint: "组句 2/6：这周我忙得焦头烂额全都是小组幻灯片。", answer: "I am up to my ears in slides this week.", audio: "assets/audio/ep07_sb02.mp3", chunks: ["I am", "up to my ears", "in slides", "this week."] },
        { wave: 3, type: "build", cnHint: "组句 3/6：了解事实之前别急着草率下结论。", answer: "Do not jump to a conclusion before checking the facts.", audio: "assets/audio/ep07_sb03.mp3", chunks: ["Do not", "jump to a conclusion", "before checking", "the facts."] },
        { wave: 4, type: "build", cnHint: "组句 4/6：我坐下来手把手教他怎么排版。", answer: "I sat down to show him the ropes.", audio: "assets/audio/ep07_sb04.mp3", chunks: ["I sat down", "to show him", "the ropes."] },
        { wave: 4, type: "build", cnHint: "组句 5/6：头脑冷静才能救回一团糟的小组作业。", answer: "Being cool-headed saves a messy group project.", audio: "assets/audio/ep07_sb05.mp3", chunks: ["Being cool-headed", "saves a", "messy group", "project."] },
        { wave: 4, type: "build", cnHint: "组句 6/6：虽然气炸了我还是尽量冷静沟通。", answer: "Although I was boiling with rage, I stayed calm.", audio: "assets/audio/ep07_sb06.mp3", chunks: ["Although I was", "boiling with rage,", "I stayed", "calm."] }
      ],
      examPack: {
        part2Topic: "Describe a time when you had to solve a problem while working in a team.",
        part2TopicCn: "描述一次你在团队合作中解决棘手问题的经历（雅思口语 Part 2 高频真题）",
        part2Audio: "assets/audio/ep07_part2.mp3",
        part2Highlights: ["up to my ears in", "boiling with rage", "jump to a conclusion", "cool-headed", "easier said than done", "show him the ropes"],
        part2Text: "Last term I was up to my ears in slides for a major marketing presentation while one of my teammates barely contributed. At first I was honestly boiling with rage, yet I reminded myself not to jump to a conclusion before talking to him. Staying cool-headed is definitely easier said than done, but once we chatted, I realized he simply didn't know how to use the data software. I spent half an hour showing him the ropes, and he ended up finishing his entire section ahead of schedule.",
        part2Outline: "① 冲突爆发（小组作业堆成山，队友不干活气炸）→ ② 情绪控制（克制不草率下结论，保持冷静）→ ③ 发现真相（原来对方不会用软件）→ ④ 圆满解决（手把手带入门，提前完工）。",
        task2Pairs: [
          { spoken: "cool-headed", written: "maintain professional composure" },
          { spoken: "jump to a conclusion", written: "make premature judgements" },
          { spoken: "show somebody the ropes", written: "provide structured mentorship" },
          { spoken: "up to my ears in", written: "overburdened with heavy workloads" }
        ],
        task2Sentence: "In collaborative workplaces, maintaining professional composure and providing structured mentorship yield far better outcomes than making premature judgements.",
        task2Audio: "assets/audio/ep07_task2.mp3",
        shadowLines: [
          { en: "Staying cool-headed is easier said than done.", cn: "保持冷静说起来容易做起来难。", audio: "assets/audio/ep07_sb01.mp3" },
          { en: "Do not jump to a conclusion before checking the facts.", cn: "了解事实前别急着草率下结论。", audio: "assets/audio/ep07_sb03.mp3" },
          { en: "I sat down to show him the ropes.", cn: "我坐下来手把手带他入门。", audio: "assets/audio/ep07_sb04.mp3" }
        ]
      }
    },

    ep08: {
      storyGraph: {
        startNode: "start", totalBadEnds: 1,
        nodes: {
          start: {
            img: "assets/ep08_scene.webp", mood: "neutral", badge: "第 1 幕 · 突降暴雨",
            time: "18:05 PM · 伦敦街头屋檐下", speaker: "Chloe 发语音问你怎么还没到家",
            enLine: "Dinner is getting cold! Where on earth are you?",
            text: "出门晴空万里，走出图书馆直接倾盆大雨！你没带伞浑身湿透，怎么生动回复 Chloe？",
            choices: [
              { tag: "🟠 生动吐槽", tagType: "bold", text: "I was taken aback by this torrential rain! I'm as wet as a drowned rat, making my way to the Tube now.", next: "obj_node", profDelta: 10, energyDelta: 10 },
              { tag: "🔴 中式直译", tagType: "panic", text: "The rain is very big and my clothes have much water.", next: "bad_1", profDelta: -5, energyDelta: -10 }
            ]
          },
          bad_1: {
            img: "assets/ep01_fail.webp", mood: "bad", badEndId: "ep08_be1", badge: "💀 翻车彩蛋 · 冒雨冲刺",
            time: "18:20 PM · 手机进水", speaker: "踩进大水坑",
            enLine: "Running blindly in torrential rain turned into the worst-case scenario.",
            text: "一脚踩进深水坑，帆布包里的笔记本全湿了……",
            choices: [{ tag: "↺ 重新应对", text: "先在屋檐下躲五分钟，稳妥规划路线！", next: "start", profDelta: 5, energyDelta: 10 }]
          },
          obj_node: {
            img: "assets/ep08_scene.webp", mood: "neutral", isObjection: true, badge: "⚖️ 意外应变 · 沉着应对",
            time: "18:15 PM · 地铁站口", speaker: "路人感叹伦敦鬼天气",
            enLine: "Classic London weather — sunny one minute, chaos the next!",
            text: "你笑着和路人聊起这场突如其来的暴雨，拼出地道整句：",
            objectionHint: "拼出整句：伦敦晚高峰一到下雨就乱成一锅粥。",
            objectionAnswer: "Rush hour gets ridiculously hectic in the rain.",
            objectionAudio: "assets/audio/ep08_sb04.mp3",
            objectionChunks: ["Rush hour", "gets ridiculously", "hectic", "in the rain."],
            nextOnWin: "ending_true", nextOnFail: "bad_1"
          },
          ending_true: {
            img: "assets/ep08_scene.webp", mood: "good", isEnding: true, badge: "🏆 本集通关 · 平安到家",
            time: "18:45 PM · 221B 暖灯厨房", speaker: "Chloe 递来热姜茶",
            enLine: "Drink up — tomorrow's exam results day!",
            text: "喝上热姜茶瞬间回血！明天早上 9 点就要公布期末成绩了……", choices: []
          }
        }
      },
      bossQuestions: [
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "torrential rain", audio: "assets/audio/ep08_1_p.mp3", choices: ["torrential rain", "hectic", "be taken aback", "the worst-case scenario"] },
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "be taken aback", audio: "assets/audio/ep08_4_p.mp3", choices: ["make one's way to", "be taken aback", "hectic", "torrential rain"] },
        { wave: 1, type: "upgrade", prompt55: "Completely wet from heavy rain", cnHint: "淋成落汤鸡", answer: "as wet as a drowned rat", audio: "assets/audio/ep08_2_p.mp3", choices: ["as wet as a drowned rat", "torrential rain", "hectic", "be taken aback"] },
        { wave: 1, type: "upgrade", prompt55: "Very busy and chaotic during rush hour", cnHint: "忙乱拥挤的", answer: "hectic", audio: "assets/audio/ep08_5_p.mp3", choices: ["torrential rain", "hectic", "be taken aback", "the worst-case scenario"] },
        { wave: 2, type: "cloze", sentenceBefore: "Forgetting my umbrella with my laptop in a cloth bag was ", sentenceAfter: ".", cnHint: "最坏的情况", answer: "the worst-case scenario", audio: "assets/audio/ep08_3_s.mp3", choices: ["the worst-case scenario", "torrential rain", "hectic", "taken aback"] },
        { wave: 2, type: "cloze", sentenceBefore: "Dodging puddles, I slowly ", sentenceAfter: " the nearest Tube entrance.", cnHint: "费力前往", answer: "made my way to", audio: "assets/audio/ep08_6_s.mp3", choices: ["made my way to", "taken aback", "hectic", "torrential rain"] },
        { wave: 3, type: "build", cnHint: "组句 1/6：突然下起了倾盆大雨。", answer: "Torrential rain started pouring out of nowhere.", audio: "assets/audio/ep08_sb01.mp3", chunks: ["Torrential rain", "started pouring", "out of", "nowhere."] },
        { wave: 3, type: "build", cnHint: "组句 2/6：等我跑到屋檐下已经淋成落汤鸡了。", answer: "I was as wet as a drowned rat.", audio: "assets/audio/ep08_sb02.mp3", chunks: ["I was", "as wet as", "a drowned", "rat."] },
        { wave: 3, type: "build", cnHint: "组句 3/6：我对伦敦天气骤变大吃一惊。", answer: "I was taken aback by the sudden storm.", audio: "assets/audio/ep08_sb03.mp3", chunks: ["I was", "taken aback", "by the", "sudden storm."] },
        { wave: 4, type: "build", cnHint: "组句 4/6：伦敦晚高峰一到下雨就乱成一锅粥。", answer: "Rush hour gets ridiculously hectic in the rain.", audio: "assets/audio/ep08_sb04.mp3", chunks: ["Rush hour", "gets ridiculously", "hectic", "in the rain."] },
        { wave: 4, type: "build", cnHint: "组句 5/6：我们提前为最坏的情况做好了预案。", answer: "We prepared carefully for the worst-case scenario.", audio: "assets/audio/ep08_sb05.mp3", chunks: ["We prepared", "carefully for", "the worst-case", "scenario."] },
        { wave: 4, type: "build", cnHint: "组句 6/6：我绕开水坑慢慢走向最近的地铁站。", answer: "I slowly made my way to the station.", audio: "assets/audio/ep08_sb06.mp3", chunks: ["I slowly", "made my way", "to", "the station."] }
      ],
      examPack: {
        part2Topic: "Describe a time when bad weather ruined or changed your plans.",
        part2TopicCn: "描述一次恶劣天气打乱你计划的经历（雅思口语 Part 2 高频真题）",
        part2Audio: "assets/audio/ep08_part2.mp3",
        part2Highlights: ["taken aback", "torrential rain", "the worst-case scenario", "as wet as a drowned rat", "hectic", "made my way to"],
        part2Text: "One afternoon in October, I walked out of the university library under clear skies and was completely taken aback when torrential rain hit London five minutes later. Having no umbrella while carrying my laptop in a cloth tote was truly the worst-case scenario. By the time I ducked under a shop awning, I was as wet as a drowned rat. The whole street turned ridiculously hectic during rush hour, so I waited ten minutes and carefully made my way to the nearest Tube station.",
        part2Outline: "① 晴天突变（走出图书馆猝不及防遇倾盆大雨）→ ② 最坏情况（没带伞还背着电脑）→ ③ 狼狈画面（躲屋檐下淋成落汤鸡）→ ④ 应对收尾（晚高峰一片混乱，等雨小点赶往地铁）。",
        task2Pairs: [
          { spoken: "torrential rain", written: "extreme precipitation events" },
          { spoken: "hectic", written: "severely congested and disrupted" },
          { spoken: "the worst-case scenario", written: "adverse contingency outcomes" },
          { spoken: "taken aback", written: "caught unprepared by" }
        ],
        task2Sentence: "Cities with outdated drainage systems are frequently caught unprepared by extreme precipitation events, leaving public transport severely congested and disrupted.",
        task2Audio: "assets/audio/ep08_task2.mp3",
        shadowLines: [
          { en: "We prepared carefully for the worst-case scenario.", cn: "我们提前为最坏情况做好了预案。", audio: "assets/audio/ep08_sb05.mp3" },
          { en: "I was taken aback by the sudden storm.", cn: "我对突如其来的暴雨大吃一惊。", audio: "assets/audio/ep08_sb03.mp3" },
          { en: "Rush hour gets ridiculously hectic in the rain.", cn: "晚高峰一下雨就乱成一锅粥。", audio: "assets/audio/ep08_sb04.mp3" }
        ]
      }
    },

    ep09: {
      storyGraph: {
        startNode: "start", totalBadEnds: 1,
        nodes: {
          start: {
            img: "assets/ep09_scene.webp", mood: "neutral", badge: "第 1 幕 · 查分时刻",
            time: "09:00 AM · 阳光图书馆窗边", speaker: "成绩系统页面正在转圈加载",
            enLine: "Refreshing the grade portal is always the most nerve-racking five minutes.",
            text: "手指悬在刷新键上，心跳飙到 140！页面刷出来的瞬间——全科高分 Distinction！妈妈正好发微信问你考得怎么样：",
            choices: [
              { tag: "🟠 高分报喜", tagType: "bold", text: "It was nerve-racking, but I passed with flying colors! That really eased my mind.", next: "obj_node", profDelta: 15, energyDelta: 20 },
              { tag: "🔴 极简回复", tagType: "panic", text: "Okay mom I passed, bye.", next: "bad_1", profDelta: 0, energyDelta: 5 }
            ]
          },
          bad_1: {
            img: "assets/ep01_fail.webp", mood: "bad", badEndId: "ep09_be1", badge: "💀 翻车彩蛋 · 忘记庆祝",
            time: "09:10 AM · 妈妈追问不停", speaker: "妈妈连发十条语音",
            enLine: "Too brief — your mum wants to hear the full celebration!",
            text: "好不容易拿了全科优秀，当然要好好分享这份成就感！",
            choices: [{ tag: "↺ 重新报喜", text: "用饱满地道的话分享这份喜悦！", next: "start", profDelta: 5, energyDelta: 10 }]
          },
          obj_node: {
            img: "assets/ep09_scene.webp", mood: "good", isObjection: true, badge: "⚖️ 高光感言 · 成就满满",
            time: "09:15 AM · 图书馆长廊", speaker: "Dr. Harrison 路过顺口祝贺你",
            enLine: "Well done, Miss Lin. How does it feel to wrap up such an arduous term?",
            text: "冷面导师难得主动祝贺！用精准地道的话表达你的成就感：",
            objectionHint: "拼出整句：拿到优秀成绩给了我满满的成就感。",
            objectionAnswer: "Seeing that grade gave me a sense of accomplishment.",
            objectionAudio: "assets/audio/ep09_sb03.mp3",
            objectionChunks: ["Seeing that grade", "gave me a", "sense of", "accomplishment."],
            nextOnWin: "ending_true", nextOnFail: "bad_1"
          },
          ending_true: {
            img: "assets/ep09_scene.webp", mood: "good", isEnding: true, badge: "🏆 本集通关 · 高分收官",
            time: "10:00 AM · 合上笔记本", speaker: "终于可以放假了！",
            enLine: "Time to catch up on sleep and plan a spring escape!",
            text: "熬过整个艰苦学期拿到高分，明天背上相机去英国乡村小镇彻底充电！", choices: []
          }
        }
      },
      bossQuestions: [
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "nerve-racking", audio: "assets/audio/ep09_1_p.mp3", choices: ["nerve-racking", "arduous", "ease my mind", "catch up on"] },
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "a sense of accomplishment", audio: "assets/audio/ep09_3_p.mp3", choices: ["pass with flying colors", "a sense of accomplishment", "ease my mind", "arduous"] },
        { wave: 1, type: "upgrade", prompt55: "Pass all my exams with very high scores", cnHint: "高分出色通过", answer: "pass with flying colors", audio: "assets/audio/ep09_2_p.mp3", choices: ["pass with flying colors", "nerve-racking", "arduous", "catch up on"] },
        { wave: 1, type: "upgrade", prompt55: "Make me stop worrying and feel relieved", cnHint: "让我放下心来", answer: "ease my mind", audio: "assets/audio/ep09_4_p.mp3", choices: ["catch up on", "ease my mind", "nerve-racking", "arduous"] },
        { wave: 2, type: "cloze", sentenceBefore: "It was an ", sentenceAfter: " semester, yet every late night paid off.", cnHint: "艰苦费力的", answer: "arduous", audio: "assets/audio/ep09_5_s.mp3", choices: ["arduous", "nerve-racking", "ease my mind", "catch up on"] },
        { wave: 2, type: "cloze", sentenceBefore: "First thing tomorrow, I plan to ", sentenceAfter: " all the sleep I missed.", cnHint: "补回落下的觉", answer: "catch up on", audio: "assets/audio/ep09_6_s.mp3", choices: ["catch up on", "ease my mind", "arduous", "nerve-racking"] },
        { wave: 3, type: "build", cnHint: "组句 1/6：等成绩单出分是我今年最提心吊胆的时刻。", answer: "Waiting for exam results was truly nerve-racking.", audio: "assets/audio/ep09_sb01.mp3", chunks: ["Waiting for", "exam results", "was truly", "nerve-racking."] },
        { wave: 3, type: "build", cnHint: "组句 2/6：我成功高分通过了每一门课程。", answer: "I managed to pass every module with flying colors.", audio: "assets/audio/ep09_sb02.mp3", chunks: ["I managed to", "pass every module", "with flying", "colors."] },
        { wave: 3, type: "build", cnHint: "组句 3/6：拿到优秀成绩给了我满满的成就感。", answer: "Seeing that grade gave me a sense of accomplishment.", audio: "assets/audio/ep09_sb03.mp3", chunks: ["Seeing that grade", "gave me a", "sense of", "accomplishment."] },
        { wave: 4, type: "build", cnHint: "组句 4/6：好消息终于让我放下了心。", answer: "The good news finally eased my mind.", audio: "assets/audio/ep09_sb04.mp3", chunks: ["The good news", "finally", "eased", "my mind."] },
        { wave: 4, type: "build", cnHint: "组句 5/6：考完试我打算把欠的觉全补回来。", answer: "I am going to catch up on sleep after exams.", audio: "assets/audio/ep09_sb05.mp3", chunks: ["I am going to", "catch up on", "sleep", "after exams."] },
        { wave: 4, type: "build", cnHint: "组句 6/6：虽然备考过程艰苦，但一切努力都值得。", answer: "The preparation was arduous, yet completely worthwhile.", audio: "assets/audio/ep09_sb06.mp3", chunks: ["The preparation", "was arduous,", "yet completely", "worthwhile."] }
      ],
      examPack: {
        part2Topic: "Describe a difficult goal you achieved that made you proud.",
        part2TopicCn: "描述一个你实现并感到自豪的艰难目标（雅思口语 Part 2 高频真题）",
        part2Audio: "assets/audio/ep09_part2.mp3",
        part2Highlights: ["arduous", "nerve-racking", "pass with flying colors", "eased my mind", "sense of accomplishment", "catch up on"],
        part2Text: "Finishing my first postgraduate term in London was one of the most arduous challenges I have ever faced. Refreshing the university portal on results day was genuinely nerve-racking, because I wasn't sure my essays met British academic standards. When I saw that I managed to pass with flying colors, it immediately eased my mind and filled me with an overwhelming sense of accomplishment. That afternoon, I closed my laptop and promised myself a full weekend to catch up on sleep.",
        part2Outline: "① 交代目标（熬过英国研一艰苦的第一学期）→ ② 紧张铺垫（查分瞬间提心吊胆）→ ③ 反转喜悦（高分通过瞬间安心，成就感爆棚）→ ④ 庆祝收尾（合上电脑周末补觉）。",
        task2Pairs: [
          { spoken: "nerve-racking", written: "induce considerable anxiety" },
          { spoken: "pass with flying colors", written: "attain academic excellence" },
          { spoken: "a sense of accomplishment", written: "personal fulfilment and confidence" },
          { spoken: "arduous", written: "rigorous and demanding" }
        ],
        task2Sentence: "While rigorous and demanding assessments can induce considerable anxiety, overcoming them fosters personal fulfilment and long-term confidence.",
        task2Audio: "assets/audio/ep09_task2.mp3",
        shadowLines: [
          { en: "Seeing that grade gave me a sense of accomplishment.", cn: "拿到成绩给了我满满的成就感。", audio: "assets/audio/ep09_sb03.mp3" },
          { en: "The good news finally eased my mind.", cn: "好消息终于让我放下了心。", audio: "assets/audio/ep09_sb04.mp3" },
          { en: "The preparation was arduous, yet completely worthwhile.", cn: "备考过程艰苦，但完全值得。", audio: "assets/audio/ep09_sb06.mp3" }
        ]
      }
    },

    ep10: {
      storyGraph: {
        startNode: "start", totalBadEnds: 1,
        nodes: {
          start: {
            img: "assets/ep10_scene.webp", mood: "good", badge: "第 1 幕 · 春日出逃",
            time: "11:20 AM · 科茨沃尔德石桥", speaker: "阳光洒满樱花小溪",
            enLine: "Skipping the well-trodden areas led us straight to this hidden gem!",
            text: "逃离市中心游客潮，你和 221B 伙伴来到鲜花怒放的蜂蜜色石头村。拍完照片发一条高级感英文动态：",
            choices: [
              { tag: "🟠 诗意分享", tagType: "bold", text: "Skipped the well-trodden areas for this hidden gem — taking a stroll while everything is in full blossom!", next: "obj_node", profDelta: 15, energyDelta: 20 },
              { tag: "🔴 游客直译", tagType: "panic", text: "Today I walk in a village with many flowers, very good.", next: "bad_1", profDelta: 0, energyDelta: 5 }
            ]
          },
          bad_1: {
            img: "assets/ep01_fail.webp", mood: "bad", badEndId: "ep10_be1", badge: "💀 翻车彩蛋 · 走错网红街",
            time: "12:00 PM · 人山人海", speaker: "被挤在旅游大巴群里",
            enLine: "Sticking to the well-trodden tourist street meant zero peace and quiet.",
            text: "还是拐进旁边宁静的小石桥更出片！",
            choices: [{ tag: "↺ 重新选路", text: "避开热门打卡街，去小众石桥漫步！", next: "start", profDelta: 10, energyDelta: 15 }]
          },
          obj_node: {
            img: "assets/ep10_scene.webp", mood: "good", isObjection: true, badge: "⚖️ 季终留念 · 人生清单",
            time: "15:10 PM · 石桥日落前", speaker: "Chloe 帮你拍下旅行大片",
            enLine: "Was this worth crossing off your UK bucket list?",
            text: "微风吹过樱花瓣，拼出你的第一季收官感言：",
            objectionHint: "拼出整句：站在石桥上我由衷惊叹于眼前的宁静。",
            objectionAnswer: "I stood in awe of the peaceful view.",
            objectionAudio: "assets/audio/ep10_sb05.mp3",
            objectionChunks: ["I stood", "in awe of", "the peaceful", "view."],
            nextOnWin: "ending_true", nextOnFail: "bad_1"
          },
          ending_true: {
            img: "assets/ep10_scene.webp", mood: "good", isEnding: true, badge: "🏆 第一季完结 · 迈向第二季",
            time: "16:30 PM · 返程列车", speaker: "Oliver 发来实习申请提醒",
            enLine: "Enjoy the sunset — tomorrow we start preparing your London summer internship resume!",
            text: "第一季 10 集圆满收官！下一集正式进入第二季《职场辩论与抄袭案真相篇》！", choices: []
          }
        }
      },
      bossQuestions: [
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "a hidden gem", audio: "assets/audio/ep10_2_p.mp3", choices: ["a hidden gem", "bucket list", "in full blossom", "take a stroll"] },
        { wave: 1, type: "listen", cnHint: "听音选原词", answer: "in full blossom", audio: "assets/audio/ep10_4_p.mp3", choices: ["well-trodden area", "in full blossom", "be in awe of", "bucket list"] },
        { wave: 1, type: "upgrade", prompt55: "A tourist spot where too many people always go", cnHint: "游客扎堆的热门区", answer: "well-trodden area", audio: "assets/audio/ep10_1_p.mp3", choices: ["well-trodden area", "a hidden gem", "bucket list", "take a stroll"] },
        { wave: 1, type: "upgrade", prompt55: "Truly amazed by the peaceful scenery", cnHint: "由衷惊叹", answer: "be in awe of", audio: "assets/audio/ep10_5_p.mp3", choices: ["take a stroll", "be in awe of", "bucket list", "a hidden gem"] },
        { wave: 2, type: "cloze", sentenceBefore: "Visiting the English countryside has been on my ", sentenceAfter: " for years.", cnHint: "人生必去清单", answer: "bucket list", audio: "assets/audio/ep10_3_s.mp3", choices: ["bucket list", "hidden gem", "well-trodden area", "full blossom"] },
        { wave: 2, type: "cloze", sentenceBefore: "Nothing beats ", sentenceAfter: " by the quiet creek after exams.", cnHint: "悠闲散步", answer: "taking a stroll", audio: "assets/audio/ep10_6_s.mp3", choices: ["taking a stroll", "in full blossom", "bucket list", "well-trodden area"] },
        { wave: 3, type: "build", cnHint: "组句 1/6：这座石头小镇真是伦敦附近的小众宝藏地。", answer: "This stone village is a true hidden gem.", audio: "assets/audio/ep10_sb01.mp3", chunks: ["This stone village", "is a true", "hidden", "gem."] },
        { wave: 3, type: "build", cnHint: "组句 2/6：我们避开了游客扎堆的热门区域。", answer: "We skipped the well-trodden tourist areas.", audio: "assets/audio/ep10_sb02.mp3", chunks: ["We skipped", "the well-trodden", "tourist", "areas."] },
        { wave: 3, type: "build", cnHint: "组句 3/6：这个小镇一直在我的人生必去清单上。", answer: "This village has been on my bucket list.", audio: "assets/audio/ep10_sb03.mp3", chunks: ["This village", "has been", "on my", "bucket list."] },
        { wave: 4, type: "build", cnHint: "组句 4/6：小溪边的樱花树全都怒放了。", answer: "The cherry trees by the creek were in full blossom.", audio: "assets/audio/ep10_sb04.mp3", chunks: ["The cherry trees", "by the creek", "were in", "full blossom."] },
        { wave: 4, type: "build", cnHint: "组句 5/6：站在石桥上我由衷惊叹于眼前的宁静。", answer: "I stood in awe of the peaceful view.", audio: "assets/audio/ep10_sb05.mp3", chunks: ["I stood", "in awe of", "the peaceful", "view."] },
        { wave: 4, type: "build", cnHint: "组句 6/6：考完试后沿着河边悠闲散步太治愈了。", answer: "Taking a stroll by the river felt wonderful.", audio: "assets/audio/ep10_sb06.mp3", chunks: ["Taking a stroll", "by the river", "felt", "wonderful."] }
      ],
      examPack: {
        part2Topic: "Describe a peaceful place in the countryside you visited.",
        part2TopicCn: "描述你去过的一个宁静乡村景点（雅思口语 Part 2 高频真题）",
        part2Audio: "assets/audio/ep10_part2.mp3",
        part2Highlights: ["bucket list", "well-trodden areas", "hidden gem", "in full blossom", "in awe of", "taking a stroll"],
        part2Text: "Visiting the Cotswolds in spring had been on my bucket list ever since I arrived in the UK. Right after my finals, I skipped the well-trodden areas in central London and caught an early train to a tiny honey-stone village that felt like a true hidden gem. The cherry trees along the stream were in full blossom, and standing on the stone bridge, I was genuinely in awe of how calm everything felt. Simply taking a stroll with my camera completely recharged me for the next term.",
        part2Outline: "① 由来已久（春日乡村之旅一直在人生清单上）→ ② 避开人流（逃离热门打卡区，找到小众宝藏村）→ ③ 画面细节（樱花怒放、石桥清溪，由衷惊叹）→ ④ 情绪治愈（背相机散步彻底充电）。",
        task2Pairs: [
          { spoken: "well-trodden area", written: "overcrowded tourist destinations" },
          { spoken: "a hidden gem", written: "lesser-known cultural sites" },
          { spoken: "in full blossom", written: "preserved natural landscapes" },
          { spoken: "take a stroll", written: "engage in sustainable slow travel" }
        ],
        task2Sentence: "Encouraging visitors to explore lesser-known cultural sites and engage in sustainable slow travel helps ease the pressure on overcrowded tourist destinations.",
        task2Audio: "assets/audio/ep10_task2.mp3",
        shadowLines: [
          { en: "We skipped the well-trodden tourist areas.", cn: "我们避开了游客扎堆的热门区域。", audio: "assets/audio/ep10_sb02.mp3" },
          { en: "This stone village is a true hidden gem.", cn: "这座石头小镇是真正的小众宝藏地。", audio: "assets/audio/ep10_sb01.mp3" },
          { en: "I stood in awe of the peaceful view.", cn: "我由衷惊叹于眼前的宁静景色。", audio: "assets/audio/ep10_sb05.mp3" }
        ]
      }
    }
  };

  if (window.SEASON_DATA) {
    window.SEASON_DATA.forEach(ep => {
      const ex = EXTRAS[ep.id];
      if (!ex) return;
      if (ex.storyGraph) ep.storyGraph = ex.storyGraph;
      if (ex.bossQuestions) ep.bossQuestions = ex.bossQuestions;
      if (ex.examPack) ep.examPack = ex.examPack;
    });
  }
})();
