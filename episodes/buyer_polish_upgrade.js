// 全站买家体验精修补丁：EP 02-90 分镜 2 剧情去模板化 + EP 11-90 热点有机排布 + 全站统一 >=6 节点双翻车分支剧情
(function () {
  const S = window.SEASON_DATA;
  if (!Array.isArray(S)) return;
  const PATCHES = {
  "ep02": {
    "sb2Title": "分镜 2/2 · 伦敦超市账单惊魂（关键转折点）",
    "sb2Caption": "回到伦敦下半场，围绕「权衡利弊」与「勉强收支平衡」正面交锋，再用「货比三家」和「严格按购物清单采购」彻底稳住局面。",
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep03_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "19:30 PM · 伦敦街区超市",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in weigh up the pros and cons without overlooking make ends meet?",
        "audio": "assets/audio/ep02_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「权衡利弊」和「勉强收支平衡」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising weigh up the pros and cons and staying mindful of make ends meet, we can keep everything on track.",
            "next": "oliver_clue",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep02_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "19:30 PM · 伦敦街区超市",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about weigh up the pros and cons.",
        "audio": "assets/audio/ep02_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「weigh up the pros and cons」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep03": {
    "sb2Title": "分镜 2/2 · 街角小馆的热汤救赎（深度推进）",
    "sb2Caption": "回到伦敦唐人街下半场，围绕「一下子吸引我注意」与「挤满了 / 人山人海」正面交锋，再用「治愈系暖心美食」和「分量十足 / 量大实惠」彻底稳住局面。",
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep02_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "21:30 PM · 唐人街街角小馆",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in caught my eye without overlooking swarming with?",
        "audio": "assets/audio/ep03_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「一下子吸引我注意」和「挤满了 / 人山人海」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising caught my eye and staying mindful of swarming with, we can keep everything on track.",
            "next": "secret_reveal",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep03_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "21:30 PM · 唐人街街角小馆",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about caught my eye.",
        "audio": "assets/audio/ep03_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「caught my eye」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep04": {
    "sb2Title": "分镜 2/2 · 从刷剧到健身房（高能对谈）",
    "sb2Caption": "回到伦敦学生公寓下半场，围绕「缓解日常压力」与「心理健康 / 精神状态」正面交锋，再用「畅快出汗锻炼」和「去健身房打卡锻炼」彻底稳住局面。",
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep31_thames_bike.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "15:10 PM · 合租屋 客厅沙发",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in relieve everyday stress without overlooking mental wellness?",
        "audio": "assets/audio/ep04_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「缓解日常压力」和「心理健康 / 精神状态」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising relieve everyday stress and staying mindful of mental wellness, we can keep everything on track.",
            "next": "obj_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep04_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "15:10 PM · 合租屋 客厅沙发",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about relieve everyday stress.",
        "audio": "assets/audio/ep04_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「relieve everyday stress」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep05": {
    "sb2Title": "分镜 2/2 · 和中介极限拉扯（局势反转）",
    "sb2Caption": "回到伦敦二区下半场，围绕「突然停电」与「安顿下来 / 定居」正面交锋，再用「租房押金」和「正式租房合同」彻底稳住局面。",
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep01_scene1.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "14:20 PM · 伦敦二区老公寓",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in a blackout without overlooking settle down?",
        "audio": "assets/audio/ep05_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「突然停电」和「安顿下来 / 定居」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising a blackout and staying mindful of settle down, we can keep everything on track.",
            "next": "obj_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep05_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "14:20 PM · 伦敦二区老公寓",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about a blackout.",
        "audio": "assets/audio/ep05_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「a blackout」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep06": {
    "sb2Title": "分镜 2/2 · 派对遇上灵魂好友（核心破局）",
    "sb2Caption": "回到伦敦宿舍下半场，围绕「建立默契与融洽关系」与「语言障碍」正面交锋，再用「主动攀谈 / 开启对话」和「热情好客的款待」彻底稳住局面。",
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep32_tate_gallery.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "20:40 PM · 宿舍暖灯派对",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in build rapport without overlooking the language barrier?",
        "audio": "assets/audio/ep06_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「建立默契与融洽关系」和「语言障碍」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising build rapport and staying mindful of the language barrier, we can keep everything on track.",
            "next": "obj_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep06_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "20:40 PM · 宿舍暖灯派对",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about build rapport.",
        "audio": "assets/audio/ep06_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「build rapport」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep07": {
    "sb2Title": "分镜 2/2 · 遇上摆烂队友（收尾冲刺）",
    "sb2Caption": "回到大学图书馆下半场，围绕「手把手带人入门」与「说起来容易做起来难」正面交锋，再用「尽到自己那份本分/职责」和「磨平分歧 / 化解矛盾」彻底稳住局面。",
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep38_canary_office.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "17:10 PM · 玻璃自习室",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in show somebody the ropes without overlooking easier said than done?",
        "audio": "assets/audio/ep07_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「手把手带人入门」和「说起来容易做起来难」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising show somebody the ropes and staying mindful of easier said than done, we can keep everything on track.",
            "next": "obj_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep07_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "17:10 PM · 玻璃自习室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about show somebody the ropes.",
        "audio": "assets/audio/ep07_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「show somebody the ropes」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep08": {
    "sb2Title": "分镜 2/2 · 暴雨没带伞社死（实战演练）",
    "sb2Caption": "回到伦敦街头下半场，围绕「忙乱拥挤的 / 混乱的」与「费力前往 / 赶往某地」正面交锋，再用「突遇倾盆大雨」和「阴晴不定、难以预测的天气」彻底稳住局面。",
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep31_thames_bike.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "18:05 PM · 伦敦街头屋檐下",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in hectic without overlooking make one's way to?",
        "audio": "assets/audio/ep08_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「忙乱拥挤的 / 混乱的」和「费力前往 / 赶往某地」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising hectic and staying mindful of make one's way to, we can keep everything on track.",
            "next": "obj_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep08_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "18:05 PM · 伦敦街头屋檐下",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about hectic.",
        "audio": "assets/audio/ep08_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「hectic」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep09": {
    "sb2Title": "分镜 2/2 · 从发抖到高分通关（临场加压）",
    "sb2Caption": "回到大学图书馆下半场，围绕「艰苦费力的」与「补回落下的（觉/剧/进度）」正面交锋，再用「天道酬勤 / 努力终有回报」和「如释重负地长舒一口气」彻底稳住局面。",
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep07_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "09:00 AM · 阳光图书馆窗边",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in arduous without overlooking catch up on?",
        "audio": "assets/audio/ep09_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「艰苦费力的」和「补回落下的（觉/剧/进度）」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising arduous and staying mindful of catch up on, we can keep everything on track.",
            "next": "obj_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep09_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "09:00 AM · 阳光图书馆窗边",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about arduous.",
        "audio": "assets/audio/ep09_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「arduous」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep10": {
    "sb2Title": "分镜 2/2 · 阳光童话小镇漫游（细节复盘）",
    "sb2Caption": "回到英国科茨沃尔德下半场，围绕「由衷惊叹 / 叹为观止」与「悠闲散步 / 漫步」正面交锋，再用「如诗如画的乡村小镇」和「未遭破坏的原生态乡村」彻底稳住局面。",
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep04_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:20 AM · 科茨沃尔德石桥",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in be in awe of without overlooking take a stroll?",
        "audio": "assets/audio/ep10_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「由衷惊叹 / 叹为观止」和「悠闲散步 / 漫步」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising be in awe of and staying mindful of take a stroll, we can keep everything on track.",
            "next": "obj_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep10_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:20 AM · 科茨沃尔德石桥",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about be in awe of.",
        "audio": "assets/audio/ep10_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「be in awe of」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep11": {
    "sb2Title": "分镜 2/2 · 实习冲刺（下半场交锋）",
    "sb2Caption": "回到合租屋 书桌下半场，围绕「职业发展前景」与「竞争优势」正面交锋，再用「突出核心成就」和「进入初筛/面试名单」彻底稳住局面。",
    "coords": [
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ],
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep07_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "20:15 PM · 合租屋 书桌",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in career prospects without overlooking competitive edge?",
        "audio": "assets/audio/ep11_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「职业发展前景」和「竞争优势」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising career prospects and staying mindful of competitive edge, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep11_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "20:15 PM · 合租屋 书桌",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about career prospects.",
        "audio": "assets/audio/ep11_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「career prospects」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep12": {
    "sb2Title": "分镜 2/2 · 观点交锋控场（关键转折点）",
    "sb2Caption": "回到伦敦金融城下半场，围绕「建设性反馈/建议」与「主动带头 / 采取主动」正面交锋，再用「清晰有条理地表达」和「发挥关键作用」彻底稳住局面。",
    "coords": [
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ],
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep38_canary_office.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "10:15 AM · 群面讨论室",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in constructive feedback without overlooking take the initiative?",
        "audio": "assets/audio/ep12_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「建设性反馈/建议」和「主动带头 / 采取主动」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising constructive feedback and staying mindful of take the initiative, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep12_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "10:15 AM · 群面讨论室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about constructive feedback.",
        "audio": "assets/audio/ep12_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「constructive feedback」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep13": {
    "sb2Title": "分镜 2/2 · 临场丝滑应变（深度推进）",
    "sb2Caption": "回到伦敦写字楼下半场，围绕「在压力下出色发挥」与「陡峭的学习曲线 / 上手难度大」正面交锋，再用「过往实绩 / 经验证的能力」和「长期投入与承诺」彻底稳住局面。",
    "coords": [
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ],
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep30_hearing_room.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "14:00 PM · 终面会议室",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in thrive under pressure without overlooking steep learning curve?",
        "audio": "assets/audio/ep13_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「在压力下出色发挥」和「陡峭的学习曲线 / 上手难度大」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising thrive under pressure and staying mindful of steep learning curve, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep13_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "14:00 PM · 终面会议室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about thrive under pressure.",
        "audio": "assets/audio/ep13_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「thrive under pressure」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep14": {
    "sb2Title": "分镜 2/2 · 锁定抄袭铁证（高能对谈）",
    "sb2Caption": "回到大学图书馆下半场，围绕「学术诚信」与「一眼跳出来 / 格外显眼」正面交锋，再用「把线索拼凑完整」和「确凿无疑 / 毫无疑问」彻底稳住局面。",
    "coords": [
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ],
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep07_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "17:45 PM · 图书馆地下特藏室",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in academic integrity without overlooking jump out at?",
        "audio": "assets/audio/ep14_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「学术诚信」和「一眼跳出来 / 格外显眼」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising academic integrity and staying mindful of jump out at, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep14_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "17:45 PM · 图书馆地下特藏室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about academic integrity.",
        "audio": "assets/audio/ep14_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「academic integrity」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep15": {
    "sb2Title": "分镜 2/2 · AI 边界之争（局势反转）",
    "sb2Caption": "回到伦敦合租屋下半场，围绕「过度依赖」与「伦理底线 / 道德边界」正面交锋，再用「不可逆转的趋势」和「严格监管」彻底稳住局面。",
    "coords": [
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ],
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep04_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "22:30 PM · 合租屋 餐桌",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in rely heavily on without overlooking ethical boundaries?",
        "audio": "assets/audio/ep15_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「过度依赖」和「伦理底线 / 道德边界」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising rely heavily on and staying mindful of ethical boundaries, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep15_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "22:30 PM · 合租屋 餐桌",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about rely heavily on.",
        "audio": "assets/audio/ep15_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「rely heavily on」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep16": {
    "sb2Title": "分镜 2/2 · 伦敦金融城生存记（核心破局）",
    "sb2Caption": "回到金丝雀码头下半场，围绕「合理分配任务」与「达到客户预期」正面交锋，再用「随时同步进展 / 保持知情」和「高标准要求 / 殷切期望」彻底稳住局面。",
    "coords": [
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ],
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep70_city_skyline_dusk.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "09:15 AM · 金融城开放办公区",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in delegate tasks without overlooking meet client expectations?",
        "audio": "assets/audio/ep16_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「合理分配任务」和「达到客户预期」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising delegate tasks and staying mindful of meet client expectations, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep16_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "09:15 AM · 金融城开放办公区",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about delegate tasks.",
        "audio": "assets/audio/ep16_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「delegate tasks」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep17": {
    "sb2Title": "分镜 2/2 · 伦敦骑行通勤记（收尾冲刺）",
    "sb2Caption": "回到伦敦泰晤士河畔下半场，围绕「每天通勤」与「缓解压力」正面交锋，再用「城市基础设施」和「可持续出行」彻底稳住局面。",
    "coords": [
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ],
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep08_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "08:15 AM · 伦敦十字路口",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in commute daily without overlooking alleviate pressure?",
        "audio": "assets/audio/ep17_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「每天通勤」和「缓解压力」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising commute daily and staying mindful of alleviate pressure, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep17_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "08:15 AM · 伦敦十字路口",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about commute daily.",
        "audio": "assets/audio/ep17_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「commute daily」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep18": {
    "sb2Title": "分镜 2/2 · 理性消费观（实战演练）",
    "sb2Caption": "回到东伦敦下半场，围绕「性价比高 / 物有所值」与「一次性消费文化」正面交锋，再用「极简生活方式」和「经得起时间考验」彻底稳住局面。",
    "coords": [
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ],
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep18_notting_hill.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:30 AM · 东伦敦跳蚤市集",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in value for money without overlooking disposable culture?",
        "audio": "assets/audio/ep18_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「性价比高 / 物有所值」和「一次性消费文化」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising value for money and staying mindful of disposable culture, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep18_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:30 AM · 东伦敦跳蚤市集",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about value for money.",
        "audio": "assets/audio/ep18_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「value for money」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep19": {
    "sb2Title": "分镜 2/2 · 当庭逆转对质（临场加压）",
    "sb2Caption": "回到大学主楼下半场，围绕「洗清某人冤屈 / 恢复名誉」与「用证据证实一个说法」正面交锋，再用「总的来说 / 大体上」和「伸张正义 / 恢复公正」彻底稳住局面。",
    "coords": [
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ],
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep46_oxford_library.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "14:30 PM · 学术听证室",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in clear someone's name without overlooking substantiate a claim?",
        "audio": "assets/audio/ep19_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「洗清某人冤屈 / 恢复名誉」和「用证据证实一个说法」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising clear someone's name and staying mindful of substantiate a claim, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep19_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "14:30 PM · 学术听证室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about clear someone's name.",
        "audio": "assets/audio/ep19_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「clear someone's name」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep20": {
    "sb2Title": "分镜 2/2 · 逆袭收官（细节复盘）",
    "sb2Caption": "回到伦敦泰晤士河畔下半场，围绕「得到回报 / 努力没白费」与「个人成长」正面交锋，再用「拥抱不确定性」和「展望未来 / 向前看」彻底稳住局面。",
    "coords": [
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ],
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep06_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "20:00 PM · 泰晤士河畔露台",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in pay off without overlooking personal growth?",
        "audio": "assets/audio/ep20_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「得到回报 / 努力没白费」和「个人成长」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising pay off and staying mindful of personal growth, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep20_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "20:00 PM · 泰晤士河畔露台",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about pay off.",
        "audio": "assets/audio/ep20_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「pay off」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep21": {
    "sb2Title": "分镜 2/2 · 谣言澄清（下半场交锋）",
    "sb2Caption": "回到合租屋 客厅下半场，围绕「损害声誉」与「阐明 / 揭示真相」正面交锋，再用「消除误会 / 化解隔阂」和「澄清事实 / 以正视听」彻底稳住局面。",
    "coords": [
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ],
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep07_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "21:40 PM · 合租屋 客厅",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in damage one's reputation without overlooking shed light on?",
        "audio": "assets/audio/ep21_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「损害声誉」和「阐明 / 揭示真相」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising damage one's reputation and staying mindful of shed light on, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep21_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "21:40 PM · 合租屋 客厅",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about damage one's reputation.",
        "audio": "assets/audio/ep21_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「damage one's reputation」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep22": {
    "sb2Title": "分镜 2/2 · 告别拖延（关键转折点）",
    "sb2Caption": "回到UCL 图书馆四楼下半场，围绕「偷工减料 / 敷衍省事」与「落后于原定进度」正面交锋，再用「保持在正轨上 / 按计划推进」和「充分利用」彻底稳住局面。",
    "coords": [
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ],
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep42_london_bookshop.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "14:20 PM · 图书馆自习区",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in cut corners without overlooking fall behind schedule?",
        "audio": "assets/audio/ep22_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「偷工减料 / 敷衍省事」和「落后于原定进度」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising cut corners and staying mindful of fall behind schedule, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep22_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "14:20 PM · 图书馆自习区",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about cut corners.",
        "audio": "assets/audio/ep22_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「cut corners」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep23": {
    "sb2Title": "分镜 2/2 · 理性消费（深度推进）",
    "sb2Caption": "回到合租屋 餐桌下半场，围绕「减少（开支/摄入）」与「控制住日常开支」正面交锋，再用「未雨绸缪 / 存应急钱」和「隐性费用 / 隐藏开销」彻底稳住局面。",
    "coords": [
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ],
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep14_covent_garden.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "19:30 PM · 合租屋 餐桌",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in cut down on without overlooking keep spending in check?",
        "audio": "assets/audio/ep23_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「减少（开支/摄入）」和「控制住日常开支」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising cut down on and staying mindful of keep spending in check, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep23_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "19:30 PM · 合租屋 餐桌",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about cut down on.",
        "audio": "assets/audio/ep23_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「cut down on」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep24": {
    "sb2Title": "分镜 2/2 · 工具还是捷径（高能对谈）",
    "sb2Caption": "回到UCL 研讨教室下半场，围绕「引发伦理担忧」与「提高生产力 / 提升效率」正面交锋，再用「跟上……的步伐」和「弥合差距 / 架起桥梁」彻底稳住局面。",
    "coords": [
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ],
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep68_podcast_studio.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:10 AM · 科技伦理研讨课",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in raise ethical concerns without overlooking boost productivity?",
        "audio": "assets/audio/ep24_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「引发伦理担忧」和「提高生产力 / 提升效率」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising raise ethical concerns and staying mindful of boost productivity, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep24_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:10 AM · 科技伦理研讨课",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about raise ethical concerns.",
        "audio": "assets/audio/ep24_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「raise ethical concerns」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep25": {
    "sb2Title": "分镜 2/2 · 破冰不冷场（局势反转）",
    "sb2Caption": "回到伦敦南岸下半场，围绕「相互尊重」与「共同点 / 共识基础」正面交锋，再用「尴尬的冷场」和「获得全新视角」彻底稳住局面。",
    "coords": [
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ],
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep06_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "19:00 PM · 伦敦南岸晚宴",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in mutual respect without overlooking common ground?",
        "audio": "assets/audio/ep25_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「相互尊重」和「共同点 / 共识基础」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising mutual respect and staying mindful of common ground, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep25_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "19:00 PM · 伦敦南岸晚宴",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about mutual respect.",
        "audio": "assets/audio/ep25_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「mutual respect」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep26": {
    "sb2Title": "分镜 2/2 · 稳住气场（核心破局）",
    "sb2Caption": "回到UCL 阶梯大礼堂下半场，围绕「正面回应问题」与「思路断片 / 忘了说到哪」正面交锋，再用「发表一场有说服力的演讲」和「留下深刻印象」彻底稳住局面。",
    "coords": [
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ],
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep46_oxford_library.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "15:00 PM · 阶梯大礼堂讲台",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in address a question without overlooking lose one's train of thought?",
        "audio": "assets/audio/ep26_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「正面回应问题」和「思路断片 / 忘了说到哪」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising address a question and staying mindful of lose one's train of thought, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep26_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "15:00 PM · 阶梯大礼堂讲台",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about address a question.",
        "audio": "assets/audio/ep26_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「address a question」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep27": {
    "sb2Title": "分镜 2/2 · 火车延误危机（收尾冲刺）",
    "sb2Caption": "回到国王十字车站下半场，围绕「安排替代方案」与「轻装出行」正面交锋，再用「值得绕路一去」和「给自己充电 / 恢复精力」彻底稳住局面。",
    "coords": [
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ],
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep08_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "08:45 AM · 伦敦国王十字车站",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in make alternative arrangements without overlooking travel light?",
        "audio": "assets/audio/ep27_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「安排替代方案」和「轻装出行」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising make alternative arrangements and staying mindful of travel light, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep27_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "08:45 AM · 伦敦国王十字车站",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about make alternative arrangements.",
        "audio": "assets/audio/ep27_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「make alternative arrangements」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep28": {
    "sb2Title": "分镜 2/2 · 心理自救（实战演练）",
    "sb2Caption": "回到摄政公园长椅下半场，围绕「保持规律作息」与「寻求支持 / 主动求助」正面交锋，再用「客观看待 / 不放大焦虑」和「振作起来 / 迅速恢复」彻底稳住局面。",
    "coords": [
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ],
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep01_scene1.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "17:45 PM · 摄政公园梧桐道",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in maintain a steady routine without overlooking seek support?",
        "audio": "assets/audio/ep28_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「保持规律作息」和「寻求支持 / 主动求助」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising maintain a steady routine and staying mindful of seek support, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep28_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "17:45 PM · 摄政公园梧桐道",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about maintain a steady routine.",
        "audio": "assets/audio/ep28_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「maintain a steady routine」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep29": {
    "sb2Title": "分镜 2/2 · 职场维权（临场加压）",
    "sb2Caption": "回到实习公司会议室下半场，围绕「达成公平解决方案」与「确保署名归属公正」正面交锋，再用「将问题上报/升级处理」和「维护自身权益」彻底稳住局面。",
    "coords": [
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ],
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep30_hearing_room.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "16:30 PM · 伦敦实习公司会议室",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in reach a fair resolution without overlooking ensure fair attribution?",
        "audio": "assets/audio/ep29_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「达成公平解决方案」和「确保署名归属公正」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising reach a fair resolution and staying mindful of ensure fair attribution, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep29_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "16:30 PM · 伦敦实习公司会议室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about reach a fair resolution.",
        "audio": "assets/audio/ep29_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「reach a fair resolution」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep30": {
    "sb2Title": "分镜 2/2 · 抄袭案真相大白（细节复盘）",
    "sb2Caption": "回到伦敦大学学术委员会听证室下半场，围绕「洗清冤屈 / 恢复清白」与「承担后果」正面交锋，再用「扭转局势 / 逆风翻盘」和「正义得到伸张」彻底稳住局面。",
    "coords": [
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ],
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep70_city_skyline_dusk.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "10:00 AM · 学术委员会听证室",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in clear one's name without overlooking face the consequences?",
        "audio": "assets/audio/ep30_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「洗清冤屈 / 恢复清白」和「承担后果」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising clear one's name and staying mindful of face the consequences, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep30_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "10:00 AM · 学术委员会听证室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about clear one's name.",
        "audio": "assets/audio/ep30_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「clear one's name」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep31": {
    "sb2Title": "分镜 2/2 · 绿色出行辩论（下半场交锋）",
    "sb2Caption": "回到泰晤士河畔自行车道下半场，围绕「行人友好型的」与「逐步减少对私家车的依赖」正面交锋，再用「长期投资」和「城市空气质量」彻底稳住局面。",
    "coords": [
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ],
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ]
    ]
  },
  "ep32": {
    "sb2Title": "分镜 2/2 · 看懂当代艺术（关键转折点）",
    "sb2Caption": "回到泰特现代美术馆下半场，围绕「文化遗产」与「仁者见仁 / 留有解读空间」正面交锋，再用「由公共财政资助的」和「引发广泛讨论」彻底稳住局面。",
    "coords": [
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ],
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep22_british_museum.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "14:15 PM · 泰特现代美术馆展厅",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in cultural heritage without overlooking open to interpretation?",
        "audio": "assets/audio/ep32_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「文化遗产」和「仁者见仁 / 留有解读空间」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising cultural heritage and staying mindful of open to interpretation, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep32_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "14:15 PM · 泰特现代美术馆展厅",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about cultural heritage.",
        "audio": "assets/audio/ep32_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「cultural heritage」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep33": {
    "sb2Title": "分镜 2/2 · 饮食健康与文化（深度推进）",
    "sb2Caption": "回到伦敦桥下半场，围绕「深加工食品」与「手工/匠心农产品」正面交锋，再用「应季食材」和「饮食习惯」彻底稳住局面。",
    "coords": [
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ],
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep03_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "12:45 PM · 博罗市集奶酪与果蔬摊",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in processed food without overlooking artisanal produce?",
        "audio": "assets/audio/ep33_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「深加工食品」和「手工/匠心农产品」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising processed food and staying mindful of artisanal produce, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep33_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "12:45 PM · 博罗市集奶酪与果蔬摊",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about processed food.",
        "audio": "assets/audio/ep33_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「processed food」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep34": {
    "sb2Title": "分镜 2/2 · 公益与归属（高能对谈）",
    "sb2Caption": "回到伊斯灵顿社区书屋下半场，围绕「伸出援手 / 帮一把」与「社会凝聚力」正面交锋，再用「有意义的贡献」和「利他精神 / 乐于助人的精神」彻底稳住局面。",
    "coords": [
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ],
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep18_notting_hill.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "10:20 AM · 伊斯灵顿社区慈善书屋",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in lend a helping hand without overlooking social cohesion?",
        "audio": "assets/audio/ep34_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「伸出援手 / 帮一把」和「社会凝聚力」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising lend a helping hand and staying mindful of social cohesion, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep34_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "10:20 AM · 伊斯灵顿社区慈善书屋",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about lend a helping hand.",
        "audio": "assets/audio/ep34_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「lend a helping hand」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep35": {
    "sb2Title": "分镜 2/2 · 礼貌协商（局势反转）",
    "sb2Caption": "回到伦敦老洋房楼梯间下半场，围绕「和平共处」与「各退一步 / 折中达成一致」正面交锋，再用「隔音效果 / 隔音层」和「友好协议 / 和平解决」彻底稳住局面。",
    "coords": [
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ],
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep04_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "23:10 PM · 合租屋楼梯间",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in peaceful coexistence without overlooking meet halfway?",
        "audio": "assets/audio/ep35_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「和平共处」和「各退一步 / 折中达成一致」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising peaceful coexistence and staying mindful of meet halfway, we can keep everything on track.",
            "next": "act2",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep35_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "23:10 PM · 合租屋楼梯间",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about peaceful coexistence.",
        "audio": "assets/audio/ep35_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「peaceful coexistence」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep36": {
    "sb2Title": "分镜 2/2 · 精准问诊（核心破局）",
    "sb2Caption": "回到布鲁姆斯伯里社区诊所下半场，围绕「开具处方药」与「复诊 / 随访检查」正面交锋，再用「候诊名单 / 排队名单」和「及时诊断」彻底稳住局面。",
    "coords": [
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ],
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep08_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "09:40 AM · 伦敦社区 GP 诊所",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in prescribe medication without overlooking follow-up check?",
        "audio": "assets/audio/ep36_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「开具处方药」和「复诊 / 随访检查」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising prescribe medication and staying mindful of follow-up check, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep36_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "09:40 AM · 伦敦社区 GP 诊所",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about prescribe medication.",
        "audio": "assets/audio/ep36_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「prescribe medication」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep37": {
    "sb2Title": "分镜 2/2 · 试水微型创业（收尾冲刺）",
    "sb2Caption": "回到诺丁山波特贝罗市集下半场，围绕「客户忠诚度 / 回头客黏性」与「试水 / 初步试探市场」正面交锋，再用「品牌形象 / 品牌调性」和「定价策略」彻底稳住局面。",
    "coords": [
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ],
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep14_covent_garden.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:00 AM · 诺丁山周末市集",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in customer loyalty without overlooking test the waters?",
        "audio": "assets/audio/ep37_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「客户忠诚度 / 回头客黏性」和「试水 / 初步试探市场」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising customer loyalty and staying mindful of test the waters, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep37_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:00 AM · 诺丁山周末市集",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about customer loyalty.",
        "audio": "assets/audio/ep37_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「customer loyalty」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep38": {
    "sb2Title": "分镜 2/2 · 亮出价值筹码（实战演练）",
    "sb2Caption": "回到金丝雀码头玻璃大厦下半场，围绕「职业成长轨迹」与「还价 / 反向提议」正面交锋，再用「互利共赢的」和「绩效评估 / 表现考核」彻底稳住局面。",
    "coords": [
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ],
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ]
    ]
  },
  "ep39": {
    "sb2Title": "分镜 2/2 · 隐私自救（临场加压）",
    "sb2Caption": "回到伦敦街角咖啡馆下半场，围绕「保护个人数据隐私」与「存在安全漏洞的网络」正面交锋，再用「网络安全威胁」和「严格加密技术」彻底稳住局面。",
    "coords": [
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ],
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep01_scene1.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "16:20 PM · 伦敦街角咖啡馆",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in safeguard personal data without overlooking vulnerable network?",
        "audio": "assets/audio/ep39_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「保护个人数据隐私」和「存在安全漏洞的网络」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising safeguard personal data and staying mindful of vulnerable network, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep39_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "16:20 PM · 伦敦街角咖啡馆",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about safeguard personal data.",
        "audio": "assets/audio/ep39_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「safeguard personal data」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep40": {
    "sb2Title": "分镜 2/2 · 可持续时尚（细节复盘）",
    "sb2Caption": "回到切尔西慈善二手精品店下半场，围绕「理性/有意识的消费」与「经久不过时的经典设计」正面交锋，再用「环境影响」和「过度消费」彻底稳住局面。",
    "coords": [
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ],
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep18_notting_hill.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "15:10 PM · 切尔西慈善二手店",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in mindful consumption without overlooking timeless design?",
        "audio": "assets/audio/ep40_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「理性/有意识的消费」和「经久不过时的经典设计」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising mindful consumption and staying mindful of timeless design, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep40_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "15:10 PM · 切尔西慈善二手店",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about mindful consumption.",
        "audio": "assets/audio/ep40_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「mindful consumption」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep41": {
    "sb2Title": "分镜 2/2 · 化解代际焦虑（下半场交锋）",
    "sb2Caption": "回到伦敦合租屋卧室下半场，围绕「推心置腹的深谈」与「相互理解」正面交锋，再用「支持性的成长环境」和「规划自己的人生航向」彻底稳住局面。",
    "coords": [
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ],
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep04_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "21:30 PM · 伦敦合租屋书桌",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in heart-to-heart talk without overlooking mutual understanding?",
        "audio": "assets/audio/ep41_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「推心置腹的深谈」和「相互理解」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising heart-to-heart talk and staying mindful of mutual understanding, we can keep everything on track.",
            "next": "act2",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep41_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "21:30 PM · 伦敦合租屋书桌",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about heart-to-heart talk.",
        "audio": "assets/audio/ep41_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「heart-to-heart talk」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep42": {
    "sb2Title": "分镜 2/2 · 纸质书与深度阅读（关键转折点）",
    "sb2Caption": "回到伦敦查令十字街下半场，围绕「扩充词汇量」与「屏幕视觉疲劳」正面交锋，再用「文学鉴赏力」和「善于反思的心态」彻底稳住局面。",
    "coords": [
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ],
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep07_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "18:45 PM · 查令十字街独立书店",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in expand one's vocabulary without overlooking screen fatigue?",
        "audio": "assets/audio/ep42_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「扩充词汇量」和「屏幕视觉疲劳」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising expand one's vocabulary and staying mindful of screen fatigue, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep42_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "18:45 PM · 查令十字街独立书店",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about expand one's vocabulary.",
        "audio": "assets/audio/ep42_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「expand one's vocabulary」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep43": {
    "sb2Title": "分镜 2/2 · 坚持与团队（深度推进）",
    "sb2Caption": "回到海德公园晨跑道下半场，围绕「冲过终点线 / 圆满完成」与「培养自律」正面交锋，再用「内啡肽带来的愉悦提神」和「积极活跃的生活方式」彻底稳住局面。",
    "coords": [
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ],
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep31_thames_bike.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "08:25 AM · 海德公园九曲湖畔跑道",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in cross the finish line without overlooking build discipline?",
        "audio": "assets/audio/ep43_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「冲过终点线 / 圆满完成」和「培养自律」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising cross the finish line and staying mindful of build discipline, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep43_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "08:25 AM · 海德公园九曲湖畔跑道",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about cross the finish line.",
        "audio": "assets/audio/ep43_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「cross the finish line」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep44": {
    "sb2Title": "分镜 2/2 · 城市养宠责任（高能对谈）",
    "sb2Caption": "回到伦敦社区绿地下半场，围绕「动物福利」与「温顺的性情」正面交锋，再用「缓解孤独感」和「领养代替购买」彻底稳住局面。",
    "coords": [
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ],
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep59_hyde_park_jog.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "10:15 AM · 社区公园草坪",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in animal welfare without overlooking gentle temperament?",
        "audio": "assets/audio/ep44_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「动物福利」和「温顺的性情」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising animal welfare and staying mindful of gentle temperament, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep44_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "10:15 AM · 社区公园草坪",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about animal welfare.",
        "audio": "assets/audio/ep44_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「animal welfare」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep45": {
    "sb2Title": "分镜 2/2 · 课题组橄榄枝（局势反转）",
    "sb2Caption": "回到剑桥康河木船下半场，围绕「人生下一篇章」与「求知欲 / 思维好奇心」正面交锋，再用「牢牢抓住机遇」和「取得长足进步 / 走了很远」彻底稳住局面。",
    "coords": [
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ],
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ]
    ]
  },
  "ep46": {
    "sb2Title": "分镜 2/2 · 剑桥论坛（核心破局）",
    "sb2Caption": "回到剑桥教育峰会大厅下半场，围绕「教育公平」与「远程教学」正面交锋，再用「课堂参与度」和「数字鸿沟」彻底稳住局面。",
    "coords": [
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ],
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep07_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "10:30 AM · 剑桥教育论坛圆桌",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in educational equity without overlooking remote instruction?",
        "audio": "assets/audio/ep46_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「教育公平」和「远程教学」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising educational equity and staying mindful of remote instruction, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep46_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "10:30 AM · 剑桥教育论坛圆桌",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about educational equity.",
        "audio": "assets/audio/ep46_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「educational equity」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep47": {
    "sb2Title": "分镜 2/2 · 院校走访（收尾冲刺）",
    "sb2Caption": "回到伦敦应用技术学院下半场，围绕「学术理论」与「高技能劳动力队伍」正面交锋，再用「实操胜任力」和「职业就绪度 / 步入职场的准备」彻底稳住局面。",
    "coords": [
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ],
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep38_canary_office.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "14:00 PM · 伦敦应用技术学院实训楼",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in academic theory without overlooking skilled workforce?",
        "audio": "assets/audio/ep47_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「学术理论」和「高技能劳动力队伍」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising academic theory and staying mindful of skilled workforce, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep47_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "14:00 PM · 伦敦应用技术学院实训楼",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about academic theory.",
        "audio": "assets/audio/ep47_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「academic theory」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep48": {
    "sb2Title": "分镜 2/2 · 伦敦中学观察（实战演练）",
    "sb2Caption": "回到北伦敦公立中学下半场，围绕「应试导向的文化」与「过程性持续评估」正面交锋，再用「学术潜力」和「全面均衡的教育」彻底稳住局面。",
    "coords": [
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ],
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep46_oxford_library.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:20 AM · 北伦敦中学教师会议室",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in exam-oriented culture without overlooking continuous evaluation?",
        "audio": "assets/audio/ep48_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「应试导向的文化」和「过程性持续评估」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising exam-oriented culture and staying mindful of continuous evaluation, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep48_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:20 AM · 北伦敦中学教师会议室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about exam-oriented culture.",
        "audio": "assets/audio/ep48_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「exam-oriented culture」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep49": {
    "sb2Title": "分镜 2/2 · 青年圆桌访谈（临场加压）",
    "sb2Caption": "回到伦敦青年文化中心下半场，围绕「深度文化沉浸」与「财务规划」正面交锋，再用「失去学习惯性/劲头」和「人生阅历」彻底稳住局面。",
    "coords": [
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ],
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep14_covent_garden.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "15:00 PM · 伦敦青年文化中心",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in cultural immersion without overlooking financial planning?",
        "audio": "assets/audio/ep49_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「深度文化沉浸」和「财务规划」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising cultural immersion and staying mindful of financial planning, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep49_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "15:00 PM · 伦敦青年文化中心",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about cultural immersion.",
        "audio": "assets/audio/ep49_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「cultural immersion」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep50": {
    "sb2Title": "分镜 2/2 · 终身学习素养（细节复盘）",
    "sb2Caption": "回到伦敦大学政策研究中心下半场，围绕「持续技能升级」与「协作式探究」正面交锋，再用「循证政策（基于实证的政策）」和「面向未来、不易被淘汰的技能」彻底稳住局面。",
    "coords": [
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ],
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ]
    ]
  },
  "ep51": {
    "sb2Title": "分镜 2/2 · 远程与混合办公（下半场交锋）",
    "sb2Caption": "回到伦敦金丝雀码头下半场，围绕「办公室文化 / 团队氛围」与「高度自律的员工」正面交锋，再用「全天候在线导致的数字倦怠」和「远程工作效率」彻底稳住局面。",
    "coords": [
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ],
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ]
    ]
  },
  "ep52": {
    "sb2Title": "分镜 2/2 · 自动化与转型（关键转折点）",
    "sb2Caption": "回到伦敦郊区智能仓储中心下半场，围绕「技术颠覆与冲击」与「新兴行业领域」正面交锋，再用「劳动力平稳转型」和「经济韧性 / 抗冲击能力」彻底稳住局面。",
    "coords": [
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ],
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep70_city_skyline_dusk.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:00 AM · 智能物流中心观景廊",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in technological disruption without overlooking emerging sectors?",
        "audio": "assets/audio/ep52_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「技术颠覆与冲击」和「新兴行业领域」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising technological disruption and staying mindful of emerging sectors, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep52_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:00 AM · 智能物流中心观景廊",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about technological disruption.",
        "audio": "assets/audio/ep52_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「technological disruption」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep53": {
    "sb2Title": "分镜 2/2 · 媒体实验室（深度推进）",
    "sb2Caption": "回到伦敦大学媒体实验室下半场，围绕「两极分化的观点」与「多元观点」正面交锋，再用「透明公开的算法机制」和「认知偏差」彻底稳住局面。",
    "coords": [
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ],
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep01_scene1.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "15:10 PM · 伦敦媒体实验室",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in polarised opinions without overlooking diverse viewpoints?",
        "audio": "assets/audio/ep53_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「两极分化的观点」和「多元观点」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising polarised opinions and staying mindful of diverse viewpoints, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep53_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "15:10 PM · 伦敦媒体实验室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about polarised opinions.",
        "audio": "assets/audio/ep53_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「polarised opinions」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep54": {
    "sb2Title": "分镜 2/2 · 格林尼治天文台（高能对谈）",
    "sb2Caption": "回到格林尼治皇家天文台下半场，围绕「卫星技术」与「国际合作」正面交锋，再用「商业衍生技术/民用转化成果」和「人类探索雄心」彻底稳住局面。",
    "coords": [
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ],
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep70_city_skyline_dusk.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "19:15 PM · 格林尼治皇家天文台演讲厅",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in satellite technology without overlooking international cooperation?",
        "audio": "assets/audio/ep54_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「卫星技术」和「国际合作」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising satellite technology and staying mindful of international cooperation, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep54_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "19:15 PM · 格林尼治皇家天文台演讲厅",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about satellite technology.",
        "audio": "assets/audio/ep54_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「satellite technology」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep55": {
    "sb2Title": "分镜 2/2 · 生物科技伦理（局势反转）",
    "sb2Caption": "回到伦敦弗朗西斯下半场，围绕「意想不到的负面后果」与「生物伦理标准」正面交锋，再用「遗传性疾病」和「公平可及性 / 平等获取机会」彻底稳住局面。",
    "coords": [
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ],
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep07_scene.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "13:30 PM · 克里克研究所透明中庭",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in unintended consequences without overlooking bioethical standards?",
        "audio": "assets/audio/ep55_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「意想不到的负面后果」和「生物伦理标准」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising unintended consequences and staying mindful of bioethical standards, we can keep everything on track.",
            "next": "act2",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep55_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "13:30 PM · 克里克研究所透明中庭",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about unintended consequences.",
        "audio": "assets/audio/ep55_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「unintended consequences」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep56": {
    "sb2Title": "分镜 2/2 · 碳中和能源转型（核心破局）",
    "sb2Caption": "回到伦敦科学博物馆下半场，围绕「国家电网 / 电力网络」与「清洁技术 / 绿色科技」正面交锋，再用「政府补贴」和「气候减缓行动」彻底稳住局面。",
    "coords": [
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ],
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep55_kew_gardens.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "10:40 AM · 伦敦科学博物馆能源展厅",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in power grid without overlooking clean technology?",
        "audio": "assets/audio/ep56_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「国家电网 / 电力网络」和「清洁技术 / 绿色科技」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising power grid and staying mindful of clean technology, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep56_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "10:40 AM · 伦敦科学博物馆能源展厅",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about power grid.",
        "audio": "assets/audio/ep56_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「power grid」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep57": {
    "sb2Title": "分镜 2/2 · 塑料减量与责任（收尾冲刺）",
    "sb2Caption": "回到东伦敦零浪费散装超市下半场，围绕「海洋生态系统」与「过度包装垃圾」正面交锋，再用「法规禁令」和「消费者日常习惯」彻底稳住局面。",
    "coords": [
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ],
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep55_kew_gardens.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "14:20 PM · 东伦敦零浪费散装超市",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in marine ecosystems without overlooking packaging waste?",
        "audio": "assets/audio/ep57_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「海洋生态系统」和「过度包装垃圾」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising marine ecosystems and staying mindful of packaging waste, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep57_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "14:20 PM · 东伦敦零浪费散装超市",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about marine ecosystems.",
        "audio": "assets/audio/ep57_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「marine ecosystems」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep58": {
    "sb2Title": "分镜 2/2 · 生物多样性（实战演练）",
    "sb2Caption": "回到伦敦邱园皇家植物园下半场，围绕「生态保护行动/努力」与「自然保护区」正面交锋，再用「生态系统服务（授粉/净水/固碳等）」和「野生动物迁徙廊道」彻底稳住局面。",
    "coords": [
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ],
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep59_hyde_park_jog.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:15 AM · 邱园玻璃温室与种子实验室",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in conservation efforts without overlooking natural reserves?",
        "audio": "assets/audio/ep58_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「生态保护行动/努力」和「自然保护区」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising conservation efforts and staying mindful of natural reserves, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep58_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:15 AM · 邱园玻璃温室与种子实验室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about conservation efforts.",
        "audio": "assets/audio/ep58_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「conservation efforts」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep59": {
    "sb2Title": "分镜 2/2 · 伦敦市政厅（临场加压）",
    "sb2Caption": "回到伦敦市政厅公众旁听席下半场，围绕「平价可负担的公共交通」与「清洁/低碳出行方式」正面交锋，再用「空气悬浮污染物」和「政策落地执行」彻底稳住局面。",
    "coords": [
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ],
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep31_thames_bike.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "14:45 PM · 伦敦市政厅听证旁听席",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in affordable transit without overlooking clean mobility?",
        "audio": "assets/audio/ep59_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「平价可负担的公共交通」和「清洁/低碳出行方式」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising affordable transit and staying mindful of clean mobility, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep59_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "14:45 PM · 伦敦市政厅听证旁听席",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about affordable transit.",
        "audio": "assets/audio/ep59_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「affordable transit」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep60": {
    "sb2Title": "分镜 2/2 · 个人 vs 政府立法（细节复盘）",
    "sb2Caption": "回到伦敦可持续发展峰会下半场，围绕「绿色激励措施」与「碳税机制」正面交锋，再用「行为习惯的转变」和「可持续发展的未来」彻底稳住局面。",
    "coords": [
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ],
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ]
    ]
  },
  "ep61": {
    "sb2Title": "分镜 2/2 · 大城市生活成本（下半场交锋）",
    "sb2Caption": "回到东伦敦斯特拉特福下半场，围绕「区域均衡发展」与「保障性住房 / 公租房」正面交锋，再用「高密度居住模式」和「人口持续涌入」彻底稳住局面。",
    "coords": [
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ],
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ]
    ]
  },
  "ep62": {
    "sb2Title": "分镜 2/2 · 古建保护与开发（关键转折点）",
    "sb2Caption": "回到英国巴斯古城下半场，围绕「城市归属感与独特气质」与「严格的城市规划分区法规」正面交锋，再用「高昂修缮与维护负担」和「城市风貌的视觉和谐」彻底稳住局面。",
    "coords": [
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ],
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep46_oxford_library.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:40 AM · 巴斯皇家新月楼草坪",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in civic identity without overlooking strict zoning laws?",
        "audio": "assets/audio/ep62_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「城市归属感与独特气质」和「严格的城市规划分区法规」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising civic identity and staying mindful of strict zoning laws, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep62_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:40 AM · 巴斯皇家新月楼草坪",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about civic identity.",
        "audio": "assets/audio/ep62_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「civic identity」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep63": {
    "sb2Title": "分镜 2/2 · 公共绿地价值（深度推进）",
    "sb2Caption": "回到北伦敦汉普斯特德荒野下半场，围绕「社区整体福祉」与「房地产开发压力」正面交锋，再用「生态价值」和「露天避风港 / 自然喘息空间」彻底稳住局面。",
    "coords": [
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ],
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep55_kew_gardens.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "15:20 PM · 汉普斯特德议会山草坪",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in community well-being without overlooking real-estate pressure?",
        "audio": "assets/audio/ep63_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「社区整体福祉」和「房地产开发压力」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising community well-being and staying mindful of real-estate pressure, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep63_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "15:20 PM · 汉普斯特德议会山草坪",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about community well-being.",
        "audio": "assets/audio/ep63_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「community well-being」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep64": {
    "sb2Title": "分镜 2/2 · 老龄化社会（高能对谈）",
    "sb2Caption": "回到伦敦社区银发互助中心下半场，围绕「养老金财政压力」与「代际互助支持」正面交锋，再用「辅助照护型养老社区」和「有尊严地老去」彻底稳住局面。",
    "coords": [
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ],
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep18_notting_hill.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "10:15 AM · 社区银发互助大厅",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in pension pressure without overlooking intergenerational support?",
        "audio": "assets/audio/ep64_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「养老金财政压力」和「代际互助支持」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising pension pressure and staying mindful of intergenerational support, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep64_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "10:15 AM · 社区银发互助大厅",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about pension pressure.",
        "audio": "assets/audio/ep64_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「pension pressure」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep65": {
    "sb2Title": "分镜 2/2 · 科技与公共服务（局势反转）",
    "sb2Caption": "回到伦敦水晶可持续城市展馆下半场，围绕「隐私保护机制」与「高效公共治理」正面交锋，再用「市民意见反馈」和「城市宜居度」彻底稳住局面。",
    "coords": [
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ],
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep70_city_skyline_dusk.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "14:00 PM · 伦敦智慧城市规划展馆",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in privacy safeguards without overlooking efficient governance?",
        "audio": "assets/audio/ep65_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「隐私保护机制」和「高效公共治理」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising privacy safeguards and staying mindful of efficient governance, we can keep everything on track.",
            "next": "act2",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep65_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "14:00 PM · 伦敦智慧城市规划展馆",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about privacy safeguards.",
        "audio": "assets/audio/ep65_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「privacy safeguards」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep66": {
    "sb2Title": "分镜 2/2 · 小语种存续（核心破局）",
    "sb2Caption": "回到威尔士卡迪夫湾下半场，围绕「口头传统（民谣/传说/史诗）」与「全球通用语」正面交锋，再用「语言/文化复兴行动」和「祖先文化根脉」彻底稳住局面。",
    "coords": [
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ],
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep42_london_bookshop.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:10 AM · 威尔士双语社区电台门口",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in oral traditions without overlooking global lingua franca?",
        "audio": "assets/audio/ep66_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「口头传统（民谣/传说/史诗）」和「全球通用语」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising oral traditions and staying mindful of global lingua franca, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep66_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:10 AM · 威尔士双语社区电台门口",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about oral traditions.",
        "audio": "assets/audio/ep66_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「oral traditions」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep67": {
    "sb2Title": "分镜 2/2 · 免费艺术资助（收尾冲刺）",
    "sb2Caption": "回到伦敦大英博物馆下半场，围绕「教育普及与公益外展」与「艺术生命力与创造活力」正面交锋，再用「民族/国家文化认同」和「公共财政对文化艺术的赞助」彻底稳住局面。",
    "coords": [
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ],
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep32_tate_gallery.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "13:15 PM · 大英博物馆大中庭",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in educational outreach without overlooking artistic vitality?",
        "audio": "assets/audio/ep67_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「教育普及与公益外展」和「艺术生命力与创造活力」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising educational outreach and staying mindful of artistic vitality, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep67_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "13:15 PM · 大英博物馆大中庭",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about educational outreach.",
        "audio": "assets/audio/ep67_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「educational outreach」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep68": {
    "sb2Title": "分镜 2/2 · 大众旅游双面性（实战演练）",
    "sb2Caption": "回到牛津拉德克利夫广场下半场，围绕「负责任的生态/文明旅行」与「历史古迹磨损与退化」正面交锋，再用「游客限流配额」和「地道原汁原味的体验」彻底稳住局面。",
    "coords": [
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ],
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep26_cambridge_punting.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:30 AM · 牛津拉德克利夫图书馆广场",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in responsible travel without overlooking heritage erosion?",
        "audio": "assets/audio/ep68_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「负责任的生态/文明旅行」和「历史古迹磨损与退化」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising responsible travel and staying mindful of heritage erosion, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep68_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:30 AM · 牛津拉德克利夫图书馆广场",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about responsible travel.",
        "audio": "assets/audio/ep68_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「responsible travel」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep69": {
    "sb2Title": "分镜 2/2 · 传统与商业化（临场加压）",
    "sb2Caption": "回到爱丁堡皇家英里大道下半场，围绕「本土手工艺匠人」与「旅游吸引力」正面交锋，再用「共同的文化仪式感」和「现代创新改编 / 活态焕新」彻底稳住局面。",
    "coords": [
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ],
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep32_tate_gallery.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "16:10 PM · 爱丁堡皇家英里街头演出区",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in local artisans without overlooking tourist appeal?",
        "audio": "assets/audio/ep69_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「本土手工艺匠人」和「旅游吸引力」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising local artisans and staying mindful of tourist appeal, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep69_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "16:10 PM · 爱丁堡皇家英里街头演出区",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about local artisans.",
        "audio": "assets/audio/ep69_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「local artisans」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep70": {
    "sb2Title": "分镜 2/2 · 连锁与小店共存（细节复盘）",
    "sb2Caption": "回到伦敦苏豪与牛津街交界下半场，围绕「本土风貌与城市个性」与「规模经济效应」正面交锋，再用「社区活力枢纽」和「均衡多元的商业业态组合」彻底稳住局面。",
    "coords": [
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ],
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ]
    ]
  },
  "ep71": {
    "sb2Title": "分镜 2/2 · 矫正与刑罚（下半场交锋）",
    "sb2Caption": "回到伦敦大学法学院模拟法庭下半场，围绕「威慑作用」与「修复性司法」正面交锋，再用「犯罪的社会根源」和「公共安全」彻底稳住局面。",
    "coords": [
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ],
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ]
    ]
  },
  "ep72": {
    "sb2Title": "分镜 2/2 · 数字素养（关键转折点）",
    "sb2Caption": "回到伦敦中学数字素养课堂下半场，围绕「屏幕使用时长限制」与「青少年身心成长发育」正面交锋，再用「有意识、有节制地使用」和「深度专注力」彻底稳住局面。",
    "coords": [
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ],
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep01_scene1.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "13:45 PM · 伦敦中学数字素养工作坊",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in screen limits without overlooking youth development?",
        "audio": "assets/audio/ep72_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「屏幕使用时长限制」和「青少年身心成长发育」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising screen limits and staying mindful of youth development, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep72_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "13:45 PM · 伦敦中学数字素养工作坊",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about screen limits.",
        "audio": "assets/audio/ep72_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「screen limits」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep73": {
    "sb2Title": "分镜 2/2 · 权益访谈（深度推进）",
    "sb2Caption": "回到英国广告标准局（ASA）下半场，围绕「品牌心理操纵」与「严格事前审核把关」正面交锋，再用「家长的引导与陪伴」和「合乎商业伦理的营销」彻底稳住局面。",
    "coords": [
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ],
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep68_podcast_studio.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:00 AM · 英国广告标准局访谈室",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in brand manipulation without overlooking strict vetting?",
        "audio": "assets/audio/ep73_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「品牌心理操纵」和「严格事前审核把关」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising brand manipulation and staying mindful of strict vetting, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep73_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:00 AM · 英国广告标准局访谈室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about brand manipulation.",
        "audio": "assets/audio/ep73_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「brand manipulation」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep74": {
    "sb2Title": "分镜 2/2 · 社会学讲座（高能对谈）",
    "sb2Caption": "回到伦敦政经学院（LSE）下半场，围绕「社会托底保障网」与「累进税制（高收入多纳税）」正面交锋，再用「结构性壁垒/障碍」和「向上进阶发展」彻底稳住局面。",
    "coords": [
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ],
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep70_city_skyline_dusk.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "18:00 PM · LSE 公开讲堂",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in safety net without overlooking progressive taxation?",
        "audio": "assets/audio/ep74_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「社会托底保障网」和「累进税制（高收入多纳税）」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising safety net and staying mindful of progressive taxation, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep74_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "18:00 PM · LSE 公开讲堂",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about safety net.",
        "audio": "assets/audio/ep74_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「safety net」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep75": {
    "sb2Title": "分镜 2/2 · 新闻公信力（局势反转）",
    "sb2Caption": "回到伦敦摄政街 BBC 广播大厦下半场，围绕「客观平衡的报道」与「媒体公信力」正面交锋，再用「事实核查标准」和「值得信赖的新闻业」彻底稳住局面。",
    "coords": [
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ],
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep70_city_skyline_dusk.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "14:15 PM · BBC 广播大厦玻璃新闻厅",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in balanced reporting without overlooking media credibility?",
        "audio": "assets/audio/ep75_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「客观平衡的报道」和「媒体公信力」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising balanced reporting and staying mindful of media credibility, we can keep everything on track.",
            "next": "act2",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep75_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "14:15 PM · BBC 广播大厦玻璃新闻厅",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about balanced reporting.",
        "audio": "assets/audio/ep75_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「balanced reporting」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep76": {
    "sb2Title": "分镜 2/2 · 糖税政策（核心破局）",
    "sb2Caption": "回到伦敦公共卫生学院下半场，围绕「公众健康/环保意识」与「官方膳食指南」正面交锋，再用「健康的替代选择」和「可预防性疾病」彻底稳住局面。",
    "coords": [
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ],
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep59_hyde_park_jog.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "10:00 AM · 伦敦公共卫生学院报告厅",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in public awareness without overlooking dietary guidelines?",
        "audio": "assets/audio/ep76_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「公众健康/环保意识」和「官方膳食指南」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising public awareness and staying mindful of dietary guidelines, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep76_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "10:00 AM · 伦敦公共卫生学院报告厅",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about public awareness.",
        "audio": "assets/audio/ep76_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「public awareness」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep77": {
    "sb2Title": "分镜 2/2 · 预防 vs 建医院（收尾冲刺）",
    "sb2Caption": "回到伦敦卫生政策智库下半场，围绕「基层初级医疗（社区诊所/家庭医生）」与「医护人员配置」正面交锋，再用「全民疫苗接种行动」和「长远财政节省」彻底稳住局面。",
    "coords": [
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ],
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep55_kew_gardens.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:20 AM · 伦敦卫生政策智库会议室",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in primary care without overlooking medical staffing?",
        "audio": "assets/audio/ep77_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「基层初级医疗（社区诊所/家庭医生）」和「医护人员配置」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising primary care and staying mindful of medical staffing, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep77_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:20 AM · 伦敦卫生政策智库会议室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about primary care.",
        "audio": "assets/audio/ep77_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「primary care」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep78": {
    "sb2Title": "分镜 2/2 · 建立心理韧性（实战演练）",
    "sb2Caption": "回到伦敦大学学生心理支持中心下半场，围绕「早期预警信号」与「学业压力」正面交锋，再用「安全包容的倾诉空间」和「身心全面健康福祉」彻底稳住局面。",
    "coords": [
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ],
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep59_hyde_park_jog.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "15:00 PM · 高校心理支持中心茶室",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in early warning signs without overlooking academic stress?",
        "audio": "assets/audio/ep78_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「早期预警信号」和「学业压力」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising early warning signs and staying mindful of academic stress, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep78_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "15:00 PM · 高校心理支持中心茶室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about early warning signs.",
        "audio": "assets/audio/ep78_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「early warning signs」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep79": {
    "sb2Title": "分镜 2/2 · 职场白皮书（临场加压）",
    "sb2Caption": "回到伦敦金融城健康峰会下半场，围绕「职场默认行为规范」与「职业倦怠预防」正面交锋，再用「下班后的晚间边界」和「持久稳定的高质量产出」彻底稳住局面。",
    "coords": [
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ],
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep38_canary_office.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "16:15 PM · 伦敦金融城职场健康论坛",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in workplace norms without overlooking burnout prevention?",
        "audio": "assets/audio/ep79_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「职场默认行为规范」和「职业倦怠预防」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising workplace norms and staying mindful of burnout prevention, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep79_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "16:15 PM · 伦敦金融城职场健康论坛",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about workplace norms.",
        "audio": "assets/audio/ep79_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「workplace norms」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep80": {
    "sb2Title": "分镜 2/2 · 全民健身补贴（细节复盘）",
    "sb2Caption": "回到伦敦伊丽莎白女王奥林匹克公园下半场，围绕「社区业余联赛」与「久坐习惯」正面交锋，再用「面向所有人的包容性健身休闲」和「终身健身习惯」彻底稳住局面。",
    "coords": [
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ],
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ]
    ]
  },
  "ep81": {
    "sb2Title": "分镜 2/2 · 企业责任与漂绿（下半场交锋）",
    "sb2Caption": "回到伦敦金融城商业伦理圆桌下半场，围绕「可持续经营做法」与「第三方独立审计核查」正面交锋，再用「企业商业利润」和「环保承诺宣言」彻底稳住局面。",
    "coords": [
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ],
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ]
    ]
  },
  "ep82": {
    "sb2Title": "分镜 2/2 · 循环时尚（关键转折点）",
    "sb2Caption": "回到东伦敦肖尔迪奇下半场，围绕「转瞬即逝的换季潮流」与「消费者市场需求」正面交锋，再用「环保有担当的衣橱选择」和「面料材质的耐用性」彻底稳住局面。",
    "coords": [
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ],
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep55_kew_gardens.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "13:30 PM · 东伦敦可持续设计工作室",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in seasonal trends without overlooking consumer demand?",
        "audio": "assets/audio/ep82_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「转瞬即逝的换季潮流」和「消费者市场需求」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising seasonal trends and staying mindful of consumer demand, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep82_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "13:30 PM · 东伦敦可持续设计工作室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about seasonal trends.",
        "audio": "assets/audio/ep82_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「seasonal trends」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep83": {
    "sb2Title": "分镜 2/2 · 营销案例课（深度推进）",
    "sb2Caption": "回到伦敦数字营销案例课堂下半场，围绕「社会认同 / 从众心理效应」与「消费者信任度」正面交锋，再用「赞助贴文 / 商业推广帖」和「知情理性购买决策」彻底稳住局面。",
    "coords": [
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ],
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep14_covent_garden.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "14:10 PM · 数字营销案例分析室",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in social proof without overlooking consumer trust?",
        "audio": "assets/audio/ep83_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「社会认同 / 从众心理效应」和「消费者信任度」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising social proof and staying mindful of consumer trust, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep83_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "14:10 PM · 数字营销案例分析室",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about social proof.",
        "audio": "assets/audio/ep83_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「social proof」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep84": {
    "sb2Title": "分镜 2/2 · 联合办公调研（高能对谈）",
    "sb2Caption": "回到伦敦肖尔迪奇联合办公空间下半场，围绕「自由职业生涯」与「国家法定劳动保护」正面交锋，再用「自雇/个体从业者」和「工作稳定感 / 职业安全感」彻底稳住局面。",
    "coords": [
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ],
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep35_soho_jazz_cafe.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "11:15 AM · 东伦敦联合办公空间咖啡吧",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in freelance careers without overlooking statutory protections?",
        "audio": "assets/audio/ep84_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「自由职业生涯」和「国家法定劳动保护」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising freelance careers and staying mindful of statutory protections, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep84_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "11:15 AM · 东伦敦联合办公空间咖啡吧",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about freelance careers.",
        "audio": "assets/audio/ep84_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「freelance careers」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep85": {
    "sb2Title": "分镜 2/2 · 国际贸易与韧性（局势反转）",
    "sb2Caption": "回到伦敦门户深水集装箱港下半场，围绕「进口关税」与「富有韧性的物流体系」正面交锋，再用「跨境商贸 / 跨境电商」和「比较优势（经济学核心原理）」彻底稳住局面。",
    "coords": [
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ],
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep31_thames_bike.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "10:45 AM · 伦敦门户深水港观景台",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in import tariffs without overlooking resilient logistics?",
        "audio": "assets/audio/ep85_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「进口关税」和「富有韧性的物流体系」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising import tariffs and staying mindful of resilient logistics, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep85_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "10:45 AM · 伦敦门户深水港观景台",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about import tariffs.",
        "audio": "assets/audio/ep85_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「import tariffs」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep86": {
    "sb2Title": "分镜 2/2 · 创新试错文化（核心破局）",
    "sb2Caption": "回到伦敦东区硅环岛（Silicon Roundabout）下半场，围绕「可规模化复制的商业模式」与「早期测试原型」正面交锋，再用「创业进取心与内驱力」和「真实市场验证」彻底稳住局面。",
    "coords": [
      [
        26,
        30,
        30,
        16
      ],
      [
        78,
        42,
        74,
        28
      ],
      [
        22,
        82,
        26,
        68
      ],
      [
        70,
        76,
        70,
        62
      ],
      [
        18,
        28,
        24,
        14
      ],
      [
        78,
        24,
        74,
        11
      ],
      [
        26,
        70,
        28,
        55
      ],
      [
        74,
        78,
        72,
        64
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep38_canary_office.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "15:20 PM · 伦敦硅环岛路演空间",
        "speaker": "对手反将一军",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in scalable models without overlooking early prototypes?",
        "audio": "assets/audio/ep86_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「可规模化复制的商业模式」和「早期测试原型」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising scalable models and staying mindful of early prototypes, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep86_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "15:20 PM · 伦敦硅环岛路演空间",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about scalable models.",
        "audio": "assets/audio/ep86_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「scalable models」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep87": {
    "sb2Title": "分镜 2/2 · 跨国科研共享（收尾冲刺）",
    "sb2Caption": "回到伦敦大学课题组研究室下半场，围绕「可复现的可靠研究结论」与「学术严谨性」正面交锋，再用「跨校/跨国联合发表成果」和「人类科学进步」彻底稳住局面。",
    "coords": [
      [
        22,
        26,
        28,
        12
      ],
      [
        80,
        34,
        74,
        20
      ],
      [
        26,
        80,
        28,
        66
      ],
      [
        68,
        72,
        68,
        58
      ],
      [
        30,
        24,
        32,
        11
      ],
      [
        76,
        32,
        74,
        18
      ],
      [
        18,
        66,
        24,
        52
      ],
      [
        68,
        84,
        68,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep46_oxford_library.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "20:00 PM · 课题组研究室长桌",
        "speaker": "关键细节追问",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in reproducible findings without overlooking academic rigour?",
        "audio": "assets/audio/ep87_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「可复现的可靠研究结论」和「学术严谨性」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising reproducible findings and staying mindful of academic rigour, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep87_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "20:00 PM · 课题组研究室长桌",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about reproducible findings.",
        "audio": "assets/audio/ep87_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「reproducible findings」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep88": {
    "sb2Title": "分镜 2/2 · 主题演讲（实战演练）",
    "sb2Caption": "回到伦敦威斯敏斯特中央大厅下半场，围绕「共同繁荣」与「青年领导力与担当」正面交锋，再用「深远持久的影响」和「共同愿景」彻底稳住局面。",
    "coords": [
      [
        24,
        22,
        28,
        10
      ],
      [
        72,
        38,
        70,
        24
      ],
      [
        20,
        76,
        25,
        62
      ],
      [
        78,
        82,
        74,
        68
      ],
      [
        18,
        24,
        24,
        11
      ],
      [
        74,
        28,
        72,
        15
      ],
      [
        30,
        68,
        32,
        54
      ],
      [
        76,
        84,
        74,
        70
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep70_city_skyline_dusk.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "10:00 AM · 威斯敏斯特中央大厅主舞台",
        "speaker": "现场突发变数",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in shared prosperity without overlooking youth leadership?",
        "audio": "assets/audio/ep88_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「共同繁荣」和「青年领导力与担当」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising shared prosperity and staying mindful of youth leadership, we can keep everything on track.",
            "next": "act2",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep88_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "10:00 AM · 威斯敏斯特中央大厅主舞台",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about shared prosperity.",
        "audio": "assets/audio/ep88_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「shared prosperity」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep89": {
    "sb2Title": "分镜 2/2 · 各奔前程（临场加压）",
    "sb2Caption": "回到伦敦合租屋餐桌下半场，围绕「深刻的个人蜕变」与「怀着感恩之心的回望」正面交锋，再用「常联系 / 保持联络」和「光明灿烂的前景」彻底稳住局面。",
    "coords": [
      [
        20,
        32,
        26,
        18
      ],
      [
        68,
        22,
        68,
        10
      ],
      [
        28,
        78,
        30,
        64
      ],
      [
        80,
        68,
        75,
        54
      ],
      [
        16,
        34,
        24,
        20
      ],
      [
        76,
        24,
        72,
        11
      ],
      [
        28,
        72,
        30,
        58
      ],
      [
        74,
        82,
        72,
        68
      ]
    ],
    "vnExpand": {
      "startKey": "start",
      "winChoiceIdx": 0,
      "midNode": {
        "img": "assets/ep35_soho_jazz_cafe.webp",
        "mood": "neutral",
        "badge": "第 2 幕 · 追问升级",
        "time": "19:30 PM · 伦敦合租屋餐桌",
        "speaker": "追问升级 · 临场接招",
        "enLine": "Hold on — before we wrap this up, how do you actually factor in personal transformation without overlooking grateful reflection?",
        "audio": "assets/audio/ep89_mid_en.mp3",
        "text": "刚稳住第一回合，对方顺势抛出更犀利的追问：既然提到了前面那点，那「深刻的个人蜕变」和「怀着感恩之心的回望」怎么兼顾？你怎么接招？",
        "choices": [
          {
            "tag": "🔵 精准破局",
            "tagType": "logic",
            "text": "Good question. By prioritising personal transformation and staying mindful of grateful reflection, we can keep everything on track.",
            "next": "objection_node",
            "profDelta": 15,
            "energyDelta": 10
          },
          {
            "tag": "🔴 敷衍打太极",
            "tagType": "panic",
            "text": "Um, I think both things are very important and we should just try our best.",
            "next": "bad_2",
            "profDelta": -15,
            "energyDelta": -10
          }
        ]
      },
      "bad2Node": {
        "img": "assets/ep01_fail.webp",
        "mood": "bad",
        "badEndId": "ep89_be2",
        "badge": "💀 翻车彩蛋 · 空话踩雷",
        "time": "19:30 PM · 伦敦合租屋餐桌",
        "speaker": "对方当场皱眉打断",
        "enLine": "Wait, that sounded way too vague — you completely dodged the point about personal transformation.",
        "audio": "assets/audio/ep89_bad2_en.mp3",
        "text": "用 “very important / try our best” 这种万能空话糊弄，在伦敦职场和雅思考场上会立刻被判定缺乏论证深度！用上「personal transformation」再答一次。",
        "choices": [
          {
            "tag": "↺ 重新接招",
            "text": "收起空话，用精准搭配正面回应！",
            "next": "mid_node",
            "profDelta": 15,
            "energyDelta": 10
          }
        ]
      }
    }
  },
  "ep90": {
    "sb2Title": "分镜 2/2 · 伦敦下一站（细节复盘）",
    "sb2Caption": "回到泰晤士河畔晴朗清晨下半场，围绕「卓越的学术成就」与「梦想成真」正面交锋，再用「值得骄傲的人生里程碑」和「整装待发、迎接广阔世界」彻底稳住局面。",
    "coords": [
      [
        28,
        36,
        30,
        22
      ],
      [
        72,
        22,
        70,
        10
      ],
      [
        20,
        74,
        25,
        60
      ],
      [
        78,
        78,
        74,
        64
      ],
      [
        16,
        40,
        24,
        25
      ],
      [
        80,
        26,
        74,
        13
      ],
      [
        32,
        82,
        32,
        68
      ],
      [
        72,
        72,
        70,
        58
      ]
    ]
  }
};

  for (const ep of S) {
    const p = PATCHES[ep.id];
    if (!p) continue;
    if (p.sb2Title && ep.storyboards && ep.storyboards[1]) {
      ep.storyboards[1].title = p.sb2Title;
      ep.storyboards[1].caption = p.sb2Caption;
    }
    if (p.coords && Array.isArray(ep.hotspots)) {
      p.coords.forEach((c, i) => {
        if (ep.hotspots[i]) {
          ep.hotspots[i].dotX = c[0];
          ep.hotspots[i].dotY = c[1];
          ep.hotspots[i].labelX = c[2];
          ep.hotspots[i].labelY = c[3];
        }
      });
    }
    if (p.vnExpand && ep.storyGraph && ep.storyGraph.nodes) {
      const ex = p.vnExpand;
      const sn = ep.storyGraph.nodes[ex.startKey];
      if (sn && sn.choices && sn.choices[ex.winChoiceIdx]) {
        sn.choices[ex.winChoiceIdx].next = "mid_node";
        ep.storyGraph.nodes.mid_node = ex.midNode;
        ep.storyGraph.nodes.bad_2 = ex.bad2Node;
        ep.storyGraph.totalBadEnds = Object.values(ep.storyGraph.nodes).filter(n => n && n.badEndId).length;
      }
    }
  }
})();
