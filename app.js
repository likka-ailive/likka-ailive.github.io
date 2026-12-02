(() => {
  const data = window.LIKKA_DATA;
  const STORAGE_THEME = "likkaSiteThemeV2";
  const STORAGE_NOTES = "likkaGuestbookV1";

  const i18n = {
    zh: {
      brandSub: "The Workbench",
      navAbout: "关于我",
      navWork: "作品画廊",
      navInteract: "交互问答",
      heroGreeting: "你好，我是",
      rolePrefix: "当前 /",
      ctaExplore: "进入作品工作台 ↓",
      ctaAsk: "和我的 AI 助手聊聊",
      tocLabel: "CATALOGUE · 作品索引",
      skillsLabel: "CORE STACK · 工具与技能",
      showcaseTitle: "原创视频、AI 攻略与可玩工程",
      showcaseLead: "每张 16:9 缩略图均可点击查看详情；带 ↗ 标记的作品支持一键直达 X 原视频或在线试玩。",
      searchPlaceholder: "搜索视频、项目或关键词...",
      filterAll: "全部",
      filterVideo: "X 原创视频",
      filterPlaybook: "AI 攻略",
      filterDemo: "可玩网页与工程",
      filterInterest: "摄影与历史",
      resetFilter: "重置筛选",
      assistantEyebrow: "NO-API INTERACTIVE ASSISTANT",
      assistantTitle: "关于 Likka 的交互问答",
      assistantDesc: "无需付费 API，点击下方问题或输入关键词（如：视频、可玩、学校、摄影、历史），即可流式回复。",
      chatPlaceholder: "输入想问的问题，例如：你拍过哪些 AI 视频？",
      sendBtn: "发送",
      contactEyebrow: "GUESTBOOK & CONTACT",
      contactTitle: "留言与联系（带输入校验）",
      contactDesc: "欢迎交流 AI 视频工作流、摄影或课程项目。表单包含完整的前端输入校验（空值、邮箱格式与字数检查）。",
      labelName: "你的称呼",
      labelEmail: "你的邮箱（Gmail 等）",
      labelMsg: "留言内容",
      namePlaceholder: "例如：Alex",
      msgPlaceholder: "想聊点什么？（至少 5 个字）",
      submitMsg: "提交留言",
      recentNotes: "本机已保存留言（localStorage）",
      footerNote: "AIE1101 Final Project · Open-license photography (Unsplash & Wikimedia CC)",
      emptyTitle: "没有找到匹配的作品",
      emptyDesc: "换个关键词试试，或者点击下方按钮重置筛选条件。",
      countUnit: "件作品",
      watchX: "X 原帖 ↗",
      playDemo: "试玩 ↗",
      openXBtn: "前往 X 查看原视频 / 原帖 ↗",
      openDemoBtn: "在新标签页直接试玩 ↗",
      openLocal: "工作区代码路径",
      chatWelcome: "你好！我是 Likka 的工作台助手。你可以点选上方问题，或输入“视频 / 可玩 / 摄影 / 历史 / CUHKSZ”了解我的真实作品与经历。",
      chatEmptyErr: "请先输入问题或关键词，再点击发送。",
      chatFallback: "这个问题很有意思！目前我最了解 Likka 的 X 原创 AI 视频（如 Gemini 4 概念宣传片、97s 新闻复盘）、可玩网页（Midterm Bird、狗狗公园），以及摄影与历史兴趣。试试问我“你拍过哪些 AI 视频”！",
      errName: "请输入你的称呼（至少 1 个字符）。",
      errEmail: "请输入有效的邮箱地址（例如 name@gmail.com）。",
      errMsg: "留言内容太短啦，请至少输入 5 个字符。",
      msgSaved: "留言已保存！谢谢你的反馈（已存入浏览器本地存储）。"
    },
    en: {
      brandSub: "The Workbench",
      navAbout: "About",
      navWork: "Gallery",
      navInteract: "Ask & Contact",
      heroGreeting: "Hi, I'm",
      rolePrefix: "NOW /",
      ctaExplore: "Enter Workbench ↓",
      ctaAsk: "Ask My Assistant",
      tocLabel: "CATALOGUE · INDEX",
      skillsLabel: "CORE STACK · TOOLS",
      showcaseTitle: "Original Films, Playbooks & Playable Builds",
      showcaseLead: "Click any 16:9 thumbnail for full details, or click ↗ to jump straight to X videos and live playable demos.",
      searchPlaceholder: "Search films, demos, or tags...",
      filterAll: "All",
      filterVideo: "Original Films",
      filterPlaybook: "AI Playbooks",
      filterDemo: "Playable Demos",
      filterInterest: "Photo & History",
      resetFilter: "Reset Filters",
      assistantEyebrow: "NO-API INTERACTIVE ASSISTANT",
      assistantTitle: "Ask Likka (Interactive Q&A)",
      assistantDesc: "No paid API needed. Click a prompt below or type keywords (e.g. films, playable, CUHKSZ, photography, history).",
      chatPlaceholder: "Ask something, e.g. What AI films have you made?",
      sendBtn: "Send",
      contactEyebrow: "GUESTBOOK & CONTACT",
      contactTitle: "Guestbook & Contact (Validated)",
      contactDesc: "Say hi about AI filmmaking, photography, or builds. Includes client-side validation for empty/invalid entries.",
      labelName: "Your Name",
      labelEmail: "Your Email (Gmail, etc.)",
      labelMsg: "Message",
      namePlaceholder: "e.g. Alex",
      msgPlaceholder: "What would you like to chat about? (min 5 chars)",
      submitMsg: "Send Message",
      recentNotes: "Saved Messages (localStorage)",
      footerNote: "AIE1101 Final Project · Open-license photography (Unsplash & Wikimedia CC)",
      emptyTitle: "No matching works found",
      emptyDesc: "Try another keyword or reset the category filters below.",
      countUnit: "works",
      watchX: "Watch on X ↗",
      playDemo: "Play ↗",
      openXBtn: "Watch / Read on X ↗",
      openDemoBtn: "Launch Playable Demo ↗",
      openLocal: "Workspace path",
      chatWelcome: "Hi! I'm Likka's workbench assistant. Pick a question above or ask about films, playable demos, photography, history, or CUHKSZ.",
      chatEmptyErr: "Please enter a question or keyword before sending.",
      chatFallback: "Great question! I know best about Likka's original AI films on X (Gemini 4 Promo, 97s Broadcast Recap, 1942 Midway), playable web demos (Midterm Bird, Virtual Dog Park), and photography/history interests.",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email address (e.g. name@gmail.com).",
      errMsg: "Message is too short—please enter at least 5 characters.",
      msgSaved: "Message saved locally! Thanks for reaching out."
    }
  };

  let lang = "zh";
  let activeFilter = "all";
  let searchQuery = "";
  let roleIndex = 0;
  let activeStreamCleanup = null;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const roles = {
    zh: ["AIGC 短片创作者", "前沿模型实测玩家", "Agent 工作流实践者", "摄影与历史爱好者"],
    en: ["AIGC Film Creator", "Frontier LLM Tester", "Agent Workflow Builder", "Photography & History Enthusiast"]
  };

  const el = {
    cursorGlow: document.getElementById("cursorGlow"),
    szClock: document.getElementById("szClock"),
    langToggle: document.getElementById("langToggle"),
    themeToggle: document.getElementById("themeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    heroSchool: document.getElementById("heroSchool"),
    roleRotator: document.getElementById("roleRotator"),
    heroTagline: document.getElementById("heroTagline"),
    heroBio: document.getElementById("heroBio"),
    gmailDisplay: document.getElementById("gmailDisplay"),
    tocList: document.getElementById("tocList"),
    skillsList: document.getElementById("skillsList"),
    stationEyebrow: document.getElementById("stationEyebrow"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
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
    contactFeedback: document.getElementById("contactFeedback"),
    savedNotesWrap: document.getElementById("savedNotesWrap"),
    savedNotesList: document.getElementById("savedNotesList"),
    detailModal: document.getElementById("detailModal"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    modalThumb: document.getElementById("modalThumb"),
    modalBadge: document.getElementById("modalBadge"),
    modalTitle: document.getElementById("modalTitle"),
    modalDetails: document.getElementById("modalDetails"),
    modalTags: document.getElementById("modalTags"),
    modalActions: document.getElementById("modalActions")
  };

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
    el.themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    localStorage.setItem(STORAGE_THEME, theme);
  }

  function countByCategory(catId) {
    if (catId === "all") return data.items.length;
    return data.items.filter((i) => i.category === catId).length;
  }

  function renderTocAndRuler() {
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

    el.workbenchRuler.innerHTML = data.categories
      .map(
        (cat) => `
        <button type="button" class="ruler-tick mono ${activeFilter === cat.id ? "active" : ""}" data-ruler-filter="${cat.id}">
          <span>${cat.num}</span>
          <span class="ruler-label">${cat.label[lang]}</span>
        </button>`
      )
      .join("");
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
      .map(
        (q) => `<button type="button" class="preset-btn" data-qa="${q.id}">${q.label[lang]}</button>`
      )
      .join("");

    renderTocAndRuler();
  }

  function setCategory(catId) {
    activeFilter = catId;
    el.filterBtns.forEach((b) => b.classList.toggle("active", b.getAttribute("data-filter") === catId));
    renderTocAndRuler();
    renderItems();
  }

  function renderItems() {
    const t = i18n[lang];
    const query = searchQuery.trim().toLowerCase();
    const activeCat = data.categories.find((c) => c.id === activeFilter) || data.categories[0];

    const filtered = data.items.filter((item) => {
      const matchesCategory = activeFilter === "all" || item.category === activeFilter;
      if (!matchesCategory) return false;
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
    });

    el.stationEyebrow.textContent = `INDEX ${activeCat.num} / ${String(data.items.length).padStart(2, "0")} —— ${activeCat.label[lang].toUpperCase()}`;
    el.resultCount.textContent = `${filtered.length} ${t.countUnit}`;

    if (filtered.length === 0) {
      el.showcaseGrid.innerHTML = "";
      el.emptyTitle.textContent = t.emptyTitle;
      el.emptyDesc.textContent = t.emptyDesc;
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;
    el.showcaseGrid.innerHTML = filtered
      .map((item, idx) => {
        const directLabel = item.linkType === "demo" ? t.playDemo : t.watchX;
        const directLinkHtml = item.link
          ? `<a class="thumb-direct-link mono" href="${item.link}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${directLabel}</a>`
          : "";
        const cornerHtml = item.cornerTag
          ? `<span class="thumb-corner-badge mono">${item.cornerTag[lang]}</span>`
          : "";

        return `
          <article class="thumb-card" style="animation-delay: ${Math.min(idx, 8) * 40}ms">
            <div class="thumb-media-wrap" data-item-id="${item.id}" role="button" tabindex="0" aria-label="${escapeHtml(item.title[lang])}">
              <img class="thumb-img" src="${item.thumb}" alt="${escapeHtml(item.title[lang])}" loading="lazy" />
              <div class="thumb-vignette"></div>
              ${directLinkHtml}
              ${cornerHtml}
            </div>
            <button type="button" class="thumb-caption" data-item-id="${item.id}">
              <div class="thumb-row">
                <h3 class="thumb-title">${item.title[lang]}</h3>
                <span class="thumb-metric mono">${item.metric}</span>
              </div>
              <p class="thumb-sub">${item.subtitle[lang]}</p>
            </button>
          </article>`;
      })
      .join("");
  }

  function openModal(itemId) {
    const item = data.items.find((x) => x.id === itemId);
    if (!item) return;
    const t = i18n[lang];

    el.modalThumb.src = item.thumb;
    el.modalThumb.alt = item.title[lang];
    el.modalBadge.textContent = `${item.subtitle[lang]} · ${item.metric} · ${item.year}`;
    el.modalTitle.textContent = item.title[lang];
    el.modalDetails.textContent = item.details[lang];
    el.modalTags.innerHTML = item.tags.map((tag) => `<span class="tag-chip mono">${tag}</span>`).join("");

    let actionsHtml = "";
    if (item.link) {
      const btnText = item.linkType === "demo" ? t.openDemoBtn : t.openXBtn;
      actionsHtml += `<a class="btn-primary" href="${item.link}" target="_blank" rel="noopener noreferrer">${btnText}</a>`;
    }
    if (item.demoLink) {
      actionsHtml += `<a class="btn-ghost" href="${item.demoLink}" target="_blank" rel="noopener noreferrer">${t.openDemoBtn}</a>`;
    }
    if (item.path) {
      actionsHtml += `<span class="tag-chip mono">${t.openLocal}: ${item.path}</span>`;
    }
    el.modalActions.innerHTML = actionsHtml;
    el.detailModal.hidden = false;
  }

  function closeModal() {
    el.detailModal.hidden = true;
  }

  function appendChat(role, text, isWelcome = false) {
    const msg = document.createElement("div");
    msg.className = `chat-msg ${role}`;
    if (isWelcome) msg.setAttribute("data-welcome", "true");
    msg.textContent = text;
    el.chatLog.appendChild(msg);
    el.chatLog.scrollTop = el.chatLog.scrollHeight;
    return msg;
  }

  function streamBotReply(fullText) {
    if (activeStreamCleanup) {
      activeStreamCleanup();
      activeStreamCleanup = null;
    }

    if (prefersReducedMotion.matches) {
      appendChat("bot", fullText);
      return;
    }

    const msg = document.createElement("div");
    msg.className = "chat-msg bot";
    msg.innerHTML = '<span class="thinking-dots" aria-label="Thinking"><span></span><span></span><span></span></span>';
    el.chatLog.appendChild(msg);
    el.chatLog.scrollTop = el.chatLog.scrollHeight;

    let timerId = null;
    let intervalId = null;

    const finishImmediately = () => {
      if (timerId) clearTimeout(timerId);
      if (intervalId) clearInterval(intervalId);
      msg.textContent = fullText;
      el.chatLog.scrollTop = el.chatLog.scrollHeight;
    };

    activeStreamCleanup = finishImmediately;

    timerId = setTimeout(() => {
      let i = 0;
      const textNode = document.createTextNode("");
      const caret = document.createElement("span");
      caret.className = "typing-caret";
      caret.setAttribute("aria-hidden", "true");
      msg.textContent = "";
      msg.appendChild(textNode);
      msg.appendChild(caret);

      intervalId = setInterval(() => {
        i = Math.min(i + 2, fullText.length);
        textNode.nodeValue = fullText.slice(0, i);
        el.chatLog.scrollTop = el.chatLog.scrollHeight;
        if (i >= fullText.length) {
          clearInterval(intervalId);
          caret.remove();
          if (activeStreamCleanup === finishImmediately) activeStreamCleanup = null;
        }
      }, 18);
    }, 240);
  }

  function matchAnswer(questionText) {
    const q = questionText.toLowerCase();
    if (/video|film|promo|gemini|neon|midway|claude|视频|短片|宣传片|动画/.test(q)) {
      return data.qaPresets.find((x) => x.id === "videos").answer[lang];
    }
    if (/play|demo|game|bird|dog|html|3d|three|coaster|可玩|游戏|试玩|网页|过山车/.test(q)) {
      return data.qaPresets.find((x) => x.id === "demos").answer[lang];
    }
    if (/photo|history|hobby|interest|摄影|历史|兴趣|爱好/.test(q)) {
      return data.qaPresets.find((x) => x.id === "hobbies").answer[lang];
    }
    if (/who|name|likka|cuhksz|school|学校|你是谁|简介|介绍/.test(q)) {
      return data.qaPresets.find((x) => x.id === "who").answer[lang];
    }
    if (/contact|email|gmail|x|twitter|联系|邮箱/.test(q)) {
      return lang === "zh"
        ? "你可以通过 X (@likka_ailive) 联系我，或者使用右侧的留言表单。"
        : "You can reach me on X (@likka_ailive) or use the guestbook form on the right.";
    }
    return i18n[lang].chatFallback;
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

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Event listeners
  document.addEventListener("pointermove", (e) => {
    el.cursorGlow.style.opacity = "1";
    el.cursorGlow.style.left = `${e.clientX}px`;
    el.cursorGlow.style.top = `${e.clientY}px`;

    const card = e.target.closest(".bento-card");
    if (card) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }
  });

  el.themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  el.langToggle.addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    renderStaticText();
    updateRoleRotator(true);
    renderItems();
  });

  el.tocList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-jump-filter]");
    if (!btn) return;
    setCategory(btn.getAttribute("data-jump-filter"));
    document.getElementById("showcase").scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
  });

  el.workbenchRuler.addEventListener("click", (e) => {
    const tick = e.target.closest("[data-ruler-filter]");
    if (!tick) return;
    setCategory(tick.getAttribute("data-ruler-filter"));
  });

  el.filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => setCategory(btn.getAttribute("data-filter")));
  });

  el.searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    el.clearSearchBtn.hidden = searchQuery.length === 0;
    renderItems();
  });

  el.clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    renderItems();
  });

  el.resetFilterBtn.addEventListener("click", () => {
    searchQuery = "";
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    setCategory("all");
  });

  el.showcaseGrid.addEventListener("click", (e) => {
    if (e.target.closest(".thumb-direct-link")) return;
    const trigger = e.target.closest("[data-item-id]");
    if (trigger) openModal(trigger.getAttribute("data-item-id"));
  });

  el.showcaseGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const trigger = e.target.closest(".thumb-media-wrap[data-item-id]");
      if (trigger) {
        e.preventDefault();
        openModal(trigger.getAttribute("data-item-id"));
      }
    }
  });

  el.closeModalBtn.addEventListener("click", closeModal);
  el.detailModal.addEventListener("click", (e) => {
    if (e.target === el.detailModal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !el.detailModal.hidden) closeModal();
  });

  el.presetChips.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qa]");
    if (!btn) return;
    const preset = data.qaPresets.find((x) => x.id === btn.getAttribute("data-qa"));
    if (!preset) return;
    el.chatFeedback.textContent = "";
    appendChat("user", preset.label[lang]);
    streamBotReply(preset.answer[lang]);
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
    streamBotReply(matchAnswer(q));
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

    el.contactFeedback.className = "field-feedback success";
    el.contactFeedback.textContent = t.msgSaved;
    el.contactForm.reset();
    loadNotes();
  });

  // Init (Default: OPUSCAR Warm Darkroom)
  const savedTheme = localStorage.getItem(STORAGE_THEME) || "dark";
  applyTheme(savedTheme);
  updateClock();
  setInterval(updateClock, 30000);
  renderStaticText();
  updateRoleRotator(false);
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles[lang].length;
    updateRoleRotator(true);
  }, 3200);
  renderItems();
  initScrollReveal();
  appendChat("bot", i18n[lang].chatWelcome, true);
  loadNotes();
})();
