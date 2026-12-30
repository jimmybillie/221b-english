// 全站漫画场景视觉升级补丁：为 EP 11 - EP 90 精准匹配 27 张伦敦/英国专属漫画底图，保证双分镜各不相同且相邻剧集零撞图
(function () {
  const S = window.SEASON_DATA;
  if (!Array.isArray(S)) return;

  const A = {
    desk: "assets/ep01_scene1.webp",
    crisis: "assets/ep01_crisis.webp",
    fail: "assets/ep01_fail.webp",
    market: "assets/ep02_scene.webp",
    diner: "assets/ep03_scene.webp",
    flat: "assets/ep04_scene.webp",
    viewing: "assets/ep05_scene.webp",
    party: "assets/ep06_scene.webp",
    library: "assets/ep07_scene.webp",
    rain: "assets/ep08_scene.webp",
    joy: "assets/ep09_scene.webp",
    holiday: "assets/ep10_scene.webp",
    bike: "assets/ep31_thames_bike.webp",
    tate: "assets/ep32_tate_gallery.webp",
    office: "assets/ep38_canary_office.webp",
    covent: "assets/ep14_covent_garden.webp",
    notting: "assets/ep18_notting_hill.webp",
    museum: "assets/ep22_british_museum.webp",
    cambridge: "assets/ep26_cambridge_punting.webp",
    hearing: "assets/ep30_hearing_room.webp",
    soho: "assets/ep35_soho_jazz_cafe.webp",
    bookshop: "assets/ep42_london_bookshop.webp",
    oxford: "assets/ep46_oxford_library.webp",
    kew: "assets/ep55_kew_gardens.webp",
    hyde: "assets/ep59_hyde_park_jog.webp",
    podcast: "assets/ep68_podcast_studio.webp",
    skyline: "assets/ep70_city_skyline_dusk.webp",
  };

  // [scene1/cover, scene2, crisis]
  const MAP = {
    ep11: [A.office, A.library, A.crisis],
    ep12: [A.hearing, A.office, A.crisis],
    ep13: [A.skyline, A.hearing, A.crisis],
    ep14: [A.bookshop, A.library, A.crisis],
    ep15: [A.soho, A.flat, A.desk],
    ep16: [A.office, A.skyline, A.crisis],
    ep17: [A.bike, A.rain, A.crisis],
    ep18: [A.covent, A.notting, A.market],
    ep19: [A.hearing, A.oxford, A.crisis],
    ep20: [A.skyline, A.party, A.joy],

    ep21: [A.podcast, A.library, A.crisis],
    ep22: [A.desk, A.bookshop, A.crisis],
    ep23: [A.market, A.covent, A.flat],
    ep24: [A.office, A.podcast, A.crisis],
    ep25: [A.soho, A.party, A.diner],
    ep26: [A.hearing, A.oxford, A.crisis],
    ep27: [A.cambridge, A.rain, A.crisis],
    ep28: [A.hyde, A.desk, A.crisis],
    ep29: [A.office, A.hearing, A.crisis],
    ep30: [A.hearing, A.skyline, A.joy],

    ep31: [A.bike, A.hyde, A.rain],
    ep32: [A.tate, A.museum, A.covent],
    ep33: [A.covent, A.diner, A.market],
    ep34: [A.bookshop, A.notting, A.flat],
    ep35: [A.soho, A.flat, A.crisis],
    ep36: [A.flat, A.rain, A.crisis],
    ep37: [A.notting, A.covent, A.market],
    ep38: [A.office, A.skyline, A.hearing],
    ep39: [A.podcast, A.desk, A.crisis],
    ep40: [A.covent, A.notting, A.market],

    ep41: [A.soho, A.flat, A.desk],
    ep42: [A.bookshop, A.library, A.oxford],
    ep43: [A.hyde, A.bike, A.joy],
    ep44: [A.notting, A.hyde, A.flat],
    ep45: [A.cambridge, A.oxford, A.joy],
    ep46: [A.oxford, A.library, A.hearing],
    ep47: [A.bookshop, A.office, A.oxford],
    ep48: [A.library, A.oxford, A.hearing],
    ep49: [A.cambridge, A.covent, A.soho],
    ep50: [A.hearing, A.office, A.oxford],

    ep51: [A.skyline, A.office, A.crisis],
    ep52: [A.office, A.skyline, A.hearing],
    ep53: [A.podcast, A.desk, A.crisis],
    ep54: [A.museum, A.skyline, A.oxford],
    ep55: [A.kew, A.library, A.hearing],
    ep56: [A.bike, A.kew, A.skyline],
    ep57: [A.market, A.kew, A.notting],
    ep58: [A.kew, A.hyde, A.museum],
    ep59: [A.skyline, A.bike, A.hearing],
    ep60: [A.hearing, A.kew, A.oxford],

    ep61: [A.notting, A.skyline, A.viewing],
    ep62: [A.museum, A.oxford, A.cambridge],
    ep63: [A.hyde, A.kew, A.bike],
    ep64: [A.flat, A.notting, A.covent],
    ep65: [A.tate, A.skyline, A.office],
    ep66: [A.cambridge, A.bookshop, A.notting],
    ep67: [A.museum, A.tate, A.oxford],
    ep68: [A.oxford, A.cambridge, A.covent],
    ep69: [A.covent, A.tate, A.soho],
    ep70: [A.notting, A.covent, A.market],

    ep71: [A.hearing, A.oxford, A.crisis],
    ep72: [A.podcast, A.desk, A.library],
    ep73: [A.soho, A.podcast, A.hearing],
    ep74: [A.oxford, A.skyline, A.hearing],
    ep75: [A.podcast, A.skyline, A.hearing],
    ep76: [A.diner, A.hyde, A.market],
    ep77: [A.hyde, A.kew, A.hearing],
    ep78: [A.soho, A.hyde, A.flat],
    ep79: [A.desk, A.office, A.crisis],
    ep80: [A.hyde, A.bike, A.joy],

    ep81: [A.skyline, A.office, A.hearing],
    ep82: [A.notting, A.kew, A.covent],
    ep83: [A.podcast, A.covent, A.tate],
    ep84: [A.office, A.soho, A.skyline],
    ep85: [A.skyline, A.bike, A.office],
    ep86: [A.tate, A.office, A.podcast],
    ep87: [A.bookshop, A.oxford, A.library],
    ep88: [A.hearing, A.skyline, A.joy],
    ep89: [A.covent, A.soho, A.party],
    ep90: [A.oxford, A.cambridge, A.joy],
  };

  for (const ep of S) {
    const imgs = MAP[ep.id];
    if (!imgs) continue;
    const [img1, img2, imgCrisis] = imgs;
    ep.sceneImg = img1;
    ep.crisisImg = imgCrisis;
    ep.filter = "";
    if (Array.isArray(ep.storyboards)) {
      if (ep.storyboards[0]) ep.storyboards[0].img = img1;
      if (ep.storyboards[1]) ep.storyboards[1].img = img2;
    }
    if (ep.storyGraph && ep.storyGraph.nodes) {
      for (const [nodeId, node] of Object.entries(ep.storyGraph.nodes)) {
        if (!node || !node.img) continue;
        if (node.badEndId || nodeId.includes("bad")) continue;
        if (nodeId.includes("ending")) {
          node.img = img2;
        } else if (nodeId === "start") {
          node.img = img1;
        } else {
          node.img = imgCrisis;
        }
      }
    }
  }
})();
