// MaggiKiddoplay3D v2.1 — ACCURATE Pixel-Mask Letter & Number Tracing Engine
// Fixes the bug where simply tapping the canvas marked the letter as "Correct!".
// Kids must actually trace every checkpoint along the real glyph outline before winning.

window.renderTracingAccurate = function (stage, data, ctx) {
  const { sfx, vibrate, speak, showToast, cheerMascot, triggerWin } = ctx;

  const ribbon = document.createElement("div");
  ribbon.className = "prompt-ribbon";
  ribbon.textContent = `${data.hint} — Trace "${data.ch}" carefully!`;
  stage.appendChild(ribbon);

  const wrap = document.createElement("div");
  wrap.className = "trace-wrap";
  wrap.innerHTML = `<div class="trace-guide">${data.ch}</div>`;

  const canvas = document.createElement("canvas");
  canvas.className = "trace-canvas";
  canvas.width = 320;
  canvas.height = 248;
  wrap.appendChild(canvas);
  stage.appendChild(wrap);

  const controls = document.createElement("div");
  controls.className = "trace-controls";
  controls.innerHTML = `
    <div class="trace-meter"><div id="trace-fill" class="trace-meter-fill"></div></div>
    <span id="trace-pct" style="font-weight:900;color:#fff;text-shadow:0 2px 0 #075985;min-width:44px;">0%</span>
    <button id="btn-trace-clear" class="candy-btn blue small">↻ Clear</button>
    <button id="btn-trace-done" class="candy-btn green small">Done ✓</button>
  `;
  stage.appendChild(controls);

  // Build hidden glyph mask checkpoints so ONLY tracing on the actual letter counts!
  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = 320;
  maskCanvas.height = 248;
  const mctx = maskCanvas.getContext("2d");
  mctx.fillStyle = "#000";
  mctx.font = "900 185px system-ui, -apple-system, Roboto, sans-serif";
  mctx.textAlign = "center";
  mctx.textBaseline = "middle";
  mctx.fillText(data.ch, 160, 128);

  const imgData = mctx.getImageData(0, 0, 320, 248).data;
  const checkpoints = [];
  const step = 10; // sample every 10px along the actual glyph
  for (let y = 0; y < 248; y += step) {
    for (let x = 0; x < 320; x += step) {
      const alpha = imgData[(y * 320 + x) * 4 + 3];
      if (alpha > 120) checkpoints.push({ x, y, hit: false });
    }
  }
  const totalCp = Math.max(1, checkpoints.length);

  const gctx = canvas.getContext("2d");
  gctx.lineCap = "round";
  gctx.lineJoin = "round";
  gctx.lineWidth = 22;

  let drawing = false;
  let lastPt = null;
  let won = false;
  let hue = 0;

  function resetProgress() {
    for (let i = 0; i < checkpoints.length; i++) checkpoints[i].hit = false;
    won = false;
    const fill = controls.querySelector("#trace-fill");
    const pctEl = controls.querySelector("#trace-pct");
    if (fill) fill.style.width = "0%";
    if (pctEl) pctEl.textContent = "0%";
  }

  resetProgress();

  function getPt(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (canvas.width / r.width),
      y: (e.clientY - r.top) * (canvas.height / r.height)
    };
  }

  function markCoverage(px, py) {
    let hitCount = 0;
    const radius = 14;
    const r2 = radius * radius;
    for (let i = 0; i < checkpoints.length; i++) {
      const cp = checkpoints[i];
      if (!cp.hit) {
        const dx = cp.x - px;
        const dy = cp.y - py;
        if (dx * dx + dy * dy <= r2) cp.hit = true;
      }
      if (cp.hit) hitCount++;
    }
    const pct = Math.floor((hitCount / totalCp) * 100);
    const fill = controls.querySelector("#trace-fill");
    const pctEl = controls.querySelector("#trace-pct");
    if (fill) fill.style.width = `${pct}%`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    return { pct, hitCount };
  }

  function finishIfComplete(hitCount) {
    if (hitCount === totalCp && !won) {
      won = true;
      sfx.good();
      cheerMascot();
      vibrate(32);
      showToast(window.randomPraise ? window.randomPraise() : "Brilliant tracing!");
      setTimeout(triggerWin, 450);
    }
  }

  canvas.addEventListener("pointerdown", e => {
    e.preventDefault();
    drawing = true;
    lastPt = getPt(e);
    gctx.beginPath();
    gctx.moveTo(lastPt.x, lastPt.y);
    // Just touching starts the stroke — never auto-wins!
    markCoverage(lastPt.x, lastPt.y);
  });

  canvas.addEventListener("pointermove", e => {
    if (!drawing || won) return;
    e.preventDefault();
    const p = getPt(e);
    hue = (hue + 5) % 360;
    gctx.strokeStyle = `hsl(${hue}, 92%, 52%)`;
    gctx.beginPath();
    gctx.moveTo(lastPt.x, lastPt.y);
    gctx.lineTo(p.x, p.y);
    gctx.stroke();

    // Sample midpoint for fast finger swipes
    const mx = (lastPt.x + p.x) / 2;
    const my = (lastPt.y + p.y) / 2;
    markCoverage(mx, my);
    const { hitCount } = markCoverage(p.x, p.y);
    lastPt = p;
    finishIfComplete(hitCount);
  });

  function stopDraw() { drawing = false; lastPt = null; }
  window.addEventListener("pointerup", stopDraw);
  window.addEventListener("pointercancel", stopDraw);

  controls.querySelector("#btn-trace-clear").addEventListener("click", () => {
    sfx.tap();
    gctx.clearRect(0, 0, canvas.width, canvas.height);
    resetProgress();
  });

  controls.querySelector("#btn-trace-done").addEventListener("click", () => {
    let hitCount = 0;
    for (let i = 0; i < checkpoints.length; i++) if (checkpoints[i].hit) hitCount++;
    const pct = Math.floor((hitCount / totalCp) * 100);
    if (hitCount !== totalCp) {
      sfx.wrong();
      showToast(`Keep tracing ${data.ch}! (${pct}% done)`, "#f59e0b");
      speak(`Keep tracing the letter ${data.ch}.`);
      return;
    }
    if (!won) {
      won = true;
      triggerWin();
    }
  });
};
