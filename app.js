(() => {
  const SEASON = window.SEASON_DATA;
  const STORAGE_KEY = "study_theater_v1";

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  const saved = loadSaved() || {};
  const todayStr = new Date().toISOString().slice(0, 10);
  let streak = saved.streak || 1;
  if (saved.lastDate && saved.lastDate !== todayStr) {
    const diffDays = Math.round((new Date(todayStr) - new Date(saved.lastDate)) / 86400000);
    streak = diffDays === 1 ? streak + 1 : 1;
  }

  // Distinct per-episode theme & cover mode (only truly unique outfits show photo thumb; others show vibrant graphic drama posters — ZERO repetitive beige sweater!)
  const EP_THEMES = [
    { accent: "#3b5998", mood: "凌晨咖啡馆", pos: "50% 22%", filter: "none" },
    { accent: "#16a34a", mood: "伦敦超市", pos: "55% 22%", filter: "none" },
    { accent: "#ea580c", mood: "深夜拉面馆", pos: "50% 62%", filter: "saturate(1.22) contrast(1.06)" },
    { accent: "#7c3aed", mood: "周末客厅", pos: "50% 35%", filter: "hue-rotate(-28deg) saturate(1.15) brightness(0.96)" },
    { accent: "#0f766e", mood: "伦敦看房", pos: "30% 25%", filter: "hue-rotate(18deg) saturate(1.12)" },
    { accent: "#db2777", mood: "迎新派对", pos: "50% 25%", filter: "hue-rotate(-18deg) saturate(1.25) brightness(1.03)" },
    { accent: "#2563eb", mood: "玻璃自习室", pos: "45% 22%", filter: "none" },
    { accent: "#334155", mood: "伦敦雨街", pos: "50% 22%", filter: "none" },
    { accent: "#059669", mood: "期末出分", pos: "65% 25%", filter: "hue-rotate(24deg) saturate(1.18) brightness(1.04)" },
    { accent: "#e11d48", mood: "春日小镇", pos: "50% 20%", filter: "none" }
  ];

  const state = {
    viewMode: "main", // 'main' | 'player'
    mainTab: "home",  // 'home' | 'episodes' | 'vocab' | 'profile'
    epIdx: typeof saved.epIdx === "number" && saved.epIdx < SEASON.length ? saved.epIdx : 0,
    sbIdx: 0,         // active storyboard index inside STEP 1
    stage: "explore",
    blindMode: false,
    pureBlind: false,
    revealedInBlind: new Set(),
    mastered: new Set(saved.mastered || []),
    reviewBook: new Set(saved.reviewBook || []),
    clearedEps: new Set(saved.clearedEps || []),
    unlockedBadEnds: new Set(saved.unlockedBadEnds || []),
    speakingId: null,
    isLoopPlaying: false,
    loopIndex: 0,
    xp: saved.xp || 0,
    streak,
    soundOn: true,
    unlockedAll: Boolean(saved.unlockedAll),
    vnNodeId: null,
    vnProf: 50,
    vnEnergy: 70,
    vnEnOnly: false,
    vnObjPicked: [],
    crisisIndex: 0,
    bossStarted: false,
    bossQueue: [],
    bossMistakes: [],
    bossInReview: false,
    bossIdx: 0,
    bossScore: 0,
    bossTotalInit: 0,
    bossCombo: 0,
    bossFinished: false,
    buildPicked: []
  };

  function persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          epIdx: state.epIdx,
          xp: state.xp,
          streak: state.streak,
          lastDate: todayStr,
          mastered: Array.from(state.mastered),
          reviewBook: Array.from(state.reviewBook),
          clearedEps: Array.from(state.clearedEps),
          unlockedBadEnds: Array.from(state.unlockedBadEnds),
          unlockedAll: state.unlockedAll
        })
      );
    } catch (_) {}
  }

  function currentEp() {
    return SEASON[state.epIdx];
  }

  // DOM refs
  const mainShell = document.getElementById("mainShell");
  const playerShell = document.getElementById("playerShell");
  const mainTabViews = {
    home: document.getElementById("tab-home"),
    episodes: document.getElementById("tab-episodes"),
    vocab: document.getElementById("tab-vocab"),
    profile: document.getElementById("tab-profile")
  };
  const bnavBtns = document.querySelectorAll(".bnav-btn");
  const hudEpNum = document.getElementById("hudEpNum");
  const hudEpTitle = document.getElementById("hudEpTitle");
  const hudXp = document.getElementById("hudXp");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const stageTabs = document.querySelectorAll(".stage-tab");
  const panels = {
    explore: document.getElementById("panel-explore"),
    crisis: document.getElementById("panel-crisis"),
    boss: document.getElementById("panel-boss"),
    exam: document.getElementById("panel-exam")
  };
  const studyModeBtn = document.getElementById("studyModeBtn");
  const blindModeBtn = document.getElementById("blindModeBtn");
  const storyboardBar = document.getElementById("storyboardBar");
  const storyAvatar = document.getElementById("storyAvatar");
  const exploreHint = document.getElementById("exploreHint");
  const sceneImg = document.getElementById("sceneImg");
  const hotspotLines = document.getElementById("hotspotLines");
  const hotspotsLayer = document.getElementById("hotspotsLayer");
  const masteryCount = document.getElementById("masteryCount");
  const masteryBar = document.getElementById("masteryBar");
  const sheetBackdrop = document.getElementById("sheetBackdrop");
  const wordSheet = document.getElementById("wordSheet");
  const sheetContent = document.getElementById("sheetContent");
  const toastEl = document.getElementById("toast");

  let currentAudio = null;
  let audioCtx = null;

  function playSfx(type) {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (type === "tap") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(540, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.05);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (type === "good") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.start(now);
        osc.stop(now + 0.33);
      } else if (type === "bad") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.linearRampToValueAtTime(130, now + 0.2);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
        osc.start(now);
        osc.stop(now + 0.24);
      }
    } catch (_) {}
  }

  function stopVoice() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.onended = null;
      currentAudio = null;
    }
    state.speakingId = null;
  }

  function stopLoopPlay() {
    state.isLoopPlaying = false;
    stopVoice();
    if (state.viewMode === "player" && state.stage === "explore") renderScene();
  }

  function playVoice(src, fallbackText, btnEl, pillId, onDone, rate = 1.0) {
    stopVoice();
    document.querySelectorAll(".audio-btn.playing").forEach(b => b.classList.remove("playing"));
    state.speakingId = pillId || null;
    if (pillId && state.viewMode === "player" && state.stage === "explore") renderScene();

    const finish = () => {
      if (btnEl) btnEl.classList.remove("playing");
      if (state.speakingId === pillId) {
        state.speakingId = null;
        if (state.viewMode === "player" && state.stage === "explore") renderScene();
      }
      if (onDone) onDone();
    };

    if (src) {
      const audio = new Audio(src);
      audio.playbackRate = rate;
      currentAudio = audio;
      if (btnEl) btnEl.classList.add("playing");
      audio.onended = finish;
      audio.onerror = finish;
      audio.play().catch(finish);
    } else {
      finish();
    }
  }

  function startLoopPlay() {
    if (state.isLoopPlaying) {
      stopLoopPlay();
      return;
    }
    const items = currentEp().hotspots;
    state.isLoopPlaying = true;
    state.loopIndex = 0;
    renderScene();

    function nextClip() {
      if (!state.isLoopPlaying) return;
      if (state.loopIndex >= items.length) {
        stopLoopPlay();
        showToast("本集词句已连播完毕");
        return;
      }
      const item = items[state.loopIndex];
      const sbs = currentEp().storyboards || [];
      const targetSb = sbs.findIndex(s => s.ids && s.ids.includes(item.id));
      if (targetSb >= 0 && targetSb !== state.sbIdx) {
        state.sbIdx = targetSb;
        renderScene();
      }
      playVoice(item.audioPhrase, item.phrase, null, item.id, () => {
        if (!state.isLoopPlaying) return;
        setTimeout(() => {
          if (!state.isLoopPlaying) return;
          playVoice(item.audioSent, item.band75, null, item.id, () => {
            state.loopIndex += 1;
            setTimeout(nextClip, 400);
          });
        }, 320);
      });
    }
    nextClip();
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  function addXp(amount) {
    state.xp += amount;
    persist();
    syncAllCounters();
  }

  function getEpMeta(ep, idx) {
    const fallback = EP_THEMES[idx] || { accent: "#2563eb", mood: ep.location || "伦敦剧场", pos: "50% 22%", filter: "none" };
    return {
      season: ep.season || 1,
      topic: ep.topic || EP_TOPICS[idx] || "综合",
      accent: ep.accent || fallback.accent,
      mood: ep.mood || fallback.mood,
      pos: ep.pos || fallback.pos,
      filter: ep.filter || fallback.filter
    };
  }

  function syncAllCounters() {
    const ep = currentEp();
    hudEpNum.textContent = ep.num;
    hudEpTitle.textContent = ep.title;
    hudXp.textContent = `⚡ ${state.xp}`;

    document.getElementById("homeStreak").textContent = `🔥 ${state.streak}天`;
    document.getElementById("homeXp").textContent = `⚡ ${state.xp}`;
    document.getElementById("dailyGoalSub").textContent = `已掌握 ${state.mastered.size} 个核心表达 · 已通关 ${state.clearedEps.size}/${SEASON.length} 集`;
    const pct = Math.min(100, Math.round((state.mastered.size / 8) * 100));
    document.getElementById("dailyRing").textContent = `${pct}%`;
    document.getElementById("quickBookSub").textContent = `${state.reviewBook.size} 个待复习`;
    const totalBadEnds = SEASON.reduce((acc, ep) => acc + Object.values(ep.storyGraph?.nodes || {}).filter(n => n && n.badEndId).length, 0) || 91;
    document.getElementById("quickBadEndSub").textContent = `已收集 ${state.unlockedBadEnds.size}/${totalBadEnds}`;
    const seeAllBtn = document.getElementById("seeAllEpsBtn");
    if (seeAllBtn) seeAllBtn.textContent = `全部 ${SEASON.length} 集 →`;
  }

  // ================= MAIN APP VIEWS =================
  function renderHome() {
    syncAllCounters();
    const ep = currentEp();
    document.getElementById("heroImg").src = ep.sceneImg;
    document.getElementById("heroBadge").textContent = `继续追番 · ${ep.num}`;
    document.getElementById("heroTitle").textContent = ep.title;
    document.getElementById("heroDesc").textContent = ep.openingHook;

    // 1-Minute Anti-Forgetting Daily Warmup Card
    const warmupSlot = document.getElementById("homeWarmupSlot");
    if (warmupSlot) {
      const todayKey = new Date().toISOString().slice(0, 10);
      let doneToday = false;
      try { doneToday = localStorage.getItem("theater_warmup_date") === todayKey; } catch (_) {}
      const learnedCount = state.mastered.size + state.reviewBook.size;
      if (learnedCount >= 3 || state.clearedEps.size >= 1) {
        if (doneToday) {
          warmupSlot.innerHTML = `<div style="margin:-4px 0 12px;padding:9px 12px;border-radius:12px;background:#ecfdf5;border:1px solid #a7f3d0;font-size:12px;color:#065f46;display:flex;align-items:center;justify-content:space-between;"><span>✓ <strong>今日 1 分钟温故已完成</strong> · 记忆曲线稳固中</span><span style="font-weight:700;">+20 XP</span></div>`;
        } else {
          warmupSlot.innerHTML = `<div style="margin:-4px 0 12px;padding:10px 12px;border-radius:14px;background:#fff7ed;border:1px solid #fed7aa;display:flex;align-items:center;justify-content:space-between;gap:8px;"><div style="font-size:11.5px;color:#9a3412;line-height:1.45;"><strong>🧠 今日 1 分钟温故</strong><br/>捞出 3 个之前学过的词快速回炉防遗忘（+20 XP）</div><button class="cta-btn amber" id="homeWarmupBtn" style="padding:7px 11px;font-size:11.5px;white-space:nowrap;flex-shrink:0;">30秒速测</button></div>`;
          document.getElementById("homeWarmupBtn").addEventListener("click", () => {
            playSfx("tap");
            const allWithTopic = SEASON.flatMap((e, i) => {
              const m = getEpMeta(e, i);
              return e.hotspots.map(h => ({ ...h, topic: m.topic, epNum: e.num }));
            });
            const rev = allWithTopic.filter(x => state.reviewBook.has(x.id));
            const mas = allWithTopic.filter(x => state.mastered.has(x.id) && !state.reviewBook.has(x.id));
            const pool = [...rev, ...mas].slice(0, 3);
            openVocabQuickQuiz(pool.length >= 1 ? pool : allWithTopic.slice(0, 3), allWithTopic, () => {
              try { localStorage.setItem("theater_warmup_date", todayKey); } catch (_) {}
              addXp(20);
              renderHome();
            });
          });
        }
      } else {
        warmupSlot.innerHTML = "";
      }
    }

    // London Flatmate Cast & Bond Row
    const castRow = document.getElementById("homeCastRow");
    if (castRow && window.CAST_DATA) {
      castRow.innerHTML = window.CAST_DATA.map(c => {
        const av = c.avatarImg
          ? `<div class="cast-avatar" style="background:${c.color}"><img src="${c.avatarImg}" alt="${c.name}" decoding="async" /></div>`
          : `<div class="cast-avatar" style="background:${c.color}">${c.avatarEmoji}</div>`;
        const lv = c.id === "harrison" ? `Lv.${state.vnProf >= 75 ? 2 : 1}` : "Lv.1";
        return `
          <div class="cast-card" data-cast="${c.id}">
            ${av}
            <strong>${c.name}</strong>
            <span class="cast-role">${c.role}</span>
            <span class="cast-lv">🔊 ${lv}</span>
          </div>
        `;
      }).join("");

      castRow.querySelectorAll("[data-cast]").forEach(card => {
        card.addEventListener("click", () => {
          const charObj = window.CAST_DATA.find(x => x.id === card.dataset.cast);
          if (!charObj) return;
          playSfx("tap");
          openCastSheet(charObj);
          playVoice(charObj.sampleAudio, charObj.sampleLine);
        });
      });
    }

    // Horizontal Highlight Carousel: showcase the 4 most visually distinct outfits/palettes!
    const showcaseIdxs = [1, 6, 7, 9]; // EP 02 Denim, EP 07 Navy Blazer, EP 08 Trench Rain, EP 10 Sakura
    const carousel = document.getElementById("homeCarousel");
    carousel.innerHTML = showcaseIdxs
      .map(i => {
        const item = SEASON[i];
        const th = EP_THEMES[i];
        const locked = !item.free && !state.unlockedAll;
        return `
          <div class="h-card" data-open-ep="${i}">
            <img src="${item.sceneImg}" alt="${item.num}" loading="lazy" decoding="async" />
            <div class="h-card-body">
              <span class="ep-tag-chip" style="background:${th.accent};color:#fff;">${item.num}${locked ? " 🔒" : ""}</span>
              <strong>${item.title.split("·")[0].trim()}</strong>
              <span>${th.mood}</span>
            </div>
          </div>
        `;
      })
      .join("");

    carousel.querySelectorAll("[data-open-ep]").forEach(el => {
      el.addEventListener("click", () => {
        playSfx("tap");
        openEpisode(Number(el.dataset.openEp));
      });
    });
  }

  let seasonFilter = 1;
  let vocabTopic = "all";

  const EP_TOPICS = ["学习", "消费", "饮食", "健康", "租房", "社交", "职场", "天气", "考试", "旅行"];

  function renderEpisodesTab() {
    document.getElementById("seasonProgressPill").textContent = `已通关 ${state.clearedEps.size}/${SEASON.length}`;
    const list = document.getElementById("episodesList");

    const s1Count = SEASON.filter((e, i) => getEpMeta(e, i).season === 1).length;
    const s2Count = SEASON.filter((e, i) => getEpMeta(e, i).season === 2).length;
    const s3Count = SEASON.filter((e, i) => getEpMeta(e, i).season === 3).length;

    const seasonTabsHtml = `
      <div class="chip-strip">
        <button class="filter-chip ${seasonFilter === 1 ? "active" : ""}" data-sf="1">第一季 · 伦敦生活 (${s1Count}集)</button>
        <button class="filter-chip ${seasonFilter === 2 ? "active" : ""}" data-sf="2">第二季 · 职场辩论 (${s2Count}集已上线)</button>
        <button class="filter-chip ${seasonFilter === 3 ? "active" : ""}" data-sf="3">第三季 · 写作学术 (${s3Count > 0 ? s3Count + "集" : "筹备中"})</button>
      </div>
    `;

    const seasonItems = SEASON.map((ep, idx) => ({ ep, idx, meta: getEpMeta(ep, idx) })).filter(x => x.meta.season === seasonFilter);

    if (seasonItems.length === 0) {
      const sInfo = {
        ico: "✍️",
        title: "第三季 · 雅思大作文十大话题剧场（筹备中）",
        desc: "基于 AWL 570 与 ACL 学术搭配库打造，覆盖 AI 科技、环保城市、教育公平、全球化与公共健康。"
      };
      list.innerHTML =
        seasonTabsHtml +
        `
        <div class="season-upcoming-card">
          <div style="font-size:32px;">${sInfo.ico}</div>
          <h4>${sInfo.title}</h4>
          <p>${sInfo.desc}</p>
          <button class="cta-btn amber" id="seasonReserveBtn">解锁全季通行证 →</button>
        </div>
      `;
      list.querySelectorAll("[data-sf]").forEach(b => b.addEventListener("click", () => { seasonFilter = Number(b.dataset.sf); renderEpisodesTab(); }));
      document.getElementById("seasonReserveBtn").addEventListener("click", () => openPaywallSheet("全季通行证"));
      return;
    }

    list.innerHTML =
      seasonTabsHtml +
      seasonItems.map(({ ep, idx, meta }) => {
        const isLocked = !ep.free && !state.unlockedAll;
        const isCurrent = idx === state.epIdx;
        const isCleared = state.clearedEps.has(ep.id);
        const badgeClass = isLocked ? "lock" : isCurrent ? "playing" : "open";
        const badgeText = isLocked ? "🔒 通行证" : isCleared ? "✓ 已通关" : isCurrent ? "▶ 当前" : "▶ 免费玩";
        const thumbHtml = `<img class="ep-thumb" src="${ep.sceneImg}" alt="${ep.num}" loading="lazy" decoding="async" style="object-position:${meta.pos};filter:${meta.filter};" />`;
        const previewPhrases = isLocked
          ? `<span style="display:block;font-size:10.5px;color:#b45309;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">预览：${ep.hotspots.slice(0, 3).map(h => h.phrase).join(" · ")}</span>`
          : "";
        return `
          <div class="ep-row ${isLocked ? "locked" : ""} ${isCurrent ? "current" : ""}" style="--ep-accent:${meta.accent}" data-idx="${idx}">
            ${thumbHtml}
            <div class="ep-row-mid">
              <span class="ep-tag-chip">${ep.num} · ${meta.mood}</span>
              <strong>${ep.title}</strong>
              <span>${ep.hotspots.length} 核心词 + ${ep.bossQuestions.length} 题 + 考场范答</span>
              ${previewPhrases}
            </div>
            <span class="ep-status ${badgeClass}">${badgeText}</span>
          </div>
        `;
      }).join("");

    list.querySelectorAll("[data-sf]").forEach(b => b.addEventListener("click", () => { seasonFilter = Number(b.dataset.sf); renderEpisodesTab(); }));
    list.querySelectorAll(".ep-row").forEach(row => {
      row.addEventListener("click", () => {
        playSfx("tap");
        openEpisode(Number(row.dataset.idx));
      });
    });
  }

  function renderVocabTab() {
    const allWithTopic = SEASON.flatMap((ep, idx) => {
      const meta = getEpMeta(ep, idx);
      return ep.hotspots.map(h => ({ ...h, topic: meta.topic, epNum: ep.num }));
    });
    const uniqueTopics = Array.from(new Set(allWithTopic.map(x => x.topic)));
    const body = document.getElementById("vocabPageBody");

    const chipsHtml = `
      <div class="chip-strip">
        <button class="filter-chip ${vocabTopic === "all" ? "active" : ""}" data-vt="all">全库 ${allWithTopic.length} 核心词</button>
        <button class="filter-chip ${vocabTopic === "review" ? "active" : ""}" data-vt="review">待复习 (${state.reviewBook.size})</button>
        <button class="filter-chip ${vocabTopic === "mastered" ? "active" : ""}" data-vt="mastered">已掌握 (${state.mastered.size})</button>
        ${uniqueTopics.map(t => `<button class="filter-chip ${vocabTopic === t ? "active" : ""}" data-vt="${t}">${t}</button>`).join("")}
      </div>
    `;

    let filtered = allWithTopic;
    if (vocabTopic === "review") filtered = allWithTopic.filter(i => state.reviewBook.has(i.id));
    else if (vocabTopic === "mastered") filtered = allWithTopic.filter(i => state.mastered.has(i.id));
    else if (vocabTopic !== "all") filtered = allWithTopic.filter(i => i.topic === vocabTopic);

    const rowsHtml =
      filtered.length === 0
        ? `<div style="text-align:center;padding:24px 12px;background:var(--surface);border-radius:16px;border:1px solid var(--border);font-size:12.5px;color:var(--ink-muted);">该分类下暂无词条，去追一集点亮词库吧！</div>`
        : filtered
            .map(
              it => `
            <div class="review-item">
              <div style="min-width:0;flex:1;">
                <strong style="display:block;font-size:13px;">${state.mastered.has(it.id) ? "✓ " : ""}${it.phrase}</strong>
                <span style="font-size:11px;color:var(--ink-muted);">${it.cn} · ${it.epNum} ${it.topic}</span>
              </div>
              <button class="audio-btn" data-vplay="${it.id}" style="padding:5px 10px;font-size:11px;">🔊 听</button>
            </div>`
            )
            .join("");

    const toolsBarHtml = `
      <div style="display:flex;gap:8px;margin-bottom:10px;">
        <button class="cta-btn amber" id="vocabQuickQuizBtn" style="flex:1;padding:9px 10px;font-size:12px;">🔥 抽测生词（5题）</button>
        <button class="cta-btn" id="vocabExportBtn" style="flex:1;padding:9px 10px;font-size:12px;">🖨️ ${state.unlockedAll ? "导出全季词表" : "导出试玩词表"}</button>
      </div>
    `;

    body.innerHTML = toolsBarHtml + chipsHtml + rowsHtml;

    document.getElementById("vocabQuickQuizBtn").addEventListener("click", () => {
      playSfx("tap");
      const pool = state.reviewBook.size > 0
        ? allWithTopic.filter(i => state.reviewBook.has(i.id))
        : (filtered.length >= 4 ? filtered : allWithTopic);
      openVocabQuickQuiz(pool, allWithTopic);
    });
    document.getElementById("vocabExportBtn").addEventListener("click", () => {
      playSfx("tap");
      exportPrintableVocab();
    });

    body.querySelectorAll("[data-vt]").forEach(b => {
      b.addEventListener("click", () => {
        playSfx("tap");
        vocabTopic = b.dataset.vt;
        renderVocabTab();
      });
    });
    body.querySelectorAll("[data-vplay]").forEach(b => {
      b.addEventListener("click", () => {
        const it = allWithTopic.find(x => x.id === b.dataset.vplay);
        if (it) playVoice(it.audioPhrase, it.phrase, b);
      });
    });
  }

  function openVocabQuickQuiz(pool, fullPool, onFinish = null) {
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(5, pool.length));
    if (shuffled.length === 0) {
      showToast("当前分类暂无可抽测的词条");
      return;
    }
    let qIdx = 0;
    let score = 0;
    function renderQ() {
      if (qIdx >= shuffled.length) {
        if (typeof onFinish === "function") onFinish(score, shuffled.length);
        sheetContent.innerHTML = `
          <div style="text-align:center;">
            <span class="sheet-tag">抽测完成</span>
            <h3 class="sheet-phrase" style="font-size:19px;">本次命中 ${score} / ${shuffled.length} 题</h3>
            <p style="font-size:12.5px;color:var(--ink-muted);margin:6px 0 14px;">答对的生词已自动移入「已掌握」词库并累计 XP！</p>
            <button class="cta-btn amber full" id="vqDoneBtn">完成</button>
          </div>
        `;
        document.getElementById("vqDoneBtn").addEventListener("click", () => { closeSheet(); if (state.mainTab === "vocab") renderVocabTab(); else renderHome(); });
        return;
      }
      const item = shuffled[qIdx];
      const distractors = fullPool.filter(x => x.id !== item.id && x.cn !== item.cn).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [item, ...distractors].sort(() => Math.random() - 0.5);
      sheetContent.innerHTML = `
        <div>
          <span class="sheet-tag">生词快测 · 第 ${qIdx + 1}/${shuffled.length} 题</span>
          <h3 class="sheet-phrase" style="font-size:18px;margin-bottom:4px;">${item.phrase}</h3>
          <div style="font-size:12px;color:var(--ink-muted);margin-bottom:10px;">${item.phonetic || ""} · ${item.epNum}</div>
          <button class="audio-btn" id="vqPlayBtn" style="margin-bottom:12px;">🔊 听原生英音</button>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${opts.map((o, i) => `<button class="cta-btn" data-vqopt="${i}" style="text-align:left;padding:10px 12px;font-size:12.5px;background:var(--surface);color:var(--ink);border:1px solid var(--border);">${o.cn}</button>`).join("")}
          </div>
        </div>
      `;
      const pBtn = document.getElementById("vqPlayBtn");
      playVoice(item.audioPhrase, item.phrase, pBtn);
      pBtn.addEventListener("click", () => playVoice(item.audioPhrase, item.phrase, pBtn));
      sheetContent.querySelectorAll("[data-vqopt]").forEach(btn => {
        btn.addEventListener("click", () => {
          const picked = opts[Number(btn.dataset.vqopt)];
          if (picked.id === item.id) {
            score += 1;
            state.mastered.add(item.id);
            state.reviewBook.delete(item.id);
            addXp(10);
            playSfx("good");
            showToast(`答对了！${item.phrase} +10 XP`);
          } else {
            state.reviewBook.add(item.id);
            persist();
            playSfx("bad");
            showToast(`正确答案：${item.cn}`);
          }
          qIdx += 1;
          setTimeout(renderQ, 420);
        });
      });
    }
    openSheet();
    renderQ();
  }

  function exportPrintableVocab() {
    const targetEps = state.unlockedAll ? SEASON : SEASON.filter(e => e.free);
    const totalWords = targetEps.reduce((s, e) => s + (e.hotspots?.length || 0), 0);
    const w = window.open("", "_blank");
    if (!w) {
      showToast("浏览器拦截了新窗口，请允许弹窗后重试");
      return;
    }
    const rows = targetEps.map(ep => `
      <div class="ep-block">
        <h3>${ep.num} · ${ep.title}</h3>
        <table>
          <thead><tr><th style="width:24%">核心表达</th><th style="width:18%">中文释义</th><th style="width:58%">7.5+ 考场例句</th></tr></thead>
          <tbody>
            ${(ep.hotspots || []).map(h => `<tr><td><strong>${h.phrase}</strong><div class="ph">${h.phonetic || ""}</div></td><td>${h.cn}</td><td>${h.band75}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    `).join("");
    w.document.write(`<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><title>轻漫英语 · 可打印核心词表（${totalWords}词）</title>
    <style>
      body{font-family:-apple-system,PingFang SC,sans-serif;max-width:900px;margin:20px auto;padding:0 16px;color:#1f2937;line-height:1.5;}
      .top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #f59e0b;padding-bottom:12px;margin-bottom:18px;}
      .btn{background:#f59e0b;color:#fff;border:none;padding:10px 18px;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;}
      .ep-block{margin-bottom:20px;page-break-inside:avoid;}
      h3{margin:0 0 8px;color:#92400e;font-size:15px;}
      table{width:100%;border-collapse:collapse;font-size:12.5px;}
      th,td{border:1px solid #e5e7eb;padding:7px 8px;text-align:left;vertical-align:top;}
      th{background:#fffbeb;}
      .ph{font-size:11px;color:#6b7280;}
      @media print{.no-print{display:none!important;}}
    </style></head><body>
    <div class="top"><div><h2 style="margin:0;">《轻漫英语》核心表达打印词表</h2><div style="font-size:12.5px;color:#6b7280;margin-top:4px;">共 ${targetEps.length} 集 · ${totalWords} 个 7.5+ 核心词块 · comic.silverportsupply.com</div></div>
    <button class="btn no-print" onclick="window.print()">🖨️ 打印 / 存为 PDF</button></div>
    ${!state.unlockedAll ? `<p class="no-print" style="background:#fff7ed;border:1px solid #fed7aa;padding:10px 12px;border-radius:8px;font-size:12.5px;color:#9a3412;">当前为免费试玩版（EP 01–03）。激活全季通行证后，可在此一键导出全部 90 集 720 核心词完整版！</p>` : ""}
    ${rows}</body></html>`);
    w.document.close();
  }

  function renderProfileTab() {
    document.getElementById("profileRankSub").textContent = `连续打卡 ${state.streak} 天 · 累计 ${state.xp} XP`;
    document.getElementById("pCleared").textContent = String(state.clearedEps.size);
    document.getElementById("pMastered").textContent = String(state.mastered.size);
    const totalBadEnds = SEASON.reduce((acc, ep) => acc + Object.values(ep.storyGraph?.nodes || {}).filter(n => n && n.badEndId).length, 0) || 91;
    document.getElementById("pBadEnds").textContent = `${state.unlockedBadEnds.size}/${totalBadEnds}`;
    if (state.unlockedAll) {
      let savedCode = "";
      try { savedCode = localStorage.getItem("theater_redeemed_code_v1") || ""; } catch (_) {}
      document.getElementById("passStatusTitle").textContent = "✓ 全季通行证已激活";
      document.getElementById("passStatusSub").textContent = savedCode
        ? `全三季 90 集已永久解锁 · 凭证 ${savedCode}（换机可凭此码找客服找回）`
        : "全三季 90 集及考场实战包均已永久解锁";
      document.getElementById("profileUnlockBtn").textContent = "已解锁";
    }

    // IELTS 10 Core Topics Mastery Progress Board
    const topicsEl = document.getElementById("profileTopicsCard");
    if (topicsEl) {
      const DOMAINS = [
        { name: "职场求职", keys: ["职场", "求职", "办公", "实习", "商业", "创业", "自由"] },
        { name: "教育学术", keys: ["学术", "教育", "学习", "论文", "校园", "阅读", "科研"] },
        { name: "科技与AI", keys: ["科技", "AI", "数字", "物流", "算法", "太空", "生物", "创新"] },
        { name: "环保自然", keys: ["环保", "绿色", "能源", "可持续", "植物", "气候", "骑行"] },
        { name: "城市社区", keys: ["城市", "租房", "住房", "社区", "交通", "出行", "出行", "老龄"] },
        { name: "文化艺术", keys: ["文化", "艺术", "历史", "建筑", "旅游", "语言", "书店", "博物馆"] },
        { name: "媒体传播", keys: ["媒体", "新闻", "广告", "社交", "网红", "沟通", "辩论", "演讲"] },
        { name: "健康生活", keys: ["健康", "医疗", "运动", "心理", "睡眠", "饮食", "生活", "日常"] },
        { name: "消费经济", keys: ["消费", "理财", "经济", "金融", "贸易", "时尚", "市集", "购物"] },
        { name: "社会政策", keys: ["社会", "法律", "政策", "公平", "公益", "隐私", "责任", "全球"] }
      ];
      const buckets = DOMAINS.map(d => ({ name: d.name, total: 0, done: 0 }));
      SEASON.forEach((ep, idx) => {
        const txt = `${ep.topic || ""} ${ep.title || ""} ${ep.mood || ""}`;
        let bIdx = DOMAINS.findIndex(d => d.keys.some(k => txt.includes(k)));
        if (bIdx < 0) bIdx = idx % DOMAINS.length;
        (ep.hotspots || []).forEach(h => {
          buckets[bIdx].total += 1;
          if (state.mastered.has(h.id)) buckets[bIdx].done += 1;
        });
      });
      topicsEl.innerHTML = `
        <div style="margin:12px 0;padding:12px 14px;background:var(--surface);border:1px solid var(--border);border-radius:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <strong style="font-size:13.5px;">📊 雅思十大话题武器库</strong>
            <span style="font-size:11px;color:var(--ink-muted);">已点亮 ${state.mastered.size}/720 词</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;">
            ${buckets.map(b => {
              const pct = b.total ? Math.round((b.done / b.total) * 100) : 0;
              return `<div>
                <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;">
                  <span style="font-weight:600;color:var(--ink);">${b.name}</span>
                  <span style="color:var(--ink-muted);">${b.done}/${b.total}</span>
                </div>
                <div style="height:6px;background:rgba(15,23,42,0.08);border-radius:99px;overflow:hidden;">
                  <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#f59e0b,#ea580c);border-radius:99px;"></div>
                </div>
              </div>`;
            }).join("")}
          </div>
        </div>
      `;
    }
  }

  function switchMainTab(tab) {
    stopLoopPlay();
    state.viewMode = "main";
    state.mainTab = tab;
    mainShell.classList.add("active");
    playerShell.classList.remove("active");
    closeSheet();

    bnavBtns.forEach(b => b.classList.toggle("active", b.dataset.maintab === tab));
    Object.entries(mainTabViews).forEach(([k, el]) => el.classList.toggle("active", k === tab));

    if (tab === "home") renderHome();
    if (tab === "episodes") renderEpisodesTab();
    if (tab === "vocab") renderVocabTab();
    if (tab === "profile") renderProfileTab();
  }

  function openEpisode(idx, startBlind = false) {
    const target = SEASON[idx];
    if (!target) return;
    if (!target.free && !state.unlockedAll) {
      openPaywallSheet(target.num, target);
      return;
    }
    stopLoopPlay();
    state.viewMode = "player";
    state.epIdx = idx;
    state.sbIdx = 0;
    state.vnNodeId = null;
    state.vnProf = 50;
    state.vnEnergy = 70;
    state.crisisIndex = 0;
    state.bossStarted = false;
    state.bossFinished = false;
    state.revealedInBlind.clear();
    persist();

    mainShell.classList.remove("active");
    playerShell.classList.add("active");
    syncAllCounters();
    setBlindMode(startBlind);
    switchStage("explore");
  }

  // ================= EPISODE PLAYER: STEP 1 MULTI-SCENE STORYBOARD =================
  function renderScene() {
    const ep = currentEp();
    const sbs = ep.storyboards || [{ title: "本集主场景", img: ep.sceneImg, caption: ep.openingHook, ids: ep.hotspots.map(h => h.id) }];
    if (state.sbIdx >= sbs.length) state.sbIdx = 0;
    const sb = sbs[state.sbIdx];

    // Storyboard switcher bar + pure-blind + audio loop
    storyboardBar.innerHTML = `
      <div class="sb-pills">
        ${
          sbs.length > 1
            ? sbs
                .map((s, i) => `<button class="sb-pill ${i === state.sbIdx ? "active" : ""}" data-sb="${i}">${s.title}</button>`)
                .join("")
            : `<span class="sb-pill active">${sb.title}</span>`
        }
      </div>
      <div style="display:flex;gap:5px;">
        ${
          state.blindMode
            ? `<button class="mini-tool-btn ${state.pureBlind ? "on" : ""}" id="pureBlindBtn">${state.pureBlind ? "✓ 纯画中" : "🎯 隐藏中文"}</button>`
            : ""
        }
        <button class="mini-tool-btn ${state.isLoopPlaying ? "on" : ""}" id="playAllBtn">${state.isLoopPlaying ? "⏹ 停止" : "🎧 连播"}</button>
      </div>
    `;

    storyboardBar.querySelectorAll("[data-sb]").forEach(b => {
      b.addEventListener("click", () => {
        playSfx("tap");
        state.sbIdx = Number(b.dataset.sb);
        renderScene();
      });
    });

    const pbBtn = document.getElementById("pureBlindBtn");
    if (pbBtn) {
      pbBtn.addEventListener("click", () => {
        playSfx("tap");
        state.pureBlind = !state.pureBlind;
        state.revealedInBlind.clear();
        renderScene();
      });
    }
    document.getElementById("playAllBtn").addEventListener("click", startLoopPlay);

    sceneImg.src = sb.img;
    storyAvatar.src = sb.img;
    exploreHint.innerHTML = state.blindMode
      ? state.pureBlind
        ? "<strong>纯画盲测：</strong>中英文全遮！看画面物体回忆英文，点 <strong>? 翻牌</strong> 听发音。"
        : "<strong>盲测翻牌：</strong>看中文线索回忆英文，点 <strong>? 翻牌</strong> 听原生伦敦英音。"
      : `<strong>${sb.title}：</strong>${sb.caption}`;

    const visibleItems = ep.hotspots.filter(h => sb.ids.includes(h.id));
    hotspotLines.innerHTML = "";
    hotspotsLayer.innerHTML = "";

    visibleItems.forEach((item, idx) => {
      const isMastered = state.mastered.has(item.id);
      const isReview = state.reviewBook.has(item.id);
      const isHidden = state.blindMode && !state.revealedInBlind.has(item.id);
      const isSpeaking = state.speakingId === item.id;

      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", item.dotX);
      line.setAttribute("y1", item.dotY);
      line.setAttribute("x2", item.labelX);
      line.setAttribute("y2", item.labelY);
      line.setAttribute(
        "stroke",
        isMastered ? "#1f8a5b" : isHidden ? "rgba(255, 211, 153, 0.92)" : "rgba(255, 250, 242, 0.9)"
      );
      line.setAttribute("stroke-width", "0.55");
      line.setAttribute("stroke-dasharray", isMastered ? "0" : "1.2 0.8");
      hotspotLines.appendChild(line);

      const dot = document.createElement("button");
      dot.className = `hotspot-dot ${isMastered ? "mastered" : isReview ? "review" : ""}`;
      dot.style.left = `${item.dotX}%`;
      dot.style.top = `${item.dotY}%`;
      dot.addEventListener("click", () => handleHotspotClick(item));
      hotspotsLayer.appendChild(dot);

      const pill = document.createElement("button");
      pill.style.left = `${item.labelX}%`;
      pill.style.top = `${item.labelY}%`;

      if (isHidden) {
        pill.className = "hotspot-pill blind-card";
        pill.innerHTML = state.pureBlind
          ? `<span class="pill-en">? #${idx + 1}</span>`
          : `<span class="pill-en">? #${idx + 1} 翻牌</span><span class="pill-cn">${item.cn}</span>`;
      } else {
        pill.className = `hotspot-pill ${isMastered ? "mastered" : isReview ? "review" : ""} ${isSpeaking ? "speaking" : ""}`;
        const iconSvg = isMastered
          ? `<svg class="pill-icon-svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>`
          : isReview
          ? `<svg class="pill-icon-svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8a4.5 4.5 0 1 0 1.3-3.2L3 6.5"/><path d="M3 3.5v3h3"/></svg>`
          : `<svg class="pill-icon-svg" viewBox="0 0 16 16" fill="currentColor"><path d="M8.5 3.2L4.8 6H2.5a.8.8 0 0 0-.8.8v2.4c0 .4.4.8.8.8h2.3l3.7 2.8c.5.4 1.2 0 1.2-.6V3.8c0-.6-.7-1-1.2-.6z"/><path d="M11.6 5.6a3.5 3.5 0 0 1 0 4.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
        pill.innerHTML = `<span class="pill-en">${iconSvg}<span>${item.phrase}</span></span><span class="pill-cn">${item.cn}</span>`;
      }
      pill.addEventListener("click", () => handleHotspotClick(item));
      hotspotsLayer.appendChild(pill);
    });

    const total = ep.hotspots.length;
    const done = ep.hotspots.filter(i => state.mastered.has(i.id)).length;
    masteryCount.textContent = `${done} / ${total}`;
    masteryBar.style.width = `${Math.round((done / total) * 100)}%`;
  }

  function handleHotspotClick(item) {
    stopLoopPlay();
    playSfx("tap");
    if (state.blindMode && !state.revealedInBlind.has(item.id)) {
      state.revealedInBlind.add(item.id);
      renderScene();
      playVoice(item.audioPhrase, item.phrase, null, item.id);
      openWordSheet(item, true);
      return;
    }
    playVoice(item.audioPhrase, item.phrase, null, item.id);
    openWordSheet(item, state.blindMode);
  }

  function openWordSheet(item, fromBlind) {
    const isMastered = state.mastered.has(item.id);
    let bandMode = "75";
    function highlightSent(sent, target) {
      const idx = sent.toLowerCase().indexOf(target.toLowerCase());
      if (idx === -1) return sent;
      return `${sent.slice(0, idx)}<mark>${sent.slice(idx, idx + target.length)}</mark>${sent.slice(idx + target.length)}`;
    }
    function renderCardInner() {
      const sentHtml = bandMode === "75" ? highlightSent(item.band75, item.highlight) : item.band55;
      sheetContent.innerHTML = `
        <div class="sheet-header">
          <div>
            <span class="sheet-tag">${fromBlind ? "盲测翻牌" : item.tag}</span>
            <h3 class="sheet-phrase">${item.phrase}</h3>
            <div class="sheet-phonetic">${item.phonetic}</div>
          </div>
          <button class="audio-btn" id="playPhraseBtn">🔊 读词组</button>
        </div>
        <div class="sheet-cn">${item.cn}</div>
        <div class="upgrade-box">
          <div class="upgrade-head">
            <span>表达对比 · 5.5 vs 7.5</span>
            <div class="band-switch">
              <button id="sw55" class="${bandMode === "55" ? "active-55" : ""}">5.5 分</button>
              <button id="sw75" class="${bandMode === "75" ? "active-75" : ""}">7.5 分</button>
            </div>
          </div>
          <p class="upgrade-sent">${sentHtml}</p>
          ${bandMode === "75" ? `<button class="audio-btn" id="playSentBtn" style="padding:5px 10px;font-size:11.5px;">🎧 听整句原生英音</button>` : `<div style="font-size:11.5px;color:#8c7b70;">点右侧「7.5 分」看精准表达 →</div>`}
        </div>
        <div class="syn-list">${item.synonyms.map(s => `<div class="syn-item"><strong>${s.en}</strong><span>${s.cn}</span></div>`).join("")}</div>
        <div class="sheet-tip">💬 ${item.tip}</div>
        <div class="dual-actions">
          <button class="cta-btn coral-soft" id="needReviewBtn">✗ 存生词本</button>
          <button class="cta-btn ${isMastered ? "emerald" : "amber"}" id="masterBtn">${isMastered ? "✓ 已记住（关闭）" : "✓ 记住了 (+20 XP)"}</button>
        </div>
      `;
      const pBtn = document.getElementById("playPhraseBtn");
      pBtn.addEventListener("click", () => playVoice(item.audioPhrase, item.phrase, pBtn, item.id));
      const sBtn = document.getElementById("playSentBtn");
      if (sBtn) sBtn.addEventListener("click", () => playVoice(item.audioSent, item.band75, sBtn));
      document.getElementById("sw55").addEventListener("click", () => { playSfx("tap"); bandMode = "55"; renderCardInner(); });
      document.getElementById("sw75").addEventListener("click", () => { playSfx("good"); bandMode = "75"; renderCardInner(); });
      document.getElementById("needReviewBtn").addEventListener("click", () => {
        state.mastered.delete(item.id);
        state.reviewBook.add(item.id);
        persist();
        syncAllCounters();
        renderScene();
        showToast("已存进底部「词库」待复习");
        closeSheet();
      });
      document.getElementById("masterBtn").addEventListener("click", () => {
        if (!state.mastered.has(item.id)) {
          state.mastered.add(item.id);
          state.reviewBook.delete(item.id);
          addXp(20);
          playSfx("good");
          showToast(`已记住 ${item.phrase} · +20 XP`);
          renderScene();
        }
        closeSheet();
      });
    }
    renderCardInner();
    openSheet();
  }

  function openCastSheet(c) {
    sheetContent.innerHTML = `
      <div class="sheet-header">
        <div>
          <span class="sheet-tag">${c.voiceLabel}</span>
          <h3 class="sheet-phrase">${c.name}</h3>
          <div class="sheet-phonetic">${c.role}</div>
        </div>
        <button class="audio-btn" id="castVoiceBtn">🔊 听原声</button>
      </div>
      <div class="sheet-tip" style="margin-top:10px;">${c.bio}</div>
      <div class="upgrade-box">
        <div class="upgrade-head"><span>🎙️ 代表英音台词</span></div>
        <p class="upgrade-sent" style="margin-bottom:0;">"${c.sampleLine}"</p>
      </div>
      <div class="syn-item" style="margin-bottom:14px;">
        <strong>羁绊奖励</strong>
        <span>${c.perk}</span>
      </div>
      <button class="cta-btn amber full" id="castGoStoryBtn">进 EP 01 和 TA 飙戏 →</button>
    `;
    const vBtn = document.getElementById("castVoiceBtn");
    vBtn.addEventListener("click", () => playVoice(c.sampleAudio, c.sampleLine, vBtn));
    document.getElementById("castGoStoryBtn").addEventListener("click", () => {
      closeSheet();
      openEpisode(0, false);
      switchStage("crisis");
    });
    openSheet();
  }

  function openSheet() { sheetBackdrop.classList.add("open"); wordSheet.classList.add("open"); }
  function closeSheet() { sheetBackdrop.classList.remove("open"); wordSheet.classList.remove("open"); }
  sheetBackdrop.addEventListener("click", closeSheet);

  // ================= STEP 2: BRANCHING VISUAL NOVEL =================
  function renderCrisis() {
    const ep = currentEp();
    const container = document.getElementById("crisisContainer");
    if (ep.storyGraph) {
      const graph = ep.storyGraph;
      if (!state.vnNodeId || !graph.nodes[state.vnNodeId]) state.vnNodeId = graph.startNode;
      const node = graph.nodes[state.vnNodeId];
      if (node.badEndId && !state.unlockedBadEnds.has(node.badEndId)) {
        state.unlockedBadEnds.add(node.badEndId);
        persist();
        syncAllCounters();
        showToast(`解锁搞笑翻车彩蛋！(${state.unlockedBadEnds.size}/${graph.totalBadEnds})`);
      }
      const moodClass = node.mood === "bad" ? "mood-bad" : node.mood === "good" ? "mood-good" : "";
      const badgeClass = node.mood === "bad" ? "bad" : node.mood === "good" ? "good" : "";

      // In-story Ace-Attorney style Objection Counter-Attack!
      if (node.isObjection) {
        const shuffled = [...node.objectionChunks].sort((a, b) => a.length - b.length || a.localeCompare(b));
        if (!Array.isArray(state.vnObjPicked)) state.vnObjPicked = [];

        function paintObjection() {
          container.innerHTML = `
            <div class="vn-stats-bar">
              <div class="vn-stat">🎓 导师好感<strong>${state.vnProf}</strong></div>
              <div class="vn-stat">☕ 精力值<strong>${state.vnEnergy}%</strong></div>
              <div class="vn-stat bad-ends">💀 翻车彩蛋<strong>${state.unlockedBadEnds.size} / ${graph.totalBadEnds}</strong></div>
            </div>
            <div class="crisis-card">
              <div class="crisis-visual">
                <span class="vn-mood-badge bad">${node.badge}</span>
                <img src="${node.img}" alt="${node.speaker}" />
                <div class="crisis-visual-caption">
                  <div class="crisis-time">${node.time}</div>
                  <div class="crisis-sender">${node.speaker}</div>
                </div>
              </div>
              <div class="vn-top-tools">
                <button class="audio-btn" id="vnPlayLineBtn" style="padding:4px 10px;font-size:11px;">🔊 听对手甩锅原声</button>
                <button class="vn-lang-btn ${state.vnEnOnly ? "en-only" : ""}" id="vnLangToggle">${state.vnEnOnly ? "🌐 纯英沉浸" : "🌐 双语模式"}</button>
              </div>
              ${node.enLine ? `<div class="vn-en-line">“${node.enLine}”</div>` : ""}
              ${!state.vnEnOnly ? `<div class="crisis-situation-bar">${node.text}</div>` : ""}
              <div class="crisis-body">
                <div class="objection-banner">
                  <span>⚡ 课堂反击 · 用英语回击甩锅</span>
                  <span>OBJECTION!</span>
                </div>
                <div style="font-size:12px;color:var(--ink-muted);font-weight:700;">${node.objectionHint}</div>
                <div class="build-slots">
                  ${
                    state.vnObjPicked.length === 0
                      ? `<span style="font-size:12px;color:#9a8c82;">点下面词块拼出你的反击金句（点已选可撤回）</span>`
                      : state.vnObjPicked.map((idx, pos) => `<button class="word-chip picked" data-obj-pos="${pos}">${shuffled[idx]}</button>`).join("")
                  }
                </div>
                <div class="build-pool">
                  ${shuffled.map((txt, idx) => `<button class="word-chip ${state.vnObjPicked.includes(idx) ? "used" : ""}" data-obj-pool="${idx}">${txt}</button>`).join("")}
                </div>
                <button class="cta-btn amber full" id="fireObjectionBtn">💥 发送反击整句</button>
              </div>
            </div>
          `;

          const objAudio = node.audio || node.enAudio;
          document.getElementById("vnPlayLineBtn").addEventListener("click", e => playVoice(objAudio, node.enLine, e.currentTarget));
          document.getElementById("vnLangToggle").addEventListener("click", () => {
            state.vnEnOnly = !state.vnEnOnly;
            paintObjection();
          });
          container.querySelectorAll("[data-obj-pool]").forEach(b => b.addEventListener("click", () => {
            playSfx("tap");
            state.vnObjPicked.push(Number(b.dataset.objPool));
            paintObjection();
          }));
          container.querySelectorAll("[data-obj-pos]").forEach(b => b.addEventListener("click", () => {
            playSfx("tap");
            state.vnObjPicked.splice(Number(b.dataset.objPos), 1);
            paintObjection();
          }));
          document.getElementById("fireObjectionBtn").addEventListener("click", () => {
            if (state.vnObjPicked.length < shuffled.length) {
              showToast("请先拼完反击整句！");
              return;
            }
            const built = state.vnObjPicked.map(i => shuffled[i]).join(" ");
            const ok = built.toLowerCase() === node.objectionAnswer.toLowerCase();
            state.vnObjPicked = [];
            if (ok) {
              playSfx("good");
              playVoice(node.objectionAudio, node.objectionAnswer);
              addXp(50);
              state.vnProf = Math.min(100, state.vnProf + 25);
              state.vnNodeId = node.nextOnWin;
              showToast("反击成功！+50 XP");
            } else {
              playSfx("bad");
              state.vnProf = Math.max(0, state.vnProf - 15);
              state.vnNodeId = node.nextOnFail;
              showToast("语序乱了！被队友钻了空子……");
            }
            setTimeout(() => renderCrisis(), 900);
          });
        }
        paintObjection();
        return;
      }

      container.innerHTML = `
        <div class="vn-stats-bar">
          <div class="vn-stat">🎓 导师好感<strong>${state.vnProf}</strong></div>
          <div class="vn-stat">☕ 精力值<strong>${state.vnEnergy}%</strong></div>
          <div class="vn-stat bad-ends">💀 翻车彩蛋<strong>${state.unlockedBadEnds.size} / ${graph.totalBadEnds}</strong></div>
        </div>
        <div class="crisis-card">
          <div class="crisis-visual ${moodClass}">
            <span class="vn-mood-badge ${badgeClass}">${node.badge}</span>
            <img src="${node.img}" alt="${node.speaker}" />
            <div class="crisis-visual-caption">
              <div class="crisis-time">${node.time}</div>
              <div class="crisis-sender">${node.speaker}</div>
            </div>
          </div>
          <div class="vn-top-tools">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${(node.audio || node.enAudio) ? `<button class="audio-btn" id="vnPlayLineBtn" style="padding:4px 10px;font-size:11px;">🔊 听角色原声</button>` : `<span style="font-size:11px;color:var(--ink-muted);font-weight:700;">🎙️ 轻漫剧场</span>`}
              ${node.extraAudio ? `<button class="audio-btn" id="vnPlayExtraBtn" style="padding:4px 10px;font-size:11px;">${node.extraSpeaker}</button>` : ""}
            </div>
            <button class="vn-lang-btn ${state.vnEnOnly ? "en-only" : ""}" id="vnLangToggle">${state.vnEnOnly ? "🌐 纯英沉浸" : "🌐 双语模式"}</button>
          </div>
          ${node.enLine ? `<div class="vn-en-line">“${node.enLine}”</div>` : ""}
          ${!state.vnEnOnly ? `<div class="crisis-situation-bar">${node.text}</div>` : ""}
          <div class="crisis-body">
            ${
              node.isEnding
                ? `<button class="cta-btn emerald full" id="vnGoBossBtn">剧情通关！进 24 题深度闯关 →</button>
                   <button class="cta-btn full" id="vnReplayBtn" style="background:rgba(28,22,19,0.08);color:var(--ink);">🔄 重玩探索其他大脑岔路与彩蛋</button>`
                : node.choices
                    .map((ch, i) => {
                      const tCls = ch.tagType === "logic" ? "brain-tag-logic" : ch.tagType === "bold" ? "brain-tag-bold" : ch.tagType === "panic" ? "brain-tag-panic" : "";
                      return `<button class="choice-card" data-vn-choice="${i}"><span class="c-tag ${tCls}">${ch.tag}</span><span class="c-text">${ch.text}</span></button>`;
                    })
                    .join("")
            }
          </div>
        </div>
      `;

      const pLineBtn = document.getElementById("vnPlayLineBtn");
      const nodeAudio = node.audio || node.enAudio;
      if (pLineBtn && nodeAudio) pLineBtn.addEventListener("click", () => playVoice(nodeAudio, node.enLine, pLineBtn));
      const pExtraBtn = document.getElementById("vnPlayExtraBtn");
      if (pExtraBtn && node.extraAudio) pExtraBtn.addEventListener("click", () => playVoice(node.extraAudio, "", pExtraBtn));
      document.getElementById("vnLangToggle").addEventListener("click", () => {
        state.vnEnOnly = !state.vnEnOnly;
        renderCrisis();
      });

      if (node.isEnding) {
        document.getElementById("vnGoBossBtn").addEventListener("click", () => { playSfx("good"); switchStage("boss"); });
        document.getElementById("vnReplayBtn").addEventListener("click", () => {
          playSfx("tap");
          state.vnNodeId = graph.startNode;
          state.vnProf = 50;
          state.vnEnergy = 70;
          renderCrisis();
        });
      } else {
        container.querySelectorAll("[data-vn-choice]").forEach(btn => {
          btn.addEventListener("click", () => {
            const ch = node.choices[Number(btn.dataset.vnChoice)];
            const nextNode = graph.nodes[ch.next];
            state.vnProf = Math.max(0, Math.min(100, state.vnProf + (ch.profDelta || 0)));
            state.vnEnergy = Math.max(0, Math.min(100, state.vnEnergy + (ch.energyDelta || 0)));
            state.vnNodeId = ch.next;
            state.vnObjPicked = [];
            if (nextNode?.mood === "bad") playSfx("bad");
            else { playSfx("good"); addXp(25); }
            const nextAudio = nextNode?.audio || nextNode?.enAudio;
            if (nextAudio) playVoice(nextAudio, nextNode.enLine);
            renderCrisis();
          });
        });
      }
      return;
    }

    const step = ep.crisisSteps[state.crisisIndex] || ep.crisisSteps[0];
    container.innerHTML = `
      <div class="crisis-card">
        <div class="crisis-visual">
          <img src="${ep.crisisImg}" alt="${ep.title}" />
          <div class="crisis-visual-caption">
            <div class="crisis-time">${step.time}</div>
            <div class="crisis-sender">${step.sender}</div>
          </div>
        </div>
        <div class="crisis-situation-bar">${step.situation}</div>
        <div class="crisis-body">
          ${step.options.map((opt, idx) => `<button class="choice-card" data-idx="${idx}"><span class="c-text">${opt.text}</span></button>`).join("")}
          <div id="crisisFeedback"></div>
        </div>
      </div>
    `;
    container.querySelectorAll(".choice-card").forEach(btn => {
      btn.addEventListener("click", () => {
        const opt = step.options[Number(btn.dataset.idx)];
        const fb = document.getElementById("crisisFeedback");
        container.querySelectorAll(".choice-card").forEach(c => c.classList.remove("correct", "wrong"));
        if (opt.isCorrect) {
          btn.classList.add("correct");
          playSfx("good");
          addXp(40);
          fb.innerHTML = `<div class="reply-box good"><strong>✓ ${opt.tag} (+40 XP)</strong><div class="reply-quote">💬 ${opt.replySender}：“${opt.replyText}”</div><div>${opt.feedback}</div><button class="cta-btn emerald full" id="crisisNextBtn" style="margin-top:10px;">进入混合闯关 →</button></div>`;
          document.getElementById("crisisNextBtn").addEventListener("click", () => switchStage("boss"));
        } else {
          btn.classList.add("wrong");
          playSfx("bad");
          fb.innerHTML = `<div class="reply-box bad"><strong>💥 ${opt.tag}</strong><div class="reply-quote">💬 ${opt.replySender}：“${opt.replyText}”</div><div>${opt.feedback}</div></div>`;
        }
      });
    });
  }

  // ================= STEP 3: 24-QUESTION DEEP BOSS =================
  function renderBoss() {
    const ep = currentEp();
    const container = document.getElementById("bossContainer");
    const qCount = ep.bossQuestions.length;
    if (!state.bossStarted) {
      container.innerHTML = `
        <div class="boss-panel" style="text-align:center;">
          <div style="font-size:34px;margin-bottom:8px;">⚡</div>
          <h3 style="margin:0 0 6px;font-size:17.5px;">${ep.num} 混合闯关（共 ${qCount} 题）</h3>
          <p style="margin:0 0 16px;font-size:13px;color:var(--ink-muted);line-height:1.6;">
            听音辨词 · 同义转换 · 语境填空 · 用词组句，答错的题会自动返场复练。
          </p>
          <button class="cta-btn amber full" id="startBossBtn">开始闯关 →</button>
        </div>
      `;
      document.getElementById("startBossBtn").addEventListener("click", () => {
        playSfx("tap");
        state.bossStarted = true;
        state.bossFinished = false;
        state.bossQueue = [...ep.bossQuestions];
        state.bossMistakes = [];
        state.bossInReview = false;
        state.bossIdx = 0;
        state.bossScore = 0;
        state.bossTotalInit = ep.bossQuestions.length;
        state.bossCombo = 0;
        renderBossQuestion();
      });
      return;
    }
    if (state.bossFinished) renderBossResult();
    else renderBossQuestion();
  }

  function advanceBossQueue(wasCorrect, q) {
    if (!wasCorrect) state.bossMistakes.push(q);
    state.bossIdx += 1;
    if (state.bossIdx >= state.bossQueue.length) {
      if (state.bossMistakes.length > 0) {
        state.bossQueue = [...state.bossMistakes];
        state.bossMistakes = [];
        state.bossIdx = 0;
        state.bossInReview = true;
        showToast(`🔥 错题返场清零：还有 ${state.bossQueue.length} 题！`);
      } else {
        state.bossFinished = true;
        state.clearedEps.add(currentEp().id);
        persist();
      }
    }
    renderBossQuestion();
  }

  function renderBossQuestion() {
    const ep = currentEp();
    const container = document.getElementById("bossContainer");
    if (state.bossFinished) { renderBossResult(); return; }
    const q = state.bossQueue[state.bossIdx];
    if (!q) { state.bossFinished = true; state.clearedEps.add(ep.id); persist(); renderBossResult(); return; }

    const waveNum = q.wave || 1;
    const waveBarHtml = `<div class="wave-bar">${[1, 2, 3, 4].map(w => `<div class="wave-pip ${w < waveNum ? "done" : w === waveNum ? "active" : ""}"></div>`).join("")}</div>`;
    const typeLabel = state.bossInReview ? "🔥 错题返场" : q.type === "listen" ? "🎧 听音选原词" : q.type === "cloze" ? "✉️ 语境填空" : q.type === "build" ? "🧩 用词组句" : "🔁 同义转换 (5.5→7.5)";
    const typeClass = q.type === "listen" ? "listen" : q.type === "build" ? "build" : q.type === "upgrade" ? "syn" : "";

    if (q.type === "build") {
      const shuffled = [...q.chunks].sort((a, b) => a.length - b.length || a.localeCompare(b));
      state.buildPicked = [];
      function paintBuilder() {
        container.innerHTML = `
          <div class="boss-panel">
            ${waveBarHtml}
            <div class="boss-meta"><span>第 ${state.bossIdx + 1} / ${state.bossQueue.length} 题</span><span class="qtype-pill ${typeClass}">${typeLabel}</span><span class="combo-badge">🔥 ×${state.bossCombo}</span></div>
            <div class="boss-prompt-box"><div class="mini">点击词块按正确语序组句（拼完播原生整句）</div><div class="p55" style="font-size:14px;">${q.cnHint}</div></div>
            <div class="build-slots">${state.buildPicked.length === 0 ? `<span style="font-size:12px;color:#9a8c82;">点下面词块拼句子（点已选词块可撤回）</span>` : state.buildPicked.map((idx, pos) => `<button class="word-chip picked" data-pos="${pos}">${shuffled[idx]}</button>`).join("")}</div>
            <div class="build-pool">${shuffled.map((txt, idx) => `<button class="word-chip ${state.buildPicked.includes(idx) ? "used" : ""}" data-pool="${idx}">${txt}</button>`).join("")}</div>
            <button class="cta-btn amber full" id="submitBuildBtn" ${state.buildPicked.length < shuffled.length ? 'style="opacity:0.45;"' : ""}>提交整句并听原生英音</button>
          </div>
        `;
        container.querySelectorAll("[data-pool]").forEach(b => b.addEventListener("click", () => { playSfx("tap"); state.buildPicked.push(Number(b.dataset.pool)); paintBuilder(); }));
        container.querySelectorAll("[data-pos]").forEach(b => b.addEventListener("click", () => { playSfx("tap"); state.buildPicked.splice(Number(b.dataset.pos), 1); paintBuilder(); }));
        document.getElementById("submitBuildBtn").addEventListener("click", () => {
          if (state.buildPicked.length < shuffled.length) { showToast("请先拼完所有词块"); return; }
          const built = state.buildPicked.map(i => shuffled[i]).join(" ");
          const ok = built.toLowerCase() === q.answer.toLowerCase();
          if (ok) { if (!state.bossInReview) state.bossScore += 1; state.bossCombo += 1; addXp(30); playSfx("good"); playVoice(q.audio, q.answer); showToast("完美拼出整句！+30 XP"); }
          else { state.bossCombo = 0; playSfx("bad"); showToast(`正确语序：${q.answer}`); }
          setTimeout(() => advanceBossQueue(ok, q), 1100);
        });
      }
      paintBuilder();
      return;
    }

    let promptHtml = "";
    if (q.type === "listen") {
      promptHtml = `<div class="boss-prompt-box"><div class="mini">🎧 听音选原词 · 选出与语音完全一致的英文短语</div><button class="listen-big-btn" id="replayListenBtn">🔊 播放原生英音</button></div>`;
    } else if (q.type === "cloze") {
      promptHtml = `<div class="cloze-box"><div style="font-size:11px;color:#f8c48a;font-weight:700;margin-bottom:6px;">✉️ 语境填空 · ${q.cnHint}</div><div>${q.sentenceBefore}<span class="cloze-blank">______</span>${q.sentenceAfter}</div></div>`;
    } else {
      promptHtml = `<div class="boss-prompt-box"><div class="mini">🔁 同义转换 · 把下方基础句换成更地道的 7.5 表达</div><div class="p55">"${q.prompt55}"</div><div class="cn">中文意思：${q.cnHint}</div><span class="syn-arrow-hint">↓ 选出下方最贴切的 7.5 同义替换</span></div>`;
    }

    const shuffledChoices = [...q.choices];
    for (let i = shuffledChoices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledChoices[i], shuffledChoices[j]] = [shuffledChoices[j], shuffledChoices[i]];
    }
    container.innerHTML = `
      <div class="boss-panel">
        ${waveBarHtml}
        <div class="boss-meta"><span>第 ${state.bossIdx + 1} / ${state.bossQueue.length} 题</span><span class="qtype-pill ${typeClass}">${typeLabel}</span><span class="combo-badge">🔥 ×${state.bossCombo}</span></div>
        ${promptHtml}
        <div class="boss-choices">${shuffledChoices.map(c => `<button class="boss-opt" data-val="${c}">${c}</button>`).join("")}</div>
      </div>
    `;
    if (q.type === "listen") {
      const rb = document.getElementById("replayListenBtn");
      rb.addEventListener("click", () => playVoice(q.audio, q.answer, rb));
      playVoice(q.audio, q.answer, rb);
    }
    container.querySelectorAll(".boss-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const ok = btn.dataset.val === q.answer;
        if (ok) { btn.classList.add("ok"); if (!state.bossInReview) state.bossScore += 1; state.bossCombo += 1; addXp(25); playSfx("good"); if (q.type !== "listen") playVoice(q.audio, q.answer); }
        else { btn.classList.add("no"); state.bossCombo = 0; playSfx("bad"); container.querySelectorAll(".boss-opt").forEach(b => { if (b.dataset.val === q.answer) b.classList.add("ok"); }); }
        setTimeout(() => advanceBossQueue(ok, q), 820);
      });
    });
  }

  function renderBossResult() {
    const ep = currentEp();
    const container = document.getElementById("bossContainer");
    const total = state.bossTotalInit || ep.bossQuestions.length;
    const rank = state.bossScore === total ? "S" : state.bossScore >= total - 2 ? "A" : "B";
    const title = rank === "S" ? `${ep.num} 满贯战神` : rank === "A" ? "精准表达高手" : "留学求生萌新";
    const hasNext = state.epIdx < SEASON.length - 1;
    container.innerHTML = `
      <div class="result-card">
        <div class="rank-circle">${rank}</div>
        <div style="font-size:11.5px;color:#f8c48a;font-weight:700;letter-spacing:0.06em;">${ep.num} 通关战绩</div>
        <h3 style="margin:6px 0 4px;font-size:19px;">${title}</h3>
        <p style="margin:0;font-size:12.5px;opacity:0.84;">${ep.title}</p>
        <div class="result-grid">
          <div class="result-cell"><strong>${state.bossScore}/${total}</strong><span>闯关命中</span></div>
          <div class="result-cell"><strong>${state.xp}</strong><span>累计 XP</span></div>
          <div class="result-cell"><strong>${state.clearedEps.size}/${SEASON.length}</strong><span>已通关集</span></div>
        </div>
        <div class="teaser-box">🎬 ${ep.nextTeaser}</div>
        ${ep.free && !state.unlockedAll ? `
        <div class="teaser-box" style="background:rgba(245,158,11,0.16);border-color:rgba(245,158,11,0.42);text-align:left;margin-top:8px;">
          <div style="font-size:12px;font-weight:700;color:#fde68a;margin-bottom:4px;">🎁 试玩通关福利（限时免费领）</div>
          <div style="font-size:11.5px;line-height:1.5;opacity:0.92;">加老师微信 <strong>blocksxxxx7</strong> 备注【轻漫】，免费领《EP 01–03 高清双语复习词卡 PDF + 雅思口语 7.5 衔接句》。</div>
          <button class="cta-btn" id="copyGiftWxBtn" style="margin-top:8px;padding:6px 12px;font-size:11.5px;background:rgba(255,255,255,0.18);">📋 一键复制微信号领 PDF</button>
        </div>` : ""}
        <div style="display:flex;gap:8px;margin-bottom:8px;">
          <button class="cta-btn full" id="makePosterBtn" style="background:rgba(255,255,255,0.16);">📸 生成战绩海报</button>
          <button class="cta-btn full" id="retryBossBtn" style="background:rgba(255,255,255,0.1);">再刷一次</button>
        </div>
        ${hasNext ? `<button class="cta-btn amber full" id="nextEpBtn">追下一集（${SEASON[state.epIdx + 1].num}）→</button>` : `<button class="cta-btn emerald full" id="goHomeDoneBtn">返回首页看图鉴 →</button>`}
      </div>
    `;
    document.getElementById("makePosterBtn").addEventListener("click", () => generatePoster(ep, rank, title));
    document.getElementById("retryBossBtn").addEventListener("click", () => { state.bossStarted = false; state.bossFinished = false; renderBoss(); });
    const giftWxBtn = document.getElementById("copyGiftWxBtn");
    if (giftWxBtn) giftWxBtn.addEventListener("click", () => {
      window.COMMERCE?.track("copy_wx", "ep_gift_hook");
      navigator.clipboard?.writeText("blocksxxxx7").catch(() => {});
      playSfx("good");
      showToast("已复制微信号 blocksxxxx7，去微信备注【轻漫】领 PDF");
    });
    const nextBtn = document.getElementById("nextEpBtn");
    if (nextBtn) nextBtn.addEventListener("click", () => openEpisode(state.epIdx + 1));
    const homeBtn = document.getElementById("goHomeDoneBtn");
    if (homeBtn) homeBtn.addEventListener("click", () => switchMainTab("home"));
  }

  function generatePoster(ep, rank, title) {
    const canvas = document.createElement("canvas");
    canvas.width = 750; canvas.height = 1000;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#161210"; ctx.fillRect(0, 0, 750, 1000);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const h = 490, scale = Math.max(750 / img.width, h / img.height);
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, 750, h); ctx.clip();
      ctx.drawImage(img, (750 - img.width * scale) / 2, 0, img.width * scale, img.height * scale);
      ctx.restore();
      const grad = ctx.createLinearGradient(0, 310, 0, 505);
      grad.addColorStop(0, "rgba(22,18,16,0)"); grad.addColorStop(1, "rgba(22,18,16,1)");
      ctx.fillStyle = grad; ctx.fillRect(0, 310, 750, 195);

      // Top editorial pills (clean study card, zero hard-ad vibe)
      ctx.fillStyle = "rgba(22,18,16,0.72)";
      ctx.fillRect(42, 38, 300, 44);
      ctx.fillStyle = "#fde68a"; ctx.font = "700 20px -apple-system, PingFang SC, sans-serif";
      ctx.textAlign = "left"; ctx.textBaseline = "middle";
      ctx.fillText(`DAY ${state.streak} · 伦敦学习日签`, 62, 60);

      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(584, 38, 124, 44);
      ctx.fillStyle = "#1c1613"; ctx.font = "800 22px -apple-system, PingFang SC, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${rank} 级通关`, 646, 60);

      // Hero Band 7.5 Quote Card
      const heroWord = (ep.hotspots && ep.hotspots[0]) || { phrase: ep.title, cn: "伦敦高频搭配", band75: ep.openingHook };
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.fillRect(42, 516, 666, 268);
      ctx.fillStyle = "#f59e0b"; ctx.fillRect(42, 516, 6, 268);

      ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#fbbf24"; ctx.font = "700 20px -apple-system, PingFang SC, sans-serif";
      ctx.fillText(`今日拿下 7.5+ 地道金句 · ${ep.num}`, 72, 558);

      // Word-wrap English Band 7.5 sentence cleanly
      ctx.fillStyle = "#ffffff"; ctx.font = "700 27px Georgia, -apple-system, serif";
      const words = `“${heroWord.band75}”`.split(" ");
      let line = "", y = 608, lineCount = 0;
      for (const w of words) {
        const test = line ? `${line} ${w}` : w;
        if (ctx.measureText(test).width > 604 && line) {
          ctx.fillText(line, 72, y);
          line = w; y += 38; lineCount++;
          if (lineCount >= 3) break;
        } else {
          line = test;
        }
      }
      if (line && lineCount < 3) ctx.fillText(line, 72, y);

      ctx.fillStyle = "#fcd34d"; ctx.font = "600 22px -apple-system, PingFang SC, sans-serif";
      ctx.fillText(`✦ ${heroWord.phrase}  ·  ${heroWord.cn}`, 72, 756);

      // Stats strip
      ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.font = "600 23px -apple-system, PingFang SC, sans-serif";
      ctx.fillText(`${ep.title}  ·  ${title}`, 46, 842);
      ctx.fillStyle = "rgba(255,255,255,0.62)"; ctx.font = "500 21px -apple-system, PingFang SC, sans-serif";
      ctx.fillText(`累计掌握 ${state.mastered.size} 个 7.5+ 表达  |  已通关 ${state.clearedEps.size}/${SEASON.length} 集  |  ${state.xp} XP`, 46, 882);

      // Minimalist brand signature (NO intrusive WeChat ID on the poster!)
      ctx.fillStyle = "rgba(255,255,255,0.14)"; ctx.fillRect(46, 916, 658, 1);
      ctx.fillStyle = "#d6d3d1"; ctx.font = "600 20px -apple-system, PingFang SC, sans-serif";
      ctx.fillText("轻漫英语  ·  comic.silverportsupply.com", 46, 956);

      const dataUrl = canvas.toDataURL("image/png");
      sheetContent.innerHTML = `<h3 class="sheet-phrase" style="font-size:16.5px;margin-bottom:10px;">📸 今日伦敦学习日签已生成</h3><img class="poster-preview-img" src="${dataUrl}" alt="学习日签" /><div style="font-size:12px;color:#b45309;background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:8px 10px;margin-bottom:10px;line-height:1.5;">🔥 <strong>打卡免单福利</strong>：海报已去广告印记，放心发朋友圈！连续打卡 3 天截图发微信 <strong>blocksxxxx7</strong> 即可免费换全季 90 集通行证。</div><a class="cta-btn amber full" href="${dataUrl}" download="轻漫英语_日签_${ep.num}.png" style="display:block;text-align:center;text-decoration:none;">保存高清学习日签发朋友圈</a>`;
      openSheet();
    };
    img.src = ep.sceneImg;
  }

  function openPaywallSheet(epNum, epObj = null) {
    window.COMMERCE?.track("paywall_open", epNum);
    const cfg = window.COMMERCE?.CONFIG || { WECHAT_ID: "blocksxxxx7", PRICE_NOW: "¥39.9", PRICE_ORIG: "¥129" };
    const previewHtml = epObj && Array.isArray(epObj.hotspots) ? `
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;margin:8px 0;text-align:left;font-size:11px;line-height:1.5;">
        <div style="font-weight:700;color:#0f172a;margin-bottom:3px;">👀 ${epObj.num} 干货预览 · ${epObj.title}</div>
        <div style="color:#334155;">核心词块：${epObj.hotspots.slice(0, 4).map(h => `<strong>${h.phrase}</strong>(${h.cn})`).join(" / ")}</div>
        ${epObj.examPack?.part2Topic ? `<div style="color:#64748b;margin-top:2px;">口语考题：${epObj.examPack.part2Topic}</div>` : ""}
      </div>
    ` : "";
    sheetContent.innerHTML = `
      <div style="text-align:center;">
        <span class="sheet-tag">解锁 ${epNum} 及全三季 90 集</span>
        <h3 class="sheet-phrase" style="font-size:18.5px;">轻漫英语 · 全季通行证</h3>
        ${previewHtml}
        <div class="benefit-list">
          <div class="benefit-row"><span class="b-chk">✓</span><span>解锁全三季 90 集完整剧场与 720+ 雅思 7.5 核心词块</span></div>
          <div class="benefit-row"><span class="b-chk">✓</span><span>全套 4 角色英国原生英音配音 + 多分支反击剧情</span></div>
          <div class="benefit-row"><span class="b-chk">✓</span><span>每集 60 秒雅思口语 Part 2 范答 + 大作文 Task 2 书面升级</span></div>
          <div class="benefit-row"><span class="b-chk">✓</span><span>附赠离线打印词表 + 备考答疑群 + 终身错题生词本</span></div>
        </div>
        <div class="price-card">
          <div><span class="price-now">${cfg.PRICE_NOW}</span><span class="price-old">${cfg.PRICE_ORIG}</span></div>
          <div style="font-size:11.5px;color:var(--amber-deep);font-weight:600;margin-top:4px;">早鸟一次性买断 · 无隐形续费 · 建议在常用浏览器激活</div>
        </div>
        ${cfg.BUY_URL ? `<a class="cta-btn amber full" href="${cfg.BUY_URL}" target="_blank" rel="noopener" style="display:block;text-align:center;text-decoration:none;margin-bottom:10px;">⚡ ${cfg.PRICE_NOW} 立即开通（24小时自动发码）</a>` : ""}
        <div class="redeem-row">
          <input type="text" id="redeemInput" placeholder="请输入您的专属激活码" />
          <button class="cta-btn amber" id="redeemBtn">立即激活</button>
        </div>
        <div style="font-size:11px;color:#b45309;background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:7px 10px;margin:8px 0;text-align:left;line-height:1.45;">
          🎁 <strong>免费兑换通道</strong>：发朋友圈打卡 3 天，截图找微信 <strong>${cfg.WECHAT_ID}</strong> 即可免费换全季通行证！
        </div>
        <div class="wx-box">
          <span>购码 / 打卡兑奖 / 换机找回：微信 <strong>${cfg.WECHAT_ID}</strong></span>
          <button class="cta-btn" id="copyWxBtn" style="padding:6px 10px;font-size:11.5px;">一键复制</button>
        </div>
      </div>
    `;
    document.getElementById("redeemBtn").addEventListener("click", async () => {
      const code = (document.getElementById("redeemInput").value || "").trim();
      const res = window.COMMERCE
        ? await window.COMMERCE.redeemCode(code)
        : { ok: false, msg: "激活模块未就绪" };
      if (res.ok) {
        state.unlockedAll = true;
        persist();
        playSfx("good");
        closeSheet();
        renderEpisodesTab();
        renderHome();
        renderProfileTab();
        showToast(res.msg);
      } else {
        playSfx("bad");
        showToast(res.msg);
      }
    });
    document.getElementById("copyWxBtn").addEventListener("click", () => {
      window.COMMERCE?.track("copy_wx", "paywall");
      navigator.clipboard?.writeText(cfg.WECHAT_ID).catch(() => {});
      playSfx("good");
      showToast(`已复制微信号：${cfg.WECHAT_ID}`);
    });
    openSheet();
  }

  // Hidden Teacher Funnel Dashboard (tap profile header 5 times)
  let secretTaps = 0;
  function openFunnelDashboard() {
    const st = window.COMMERCE?.loadStats() || {};
    const cloudMode = window.COMMERCE?.isCloudEnabled() ? "Supabase 云端核销已启用" : "0 成本离线签名校验模式";
    sheetContent.innerHTML = `
      <h3 class="sheet-phrase" style="font-size:17px;margin-bottom:8px;">📊 运营转化漏斗（内部看板）</h3>
      <div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:10px;">当前模式：${cloudMode}</div>
      <div class="syn-list">
        <div class="syn-item"><strong>首页访问次数</strong><span>${st.home_view || 0}</span></div>
        <div class="syn-item"><strong>进入剧集学习</strong><span>${st.ep_start || 0}</span></div>
        <div class="syn-item"><strong>触发付费墙次数</strong><span>${st.paywall_open || 0}</span></div>
        <div class="syn-item"><strong>点击复制微信号</strong><span>${st.copy_wx || 0}</span></div>
        <div class="syn-item"><strong>激活码解锁成功</strong><span>${st.redeem_ok || 0}</span></div>
      </div>
      <button class="cta-btn full" id="closeFunnelBtn">关闭看板</button>
    `;
    document.getElementById("closeFunnelBtn").addEventListener("click", closeSheet);
    openSheet();
  }

  function setBlindMode(on) {
    state.blindMode = on;
    if (!on) state.pureBlind = false;
    state.revealedInBlind.clear();
    studyModeBtn.classList.toggle("active", !on);
    blindModeBtn.classList.toggle("blind-active", on);
    if (state.viewMode === "player") renderScene();
  }

  // ================= STEP 4: IELTS EXAM PRACTICE PACK =================
  let examSpeed = 1.0;
  let showOutline = false;
  let activeRecorder = null;
  const recordedUrls = {};

  function highlightMany(text, phrases) {
    let out = text;
    phrases.forEach(p => {
      const re = new RegExp(`(${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
      out = out.replace(re, "<mark>$1</mark>");
    });
    return out;
  }

  function renderExam() {
    const ep = currentEp();
    const container = document.getElementById("examContainer");
    const pack = ep.examPack;

    if (!pack) {
      container.innerHTML = `
        <div class="exam-card" style="text-align:center;padding:26px 16px;">
          <div style="font-size:32px;margin-bottom:8px;">🎙️</div>
          <h3 style="margin:0 0 6px;font-size:16px;">${ep.num} 考场实战包制作中</h3>
          <p style="margin:0 0 14px;font-size:12.5px;color:var(--ink-muted);line-height:1.55;">
            先去体验 EP 01 完整考场实战（60 秒 Part 2 真题范答 + 大作文替换 + 变速跟读录音对比）。
          </p>
          <button class="cta-btn amber" id="examGoEp1Btn">打开 EP 01 考场实战 →</button>
        </div>
      `;
      document.getElementById("examGoEp1Btn").addEventListener("click", () => {
        openEpisode(0, false);
        switchStage("exam");
      });
      return;
    }

    const highlightedScript = highlightMany(pack.part2Text, pack.part2Highlights);

    container.innerHTML = `
      <!-- Card 1: 60s IELTS Part 2 Model Answer -->
      <div class="exam-card">
        <div class="exam-card-head">
          <span class="exam-badge">🎙️ 雅思口语 Part 2 · 60 秒范答</span>
          <button class="audio-btn" id="playPart2Btn" style="padding:5px 11px;font-size:11.5px;">🔊 播放范答</button>
        </div>
        <p class="exam-prompt">${pack.part2Topic}<br/><span style="font-size:11.5px;font-weight:500;color:var(--ink-muted);">${pack.part2TopicCn}</span></p>
        <div class="speed-bar">
          <button class="speed-pill ${examSpeed === 0.8 ? "active" : ""}" data-spd="0.8">0.8x 慢速精听</button>
          <button class="speed-pill ${examSpeed === 1.0 ? "active" : ""}" data-spd="1.0">1.0x 考场原速</button>
          <button class="speed-pill ${showOutline ? "active" : ""}" id="toggleOutlineBtn">${showOutline ? "隐藏中文思路" : "看中文思路拆解"}</button>
        </div>
        <div class="model-script">${highlightedScript}</div>
        ${showOutline ? `<div class="cn-outline-box"><strong>中文思路拆解：</strong>${pack.part2Outline}</div>` : ""}
      </div>

      <!-- Card 1.5: 60s Live Exam Cue Card Simulator -->
      <div class="exam-card" style="background:linear-gradient(180deg,#fffbeb 0%,#ffffff 100%);border-color:#fde68a;">
        <div class="exam-card-head">
          <span class="exam-badge" style="background:#d97706;color:#fff;">⏱️ 60 秒考场提词器实战</span>
          <span id="cueTimerDisplay" style="font-size:15px;font-weight:800;color:#b45309;">60s</span>
        </div>
        <p style="margin:0 0 8px;font-size:12px;color:#78350f;line-height:1.5;">合上范文自己开口讲 1 分钟！每说出下面一个 7.5+ 核心搭配就点击点亮，练出考场肌肉记忆：</p>
        <div id="cueAmmoBox" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
          ${(ep.hotspots || []).slice(0, 6).map((h, i) => `<button type="button" class="filter-chip" data-cue-chip="${i}" style="font-size:11px;padding:5px 9px;">☆ ${h.phrase}</button>`).join("")}
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button class="cta-btn amber" id="cueStartBtn" style="flex:1;padding:9px 12px;font-size:12.5px;">🎙️ 开始 60 秒模拟作答</button>
          <button class="cta-btn" id="cuePlayMyBtn" style="display:none;padding:9px 12px;font-size:12px;">▶ 听我的 60s</button>
        </div>
      </div>

      <!-- Card 2: Task 2 Speaking -> Academic Writing Upgrade -->
      <div class="exam-card">
        <div class="exam-card-head">
          <span class="exam-badge writing">✍️ 同话题大作文 Task 2 书面升级</span>
          <button class="audio-btn" id="playTask2Btn" style="padding:5px 11px;font-size:11.5px;">🔊 听范句</button>
        </div>
        <div style="margin-bottom:10px;">
          ${pack.task2Pairs
            .map(
              p => `<div class="writing-pair"><span class="w-left">${p.spoken}</span><span class="w-arrow">→</span><span class="w-right">${p.written}</span></div>`
            )
            .join("")}
        </div>
        <div class="model-script" style="font-size:12.5px;">${pack.task2Sentence}</div>
      </div>

      <!-- Card 3: Shadowing & Microphone Recording Comparison -->
      <div class="exam-card">
        <div class="exam-card-head">
          <span class="exam-badge shadow">🗣️ 考场金句跟读 · 录音对比</span>
        </div>
        ${pack.shadowLines
          .map(
            (s, i) => `
          <div class="shadow-item">
            <div class="shadow-en">${i + 1}. ${s.en}</div>
            <div class="shadow-cn">${s.cn}</div>
            <div class="shadow-controls">
              <button class="audio-btn" data-sh-play="${i}" data-sh-rate="0.8" style="padding:5px 10px;font-size:11px;">🐢 0.8x 慢读</button>
              <button class="audio-btn" data-sh-play="${i}" data-sh-rate="1.0" style="padding:5px 10px;font-size:11px;">🔊 1.0x 原速</button>
              <button class="rec-btn" data-sh-rec="${i}">🎙️ 录音跟读</button>
              ${recordedUrls[i] ? `<button class="rec-btn playback" data-sh-my="${i}">▶ 听我的发音</button>` : ""}
            </div>
          </div>
        `
          )
          .join("")}
        <div style="margin-top:12px;padding:10px 12px;border-radius:12px;background:#fef3c7;border:1px solid #fcd34d;display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="font-size:11.5px;color:#78350f;line-height:1.45;">
            <strong>🎙️ 免费真人发音诊断</strong><br/>不确定读得够不够 7 分？发录音给微信 <strong>blocksxxxx7</strong>，免费送 1 次口语纠音建议。
          </div>
          <button class="cta-btn" id="copyVoiceDiagWxBtn" style="padding:6px 10px;font-size:11px;white-space:nowrap;flex-shrink:0;">复制微信</button>
        </div>
      </div>
    `;

    // Wire Part 2 controls
    document.getElementById("playPart2Btn").addEventListener("click", e => {
      playVoice(pack.part2Audio, pack.part2Text, e.currentTarget, null, null, examSpeed);
    });
    container.querySelectorAll("[data-spd]").forEach(b => {
      b.addEventListener("click", () => {
        playSfx("tap");
        examSpeed = Number(b.dataset.spd);
        renderExam();
        showToast(`已切换为 ${examSpeed}x 语速`);
      });
    });
    document.getElementById("toggleOutlineBtn").addEventListener("click", () => {
      playSfx("tap");
      showOutline = !showOutline;
      renderExam();
    });

    // Wire 60s Cue Card Simulator
    let cueSeconds = 60;
    let cueInterval = null;
    let cueRec = null;
    let cueAudioUrl = null;
    const cueChecked = new Set();
    const cueTimerEl = document.getElementById("cueTimerDisplay");
    const cueStartBtn = document.getElementById("cueStartBtn");
    const cuePlayMyBtn = document.getElementById("cuePlayMyBtn");

    container.querySelectorAll("[data-cue-chip]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = btn.dataset.cueChip;
        if (cueChecked.has(idx)) {
          cueChecked.delete(idx);
          btn.classList.remove("active");
          btn.textContent = btn.textContent.replace("✓ ", "☆ ");
        } else {
          cueChecked.add(idx);
          btn.classList.add("active");
          btn.textContent = btn.textContent.replace("☆ ", "✓ ");
          playSfx("good");
        }
      });
    });

    function finishCueSim() {
      if (cueInterval) { clearInterval(cueInterval); cueInterval = null; }
      if (cueRec && cueRec.state === "recording") { try { cueRec.stop(); } catch (_) {} }
      cueStartBtn.textContent = "🎙️ 再来一次 60 秒实战";
      addXp(30);
      playSfx("good");
      showToast(`🎉 考场模拟完成！点亮 ${cueChecked.size}/6 个核心词块 +30 XP`);
    }

    cueStartBtn.addEventListener("click", async () => {
      if (cueInterval) {
        finishCueSim();
        return;
      }
      cueSeconds = 60;
      cueTimerEl.textContent = "60s";
      cueStartBtn.textContent = "⏹ 提前结束并结算";
      playSfx("tap");
      if (navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined") {
        try {
          const st = await navigator.mediaDevices.getUserMedia({ audio: true });
          const rec = new MediaRecorder(st);
          const ch = [];
          cueRec = rec;
          rec.ondataavailable = ev => { if (ev.data.size > 0) ch.push(ev.data); };
          rec.onstop = () => {
            st.getTracks().forEach(t => t.stop());
            cueAudioUrl = URL.createObjectURL(new Blob(ch, { type: "audio/webm" }));
            cuePlayMyBtn.style.display = "inline-block";
          };
          rec.start();
        } catch (_) {}
      }
      cueInterval = setInterval(() => {
        cueSeconds -= 1;
        cueTimerEl.textContent = `${cueSeconds}s`;
        if (cueSeconds <= 0) finishCueSim();
      }, 1000);
    });

    cuePlayMyBtn.addEventListener("click", () => {
      if (cueAudioUrl) playVoice(cueAudioUrl, "", cuePlayMyBtn, null, null, 1.0);
    });

    // Wire Task 2 audio
    document.getElementById("playTask2Btn").addEventListener("click", e => {
      playVoice(pack.task2Audio, pack.task2Sentence, e.currentTarget, null, null, 1.0);
    });
    const diagBtn = document.getElementById("copyVoiceDiagWxBtn");
    if (diagBtn) diagBtn.addEventListener("click", () => {
      window.COMMERCE?.track("copy_wx", "exam_voice_diag");
      navigator.clipboard?.writeText("blocksxxxx7").catch(() => {});
      playSfx("good");
      showToast("已复制微信号 blocksxxxx7，发录音即可免费领诊断");
    });

    // Wire Shadowing playback + mic recording
    container.querySelectorAll("[data-sh-play]").forEach(b => {
      b.addEventListener("click", () => {
        const line = pack.shadowLines[Number(b.dataset.shPlay)];
        const r = Number(b.dataset.shRate);
        playVoice(line.audio, line.en, b, null, null, r);
      });
    });

    container.querySelectorAll("[data-sh-my]").forEach(b => {
      b.addEventListener("click", () => {
        const url = recordedUrls[Number(b.dataset.shMy)];
        if (url) playVoice(url, "", b, null, null, 1.0);
      });
    });

    container.querySelectorAll("[data-sh-rec]").forEach(b => {
      b.addEventListener("click", async () => {
        const idx = Number(b.dataset.shRec);
        if (activeRecorder && activeRecorder.state === "recording") {
          activeRecorder.stop();
          return;
        }
        const isWeChat = /MicroMessenger/i.test(navigator.userAgent || "");
        if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
          showToast(isWeChat ? "微信内置浏览器暂不支持录音，请点右上角「在浏览器中打开」即可跟读" : "当前浏览器不支持录音，请用手机默认浏览器或 Chrome 体验");
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const rec = new MediaRecorder(stream);
          const chunks = [];
          activeRecorder = rec;
          b.classList.add("recording");
          b.textContent = "⏹ 停止录音";
          rec.ondataavailable = ev => { if (ev.data.size > 0) chunks.push(ev.data); };
          rec.onstop = () => {
            stream.getTracks().forEach(t => t.stop());
            const blob = new Blob(chunks, { type: "audio/webm" });
            recordedUrls[idx] = URL.createObjectURL(blob);
            activeRecorder = null;
            addXp(15);
            showToast("录音已保存！点「▶ 听我的发音」对比原声 +15 XP");
            renderExam();
          };
          rec.start();
          showToast("正在录音，读完再点一次停止");
        } catch (_) {
          showToast(isWeChat ? "微信内未开放麦克风权限，请点右上角「在浏览器中打开」即可录音跟读" : "未授权麦克风权限，可先用 0.8x/1.0x 跟读练习");
        }
      });
    });
  }

  function switchStage(stage) {
    stopLoopPlay();
    state.stage = stage;
    closeSheet();
    stageTabs.forEach(t => t.classList.toggle("active", t.dataset.stage === stage));
    Object.entries(panels).forEach(([k, el]) => el.classList.toggle("active", k === stage));
    if (stage === "explore") renderScene();
    if (stage === "crisis") renderCrisis();
    if (stage === "boss") renderBoss();
    if (stage === "exam") renderExam();
  }

  // Wire global UI events
  bnavBtns.forEach(b => b.addEventListener("click", () => { playSfx("tap"); switchMainTab(b.dataset.maintab); }));
  document.getElementById("heroPlayBtn").addEventListener("click", () => { playSfx("tap"); openEpisode(state.epIdx, false); });
  document.getElementById("quickBlindBtn").addEventListener("click", () => { playSfx("tap"); openEpisode(state.epIdx, true); });
  document.getElementById("quickBookBtn").addEventListener("click", () => { playSfx("tap"); switchMainTab("vocab"); });
  document.getElementById("quickBadEndBtn").addEventListener("click", () => { playSfx("tap"); openEpisode(0, false); switchStage("crisis"); });
  document.getElementById("seeAllEpsBtn").addEventListener("click", () => { playSfx("tap"); switchMainTab("episodes"); });
  document.getElementById("profileUnlockBtn").addEventListener("click", () => { playSfx("tap"); openPaywallSheet("全季"); });
  document.getElementById("profileCopyWxBtn").addEventListener("click", () => {
    window.COMMERCE?.track("copy_wx", "profile");
    navigator.clipboard?.writeText("blocksxxxx7").catch(() => {});
    playSfx("good");
    showToast("已复制微信号：blocksxxxx7");
  });
  document.getElementById("profileSecretTrigger").addEventListener("click", () => {
    secretTaps += 1;
    if (secretTaps >= 5) {
      secretTaps = 0;
      openFunnelDashboard();
    }
  });

  document.getElementById("backHomeBtn").addEventListener("click", () => { playSfx("tap"); switchMainTab("home"); });
  stageTabs.forEach(t => t.addEventListener("click", () => { playSfx("tap"); switchStage(t.dataset.stage); }));
  studyModeBtn.addEventListener("click", () => { playSfx("tap"); setBlindMode(false); });
  blindModeBtn.addEventListener("click", () => { playSfx("tap"); setBlindMode(true); showToast("盲测已开启：点 ? 翻牌自测"); });
  document.getElementById("goCrisisBtn").addEventListener("click", () => { playSfx("tap"); switchStage("crisis"); });
  soundToggleBtn.addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    soundToggleBtn.textContent = state.soundOn ? "🔊" : "🔇";
    showToast(state.soundOn ? "音效已开启" : "已静音");
  });

  // Boot on Native App Home Dashboard (or deep-link via ?ep=1 / ?ep=ep03)
  window.COMMERCE?.track("home_view");
  const epParam = new URLSearchParams(window.location.search).get("ep");
  if (epParam) {
    const cleaned = epParam.trim().toLowerCase();
    const numIdx = /^\d+$/.test(cleaned) ? Number(cleaned) - 1 : SEASON.findIndex(e => e.id.toLowerCase() === cleaned);
    if (numIdx >= 0 && numIdx < SEASON.length) {
      switchMainTab("home");
      openEpisode(numIdx, false);
    } else {
      switchMainTab("home");
    }
  } else {
    switchMainTab("home");
  }
})();
