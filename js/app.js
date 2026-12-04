/* UI wiring for the control panel. The rendering engine lives in animated-ascii.js. */
(() => {
  "use strict";
  const engine = window.AsciiPortrait;
  const $ = (id) => document.getElementById(id);
  const statusEl = $("status");
  const setStatus = (msg, isError = false) => {
    statusEl.textContent = msg;
    statusEl.classList.toggle("error", isError);
  };
  if (!engine) { setStatus("The rendering engine failed to load.", true); return; }

  const DEFAULTS = { detail: 5, brightness: 0, contrast: 100, speed: 100, glow: true };

  // ---------- Sliders ----------
  const fmtX = (v) => (v / 100).toFixed(1) + "×";
  const sliders = {
    detail:     { el: $("detail"),     out: $("detailOut"),     map: (v) => v,       fmt: (v) => String(v) },
    brightness: { el: $("brightness"), out: $("brightnessOut"), map: (v) => v / 100, fmt: (v) => (v > 0 ? "+" : "") + v },
    contrast:   { el: $("contrast"),   out: $("contrastOut"),   map: (v) => v / 100, fmt: fmtX },
    speed:      { el: $("speed"),      out: $("speedOut"),      map: (v) => v / 100, fmt: fmtX },
  };
  for (const [name, s] of Object.entries(sliders)) {
    const apply = () => {
      const v = Number(s.el.value);
      s.out.textContent = s.fmt(v);
      engine.setOption(name, s.map(v));
    };
    s.el.addEventListener("input", apply);
    apply();
  }
  const glow = $("glow");
  glow.addEventListener("change", () => engine.setOption("glow", glow.checked));

  // ---------- Play / pause / replay ----------
  const playBtn = $("playBtn"), playLabel = $("playLabel");
  const showPlaying = (on) => {
    playLabel.textContent = on ? "Pause" : "Play";
    playBtn.setAttribute("aria-pressed", String(on));
  };
  playBtn.addEventListener("click", () => {
    if (engine.options.playing) engine.pause(); else engine.play();
    showPlaying(engine.options.playing);
    setStatus(engine.options.playing ? "Animation playing." : "Animation paused. You can still adjust sliders and export.");
  });
  $("replayBtn").addEventListener("click", () => { engine.replay(); if (!engine.options.playing) { engine.play(); showPlaying(true); } setStatus("Replaying the reveal."); });

  // ---------- Theme ----------
  const themeBtns = document.querySelectorAll("[data-theme-set]");
  const themeToggle = $("themeToggle");
  const syncTheme = () => {
    const t = engine.theme;
    themeBtns.forEach((b) => b.setAttribute("aria-checked", String(b.dataset.themeSet === t)));
    themeToggle.setAttribute("aria-pressed", String(t === "paper"));
    themeToggle.setAttribute("aria-label", t === "paper" ? "Switch to dark theme" : "Switch to light theme");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === "paper" ? "#f4f1ea" : "#07090a";
  };
  themeBtns.forEach((b) => b.addEventListener("click", () => { engine.setTheme(b.dataset.themeSet); syncTheme(); }));
  themeToggle.addEventListener("click", () => { engine.setTheme(engine.theme === "dark" ? "paper" : "dark"); syncTheme(); });
  window.addEventListener("keydown", () => setTimeout(syncTheme, 0));   // keyboard shortcut T
  syncTheme();

  // ---------- Image: picker, drag-and-drop, demo ----------
  const picker = $("picker"), dropzone = $("dropzone");
  picker.addEventListener("change", () => {
    if (picker.files[0]) { setStatus("Converting…"); engine.loadFile(picker.files[0]); }
    picker.value = "";   // allow choosing the same file again
  });
  let dragDepth = 0;
  const hasFiles = (e) => e.dataTransfer && Array.from(e.dataTransfer.types || []).includes("Files");
  window.addEventListener("dragenter", (e) => { if (!hasFiles(e)) return; e.preventDefault(); dragDepth++; document.body.classList.add("dragging"); });
  window.addEventListener("dragover", (e) => { if (hasFiles(e)) { e.preventDefault(); e.dataTransfer.dropEffect = "copy"; } });
  window.addEventListener("dragleave", (e) => { if (!hasFiles(e)) return; dragDepth = Math.max(0, dragDepth - 1); if (!dragDepth) document.body.classList.remove("dragging"); });
  window.addEventListener("drop", (e) => {
    e.preventDefault();   // never let the browser navigate to a dropped file
    dragDepth = 0; document.body.classList.remove("dragging"); dropzone.classList.remove("over");
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) {
      $("stage").scrollIntoView({ behavior: "smooth", block: "nearest" });
      setStatus("Converting…");
      engine.loadFile(file);
    }
  });
  ["dragenter", "dragover"].forEach((ev) => dropzone.addEventListener(ev, () => dropzone.classList.add("over")));
  ["dragleave", "drop"].forEach((ev) => dropzone.addEventListener(ev, () => dropzone.classList.remove("over")));

  $("demoBtn").addEventListener("click", () => { setStatus("Loading the demo portrait…"); engine.loadDemo(); });
  $("demoBtn").hidden = !engine.hasDemo;

  // ---------- Calibration ----------
  const calibBtn = $("calibBtn");
  calibBtn.addEventListener("click", () => {
    if (engine.calibrating) { engine.cancelCalibration(); return; }
    $("stage").scrollIntoView({ behavior: "smooth", block: "nearest" });
    engine.startCalibration();
  });

  // ---------- Export ----------
  const downloadBtn = $("downloadBtn");
  downloadBtn.addEventListener("click", async () => {
    const ok = await engine.savePNG("ascii-portrait.png");
    setStatus(ok ? "Saved ascii-portrait.png" : "Nothing to export yet. Load an image first.", !ok);
  });

  // ---------- Reset ----------
  $("resetBtn").addEventListener("click", () => {
    for (const [name, s] of Object.entries(sliders)) { s.el.value = DEFAULTS[name]; s.el.dispatchEvent(new Event("input")); }
    glow.checked = DEFAULTS.glow; engine.setOption("glow", true);
    setStatus("Controls reset to defaults.");
  });

  // ---------- Engine events ----------
  const loading = $("loading");
  engine.onEvent = (type, msg) => {
    if (type === "loaded") {
      loading.classList.add("done");
      downloadBtn.disabled = false;
      calibBtn.textContent = "Calibrate eyes";
      setStatus(msg === "demo" ? "Demo portrait ready. Move your mouse over it, or upload your own photo."
        : `Loaded “${msg}”. Tip: use Calibrate eyes to enable blinking and eye-tracking.`);
    } else if (type === "error") {
      loading.classList.add("done");
      setStatus(msg, true);
    } else if (type === "calibrating") {
      calibBtn.textContent = "Cancel calibration";
      setStatus("Calibration: follow the prompt on the canvas.");
    } else if (type === "calibrated") {
      calibBtn.textContent = "Calibrate eyes";
      setStatus("Calibration finished.");
    } else if (type === "playing") {
      showPlaying(msg === "true");
    }
  };
  if (engine.hasImage) engine.onEvent("loaded", "demo");
  else if (!engine.hasDemo) { loading.textContent = "Choose an image to begin."; setStatus("Choose or drop an image to begin."); }

  // Footer / nav link to the repository, set once the repo URL is known (see README).
  const repo = document.documentElement.dataset.repo;
  if (repo) document.querySelectorAll("[data-repo-link]").forEach((a) => { a.href = repo; });
})();
