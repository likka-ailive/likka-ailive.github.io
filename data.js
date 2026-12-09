// Structured personal data, X original videos, playable demos, and Q&A for Likka (@likka_ailive)
// Add new works or swap thumbnails in assets/thumbs/ anytime to evolve into a public portfolio.

window.LIKKA_DATA = {
  profile: {
    name: "Likka",
    handle: "@likka_ailive",
    xUrl: "https://x.com/likka_ailive",
    school: {
      zh: "香港中文大学（深圳）· CUHKSZ",
      en: "CUHKSZ · Shenzhen"
    },
    tagline: {
      zh: "AI 工具实操笔记 / AIGC 玩家 · 保持好奇，向世界无限探索",
      en: "Hands-on AI tools, workflows & creations · Stay curious, explore endlessly"
    },
    bio: {
      zh: "专注前沿大模型实测、Agent 工作流与代码驱动的 AIGC 短片创作。把摄影的光影观察、历史的长周期视角和 AI 工具结合起来，做有意思且能跑起来的作品。",
      en: "CUHKSZ student exploring frontier LLMs, Agent workflows, and code-driven AIGC films. Combining photography, history, and hands-on AI tools into playable, watchable builds."
    },
    gmailNote: {
      zh: "Gmail 联系（可在 data.js 填入完整邮箱，或使用下方留言表单）",
      en: "Gmail (set full address in data.js or use the guestbook below)"
    },
    gmailAddress: ""
  },

  featuredDeck: ["silicon-coast", "arctic-christmas", "gemini4-promo", "likka-neon-reveal"],

  skills: [
    { name: { zh: "前沿模型实测", en: "Frontier LLMs" }, detail: "Gemini 4 · Claude · GPT · DeepSeek" },
    { name: { zh: "Agent 与代码视频", en: "Agent & Code Film" }, detail: "Antigravity · OpenMotion · HTML5 Canvas" },
    { name: { zh: "AIGC 创作流", en: "AIGC Pipelines" }, detail: "GrokBot · Omni Video · GPT Image 2.6" },
    { name: { zh: "Web & 3D 原型", en: "Web & 3D Builds" }, detail: "Three.js · WebGL2 · Python · SQLite" }
  ],

  categories: [
    { id: "all", num: "00", label: { zh: "全部索引", en: "All Works" } },
    { id: "video", num: "01", label: { zh: "X 原创视频", en: "Original Films" } },
    { id: "playbook", num: "02", label: { zh: "AI 攻略与创作", en: "Playbooks & AIGC" } },
    { id: "demo", num: "03", label: { zh: "可玩网页与工程", en: "Playable Demos" } },
    { id: "interest", num: "04", label: { zh: "摄影与历史视野", en: "Photo & History" } }
  ],

  items: [
    {
      id: "gemini4-promo",
      category: "video",
      thumb: "assets/thumbs/gemini4-promo.jpg",
      cornerTag: { zh: "代表作", en: "FEATURED" },
      title: { zh: "Gemini 4 概念宣传片", en: "Gemini 4 Concept Promo" },
      subtitle: { zh: "Gemini 4 Neon + OpenMotion", en: "Gemini 4 Neon + OpenMotion" },
      metric: "15.1K · 1:00",
      year: "2026.11",
      summary: {
        zh: "60 秒代码驱动概念大片：星门入场、元素周期表模型矩阵、20 镜 0.6s 圆形匹配剪辑与开源交响混音。",
        en: "60-second code-orchestrated launch film combining a starlight portal, periodic-table model matrix, 20 circular match-cuts, and symphonic audio."
      },
      details: {
        zh: "使用 Gemini 4 Neon + Antigravity + OpenMotion 制作的 60 秒概念宣传片（X 播放 1.5 万+、144 赞），并衍生出融入 NASA/NOAA 实拍与自制 120 BPM 电子原声的重制版。",
        en: "A 60-second concept launch film built with Gemini 4 Neon, Antigravity, and OpenMotion (15.1K+ views, 144 likes on X), later remastered with NASA/NOAA footage and a custom 120 BPM electronic OST."
      },
      tags: ["X Video", "OpenMotion", "Gemini 4"],
      link: "https://x.com/likka_ailive/status/2123978932336881882",
      linkType: "x"
    },
    {
      id: "tv-news-recap",
      category: "video",
      thumb: "assets/thumbs/tv-news-recap.jpg",
      title: { zh: "97 秒电视新闻包装 · AI 58 天复盘", en: "97s Broadcast AI 58-Day Recap" },
      subtitle: { zh: "Antigravity + Opuscar Skill", en: "Antigravity + Opuscar Skill" },
      metric: "5.8K · 1:38",
      year: "2026.11",
      summary: {
        zh: "从信源核查、分镜脚本到 HTML Canvas 广播级动态包装与配音混音，端到端复盘 AI 行业 58 天大事件。",
        en: "Broadcast-style 97s recap of 58 days in AI—automated end-to-end from fact-checking and storyboarding to HTML Canvas graphics and mastering."
      },
      details: {
        zh: "结合 Antigravity + Gemini 4 Neon 与 @lemomo_ai 开源影片 Skill 制作，X 浏览 5,781、收藏 49，完整呈现从 Opus 5.5 到行业关键节点的电视新闻质感包装。",
        en: "Produced with Antigravity, Gemini 4 Neon, and @lemomo_ai's open-source film Skill (5,781 views, 49 bookmarks on X), rendering broadcast-grade newsroom packaging."
      },
      tags: ["X Video", "Broadcast", "Agent Skill"],
      link: "https://x.com/likka_ailive/status/2123282515272331664",
      linkType: "x"
    },
    {
      id: "claude-html-film",
      category: "video",
      thumb: "assets/thumbs/claude-html-film.jpg",
      cornerTag: { zh: "新", en: "NEW" },
      title: { zh: "纯代码 66 秒单文件 HTML 动画", en: "66s Pure-Code Single-HTML Film" },
      subtitle: { zh: "Claude Fable 5.5 · 零外部素材", en: "Claude Fable 5.5 · Zero Assets" },
      metric: "1:02 · HTML",
      year: "2026.11",
      summary: {
        zh: "完全零外部素材：每一帧云海光影、配乐旋律与音效全部由单个自包含 HTML 文件实时代码生成。",
        en: "Zero external media assets—every cloud-sea frame, musical score, and sound effect generated programmatically inside a single HTML file."
      },
      details: {
        zh: "使用 Claude Fable 5.5 与 Python 探索纯代码叙事动画的边界：无需视频剪辑软件，单靠单个 HTML 文件即可渲染完整 66 秒视听短片。",
        en: "An exploration of pure-code storytelling with Claude Fable 5.5 and Python, generating a complete 66-second animated short film and soundtrack in one self-contained HTML file."
      },
      tags: ["Single HTML", "Pure Code", "X Video"],
      link: "https://x.com/likka_ailive/status/2125228647879733273",
      linkType: "x"
    },
    {
      id: "neon-trailer",
      category: "video",
      thumb: "assets/thumbs/neon-trailer.jpg",
      cornerTag: { zh: "原帧 + 可玩", en: "LIVE HTML" },
      title: { zh: "13 镜暖色平面 NEON 预告片", en: "13-Cut Warm Graphic NEON Trailer" },
      subtitle: { zh: "HTML5 Canvas + Python 自动化 · 实拍原帧", en: "HTML5 Canvas + Python · Real Frame" },
      metric: "4.2K · 0:15",
      year: "2026.11",
      summary: {
        zh: "15 秒 13 镜硬切平面动效预告（封面为真实渲染关键帧）：132 BPM 踩点变焦、冲击帧与 GPT Image 2.6 角色视觉，支持直接运行 HTML 源码！",
        en: "15s 13-hard-cut kinetic trailer (real rendered frame as cover): 132 BPM beat-synced zooms, impact frames, and live runnable HTML5 Canvas demo."
      },
      details: {
        zh: "以暖调潮流平面设计风格复刻 NEON 预告片（封面取自本项目实拍关键帧 t_1.45.jpg），全程由 HTML5 Canvas + Python 自动渲染出片（X 播放 4,188）。本站已内置完整可运行的 HTML5 Canvas 版本，可直接站内实时播放 24fps 动画！",
        en: "Warm graphic-design trailer remake automated with HTML5 Canvas + Python (4,188 views on X; cover is the real t_1.45.jpg keyframe). Full runnable HTML5 Canvas version is bundled right inside this site!"
      },
      tags: ["HTML5 Canvas", "Real Keyframe", "Playable"],
      link: "https://x.com/likka_ailive/status/2123369398144749590",
      linkType: "x",
      demoLink: "demos/likka-peach-pop-turbo/index.html"
    },
    {
      id: "midway-1942",
      category: "video",
      thumb: "assets/thumbs/midway-1942.jpg",
      title: { zh: "1942 中途岛海战 · AI 历史短片", en: "1942 Battle of Midway · AI Film" },
      subtitle: { zh: "历史爱好 × GrokBot 自动化流水线", en: "History × GrokBot Pipeline" },
      metric: "0:27 · History",
      year: "2026.11",
      summary: {
        zh: "把历史热爱与 Agent 自动化结合：通过 GrokBot 流水线自动完成史料调研、剧本、提示词、生成、质检与配乐。",
        en: "Fusing historical interest with automated AIGC: GrokBot handles research, scripting, prompting, video synthesis, clip QA, subtitles, and BGM."
      },
      details: {
        zh: "基于个人历史阅读兴趣打造的自动化历史短片实验（系列还包含《1943 库尔斯克战役》），验证稳定可控、少抽卡的 AI 叙事生成链路。",
        en: "Part of my automated historical short-film series (alongside 1943 Battle of Kursk), testing consistent multi-shot AI storytelling pipelines."
      },
      tags: ["History", "GrokBot", "AIGC Film"],
      link: "https://x.com/likka_ailive/status/2116758514630795501",
      linkType: "x"
    },
    {
      id: "aigc-voxel-short",
      category: "video",
      thumb: "assets/thumbs/aigc-short.jpg",
      title: { zh: "小克？你都做完了那我做什么？", en: "Claude, What Should I Do Now?" },
      subtitle: { zh: "AI 时代程序员体素叙事短片", en: "Stylized 3D AIGC Narrative" },
      metric: "0:57 · Short",
      year: "2026.11",
      summary: {
        zh: "57 秒风格化 3D/体素 AIGC 故事短片，用轻松又带点共鸣的镜头讲述 AI 编程时代开发者的心境变化。",
        en: "A 57-second stylized 3D/voxel AIGC short film reflecting on builders navigating the AI coding era."
      },
      details: {
        zh: "原创 AIGC 叙事短片实验，结合节奏剪辑与情绪配乐，在 X 社区引发不少关于“AI 与人类创造力分工”的讨论。",
        en: "Original Made-with-AI narrative short exploring the evolving collaboration between human intent and autonomous coding agents."
      },
      tags: ["AIGC Short", "Storytelling", "X Video"],
      link: "https://x.com/likka_ailive/status/2119429611478216825",
      linkType: "x"
    },
    {
      id: "google-ai-pro-guide",
      category: "playbook",
      thumb: "assets/thumbs/ai-pro-playbook.jpg",
      cornerTag: { zh: "置顶", en: "PINNED" },
      title: { zh: "Google AI Pro 9 大隐藏玩法全攻略", en: "9 Hidden Workflows in Google AI Pro" },
      subtitle: { zh: "X 爆款长文 · 1.4K 收藏", en: "Pinned X Playbook · 1.4K Saves" },
      metric: "151K+",
      year: "2026.11",
      summary: {
        zh: "把 20 刀/月订阅拆解成算力与全生态生产力工具包：Colab GPU、AI Studio API、Omni 视频与 Antigravity 实测。",
        en: "Deconstructing a $20/mo subscription into $1,000+ of Colab GPU, AI Studio API, Omni Video, and Antigravity workflows."
      },
      details: {
        zh: "发布于 X (@likka_ailive) 的置顶深度实操攻略，累计获得 15.1 万+ 浏览、571 点赞与 1,408 收藏，记录了真实额度测试与保姆级实操步骤。",
        en: "Pinned flagship guide on X (@likka_ailive) with 151K+ views, 571 likes, and 1,408 bookmarks—documenting hands-on quota testing and practical developer workflows."
      },
      tags: ["X Article", "AI Tools", "Playbook"],
      link: "https://x.com/likka_ailive/status/2122208204084158747",
      linkType: "x"
    },
    {
      id: "gpt-sticker-pack",
      category: "playbook",
      thumb: "assets/thumbs/photography.jpg",
      title: { zh: "GPT Image 2.6 动态 GIF 表情包", en: "GPT Image 2.6 Animated Stickers" },
      subtitle: { zh: "AIGC 创意周边 · 小红书发布", en: "AIGC Sticker Pack · Published" },
      metric: "2.1K+",
      year: "2026.11",
      summary: {
        zh: "结合开源 Skill 与 GPT Image 2.6 批量生成风格统一的动态表情包，并完成小红书落地发布。",
        en: "Batch-creating cohesive animated GIF stickers using GPT Image 2.6 and open-source skills, published on Xiaohongshu."
      },
      details: {
        zh: "使用 GPT Image 2.6 搭配 @wangray 开源 Skill (ray-skills) 制作的原创动态 GIF 表情包，在 X 获得 2,100+ 浏览并上线社交平台。",
        en: "Original animated GIF sticker pack produced with GPT Image 2.6 and ray-skills (2,100+ views on X)."
      },
      tags: ["GPT Image", "GIF", "AIGC"],
      link: "https://x.com/likka_ailive/status/2118998713117147286",
      linkType: "x"
    },
    {
      id: "silicon-coast",
      category: "demo",
      thumb: "assets/thumbs/silicon-coast.jpg",
      cornerTag: { zh: "Three.js · 3D", en: "LIVE 3D" },
      title: { zh: "Silicon Coast // 4 Years · 3D 过山车", en: "Silicon Coast // 4 Years (3D Coaster)" },
      subtitle: { zh: "Three.js + Codex · 第一人称交互 3D", en: "Three.js + Codex · Interactive 3D Ride" },
      metric: "PLAY ↗",
      year: "2026.12",
      summary: {
        zh: "为纪念 ChatGPT 四周年（2022—2026）打造的 Three.js 第一人称 3D 过山车：贯穿五幕行业名场面、360° 垂直回环、电子合成器配乐与海湾烟花终章。",
        en: "First-person Three.js 3D rollercoaster celebrating 4 years of ChatGPT (2022–2026): 5 story acts, a 360° vertical loop, custom synthwave OST, and a bay fireworks finale."
      },
      details: {
        zh: "使用 Three.js + Vite + Codex 打造的 48 秒互动 3D 网页作品，已完整内置于 demos/silicon-coast/。涵盖从黄昏金门大桥起步、Azure 垂直回环、GPT-4o 声波球体、熔融 GPU 机柜峡谷到撞碎配额关卡的烟花展望台，支持进度条拖拽、配乐与镜头震动开关。",
        en: "A 48-second interactive Three.js experience built with Codex and bundled in demos/silicon-coast/. Ride from Golden Gate twilight through the 360° Azure loop, GPT-4o voice orb, molten GPU canyon, and holographic limit barriers to the fireworks overlook—with timeline scrubbing, soundtrack, and camera-shake toggles."
      },
      tags: ["Three.js", "3D", "Codex"],
      link: "demos/silicon-coast/index.html",
      linkType: "demo"
    },
    {
      id: "arctic-christmas",
      category: "demo",
      thumb: "assets/thumbs/arctic-christmas.png",
      cornerTag: { zh: "Codex · 可玩", en: "LIVE WEBGL" },
      title: { zh: "北极 · 圣诞前夜（单文件 HTML 场景）", en: "Arctic Christmas Eve (Single-HTML)" },
      subtitle: { zh: "WebGL 像素村庄 + 交互配乐 ♪", en: "Self-Contained WebGL Scene + Audio ♪" },
      metric: "PLAY ↗",
      year: "2026.11",
      summary: {
        zh: "1.4MB 单文件自包含互动像素场景：月光下的北极村庄、精灵工坊、圣诞树与驯鹿雪橇，支持右下角开启沉浸配乐。",
        en: "1.4MB self-contained WebGL pixel-art village under moonlight—elf workshop, lit Christmas tree, reindeer sleigh, and interactive sound toggle."
      },
      details: {
        zh: "来自本地 Codex 工作区的单文件 HTML 作品，已完整内置于 demos/arctic-christmas/。零外部图片或音频依赖，点击即可在站内实时渲染月光北极雪夜与音乐。",
        en: "Single-file HTML creation from my local Codex workspace, bundled in demos/arctic-christmas/. Renders a live moonlit Arctic pixel village with built-in audio toggle."
      },
      tags: ["Single HTML", "WebGL", "Codex"],
      link: "demos/arctic-christmas/index.html",
      linkType: "demo"
    },
    {
      id: "likka-neon-reveal",
      category: "demo",
      thumb: "assets/thumbs/likka-neon-reveal.jpg",
      cornerTag: { zh: "纯 JS · 可玩", en: "PURE JS" },
      title: { zh: "LIKKA // NEON 纯代码角色动效", en: "LIKKA // NEON Pure-JS Animation" },
      subtitle: { zh: "41KB 零素材 24fps 13 镜动画", en: "41KB Zero-Asset 24fps 13-Cut Film" },
      metric: "PLAY ↗",
      year: "2026.11",
      summary: {
        zh: "封面为真实运行帧：仅靠 41KB 纯 JavaScript + HTML5 Canvas 实时绘制 13 镜角色出场与 Overdrive 霓虹残影。",
        en: "Cover is a real rendered frame: 41KB pure JS + HTML5 Canvas animating 13 cuts of character reveal and overdrive neon streaks in real time."
      },
      details: {
        zh: "来自本地 Codex 视频移植实验，已完整内置于 demos/likka-neon-reveal/。不加载任何外部图片或视频，点击即可在站内剧场以 24fps 循环播放完整纯代码动效。",
        en: "From my local Codex motion-code experiments, bundled in demos/likka-neon-reveal/. Zero external images—runs a live 24fps 13-cut animation purely in JavaScript."
      },
      tags: ["Pure JS", "HTML5 Canvas", "Codex"],
      link: "demos/likka-neon-reveal/index.html",
      linkType: "demo"
    },
    {
      id: "midterm-bird",
      category: "demo",
      thumb: "assets/thumbs/midterm-bird.png",
      cornerTag: { zh: "可玩", en: "PLAY" },
      title: { zh: "Midterm Bird · 期末冲刺小游戏", en: "Midterm Bird — HTML5 Game" },
      subtitle: { zh: "AIE1101 期中作品 · 点击直玩", en: "AIE1101 Midterm · Play Live" },
      metric: "PLAY ↗",
      year: "2026.10",
      summary: {
        zh: "纯原生 HTML5 Canvas 制作的校园风 Flappy Bird：包含 Exam 困难模式、昼夜循环、移动管道与角色皮肤解锁。",
        en: "Campus-themed HTML5 Canvas Flappy Bird featuring Exam Mode, day/night cycles, moving pipes, and unlockable skins."
      },
      details: {
        zh: "已完整内置于本站 demos/midterm-bird/，点击即可在站内剧场试玩：按空格或点击屏幕起飞，2 分解锁自定义皮肤，每 10 分切换昼夜，15 分后开启上下移动管道挑战。",
        en: "Bundled directly inside demos/midterm-bird/ so visitors can play immediately: Space/tap to flap, unlock custom skin at score 2, day/night switch every 10 points, and moving pipes past 15."
      },
      tags: ["Playable", "HTML5 Canvas", "AIE1101"],
      link: "demos/midterm-bird/index.html",
      linkType: "demo"
    },
    {
      id: "virtual-dog-park",
      category: "demo",
      thumb: "assets/thumbs/virtual-dog-park.svg",
      cornerTag: { zh: "可玩", en: "PLAY" },
      title: { zh: "Virtual Dog Park · 虚拟狗狗公园", en: "Virtual Dog Park — Web App" },
      subtitle: { zh: "AIE1101 前端实验 · 点击直玩", en: "AIE1101 Web Lab · Play Live" },
      metric: "PLAY ↗",
      year: "2026.11",
      summary: {
        zh: "纯前端交互小站：犬种百科、领养命名、喂食/玩耍三阶段成长系统与浏览器本地存档。",
        en: "Pure web app with breed encyclopedia, dog adoption, 3-stage growth mechanics, and localStorage save state."
      },
      details: {
        zh: "已完整内置于本站 demos/virtual-dog-park/，点击即可在站内直接体验：浏览比格犬/金毛/贵宾犬资料，领养专属小狗并保存成长进度。",
        en: "Bundled directly inside demos/virtual-dog-park/ for instant play: browse SVG breed illustrations, adopt and name a dog, and grow it from Puppy to Adult."
      },
      tags: ["Playable", "localStorage", "AIE1101"],
      link: "demos/virtual-dog-park/index.html",
      linkType: "demo"
    },
    {
      id: "file-organizer",
      category: "demo",
      thumb: "assets/thumbs/file-organizer.png",
      title: { zh: "SQLite 智能文件分类器", en: "Automated File Organizer" },
      subtitle: { zh: "AIE1101 自动化实验 · Python", en: "AIE1101 Automation · Python" },
      metric: "SQLite",
      year: "2026.11",
      summary: {
        zh: "自动扫描目录并按扩展名归类（文档、图片、数据、代码），将元数据持久化写入本地 SQLite 数据库。",
        en: "Scans directories, classifies files into Documents/Images/Data/Code, and persists metadata to SQLite."
      },
      details: {
        zh: "Week 9 自动化实验项目（封面为真实运行界面截图），使用 Python pathlib 与 sqlite3 建立结构化本地文件索引库。",
        en: "Week 9 automation build (using a real app screenshot as cover) built with Python pathlib and sqlite3."
      },
      tags: ["Python", "SQLite", "Automation"],
      path: "../week9_file_organizer/app.py"
    },
    {
      id: "lab-lockdown",
      category: "demo",
      thumb: "assets/thumbs/lab-lockdown.svg",
      title: { zh: "Lab Lockdown · 实验室夜锁逃脱", en: "Lab Lockdown — Text Puzzle" },
      subtitle: { zh: "Python + Streamlit 状态机解谜", en: "Python + Streamlit Puzzle" },
      metric: "5 Turns",
      year: "2026.10",
      summary: {
        zh: "5 回合文字指令解谜游戏：分离逻辑层与 Streamlit 界面并配备单元测试，开灯、取钥匙逃出深夜实验室。",
        en: "5-turn command puzzle game separating state-machine logic and unit tests from the Streamlit interface."
      },
      details: {
        zh: "在 5 步之内通过自然指令与夜班保安交互完成脱困，覆盖空输入与非法指令容错，并包含 character_logic.py 与 test_logic.py。",
        en: "Players issue natural text commands within 5 turns to unlock the lab, backed by clean state logic and automated tests."
      },
      tags: ["Python", "Streamlit", "Game Logic"],
      path: "../Midterm_Milestone/app.py"
    },
    {
      id: "interest-photography",
      category: "interest",
      thumb: "assets/thumbs/photography.jpg",
      title: { zh: "摄影与光影构图观察", en: "Photography & Light Study" },
      subtitle: { zh: "胶片氛围 · 视觉审美训练", en: "Film Atmosphere · Composition" },
      metric: "Ongoing",
      year: "Life",
      summary: {
        zh: "用镜头观察光影方向、景深与留白，也把真实摄影的构图直觉反哺到 AIGC 短片和网页视觉设计里。",
        en: "Observing natural light, depth, and framing—carrying real photography instincts into AIGC film direction and web design."
      },
      details: {
        zh: "摄影让我习惯先看光影关系再决定画面元素。未来公开版网站会在这里挂上我自己的实拍作品集画廊。",
        en: "Photography trains an eye for light and restraint. In the upcoming public release, this space will host my own photo gallery."
      },
      tags: ["Photography", "Light", "Aesthetic"]
    },
    {
      id: "interest-history",
      category: "interest",
      thumb: "assets/thumbs/midway-1942.jpg",
      title: { zh: "历史阅读与技术演进", en: "History & Tech Evolution" },
      subtitle: { zh: "长周期视角 · 历史 AI 短片", en: "Long-Horizon Lens" },
      metric: "Ongoing",
      year: "Life",
      summary: {
        zh: "从历史长周期里观察工具如何重塑协作方式，并用 AI 历史短片（中途岛、库尔斯克）把文字史料拍成影像。",
        en: "Studying history to see how tools reshape human collaboration—and turning historical archives into AI short films."
      },
      details: {
        zh: "在每天刷屏的 AI 动态里，读历史能让人保持冷静和好奇，分清短期热点与真正的基础设施变迁。",
        en: "Reading history provides calm perspective amid noisy AI news cycles, separating fleeting hype from true platform shifts."
      },
      tags: ["History", "Reading", "Archives"]
    }
  ],

  qaPresets: [
    {
      id: "who",
      label: { zh: "你是谁？", en: "Who is Likka?" },
      thoughtTrace: {
        zh: "检索身份卡片 → CUHKSZ · @likka_ailive · AI & AIGC 实操者",
        en: "Routing intent → Matched profile: CUHKSZ · @likka_ailive"
      },
      thoughtSummary: {
        zh: "已读取 · 个人身份档案",
        en: "Thought · Profile Identity"
      },
      answer: {
        zh: "我是 Likka（@likka_ailive），CUHKSZ 在读学生。平时专注前沿 AI 模型实测、Agent 工作流和代码驱动的 AIGC 短片创作，同时热爱摄影和历史。",
        en: "I'm Likka (@likka_ailive), a student at CUHKSZ in Shenzhen. I focus on frontier AI model testing, Agent workflows, and code-driven AIGC short films—alongside photography and history."
      }
    },
    {
      id: "videos",
      label: { zh: "你拍过哪些 AI 视频？", en: "Your original AI films?" },
      thoughtTrace: {
        zh: "检索原创影像索引 → 命中 6 支 X 原创影片与代码短片",
        en: "Routing intent → Matched 6 original X films & Canvas reels"
      },
      thoughtSummary: {
        zh: "已检索 · 6 支原创视频",
        en: "Thought · 6 Original Films"
      },
      answer: {
        zh: "我在 X 发过不少原创代码/AIGC 视频：比如 1.5 万+ 播放的《Gemini 4 概念宣传片》、97 秒电视新闻包装《AI 行业 58 天复盘》、零素材纯代码 66 秒单 HTML 动画，还有用 GrokBot 做的《1942 中途岛海战》历史短片！点击上方缩略图就能直达观看。",
        en: "I've shared several original code & AIGC films on X: a 60s Gemini 4 Concept Promo (15.1K+ views), a 97s broadcast AI recap, a 66s zero-asset single-HTML film, and a 1942 Battle of Midway historical short via GrokBot. Click any thumbnail above to watch!"
      }
    },
    {
      id: "demos",
      label: { zh: "有哪些能直接玩的？", en: "Playable demos?" },
      thoughtTrace: {
        zh: "扫描内置剧场清单 → 6 个站内实时可运行 3D / WebGL / HTML5 作品",
        en: "Scanning bundled theater → 6 live 3D / WebGL / HTML5 builds"
      },
      thoughtSummary: {
        zh: "已定位 · 6 个站内可玩工程",
        en: "Thought · 6 Live Demos"
      },
      answer: {
        zh: "本站直接内置了 6 个可在剧场里实时运行的 HTML/3D 作品：《Silicon Coast // 4 Years》Three.js 3D 过山车、《北极 · 圣诞前夜》WebGL 互动像素雪夜、《LIKKA // NEON》纯 JS 24fps 动效、《13 镜 NEON 预告片》Canvas 版，以及 AIE1101 的《Midterm Bird》和《Virtual Dog Park》！点击任意一张就能直接在弹窗银幕里开玩。",
        en: "Six live runnable builds are bundled directly inside this site's theater: Silicon Coast // 4 Years (Three.js 3D rollercoaster), Arctic Christmas Eve (WebGL scene), LIKKA // NEON (41KB pure-JS animation), the 13-cut NEON Canvas trailer, Midterm Bird, and Virtual Dog Park! Click any card to play right inside the page."
      }
    },
    {
      id: "hobbies",
      label: { zh: "摄影和历史怎么和 AI 结合？", en: "Photo, history & AI?" },
      thoughtTrace: {
        zh: "关联视觉美学与人文视角 → 光影构图 × 历史长周期",
        en: "Connecting aesthetics & humanities → Light framing × Long-horizon lens"
      },
      thoughtSummary: {
        zh: "已关联 · 摄影与历史视角",
        en: "Thought · Photo & History"
      },
      answer: {
        zh: "摄影帮我建立对光影、镜头语言和克制配色的直觉（直接用在 AIGC 分镜和这个暗房风网页里）；历史让我喜欢用长周期视角观察 AI 浪潮，也催生了我的历史题材 AI 短片系列。",
        en: "Photography shapes my eye for lighting, framing, and restrained palettes—seen in both my AIGC films and this darkroom-style site—while history inspires my historical AI short-film series."
      }
    }
  ],

  fallbackTrace: {
    zh: "检索全站 17 件作品与个人资料库 → 生成引导回复",
    en: "Searching 17 works & profile index → Composing overview"
  },
  fallbackSummary: {
    zh: "已匹配 · 全站知识库",
    en: "Thought · Site Index"
  }
};
