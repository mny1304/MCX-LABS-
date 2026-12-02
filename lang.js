const translations = {
  en: {
    eco_title: "MCX QUAD-CORE ECOSYSTEM",
    eco_core_desc: "Identity & Live Telemetry",
    eco_vortex_desc: "Interactive & Generative Playground",
    eco_labs_desc: "Model Arena & Tech Radar",
    eco_hub_desc: "Infinite AI Models & Social PWA",
    tab_arena: "⚔️ MODEL ARENA",
    tab_vision: "🎨 VISION LAB",
    tab_sandbox: "💻 CODE SANDBOX",
    tab_radar: "📡 RADAR & BENCHMARKS",
    arena_title: "LIVE NEURAL MODEL ARENA // ZERO-TOKEN",
    lbl_model_a: "MODEL A (BLUE NODE)",
    lbl_model_b: "MODEL B (PURPLE NODE)",
    preset_code: "⚡ Write a Neon CSS Button",
    preset_logic: "🧠 Quantum Computing in 3 Lines",
    preset_story: "🌌 Cyberpunk City Intro",
    arena_placeholder: "Enter a prompt to test both AI models simultaneously...",
    btn_battle: "⚔️ LAUNCH DUAL-MODEL BATTLE",
    waiting_prompt: "Awaiting prompt transmission...",
    btn_vote_a: "🏆 VOTE A",
    btn_vote_b: "🏆 VOTE B",
    btn_copy: "COPY",
    btn_copied: "COPIED!",
    vision_title: "VISION SYNTHESIS LAB // UNLIMITED",
    vision_placeholder: "Describe a futuristic scene (e.g. Cyberpunk Persian palace in neon rain)...",
    btn_synthesize: "✨ SYNTHESIZE",
    vision_ready: "READY FOR VISUAL SYNTHESIS",
    vision_loading: "SYNTHESIZING NEURAL PIXELS...",
    sandbox_title: "LIVE HTML / CSS / JS SANDBOX",
    btn_demo: "LOAD DEMO",
    btn_run: "▶ RUN LIVE",
    lbl_preview: "LIVE RENDER OUTPUT:",
    bench_title: "NEURAL BENCHMARK MATRIX (2026)",
    bench_sub: "VERIFIED OPEN & EDGE NODES",
    th_model: "MODEL NODE",
    th_specialty: "SPECIALTY",
    th_speed: "LATENCY",
    th_access: "MCX ACCESS",
    radar_title: "GLOBAL AI TECH RADAR // LIVE FEED"
  },
  fa: {
    eco_title: "اکوسیستم چهارگانه MCX",
    eco_core_desc: "پایگاه هویت و تله‌متری زنده",
    eco_vortex_desc: "سرزمین عجایب و آزمایشگاه تعاملی",
    eco_labs_desc: "آرنای تست مدل‌ها و رادار تکنولوژی",
    eco_hub_desc: "هاب بی‌نهایت مدل‌های AI و شبکه اجتماعی",
    tab_arena: "⚔️ آرنای مدل‌ها",
    tab_vision: "🎨 آزمایشگاه تصویر",
    tab_sandbox: "💻 سندباکس کد",
    tab_radar: "📡 رادار و بنچمارک",
    arena_title: "آرنای مقایسه زنده مدل‌ها // بدون توکن",
    lbl_model_a: "مدل اول (گره آبی)",
    lbl_model_b: "مدل دوم (گره بنفش)",
    preset_code: "⚡ ساخت دکمه نئونی CSS",
    preset_logic: "🧠 رایانش کوانتومی در ۳ خط",
    preset_story: "🌌 مقدمه شهر سایبرپانک",
    arena_placeholder: "پرامپت خود را بنویسید تا دو مدل هوش مصنوعی هم‌زمان رقابت کنند...",
    btn_battle: "⚔️ شروع نبرد هم‌زمان مدل‌ها",
    waiting_prompt: "در انتظار ارسال پرامپت...",
    btn_vote_a: "🏆 رأی به A",
    btn_vote_b: "🏆 رأی به B",
    btn_copy: "کپی",
    btn_copied: "کپی شد!",
    vision_title: "آزمایشگاه تولید تصویر // نامحدود",
    vision_placeholder: "یک صحنه آینده‌نگر توصیف کنید (مثلاً کاخ سایبرپانک در باران نئونی)...",
    btn_synthesize: "✨ ساخت تصویر",
    vision_ready: "آماده پردازش تصویر",
    vision_loading: "در حال رندر پیکسل‌های عصبی...",
    sandbox_title: "محیط اجرای زنده کد HTML / CSS / JS",
    btn_demo: "بارگذاری دمو",
    btn_run: "▶ اجرای زنده",
    lbl_preview: "خروجی زنده مرورگر:",
    bench_title: "ماتریس بنچمارک مدل‌های هوش مصنوعی",
    bench_sub: "گره‌های آزاد و لبه شبکه",
    th_model: "نام مدل",
    th_specialty: "تخصص اصلی",
    th_speed: "سرعت پاسخ",
    th_access: "دسترسی در MCX",
    radar_title: "رادار اخبار و تکنولوژی هوش مصنوعی"
  }
};

