const samples = {
  essay:
    "傍晚的光线落在桌面上，像一层薄薄的暖金。把草稿收进文件夹，把明天要改的字句先记下来。排版这件事，往往不是把字塞满，而是给阅读留下呼吸的空隙。\n\n好的中文段落，字号、行高与行长要一起商量：太紧会喘不过气，太松又抓不住节奏。",
  ui: "保存更改\n导出色板\n字号已调整为 18px\n尚未命名的色板",
  heading:
    "<h1>一级标题 · 夜色工作室</h1><h2>二级标题 · 版面节奏</h2><h3>三级标题 · 细节对齐</h3><p>正文用来承接标题的重量。中文标题宜略收字距，正文则需要更从容的行高。</p>",
  mixed:
    "Design is a conversation between type and space. 设计是字与空白之间的对话。Try a short English phrase beside 中文短句, and watch how weight and width shift the mood.\n\n字色台 · Zisetai — preview Chinese typography with a small, honest palette.",
  custom: ""
};

const state = {
  palette: ["#5e9b8a", "#1a1a1a", "#fbf8f1", "#c45c26", "#2b4c7e"],
  selected: 0,
  align: "left"
};

const els = {
  fontFamily: document.getElementById("fontFamily"),
  fontWeight: document.getElementById("fontWeight"),
  fontSize: document.getElementById("fontSize"),
  lineHeight: document.getElementById("lineHeight"),
  letterSpacing: document.getElementById("letterSpacing"),
  maxWidth: document.getElementById("maxWidth"),
  samplePreset: document.getElementById("samplePreset"),
  customText: document.getElementById("customText"),
  preview: document.getElementById("preview"),
  cssSummary: document.getElementById("cssSummary"),
  typeScale: document.getElementById("typeScale"),
  swatches: document.getElementById("swatches"),
  newColor: document.getElementById("newColor"),
  addColor: document.getElementById("addColor"),
  paperColor: document.getElementById("paperColor"),
  inkColor: document.getElementById("inkColor"),
  exportCss: document.getElementById("exportCss"),
  exportJson: document.getElementById("exportJson"),
  exportDialog: document.getElementById("exportDialog"),
  exportTitle: document.getElementById("exportTitle"),
  exportOut: document.getElementById("exportOut"),
  copyExport: document.getElementById("copyExport"),
  sizeVal: document.getElementById("sizeVal"),
  lhVal: document.getElementById("lhVal"),
  lsVal: document.getElementById("lsVal"),
  mwVal: document.getElementById("mwVal")
};

function currentType() {
  const size = Number(els.fontSize.value);
  const lh = Number(els.lineHeight.value) / 100;
  const ls = Number(els.letterSpacing.value) / 1000;
  const mw = Number(els.maxWidth.value);
  return {
    fontFamily: els.fontFamily.value,
    fontWeight: els.fontWeight.value,
    fontSize: `${size}px`,
    lineHeight: String(lh),
    letterSpacing: `${ls}em`,
    maxWidth: `${mw}rem`,
    textAlign: state.align,
    color: els.inkColor.value,
    background: els.paperColor.value
  };
}

function applyPreview() {
  const t = currentType();
  const p = els.preview;
  p.style.fontFamily = t.fontFamily;
  p.style.fontWeight = t.fontWeight;
  p.style.fontSize = t.fontSize;
  p.style.lineHeight = t.lineHeight;
  p.style.letterSpacing = t.letterSpacing;
  p.style.maxWidth = t.maxWidth;
  p.style.textAlign = t.textAlign;
  p.style.color = t.color;
  p.style.background = t.background;
  document.documentElement.style.setProperty("--paper", t.background);
  document.documentElement.style.setProperty("--ink", t.color);

  els.sizeVal.textContent = t.fontSize;
  els.lhVal.textContent = t.lineHeight;
  els.lsVal.textContent = t.letterSpacing;
  els.mwVal.textContent = t.maxWidth;
  els.cssSummary.textContent = `${t.fontSize} / ${t.lineHeight} · ${t.letterSpacing} · ${t.maxWidth}`;

  renderScale();
}

