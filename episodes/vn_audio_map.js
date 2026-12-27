// 自动为 EP 02-20 所有 storyGraph 节点挂载 4 角色英国原生语音
(() => {
  const VN_MAP = {
  "ep01": {
    "start": "assets/audio/vn_ep01_start.mp3",
    "email_draft": "assets/audio/vn_ep01_email_draft.mp3",
    "bad_caffeine": "assets/audio/vn_ep01_bad_caffeine.mp3",
    "bad_seminar": "assets/audio/vn_ep01_bad_seminar.mp3"
  },
  "ep02": {
    "start": "assets/audio/vn_ep02_start.mp3",
    "bad_broke": "assets/audio/vn_ep02_bad_broke.mp3",
    "oliver_clue": "assets/audio/vn_ep02_oliver_clue.mp3",
    "ending_true": "assets/audio/vn_ep02_ending_true.mp3"
  },
  "ep03": {
    "start": "assets/audio/vn_ep03_start.mp3",
    "secret_reveal": "assets/audio/vn_ep03_secret_reveal.mp3",
    "ending_true": "assets/audio/vn_ep03_ending_true.mp3"
  },
  "ep04": {
    "start": "assets/audio/vn_ep04_start.mp3",
    "bad_1": "assets/audio/vn_ep04_bad_1.mp3",
    "obj_node": "assets/audio/vn_ep04_obj_node.mp3",
    "ending_true": "assets/audio/vn_ep04_ending_true.mp3"
  },
  "ep05": {
    "start": "assets/audio/vn_ep05_start.mp3",
    "bad_1": "assets/audio/vn_ep05_bad_1.mp3",
    "obj_node": "assets/audio/vn_ep05_obj_node.mp3",
    "ending_true": "assets/audio/vn_ep05_ending_true.mp3"
  },
  "ep06": {
    "start": "assets/audio/vn_ep06_start.mp3",
    "bad_1": "assets/audio/vn_ep06_bad_1.mp3",
    "obj_node": "assets/audio/vn_ep06_obj_node.mp3",
    "ending_true": "assets/audio/vn_ep06_ending_true.mp3"
  },
  "ep07": {
    "start": "assets/audio/vn_ep07_start.mp3",
    "bad_1": "assets/audio/vn_ep07_bad_1.mp3",
    "obj_node": "assets/audio/vn_ep07_obj_node.mp3",
    "ending_true": "assets/audio/vn_ep07_ending_true.mp3"
  },
  "ep08": {
    "start": "assets/audio/vn_ep08_start.mp3",
    "bad_1": "assets/audio/vn_ep08_bad_1.mp3",
    "obj_node": "assets/audio/vn_ep08_obj_node.mp3",
    "ending_true": "assets/audio/vn_ep08_ending_true.mp3"
  },
  "ep09": {
    "start": "assets/audio/vn_ep09_start.mp3",
    "bad_1": "assets/audio/vn_ep09_bad_1.mp3",
    "obj_node": "assets/audio/vn_ep09_obj_node.mp3",
    "ending_true": "assets/audio/vn_ep09_ending_true.mp3"
  },
  "ep10": {
    "start": "assets/audio/vn_ep10_start.mp3",
    "bad_1": "assets/audio/vn_ep10_bad_1.mp3",
    "obj_node": "assets/audio/vn_ep10_obj_node.mp3",
    "ending_true": "assets/audio/vn_ep10_ending_true.mp3"
  },
  "ep11": {
    "start": "assets/audio/vn_ep11_start.mp3",
    "bad_1": "assets/audio/vn_ep11_bad_1.mp3",
    "objection_node": "assets/audio/vn_ep11_objection_node.mp3",
    "ending_true": "assets/audio/vn_ep11_ending_true.mp3"
  },
  "ep12": {
    "start": "assets/audio/vn_ep12_start.mp3",
    "bad_1": "assets/audio/vn_ep12_bad_1.mp3",
    "objection_node": "assets/audio/vn_ep12_objection_node.mp3",
    "ending_true": "assets/audio/vn_ep12_ending_true.mp3"
  },
  "ep13": {
    "start": "assets/audio/vn_ep13_start.mp3",
    "bad_1": "assets/audio/vn_ep13_bad_1.mp3",
    "objection_node": "assets/audio/vn_ep13_objection_node.mp3",
    "ending_true": "assets/audio/vn_ep13_ending_true.mp3"
  },
  "ep14": {
    "start": "assets/audio/vn_ep14_start.mp3",
    "bad_1": "assets/audio/vn_ep14_bad_1.mp3",
    "objection_node": "assets/audio/vn_ep14_objection_node.mp3",
    "ending_true": "assets/audio/vn_ep14_ending_true.mp3"
  },
  "ep15": {
    "start": "assets/audio/vn_ep15_start.mp3",
    "bad_1": "assets/audio/vn_ep15_bad_1.mp3",
    "objection_node": "assets/audio/vn_ep15_objection_node.mp3",
    "ending_true": "assets/audio/vn_ep15_ending_true.mp3"
  },
  "ep16": {
    "start": "assets/audio/vn_ep16_start.mp3",
    "bad_1": "assets/audio/vn_ep16_bad_1.mp3",
    "objection_node": "assets/audio/vn_ep16_objection_node.mp3",
    "ending_true": "assets/audio/vn_ep16_ending_true.mp3"
  },
  "ep17": {
    "start": "assets/audio/vn_ep17_start.mp3",
    "bad_1": "assets/audio/vn_ep17_bad_1.mp3",
    "objection_node": "assets/audio/vn_ep17_objection_node.mp3",
    "ending_true": "assets/audio/vn_ep17_ending_true.mp3"
  },
  "ep18": {
    "start": "assets/audio/vn_ep18_start.mp3",
    "bad_1": "assets/audio/vn_ep18_bad_1.mp3",
    "objection_node": "assets/audio/vn_ep18_objection_node.mp3",
    "ending_true": "assets/audio/vn_ep18_ending_true.mp3"
  },
  "ep19": {
    "start": "assets/audio/vn_ep19_start.mp3",
    "bad_1": "assets/audio/vn_ep19_bad_1.mp3",
    "objection_node": "assets/audio/vn_ep19_objection_node.mp3",
    "ending_true": "assets/audio/vn_ep19_ending_true.mp3"
  },
  "ep20": {
    "start": "assets/audio/vn_ep20_start.mp3",
    "bad_1": "assets/audio/vn_ep20_bad_1.mp3",
    "objection_node": "assets/audio/vn_ep20_objection_node.mp3",
    "ending_true": "assets/audio/vn_ep20_ending_true.mp3"
  }
};
  if (window.SEASON_DATA) {
    window.SEASON_DATA.forEach(ep => {
      const m = VN_MAP[ep.id];
      if (!m || !ep.storyGraph) return;
      Object.entries(m).forEach(([nid, rel]) => {
        if (ep.storyGraph.nodes[nid] && !ep.storyGraph.nodes[nid].audio) {
          ep.storyGraph.nodes[nid].audio = rel;
        }
      });
    });
  }
})();