const benchmarkData = {
  en: [
    { model: "OpenAI GPT-4o Mini", spec: "Fast Reasoning & General Logic", speed: "~1.1s", access: "UNLIMITED // FREE" },
    { model: "DeepSeek R1 / V3", spec: "Deep Logic, Math & Architecture", speed: "~1.8s", access: "UNLIMITED // FREE" },
    { model: "Qwen 2.5 Coder", spec: "Frontend, Python & Vanilla JS", speed: "~1.3s", access: "UNLIMITED // FREE" },
    { model: "Mistral Large", spec: "Multilingual & Creative Writing", speed: "~1.4s", access: "UNLIMITED // FREE" },
    { model: "Flux Vision Engine", spec: "Photorealistic & Cyberpunk Art", speed: "~3.2s", access: "UNLIMITED // FREE" }
  ],
  fa: [
    { model: "OpenAI GPT-4o Mini", spec: "استدلال سریع و منطق عمومی", speed: "~۱.۱ ثانیه", access: "نامحدود // رایگان" },
    { model: "DeepSeek R1 / V3", spec: "منطق عمیق، ریاضی و معماری", speed: "~۱.۸ ثانیه", access: "نامحدود // رایگان" },
    { model: "Qwen 2.5 Coder", spec: "برنامه‌نویسی وب و پایتون", speed: "~۱.۳ ثانیه", access: "نامحدود // رایگان" },
    { model: "Mistral Large", spec: "چندزبانگی و نویسندگی خلاق", speed: "~۱.۴ ثانیه", access: "نامحدود // رایگان" },
    { model: "Flux Vision Engine", spec: "تولید تصاویر هنری و سایبرپانک", speed: "~۳.۲ ثانیه", access: "نامحدود // رایگان" }
  ]
};

const radarArticles = {
  en: [
    {
      title: "EDGE AI & CLIENT-SIDE ROUTING SHIFT",
      body: "Modern web architectures are eliminating heavy backend bottlenecks by routing inference directly from edge browsers to decentralized open endpoints."
    },
    {
      title: "OPEN-WEIGHT MODELS RIVALING FRONTIER LABS",
      body: "Models like DeepSeek, Qwen, and Llama now deliver frontier-level coding and reasoning speeds with zero subscription lock-in."
    },
    {
      title: "MCX LABS TELEMETRY REPORT // NODE 03",
      body: "Dual-model side-by-side evaluation proves that specialized coding models outperform general models on pure Vanilla JS tasks."
    }
  ],
  fa: [
    {
      title: "انقلاب پردازش لبه و مسیریابی سمت مرورگر",
      body: "معماری‌های مدرن وب با حذف سرورهای واسط سنگین، درخواست‌های هوش مصنوعی را مستقیم از مرورگر کاربر به گره‌های آزاد متصل می‌کنند."
    },
    {
      title: "رقابت مدل‌های متن‌باز با غول‌های بسته",
      body: "مدل‌هایی مانند DeepSeek، Qwen و Llama اکنون در کدنویسی و استدلال منطقی بدون نیاز به اشتراک دلاری با بهترین مدل‌های دنیا رقابت می‌کنند."
    },
    {
      title: "گزارش آزمایشگاه MCX // گره سوم",
      body: "تست‌های هم‌زمان در آرنای MCX نشان می‌دهد مدل‌های تخصصی کدنویسی در تولید کدهای جاوااسکریپت خام عملکرد سریع‌تر و دقیق‌تری دارند."
    }
  ]
};