function setSample() {
  const key = els.samplePreset.value;
  if (key === "custom") {
    const text = els.customText.value || "在左侧选择「自定义」，然后在这里写下你的句子。";
    els.preview.textContent = text;
  } else if (key === "heading" || key === "ui") {
    if (key === "ui") {
      els.preview.innerHTML = samples.ui
        .split("\n")
        .map((line) => `<p>${escapeHtml(line)}</p>`)
        .join("");
    } else {
      els.preview.innerHTML = samples.heading;
    }
  } else {
    els.preview.innerHTML = samples[key]
      .split(/\n\n/)
      .map((para) => `<p>${escapeHtml(para).replace(/\n/g, "<br>")}</p>`)
      .join("");
  }
  applyPreview();
}

function escapeHtml(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderScale() {
  const base = Number(els.fontSize.value);
  const ratios = [
    ["显示", 2.2],
    ["大标题", 1.7],
    ["标题", 1.35],
    ["正文", 1],
    ["辅助", 0.85],
    ["注释", 0.72]
  ];
  els.typeScale.innerHTML = ratios
    .map(([label, r]) => {
      const px = Math.round(base * r);
      return `<div class="scale-row"><span class="label">${label} ${px}</span><span class="sample" style="font-family:${els.fontFamily.value};font-size:${px}px;font-weight:${els.fontWeight.value};letter-spacing:${Number(els.letterSpacing.value)/1000}em">永字八法 Typography</span></div>`;
    })
    .join("");
}

function renderSwatches() {
  els.swatches.innerHTML = "";
  state.palette.forEach((hex, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "swatch";
    btn.style.background = hex;
    btn.title = hex;
    btn.setAttribute("aria-label", `色值 ${hex}`);
    btn.setAttribute("aria-pressed", i === state.selected ? "true" : "false");
    btn.addEventListener("click", () => {
      state.selected = i;
      els.inkColor.value = hex;
      applyPreview();
      renderSwatches();
    });
    const rm = document.createElement("button");
    rm.type = "button";
    rm.className = "remove";
    rm.setAttribute("aria-label", `删除 ${hex}`);
    rm.textContent = "×";
    rm.addEventListener("click", (e) => {
      e.stopPropagation();
      if (state.palette.length <= 1) return;
      state.palette.splice(i, 1);
      state.selected = Math.max(0, state.selected - (i <= state.selected ? 1 : 0));
      renderSwatches();
    });
    btn.appendChild(rm);
    els.swatches.appendChild(btn);
  });
}

function exportCssText() {
  const t = currentType();
  const colors = state.palette
    .map((c, i) => `  --color-${i + 1}: ${c};`)
    .join("\n");
  return `:root {\n${colors}\n  --font-family: ${t.fontFamily};\n  --font-size: ${t.fontSize};\n  --font-weight: ${t.fontWeight};\n  --line-height: ${t.lineHeight};\n  --letter-spacing: ${t.letterSpacing};\n  --measure: ${t.maxWidth};\n  --paper: ${t.background};\n  --ink: ${t.color};\n}\n`;
}

function exportJsonText() {
  return JSON.stringify(
    {
      name: "字色台 palette",
      typography: currentType(),
      palette: state.palette
    },
    null,
    2
  );
}

function openExport(title, body) {
  els.exportTitle.textContent = title;
  els.exportOut.value = body;
  els.exportDialog.showModal();
}

document.querySelectorAll(".seg button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".seg button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.align = btn.dataset.align;
    applyPreview();
  });
});

[
  els.fontFamily,
  els.fontWeight,
  els.fontSize,
  els.lineHeight,
  els.letterSpacing,
  els.maxWidth,
  els.paperColor,
  els.inkColor
].forEach((el) => el.addEventListener("input", applyPreview));

els.samplePreset.addEventListener("change", setSample);
els.customText.addEventListener("input", () => {
  if (els.samplePreset.value === "custom") setSample();
});

els.addColor.addEventListener("click", () => {
  state.palette.push(els.newColor.value);
  state.selected = state.palette.length - 1;
  renderSwatches();
});

els.exportCss.addEventListener("click", () => openExport("导出 CSS 变量", exportCssText()));
els.exportJson.addEventListener("click", () => openExport("导出 JSON", exportJsonText()));
els.copyExport.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(els.exportOut.value);
    els.copyExport.textContent = "已复制";
    setTimeout(() => (els.copyExport.textContent = "复制"), 1200);
  } catch {
    els.exportOut.select();
  }
});

renderSwatches();
setSample();
