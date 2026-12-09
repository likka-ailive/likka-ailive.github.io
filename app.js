(() => {
  const data = window.LIKKA_DATA;
  const STORAGE_THEME = "likkaSiteThemeV2";
  const STORAGE_NOTES = "likkaGuestbookV1";
  const STORAGE_GH_CACHE = "likkaGhProfileCacheV1";

  const i18n = {
    zh: {
      brandSub: "Workbench",
      navAbout: "关于我",
      navWork: "作品画廊",
      navInteract: "交互问答",
      heroGreeting: "你好，我是",
      rolePrefix: "当前 /",
      ctaLaunch3d: "直接运行 3D 过山车",
      ctaExplore: "浏览 17 件作品",
      deckLabel: "3D / LIVE STAGE DECK",
      shuffleBtn: "换一张",
      deckPlayBtn: "站内直玩",
      tocLabel: "CATALOGUE · 作品索引",
      workflowTitle: "实时创作工作流与技能栈",
      workflowDesc: "灵感、AI 模型与纯前端 / 3D 原型如何实时流转成 17 件公开作品。",
      showcaseTitle: "原创视频、3D 体验与可玩工程",
      showcaseLead: "点击任意 16:9 作品卡片，直接在站内剧场运行 3D / WebGL 体验或查看详情；点击右上角 ↗ 可新标签打开。",
      searchPlaceholder: "搜索 3D、视频、项目或关键词...",
      filterAll: "全部",
      filterVideo: "X 原创视频",
      filterPlaybook: "AI 攻略",
      filterDemo: "可玩网页与 3D",
      filterInterest: "摄影与历史",
      resetFilter: "重置筛选",
      assistantTitle: "关于 Likka 的交互问答",
      assistantDesc: "无需付费 API，点击下方问题或输入关键词（如：3D、视频、可玩、学校、摄影），体验思考链路折叠与流式回复。",
      chatPlaceholder: "输入想问的问题，例如：有哪些能直接玩的？",
      sendBtn: "发送",
      contactTitle: "留言与联系（带输入校验）",
      contactDesc: "欢迎交流 AI 视频、Three.js 3D 或摄影。表单包含空值、邮箱格式与字数校验，提交按钮带形变确认动效。",
      labelName: "你的称呼",
      labelEmail: "你的邮箱（Gmail 等）",
      labelMsg: "留言内容",
      namePlaceholder: "例如：Alex",
      msgPlaceholder: "想聊点什么？（至少 5 个字）",
      submitMsg: "提交留言",
      savedLabel: "已保存",
      recentNotes: "本机已保存留言（localStorage）",
      footerNote: "AIE1101 Final Project · Built with WebGL2, Spatial Continuity & Open-License Photography",
      emptyTitle: "没有找到匹配的作品",
      emptyDesc: "换个关键词试试，或者点击下方按钮重置筛选条件。",
      countUnit: "件作品",
      watchX: "X 原帖",
      playDemo: "试玩",
      runLiveBtn: "站内直接运行",
      showCoverBtn: "返回封面预览",
      openXBtn: "前往 X 查看原视频 / 原帖",
      openDemoBtn: "在新标签页全屏打开",
      openLocal: "工作区代码路径",
      ghFallback: "GitHub · @likka-ailive · Live",
      ghReposSuffix: "个公开仓库 · 在线",
      chatWelcome: "你好！我是 Likka 的工作台助手。点击上方问题或输入“3D / 视频 / 可玩 / 摄影 / 历史”，我会先展示推理路径再为你流式作答。",
      chatEmptyErr: "请先输入问题或关键词，再点击发送。",
      chatFallback: "这个问题很有意思！目前我最了解 Likka 的 Three.js 3D 过山车、X 原创 AI 视频、5 个内置 HTML 可玩工程，以及摄影与历史兴趣。试试问“有哪些能直接玩的？”",
      errName: "请输入你的称呼（至少 1 个字符）。",
      errEmail: "请输入有效的邮箱地址（例如 name@gmail.com）。",
      errMsg: "留言内容太短啦，请至少输入 5 个字符。",
      msgSaved: "留言已保存！谢谢你的反馈（已存入浏览器本地存储）。"
    },
    en: {
      brandSub: "Workbench",
      navAbout: "About",
      navWork: "Gallery",
      navInteract: "Ask & Contact",
      heroGreeting: "Hi, I'm",
      rolePrefix: "NOW /",
      ctaLaunch3d: "Launch 3D Coaster",
      ctaExplore: "Explore 17 Works",
      deckLabel: "3D / LIVE STAGE DECK",
      shuffleBtn: "Shuffle",
      deckPlayBtn: "Run Live",
      tocLabel: "CATALOGUE · INDEX",
      workflowTitle: "Living Creative Workflow & Stack",
      workflowDesc: "How curiosity, AI agents, and WebGL/3D prototypes flow into 17 shipped works.",
      showcaseTitle: "Original Films, 3D Rides & Playable Builds",
      showcaseLead: "Click any 16:9 card to run 3D/WebGL builds directly inside the embedded theater, or click ↗ to open in a new tab.",
      searchPlaceholder: "Search 3D, films, demos, or tags...",
      filterAll: "All",
      filterVideo: "Original Films",
      filterPlaybook: "AI Playbooks",
      filterDemo: "Playable & 3D",
      filterInterest: "Photo & History",
      resetFilter: "Reset Filters",
      assistantTitle: "Ask Likka (Interactive Q&A)",
      assistantDesc: "No paid API needed. Click a prompt or type keywords (e.g. 3D, films, playable, CUHKSZ, photography) to see reasoning trace fold + streaming.",
      chatPlaceholder: "Ask something, e.g. What playable demos exist?",
      sendBtn: "Send",
      contactTitle: "Guestbook & Contact (Validated)",
      contactDesc: "Say hi about AI films, Three.js 3D, or photography. Validates empty/invalid inputs with a morphing confirmation button.",
      labelName: "Your Name",
      labelEmail: "Your Email (Gmail, etc.)",
      labelMsg: "Message",
      namePlaceholder: "e.g. Alex",
      msgPlaceholder: "What would you like to chat about? (min 5 chars)",
      submitMsg: "Send Message",
      savedLabel: "Saved",
      recentNotes: "Saved Messages (localStorage)",
      footerNote: "AIE1101 Final Project · Built with WebGL2, Spatial Continuity & Open-License Photography",
      emptyTitle: "No matching works found",
      emptyDesc: "Try another keyword or reset the category filters below.",
      countUnit: "works",
      watchX: "X Post",
      playDemo: "Play",
      runLiveBtn: "Run Live Here",
      showCoverBtn: "Show Cover",
      openXBtn: "Watch / Read on X",
      openDemoBtn: "Open Fullscreen Tab",
      openLocal: "Workspace path",
      ghFallback: "GitHub · @likka-ailive · Live",
      ghReposSuffix: "public repos · Live",
      chatWelcome: "Hi! I'm Likka's workbench assistant. Pick a prompt above or ask about 3D, films, playable demos, photography, or CUHKSZ.",
      chatEmptyErr: "Please enter a question or keyword before sending.",
      chatFallback: "Great question! I know best about Likka's Silicon Coast 3D rollercoaster, original X films, 6 live HTML/WebGL builds, and photography/history interests.",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email address (e.g. name@gmail.com).",
      errMsg: "Message is too short—please enter at least 5 characters.",
      msgSaved: "Message saved locally! Thanks for reaching out."
    }
  };

  const roles = {
    zh: ["AIGC 短片创作者", "Three.js & WebGL 玩家", "前沿模型实测者", "摄影与历史爱好者"],
    en: ["AIGC Film Creator", "Three.js & WebGL Builder", "Frontier LLM Tester", "Photo & History Enthusiast"]
  };

  let lang = "zh";
  let activeFilter = "all";
  let searchQuery = "";
  let roleIndex = 0;
  let deckOrder = [...(data.featuredDeck || ["silicon-coast", "arctic-christmas", "gemini4-promo", "likka-neon-reveal"])];
  let isShuffling = false;
  let deckHover = false;
  let currentModalItemId = null;
  let isModalLive = false;
  let activeStreamCleanup = null;
  let scrambleTimer = null;
  let ghRepoCount = null;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");

  const el = {
    cursorGlow: document.getElementById("cursorGlow"),
    szClock: document.getElementById("szClock"),
    langToggle: document.getElementById("langToggle"),
    themeToggle: document.getElementById("themeToggle"),
    heroShader: document.getElementById("heroShader"),
    workflowCanvas: document.getElementById("workflowCanvas"),
    heroSchool: document.getElementById("heroSchool"),
    roleRotator: document.getElementById("roleRotator"),
    heroTagline: document.getElementById("heroTagline"),
    heroBio: document.getElementById("heroBio"),
    heroLaunch3d: document.getElementById("heroLaunch3d"),
    heroDeck: document.getElementById("heroDeck"),
    deckShuffleBtn: document.getElementById("deckShuffleBtn"),
    deckPlayBtn: document.getElementById("deckPlayBtn"),
    tocList: document.getElementById("tocList"),
    skillsList: document.getElementById("skillsList"),
    ghLiveText: document.getElementById("ghLiveText"),
    gmailDisplay: document.getElementById("gmailDisplay"),
    stationEyebrow: document.getElementById("stationEyebrow"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    filterBar: document.getElementById("filterBar"),
    filterCapsule: document.getElementById("filterCapsule"),
    filterBtns: document.querySelectorAll(".filter-btn"),
    resultCount: document.getElementById("resultCount"),
    showcaseGrid: document.getElementById("showcaseGrid"),
    workbenchRuler: document.getElementById("workbenchRuler"),
    emptyState: document.getElementById("emptyState"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptyDesc: document.getElementById("emptyDesc"),
    resetFilterBtn: document.getElementById("resetFilterBtn"),
    presetChips: document.getElementById("presetChips"),
    chatLog: document.getElementById("chatLog"),
    chatForm: document.getElementById("chatForm"),
    chatInput: document.getElementById("chatInput"),
    chatFeedback: document.getElementById("chatFeedback"),
    contactForm: document.getElementById("contactForm"),
    contactName: document.getElementById("contactName"),
    contactEmail: document.getElementById("contactEmail"),
    contactMsg: document.getElementById("contactMsg"),
    contactSubmitBtn: document.getElementById("contactSubmitBtn"),
    contactFeedback: document.getElementById("contactFeedback"),
    savedNotesWrap: document.getElementById("savedNotesWrap"),
    savedNotesList: document.getElementById("savedNotesList"),
    detailModal: document.getElementById("detailModal"),
    modalPanel: document.getElementById("modalPanel"),
    modalThumb: document.getElementById("modalThumb"),
    modalStageFrame: document.getElementById("modalStageFrame"),
    modalPrevBtn: document.getElementById("modalPrevBtn"),
    modalNextBtn: document.getElementById("modalNextBtn"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    modalBadge: document.getElementById("modalBadge"),
    modalTitle: document.getElementById("modalTitle"),
    modalDetails: document.getElementById("modalDetails"),
    modalTags: document.getElementById("modalTags"),
    modalActions: document.getElementById("modalActions")
  };

  let heroMotionCtrl = { setTheme() {} };
  let workflowMotionCtrl = { refresh() {} };
  const cardNodeMap = new Map();

  const SVG_ARROW = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5"/></svg>';
  const SVG_PLAY = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5l7.5 4.5-7.5 4.5z" fill="currentColor" stroke="none"/></svg>';
  const SVG_IMG = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="3" width="11" height="10" rx="1.5"/><circle cx="6" cy="6.5" r="1"/><path d="M3.5 11.5l3-3 2.5 2 2-1.8 2 2.8"/></svg>';

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") || "dark";
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function updateClock() {
    try {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Shanghai",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date());
      el.szClock.textContent = `SZ ${formatted}`;
    } catch {
      el.szClock.textContent = "Shenzhen";
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    el.themeToggle.setAttribute("aria-checked", theme === "dark" ? "true" : "false");
    localStorage.setItem(STORAGE_THEME, theme);
    heroMotionCtrl.setTheme(theme === "dark");
    workflowMotionCtrl.refresh();
  }

  function countByCategory(catId) {
    if (catId === "all") return data.items.length;
    return data.items.filter((i) => i.category === catId).length;
  }

  function renderToc() {
    const tocCats = data.categories.filter((c) => c.id !== "all");
    el.tocList.innerHTML = tocCats
      .map(
        (cat) => `
        <li>
          <button type="button" class="toc-btn" data-jump-filter="${cat.id}">
            <span class="toc-num mono">${cat.num}</span>
            <span>${cat.label[lang]}</span>
            <span class="toc-dots" aria-hidden="true"></span>
            <span class="toc-count mono">${String(countByCategory(cat.id)).padStart(2, "0")}</span>
          </button>
        </li>`
      )
      .join("");
  }

  function renderVernierRuler() {
    const ticksHtml = Array.from({ length: 41 }, (_, idx) => {
      const isMajor = idx % 10 === 0;
      const catIndex = data.categories.findIndex((c) => c.id === activeFilter);
      const isActive = idx === catIndex * 10;
      return `<span class="v-tick ${isMajor ? "is-major" : ""} ${isActive ? "is-active" : ""}" data-tick="${idx}"></span>`;
    }).join("");

    const labelsHtml = data.categories
      .map(
        (cat) => `
        <button type="button" class="ruler-station-btn mono ${activeFilter === cat.id ? "active" : ""}" data-ruler-filter="${cat.id}">
          ${cat.num} ${cat.label[lang]}
        </button>`
      )
      .join("");

    el.workbenchRuler.innerHTML = `
      <div class="vernier-ticks" id="vernierTicks">${ticksHtml}</div>
      <div class="vernier-labels">${labelsHtml}</div>`;
  }

  function renderHeroDeck() {
    el.heroDeck.innerHTML = deckOrder
      .map((itemId, pos) => {
        const item = data.items.find((x) => x.id === itemId);
        if (!item) return "";
        return `
          <div class="deck-card" data-pos="${pos}" data-deck-id="${item.id}" role="button" tabindex="${pos === 0 ? 0 : -1}" aria-label="${escapeHtml(item.title[lang])}">
            <img src="${item.thumb}" alt="${escapeHtml(item.title[lang])}" />
            <div class="deck-card-overlay">
              <div class="deck-card-meta mono">${item.subtitle[lang]} · ${item.metric}</div>
              <div class="deck-card-title">${item.title[lang]}</div>
            </div>
          </div>`;
      })
      .join("");
  }

  function shuffleDeck() {
    if (isShuffling || deckOrder.length < 2) return;
    const frontCard = el.heroDeck.querySelector('.deck-card[data-pos="0"]');
    if (!frontCard || prefersReducedMotion.matches) {
      deckOrder.push(deckOrder.shift());
      renderHeroDeck();
      return;
    }

    isShuffling = true;
    frontCard.classList.add("is-shuffling");
    setTimeout(() => {
      deckOrder.push(deckOrder.shift());
      renderHeroDeck();
      isShuffling = false;
    }, 460);
  }

  function updateFilterCapsule(animate = true) {
    const activeBtn = el.filterBar.querySelector(".filter-btn.active");
    if (!activeBtn || !el.filterCapsule) return;

    const x = activeBtn.offsetLeft;
    const y = activeBtn.offsetTop;
    const w = activeBtn.offsetWidth;
    const h = activeBtn.offsetHeight;
    if (!w || !h) return;

    el.filterCapsule.style.width = `${w}px`;
    el.filterCapsule.style.height = `${h}px`;

    if (!animate || prefersReducedMotion.matches) {
      el.filterCapsule.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      return;
    }

    el.filterCapsule.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(1.12) scaleY(0.88)`;
    requestAnimationFrame(() => {
      setTimeout(() => {
        el.filterCapsule.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(1) scaleY(1)`;
      }, 110);
    });
  }

  function scrambleText(node, targetText) {
    if (!node) return;
    if (scrambleTimer) clearInterval(scrambleTimer);
    if (prefersReducedMotion.matches) {
      node.textContent = targetText;
      return;
    }
    const glyphs = "0123456789ABCDEF/—";
    let step = 0;
    const total = Math.max(8, Math.min(18, targetText.length));
    scrambleTimer = setInterval(() => {
      step += 1;
      const revealed = Math.floor((step / total) * targetText.length);
      let out = "";
      for (let i = 0; i < targetText.length; i++) {
        if (i < revealed || targetText[i] === " ") {
          out += targetText[i];
        } else {
          out += glyphs[(i + step * 3) % glyphs.length];
        }
      }
      node.textContent = out;
      if (step >= total) {
        clearInterval(scrambleTimer);
        node.textContent = targetText;
      }
    }, 24);
  }

  function buildThumbGridOnce() {
    el.showcaseGrid.innerHTML = "";
    cardNodeMap.clear();

    for (const item of data.items) {
      const card = document.createElement("article");
      card.className = "thumb-card";
      card.setAttribute("data-item-id", item.id);
      card.innerHTML = `
        <div class="thumb-media-wrap" data-item-id="${item.id}" role="button" tabindex="0">
          <img class="thumb-img" src="${item.thumb}" alt="" loading="lazy" />
          <div class="thumb-specular" aria-hidden="true"></div>
          <div class="thumb-vignette" aria-hidden="true"></div>
          ${item.link ? `<a class="thumb-direct-link mono" href="${item.link}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()"></a>` : ""}
          ${item.cornerTag ? `<span class="thumb-corner-badge mono"></span>` : ""}
        </div>
        <button type="button" class="thumb-caption" data-item-id="${item.id}">
          <div class="thumb-row">
            <h3 class="thumb-title"></h3>
            <span class="thumb-metric mono">${item.metric}</span>
          </div>
          <p class="thumb-sub"></p>
        </button>`;

      // Specular 3D Tilt Metal Card (Pattern 3.6)
      const mediaWrap = card.querySelector(".thumb-media-wrap");
      mediaWrap.addEventListener("pointermove", (e) => {
        if (!finePointer.matches || prefersReducedMotion.matches) return;
        const rect = mediaWrap.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = ((0.5 - py) * 14).toFixed(2);
        const ry = ((px - 0.5) * 14).toFixed(2);
        const clampedRx = Math.max(-8, Math.min(8, Number(rx)));
        const clampedRy = Math.max(-8, Math.min(8, Number(ry)));
        mediaWrap.style.transform = `perspective(900px) rotateX(${clampedRx}deg) rotateY(${clampedRy}deg) translateY(-3px)`;
        mediaWrap.style.setProperty("--sx", `${(px * 100).toFixed(1)}%`);
        mediaWrap.style.setProperty("--sy", `${(py * 100).toFixed(1)}%`);
      });
      mediaWrap.addEventListener("pointerleave", () => {
        mediaWrap.style.transform = "";
      });

      cardNodeMap.set(item.id, card);
      el.showcaseGrid.appendChild(card);
    }
  }

  function refreshThumbTexts() {
    const t = i18n[lang];
    for (const item of data.items) {
      const card = cardNodeMap.get(item.id);
      if (!card) continue;
      const wrap = card.querySelector(".thumb-media-wrap");
      const img = card.querySelector(".thumb-img");
      const link = card.querySelector(".thumb-direct-link");
      const badge = card.querySelector(".thumb-corner-badge");
      const title = card.querySelector(".thumb-title");
      const sub = card.querySelector(".thumb-sub");

      wrap.setAttribute("aria-label", item.title[lang]);
      img.alt = item.title[lang];
      if (link) {
        const label = item.linkType === "demo" ? t.playDemo : t.watchX;
        link.innerHTML = `${label} ${SVG_ARROW}`;
      }
      if (badge && item.cornerTag) {
        badge.textContent = item.cornerTag[lang];
      }
      title.textContent = item.title[lang];
      sub.textContent = item.subtitle[lang];
    }
  }

  function itemMatches(item, query) {
    if (activeFilter !== "all" && item.category !== activeFilter) return false;
    if (!query) return true;
    const haystack = [
      item.title[lang],
      item.subtitle[lang],
      item.summary[lang],
      item.details[lang],
      item.metric,
      ...item.tags
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  }

  // Orthogonal FLIP Layout Reorder (Pattern 1.8)
  function applyFilterFlip(useScramble = false) {
    const t = i18n[lang];
    const query = searchQuery.trim().toLowerCase();
    const activeCat = data.categories.find((c) => c.id === activeFilter) || data.categories[0];

    const firstRects = new Map();
    if (!prefersReducedMotion.matches) {
      for (const [id, card] of cardNodeMap.entries()) {
        if (!card.classList.contains("is-hidden")) {
          firstRects.set(id, card.getBoundingClientRect());
        }
      }
    }

    let visibleCount = 0;
    const newlyShown = [];
    for (const item of data.items) {
      const card = cardNodeMap.get(item.id);
      if (!card) continue;
      const shouldShow = itemMatches(item, query);
      const wasHidden = card.classList.contains("is-hidden");
      card.classList.toggle("is-hidden", !shouldShow);
      if (shouldShow) {
        visibleCount += 1;
        if (wasHidden) newlyShown.push(card);
      }
    }

    const headerText = `INDEX ${activeCat.num} / ${String(data.items.length).padStart(2, "0")} —— ${activeCat.label[lang].toUpperCase()}`;
    if (useScramble) {
      scrambleText(el.stationEyebrow, headerText);
    } else {
      el.stationEyebrow.textContent = headerText;
    }
    el.resultCount.textContent = `${visibleCount} ${t.countUnit}`;

    if (visibleCount === 0) {
      el.emptyTitle.textContent = t.emptyTitle;
      el.emptyDesc.textContent = t.emptyDesc;
      el.emptyState.hidden = false;
    } else {
      el.emptyState.hidden = true;
    }

    if (prefersReducedMotion.matches || visibleCount === 0) return;

    for (const [id, card] of cardNodeMap.entries()) {
      if (card.classList.contains("is-hidden")) continue;
      const first = firstRects.get(id);
      if (first) {
        const last = card.getBoundingClientRect();
        const dx = first.left - last.left;
        const dy = first.top - last.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          card.style.transition = "none";
          card.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          requestAnimationFrame(() => {
            card.style.transition = "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)";
            card.style.transform = "translate3d(0, 0, 0)";
          });
        }
      } else if (newlyShown.includes(card)) {
        card.style.transition = "none";
        card.style.opacity = "0";
        card.style.transform = "translate3d(0, 12px, 0) scale(0.985)";
        requestAnimationFrame(() => {
          card.style.transition = "transform 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease";
          card.style.opacity = "1";
          card.style.transform = "translate3d(0, 0, 0) scale(1)";
        });
      }
    }
  }

  function setCategory(catId, animate = true) {
    activeFilter = catId;
    el.filterBtns.forEach((b) => b.classList.toggle("active", b.getAttribute("data-filter") === catId));
    updateFilterCapsule(animate);
    renderVernierRuler();
    applyFilterFlip(animate);
  }

  function updateGithubBadgeText() {
    const t = i18n[lang];
    el.ghLiveText.textContent = ghRepoCount !== null
      ? `GitHub · @likka-ailive · ${ghRepoCount} ${t.ghReposSuffix}`
      : t.ghFallback;
  }

  async function fetchLiveGithubStatus() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(STORAGE_GH_CACHE) || "null");
      if (cached && Date.now() - cached.at < 600000) {
        ghRepoCount = typeof cached.repos === "number" ? cached.repos : null;
        updateGithubBadgeText();
        return;
      }
      const res = await fetch("https://api.github.com/users/likka-ailive", { cache: "no-store" });
      if (!res.ok) throw new Error("GitHub API unavailable");
      const json = await res.json();
      if (typeof json.public_repos === "number") {
        ghRepoCount = json.public_repos;
        sessionStorage.setItem(STORAGE_GH_CACHE, JSON.stringify({ repos: ghRepoCount, at: Date.now() }));
      }
    } catch {
      ghRepoCount = null;
      sessionStorage.setItem(STORAGE_GH_CACHE, JSON.stringify({ repos: null, at: Date.now() }));
    }
    updateGithubBadgeText();
  }

  function renderStaticText() {
    const t = i18n[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    el.langToggle.textContent = lang === "zh" ? "EN" : "中";

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (t[key]) node.textContent = t[key];
    });

    el.searchInput.placeholder = t.searchPlaceholder;
    el.chatInput.placeholder = t.chatPlaceholder;
    el.contactName.placeholder = t.namePlaceholder;
    el.contactMsg.placeholder = t.msgPlaceholder;

    const welcomeBubble = el.chatLog.querySelector('[data-welcome="true"]');
    if (welcomeBubble) welcomeBubble.textContent = t.chatWelcome;

    el.heroSchool.textContent = data.profile.school[lang];
    el.heroTagline.textContent = data.profile.tagline[lang];
    el.heroBio.textContent = data.profile.bio[lang];
    el.gmailDisplay.textContent = data.profile.gmailAddress
      ? `Gmail: ${data.profile.gmailAddress}`
      : data.profile.gmailNote[lang];

    el.skillsList.innerHTML = data.skills
      .map(
        (s) => `
        <li>
          <div class="skill-name">${s.name[lang]}</div>
          <div class="skill-detail mono">${s.detail}</div>
        </li>`
      )
      .join("");

    el.presetChips.innerHTML = data.qaPresets
      .map((q) => `<button type="button" class="preset-btn" data-qa="${q.id}">${q.label[lang]}</button>`)
      .join("");

    renderHeroDeck();
    renderToc();
    renderVernierRuler();
    refreshThumbTexts();
    updateGithubBadgeText();
    workflowMotionCtrl.refresh();
    requestAnimationFrame(() => updateFilterCapsule(false));
  }

  // Embedded 16:9 Live Interactive Cinema Theater
  function getPlayableUrl(item) {
    if (item.linkType === "demo" && item.link) return item.link;
    if (item.demoLink) return item.demoLink;
    return null;
  }

  function startLiveDemo(url) {
    isModalLive = true;
    el.modalPanel.classList.add("is-live");
    el.modalThumb.hidden = true;
    el.modalStageFrame.hidden = false;
    el.modalStageFrame.src = url;
    renderModalActions();
  }

  function stopLiveDemo() {
    isModalLive = false;
    el.modalPanel.classList.remove("is-live");
    el.modalStageFrame.hidden = true;
    if (el.modalStageFrame.getAttribute("src")) {
      el.modalStageFrame.src = "about:blank";
      el.modalStageFrame.removeAttribute("src");
    }
    el.modalThumb.hidden = false;
    renderModalActions();
  }

  function renderModalActions() {
    const item = data.items.find((x) => x.id === currentModalItemId);
    if (!item) return;
    const t = i18n[lang];
    const playableUrl = getPlayableUrl(item);

    let html = "";
    if (playableUrl) {
      if (isModalLive) {
        html += `<button type="button" class="btn-pill btn-surface" id="modalToggleLiveBtn"><span class="btn-label">${t.showCoverBtn}</span><span class="btn-icon-orb">${SVG_IMG}</span></button>`;
      } else {
        html += `<button type="button" class="btn-pill btn-accent" id="modalToggleLiveBtn"><span class="btn-label">${t.runLiveBtn}</span><span class="btn-icon-orb">${SVG_PLAY}</span></button>`;
      }
      html += `<a class="btn-pill btn-surface" href="${playableUrl}" target="_blank" rel="noopener noreferrer"><span class="btn-label">${t.openDemoBtn}</span><span class="btn-icon-orb">${SVG_ARROW}</span></a>`;
    }
    if (item.link && item.linkType !== "demo") {
      html += `<a class="btn-pill ${playableUrl ? "btn-surface" : "btn-accent"}" href="${item.link}" target="_blank" rel="noopener noreferrer"><span class="btn-label">${t.openXBtn}</span><span class="btn-icon-orb">${SVG_ARROW}</span></a>`;
    }
    if (item.path) {
      html += `<span class="tag-chip mono">${t.openLocal}: ${item.path}</span>`;
    }
    el.modalActions.innerHTML = html;

    const liveBtn = document.getElementById("modalToggleLiveBtn");
    if (liveBtn && playableUrl) {
      liveBtn.addEventListener("click", () => {
        if (isModalLive) stopLiveDemo();
        else startLiveDemo(playableUrl);
      });
    }
  }

  function openModal(itemId, options = {}) {
    const item = data.items.find((x) => x.id === itemId);
    if (!item) return;
    currentModalItemId = itemId;
    stopLiveDemo();

    el.modalThumb.src = item.thumb;
    el.modalThumb.alt = item.title[lang];
    el.modalBadge.textContent = `${item.subtitle[lang]} · ${item.metric} · ${item.year}`;
    el.modalTitle.textContent = item.title[lang];
    el.modalDetails.textContent = item.details[lang];
    el.modalTags.innerHTML = item.tags.map((tag) => `<span class="tag-chip mono">${tag}</span>`).join("");

    document.body.classList.add("theater-open");
    el.detailModal.hidden = false;
    renderModalActions();

    const playableUrl = getPlayableUrl(item);
    if (options.autoLive && playableUrl) {
      startLiveDemo(playableUrl);
    }
  }

  function closeModal() {
    stopLiveDemo();
    el.detailModal.hidden = true;
    document.body.classList.remove("theater-open");
    currentModalItemId = null;
  }

  function stepModal(delta) {
    if (!currentModalItemId) return;
    const visibleIds = data.items
      .filter((item) => {
        const card = cardNodeMap.get(item.id);
        return card && !card.classList.contains("is-hidden");
      })
      .map((item) => item.id);
    const pool = visibleIds.length ? visibleIds : data.items.map((x) => x.id);
    const idx = pool.indexOf(currentModalItemId);
    const nextIdx = (idx + delta + pool.length) % pool.length;
    openModal(pool[nextIdx], { autoLive: false });
  }

  // Ask Likka: Thinking Trace Fold + Calm Word Streaming (Pattern 9.2 + 2.5)
  function appendChat(role, text, isWelcome = false) {
    const msg = document.createElement("div");
    msg.className = `chat-msg ${role}`;
    if (isWelcome) msg.setAttribute("data-welcome", "true");
    msg.textContent = text;
    el.chatLog.appendChild(msg);
    el.chatLog.scrollTop = el.chatLog.scrollHeight;
    return msg;
  }

  function resolveAnswer(questionText) {
    const q = questionText.toLowerCase();
    let matchId = null;
    if (/3d|coaster|silicon|arctic|play|demo|game|bird|dog|html|可玩|游戏|试玩|过山车|网页/.test(q)) {
      matchId = "demos";
    } else if (/video|film|promo|gemini|neon|midway|claude|视频|短片|宣传片|动画/.test(q)) {
      matchId = "videos";
    } else if (/photo|history|hobby|interest|摄影|历史|兴趣|爱好/.test(q)) {
      matchId = "hobbies";
    } else if (/who|name|likka|cuhksz|school|学校|你是谁|简介|介绍/.test(q)) {
      matchId = "who";
    } else if (/contact|email|gmail|x|twitter|联系|邮箱/.test(q)) {
      return {
        trace: lang === "zh" ? "检索联系方式 → @likka_ailive & 本地留言板" : "Locating contact channels → @likka_ailive & Guestbook",
        summary: lang === "zh" ? "已匹配 · 联系方式" : "Thought · Contact",
        answer: lang === "zh"
          ? "你可以通过 X (@likka_ailive) 联系我，或者直接使用右侧支持形变确认的留言表单。"
          : "You can reach me on X (@likka_ailive) or use the validated guestbook form on the right."
      };
    }

    if (matchId) {
      const preset = data.qaPresets.find((x) => x.id === matchId);
      return {
        trace: preset.thoughtTrace[lang],
        summary: preset.thoughtSummary[lang],
        answer: preset.answer[lang]
      };
    }

    return {
      trace: data.fallbackTrace[lang],
      summary: data.fallbackSummary[lang],
      answer: i18n[lang].chatFallback
    };
  }

  function streamBotReply(payload) {
    if (activeStreamCleanup) {
      activeStreamCleanup();
      activeStreamCleanup = null;
    }

    const msg = document.createElement("div");
    msg.className = "chat-msg bot";

    if (prefersReducedMotion.matches) {
      msg.innerHTML = `<div class="thinking-trace mono">${escapeHtml(payload.summary)}</div><div>${escapeHtml(payload.answer)}</div>`;
      el.chatLog.appendChild(msg);
      el.chatLog.scrollTop = el.chatLog.scrollHeight;
      return;
    }

    const traceEl = document.createElement("div");
    traceEl.className = "thinking-trace mono is-shimmer";
    traceEl.textContent = payload.trace;

    const bodyEl = document.createElement("div");
    const textNode = document.createTextNode("");
    const dot = document.createElement("span");
    dot.className = "stream-dot";
    dot.setAttribute("aria-hidden", "true");
    bodyEl.appendChild(textNode);

    msg.appendChild(traceEl);
    msg.appendChild(bodyEl);
    el.chatLog.appendChild(msg);
    el.chatLog.scrollTop = el.chatLog.scrollHeight;

    let timerId = null;
    let intervalId = null;
    const tokens = payload.answer.match(/\S+\s*|./g) || [payload.answer];

    const finishImmediately = () => {
      if (timerId) clearTimeout(timerId);
      if (intervalId) clearInterval(intervalId);
      traceEl.classList.remove("is-shimmer");
      traceEl.textContent = payload.summary;
      textNode.nodeValue = payload.answer;
      dot.remove();
      el.chatLog.scrollTop = el.chatLog.scrollHeight;
    };

    activeStreamCleanup = finishImmediately;

    timerId = setTimeout(() => {
      traceEl.classList.remove("is-shimmer");
      traceEl.textContent = payload.summary;
      bodyEl.appendChild(dot);

      let idx = 0;
      intervalId = setInterval(() => {
        idx = Math.min(idx + 2, tokens.length);
        textNode.nodeValue = tokens.slice(0, idx).join("");
        el.chatLog.scrollTop = el.chatLog.scrollHeight;
        if (idx >= tokens.length) {
          clearInterval(intervalId);
          dot.remove();
          if (activeStreamCleanup === finishImmediately) activeStreamCleanup = null;
        }
      }, 28);
    }, 360);
  }

  function updateRoleRotator(animate = false) {
    if (!el.roleRotator) return;
    const list = roles[lang];
    el.roleRotator.textContent = list[roleIndex % list.length];
    if (animate && !prefersReducedMotion.matches) {
      el.roleRotator.classList.remove("is-swapping");
      void el.roleRotator.offsetWidth;
      el.roleRotator.classList.add("is-swapping");
    }
  }

  function initScrollReveal() {
    const sections = document.querySelectorAll(".reveal");
    if (prefersReducedMotion.matches || typeof IntersectionObserver === "undefined") {
      sections.forEach((sec) => sec.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Magnetic Pull Buttons (Pattern 3.3)
  function initMagneticButtons() {
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      const orb = btn.querySelector(".btn-icon-orb");
      btn.addEventListener("pointermove", (e) => {
        if (!finePointer.matches || prefersReducedMotion.matches) return;
        const rect = btn.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width * 0.5);
        const dy = e.clientY - (rect.top + rect.height * 0.5);
        const tx = Math.max(-7, Math.min(7, dx * 0.24));
        const ty = Math.max(-5, Math.min(5, dy * 0.24));
        btn.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        if (orb) orb.style.transform = `translate3d(${tx * 0.4}px, ${ty * 0.4}px, 0) scale(1.06)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
        if (orb) orb.style.transform = "";
      });
    });
  }

  function loadNotes() {
    try {
      const notes = JSON.parse(localStorage.getItem(STORAGE_NOTES) || "[]");
      if (!Array.isArray(notes) || notes.length === 0) {
        el.savedNotesWrap.hidden = true;
        return;
      }
      el.savedNotesWrap.hidden = false;
      el.savedNotesList.innerHTML = notes
        .slice(0, 4)
        .map((n) => `<li><strong>${escapeHtml(n.name)}</strong> (${escapeHtml(n.email)}): ${escapeHtml(n.msg)}</li>`)
        .join("");
    } catch {
      el.savedNotesWrap.hidden = true;
    }
  }

  // Event Listeners
  document.addEventListener("pointermove", (e) => {
    if (!finePointer.matches) return;
    el.cursorGlow.style.opacity = "1";
    el.cursorGlow.style.left = `${e.clientX}px`;
    el.cursorGlow.style.top = `${e.clientY}px`;
  });

  el.themeToggle.addEventListener("click", () => {
    applyTheme(getTheme() === "dark" ? "light" : "dark");
  });

  el.langToggle.addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    renderStaticText();
    updateRoleRotator(true);
    applyFilterFlip(false);
    if (currentModalItemId) {
      openModal(currentModalItemId, { autoLive: isModalLive });
    }
  });

  el.heroLaunch3d.addEventListener("click", () => openModal("silicon-coast", { autoLive: true }));
  el.deckShuffleBtn.addEventListener("click", shuffleDeck);
  el.deckPlayBtn.addEventListener("click", () => {
    const frontId = deckOrder[0];
    if (frontId) openModal(frontId, { autoLive: true });
  });

  el.heroDeck.addEventListener("mouseenter", () => { deckHover = true; });
  el.heroDeck.addEventListener("mouseleave", () => { deckHover = false; });
  el.heroDeck.addEventListener("click", (e) => {
    const card = e.target.closest("[data-deck-id]");
    if (card) shuffleDeck();
  });

  el.tocList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-jump-filter]");
    if (!btn) return;
    setCategory(btn.getAttribute("data-jump-filter"), true);
    document.getElementById("showcase").scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
  });

  el.filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => setCategory(btn.getAttribute("data-filter"), true));
  });

  // Vernier Optical Ruler Gaussian Scrubbing (Pattern 4.1)
  el.workbenchRuler.addEventListener("pointermove", (e) => {
    if (!finePointer.matches || prefersReducedMotion.matches) return;
    const ticks = el.workbenchRuler.querySelectorAll(".v-tick");
    ticks.forEach((tick) => {
      const rect = tick.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width * 0.5);
      const gain = Math.exp(-(dx * dx) / (48 * 48));
      tick.style.transform = `scaleY(${(1 + gain * 1.15).toFixed(2)})`;
    });
  });
  el.workbenchRuler.addEventListener("pointerleave", () => {
    el.workbenchRuler.querySelectorAll(".v-tick").forEach((tick) => {
      tick.style.transform = "";
    });
  });
  el.workbenchRuler.addEventListener("click", (e) => {
    const stationBtn = e.target.closest("[data-ruler-filter]");
    if (stationBtn) {
      setCategory(stationBtn.getAttribute("data-ruler-filter"), true);
      return;
    }
    const ticksWrap = document.getElementById("vernierTicks");
    if (!ticksWrap) return;
    const rect = ticksWrap.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
    const idx = Math.round(ratio * (data.categories.length - 1));
    setCategory(data.categories[idx].id, true);
  });

  el.searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    el.clearSearchBtn.hidden = searchQuery.length === 0;
    applyFilterFlip(false);
  });

  el.clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    applyFilterFlip(false);
  });

  el.resetFilterBtn.addEventListener("click", () => {
    searchQuery = "";
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    setCategory("all", true);
  });

  el.showcaseGrid.addEventListener("click", (e) => {
    if (e.target.closest(".thumb-direct-link")) return;
    const trigger = e.target.closest("[data-item-id]");
    if (trigger) openModal(trigger.getAttribute("data-item-id"), { autoLive: false });
  });

  el.showcaseGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const trigger = e.target.closest(".thumb-media-wrap[data-item-id]");
      if (trigger) {
        e.preventDefault();
        openModal(trigger.getAttribute("data-item-id"), { autoLive: false });
      }
    }
  });

  el.modalPrevBtn.addEventListener("click", () => stepModal(-1));
  el.modalNextBtn.addEventListener("click", () => stepModal(1));
  el.closeModalBtn.addEventListener("click", closeModal);
  el.detailModal.addEventListener("click", (e) => {
    if (e.target === el.detailModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (el.detailModal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") stepModal(-1);
    if (e.key === "ArrowRight") stepModal(1);
  });

  el.presetChips.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qa]");
    if (!btn) return;
    const preset = data.qaPresets.find((x) => x.id === btn.getAttribute("data-qa"));
    if (!preset) return;
    el.chatFeedback.textContent = "";
    appendChat("user", preset.label[lang]);
    streamBotReply({
      trace: preset.thoughtTrace[lang],
      summary: preset.thoughtSummary[lang],
      answer: preset.answer[lang]
    });
  });

  el.chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = el.chatInput.value.trim();
    if (!q) {
      el.chatFeedback.className = "field-feedback error";
      el.chatFeedback.textContent = i18n[lang].chatEmptyErr;
      return;
    }
    el.chatFeedback.textContent = "";
    appendChat("user", q);
    streamBotReply(resolveAnswer(q));
    el.chatInput.value = "";
  });

  el.contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = i18n[lang];
    const name = el.contactName.value.trim();
    const email = el.contactEmail.value.trim();
    const msg = el.contactMsg.value.trim();

    if (!name) {
      el.contactFeedback.className = "field-feedback error";
      el.contactFeedback.textContent = t.errName;
      el.contactName.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      el.contactFeedback.className = "field-feedback error";
      el.contactFeedback.textContent = t.errEmail;
      el.contactEmail.focus();
      return;
    }
    if (msg.length < 5) {
      el.contactFeedback.className = "field-feedback error";
      el.contactFeedback.textContent = t.errMsg;
      el.contactMsg.focus();
      return;
    }

    const notes = JSON.parse(localStorage.getItem(STORAGE_NOTES) || "[]");
    notes.unshift({ name, email, msg, at: new Date().toISOString() });
    localStorage.setItem(STORAGE_NOTES, JSON.stringify(notes.slice(0, 10)));

    el.contactFeedback.textContent = "";
    el.contactSubmitBtn.disabled = true;
    el.contactSubmitBtn.setAttribute("data-state", "loading");

    setTimeout(() => {
      el.contactSubmitBtn.setAttribute("data-state", "success");
      el.contactFeedback.className = "field-feedback success";
      el.contactFeedback.textContent = t.msgSaved;
      el.contactForm.reset();
      loadNotes();

      setTimeout(() => {
        el.contactSubmitBtn.setAttribute("data-state", "idle");
        el.contactSubmitBtn.disabled = false;
      }, 1400);
    }, prefersReducedMotion.matches ? 40 : 420);
  });

  window.addEventListener("resize", () => updateFilterCapsule(false));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => updateFilterCapsule(false));
  }

  // Init
  const savedTheme = localStorage.getItem(STORAGE_THEME) || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  el.themeToggle.setAttribute("aria-checked", savedTheme === "dark" ? "true" : "false");

  if (window.LIKKA_MOTION) {
    heroMotionCtrl = window.LIKKA_MOTION.initHeroShader(el.heroShader, getTheme);
    workflowMotionCtrl = window.LIKKA_MOTION.initWorkflowCanvas(el.workflowCanvas, () => lang, getTheme);
  }

  buildThumbGridOnce();
  updateClock();
  setInterval(updateClock, 30000);
  renderStaticText();
  applyFilterFlip(false);
  updateRoleRotator(false);
  initScrollReveal();
  initMagneticButtons();
  appendChat("bot", i18n[lang].chatWelcome, true);
  loadNotes();
  fetchLiveGithubStatus();

  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles[lang].length;
    updateRoleRotator(true);
  }, 3200);

  setInterval(() => {
    if (!deckHover && !prefersReducedMotion.matches && el.detailModal.hidden) {
      shuffleDeck();
    }
  }, 6200);
})();
