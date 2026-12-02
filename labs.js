// ۱. مدیریت زبان آنی
let currentLang = "en";
const langToggle = document.getElementById("lang-toggle");
const langLabel = document.getElementById("lang-label");

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  langLabel.textContent = lang === "en" ? "FA" : "EN";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });

  renderBenchmarksAndRadar();
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "fa" : "en");
});

// ۲. منوی ۹ نقطه‌ای و تب‌های آزمایشگاه
const ecoToggle = document.getElementById("eco-toggle");
const ecoMenu = document.getElementById("eco-menu");

ecoToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  ecoMenu.classList.toggle("hidden");
});

document.addEventListener("click", (e) => {
  if (!ecoMenu.contains(e.target) && e.target !== ecoToggle) {
    ecoMenu.classList.add("hidden");
  }
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".lab-section").forEach((sec) => sec.classList.add("hidden"));
    btn.classList.add("active");
    document.getElementById(btn.getAttribute("data-target")).classList.remove("hidden");
  });
});

// ۳. آرنای نبرد زنده مدل‌های هوش مصنوعی (Zero-Token Client-Side)
const selectA = document.getElementById("select-model-a");
const selectB = document.getElementById("select-model-b");
const promptInput = document.getElementById("arena-prompt");
const runArenaBtn = document.getElementById("run-arena-btn");

const presets = {
  code: "Write a clean, single-file HTML/CSS neon glowing button with hover animation. Keep it concise.",
  logic: "Explain how quantum superposition works in 3 clear, futuristic sentences.",
  story: "Write a dramatic 4-sentence intro for a cyberpunk empire built by a young architect in 2026."
};

document.querySelectorAll(".preset-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    promptInput.value = presets[chip.getAttribute("data-preset")];
  });
});

async function queryModel(modelName, promptText, outEl, timeEl) {
  const start = performance.now();
  outEl.textContent = "⚡ Processing neural stream...";
  timeEl.textContent = "...";

  try {
    const url = `https://text.pollinations.ai/${encodeURIComponent(promptText)}?model=${encodeURIComponent(modelName)}&seed=${Math.floor(Math.random() * 9999)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Node busy");
    const text = await res.text();
    const elapsed = ((performance.now() - start) / 1000).toFixed(2);
    outEl.textContent = text.trim();
    timeEl.textContent = `${elapsed}s`;
  } catch (err) {
    outEl.textContent = "⚠️ Node momentarily saturated. Tap launch again to reroute.";
    timeEl.textContent = "ERR";
  }
}

runArenaBtn.addEventListener("click", () => {
  const text = promptInput.value.trim();
  if (!text) return;

  const modelA = selectA.value;
  const modelB = selectB.value;

  document.getElementById("title-node-a").textContent = `NODE A // ${modelA.toUpperCase()}`;
  document.getElementById("title-node-b").textContent = `NODE B // ${modelB.toUpperCase()}`;

  queryModel(modelA, text, document.getElementById("out-node-a"), document.getElementById("time-node-a"));
  queryModel(modelB, text, document.getElementById("out-node-b"), document.getElementById("time-node-b"));
});

// سیستم امتیازدهی آرنا
let scoreA = 0;
let scoreB = 0;
document.querySelectorAll(".vote-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const side = btn.getAttribute("data-vote");
    if (side === "A") scoreA++;
    if (side === "B") scoreB++;
    document.getElementById("arena-score").textContent = `A: ${scoreA} | B: ${scoreB}`;
  });
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-copy");
    const content = document.getElementById(targetId).textContent;
    navigator.clipboard.writeText(content);
    btn.textContent = translations[currentLang].btn_copied;
    setTimeout(() => {
      btn.textContent = translations[currentLang].btn_copy;
    }, 1400);
  });
});

// ۴. آزمایشگاه تصویرسازی لحظه‌ای
const genImgBtn = document.getElementById("gen-image-btn");
const visionPrompt = document.getElementById("vision-prompt");
const visionModel = document.getElementById("vision-model");
const visionLoader = document.getElementById("vision-loader");
const visionResult = document.getElementById("vision-result");

genImgBtn.addEventListener("click", () => {
  const prompt = visionPrompt.value.trim();
  if (!prompt) return;

  visionResult.classList.add("hidden");
  visionLoader.classList.remove("hidden");
  visionLoader.textContent = translations[currentLang].vision_loading;

  const seed = Math.floor(Math.random() * 100000);
  const imgUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?model=${visionModel.value}&width=768&height=768&nologo=true&seed=${seed}`;

  visionResult.onload = () => {
    visionLoader.classList.add("hidden");
    visionResult.classList.remove("hidden");
  };
  visionResult.onerror = () => {
    visionLoader.textContent = "⚠️ Vision node busy. Try again.";
  };
  visionResult.src = imgUrl;
});

// ۵. سندباکس اجرای زنده کد
const codeEditor = document.getElementById("code-editor");
const codePreview = document.getElementById("code-preview");

const demoCode = `<style>
  body { background:#000; color:#00C8FF; font-family:sans-serif; display:flex; justify-content:center; align-items:center; height:100vh; margin:0; }
  .pulse { padding:16px 32px; border:2px solid #00C8FF; border-radius:12px; box-shadow:0 0 25px #6A00FF; font-weight:bold; letter-spacing:2px; }
</style>
<div class="pulse">MCX LABS // LIVE SANDBOX</div>`;

codeEditor.value = demoCode;
codePreview.srcdoc = demoCode;

document.getElementById("load-demo-btn").addEventListener("click", () => {
  codeEditor.value = demoCode;
  codePreview.srcdoc = demoCode;
});

document.getElementById("run-code-btn").addEventListener("click", () => {
  codePreview.srcdoc = codeEditor.value;
});

// ۶. رندر جدول بنچمارک و رادار اخبار
function renderBenchmarksAndRadar() {
  const tbody = document.getElementById("benchmark-body");
  tbody.innerHTML = benchmarkData[currentLang]
    .map(
      (row) => `
      <tr>
        <td><strong class="notranslate">${row.model}</strong></td>
        <td>${row.spec}</td>
        <td>${row.speed}</td>
        <td style="color:#00C8FF;font-family:var(--font-display);font-size:0.72rem;">${row.access}</td>
      </tr>`
    )
    .join("");

  const radarFeed = document.getElementById("radar-feed");
  radarFeed.innerHTML = radarArticles[currentLang]
    .map(
      (item) => `
      <div class="radar-card">
        <h4>${item.title}</h4>
        <p>${item.body}</p>
      </div>`
    )
    .join("");
}

// ۷. پس‌زمینه ماتریکس ملایم
const bg = document.getElementById("labs-bg");
const bctx = bg.getContext("2d");
function resizeBg() {
  bg.width = window.innerWidth;
  bg.height = window.innerHeight;
}
window.addEventListener("resize", resizeBg);
resizeBg();

let offset = 0;
function drawGrid() {
  bctx.clearRect(0, 0, bg.width, bg.height);
  bctx.strokeStyle = "rgba(0, 200, 255, 0.06)";
  bctx.lineWidth = 1;
  const step = 42;
  offset = (offset + 0.25) % step;

  for (let x = offset; x < bg.width; x += step) {
    bctx.beginPath();
    bctx.moveTo(x, 0);
    bctx.lineTo(x, bg.height);
    bctx.stroke();
  }
  for (let y = offset; y < bg.height; y += step) {
    bctx.beginPath();
    bctx.moveTo(0, y);
    bctx.lineTo(bg.width, y);
    bctx.stroke();
  }
  requestAnimationFrame(drawGrid);
}
drawGrid();

applyLanguage("en");
