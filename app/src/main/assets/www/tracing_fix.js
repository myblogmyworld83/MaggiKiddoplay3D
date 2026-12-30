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

  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = 320;
  maskCanvas.height = 248;
  const mctx = maskCanvas.getContext("2d");
  mctx.fillStyle = "#000";
  mctx.font = "900 185px system-ui, -apple-system, Roboto, sans-serif";
  mctx.textAlign = "center";
  mctx.textBaseline = "middle";
  mctx.fillText(data.ch, 160, 128);

  const width = maskCanvas.width;
  const height = maskCanvas.height;
  const imgData = mctx.getImageData(0, 0, width, height).data;
  const skeleton = new Uint8Array(width * height);
  for (let i = 0; i < skeleton.length; i++) {
    if (imgData[i * 4 + 3] > 120) skeleton[i] = 1;
  }

  // Thin the filled glyph to its stroke centerline using Zhang-Suen thinning.
  let changed;
  do {
    changed = false;
    for (let pass = 0; pass < 2; pass++) {
      const remove = [];
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const index = y * width + x;
          if (!skeleton[index]) continue;

          const neighbors = [
            skeleton[index - width],
            skeleton[index - width + 1],
            skeleton[index + 1],
            skeleton[index + width + 1],
            skeleton[index + width],
            skeleton[index + width - 1],
            skeleton[index - 1],
            skeleton[index - width - 1]
          ];
          const neighborCount = neighbors.reduce((sum, value) => sum + value, 0);
          if (neighborCount < 2 || neighborCount > 6) continue;

          let transitions = 0;
          for (let i = 0; i < neighbors.length; i++) {
            if (neighbors[i] === 0 && neighbors[(i + 1) % neighbors.length] === 1) {
              transitions++;
            }
          }
          if (transitions !== 1) continue;

          const [north, , east, , south, , west] = neighbors;
          const removable = pass === 0
            ? north * east * south === 0 && east * south * west === 0
            : north * east * west === 0 && north * south * west === 0;
          if (removable) remove.push(index);
        }
      }
      if (remove.length) {
        changed = true;
        for (const index of remove) skeleton[index] = 0;
      }
    }
  } while (changed);

  const checkpoints = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (skeleton[y * width + x]) checkpoints.push({ x, y, hit: false });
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

  function markCoverage(from, to) {
    let hitCount = 0;
    const radius = gctx.lineWidth * 0.75;
    const r2 = radius * radius;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const lengthSquared = dx * dx + dy * dy;

    for (let i = 0; i < checkpoints.length; i++) {
      const cp = checkpoints[i];
      if (!cp.hit) {
        const t = lengthSquared === 0
          ? 0
          : Math.max(0, Math.min(1, ((cp.x - from.x) * dx + (cp.y - from.y) * dy) / lengthSquared));
        const nearestX = from.x + t * dx;
        const nearestY = from.y + t * dy;
        const offsetX = cp.x - nearestX;
        const offsetY = cp.y - nearestY;
        if (offsetX * offsetX + offsetY * offsetY <= r2) cp.hit = true;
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
    markCoverage(lastPt, lastPt);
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

    const { hitCount } = markCoverage(lastPt, p);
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
