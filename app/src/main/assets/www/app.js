(function () {
  "use strict";

  const STORAGE_KEY = "maggikiddoplay3d_v1";
  const defaultState = {
    completed: {}, // { "numbers_0": 3, ... }
    tts: true,
    sfx: true
  };

  let state = loadState();
  let currentScreen = "home";
  let currentWorld = null;
  let currentLevelIdx = 0;
  let lastSpeakText = "Hi! Pick a 3D game to play!";
  let audioCtx = null;

  // ---------- Storage ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return Object.assign({}, defaultState, JSON.parse(raw));
    } catch (_) {}
    return Object.assign({}, defaultState);
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function totalStars() {
    return Object.values(state.completed).reduce((a, b) => a + (b || 0), 0);
  }
  function totalDone() {
    return Object.keys(state.completed).length;
  }
  function worldDoneCount(worldId) {
    let c = 0;
    for (let i = 0; i < 12; i++) if (state.completed[`${worldId}_${i}`]) c++;
    return c;
  }

  // ---------- Audio / TTS / Haptics ----------
  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  }

  function playTone(freq, dur, type = "sine", vol = 0.14, delay = 0) {
    if (!state.sfx) return;
    ensureAudio();
    if (!audioCtx) return;
    const t = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  const sfx = {
    tap: () => playTone(520, 0.08, "triangle", 0.12),
    good: () => {
      playTone(523.25, 0.14, "triangle", 0.15, 0);
      playTone(659.25, 0.14, "triangle", 0.15, 0.08);
      playTone(783.99, 0.22, "triangle", 0.16, 0.16);
    },
    wrong: () => {
      playTone(240, 0.14, "sawtooth", 0.08, 0);
      playTone(190, 0.18, "sawtooth", 0.08, 0.1);
    },
    win: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 0.26, "triangle", 0.18, i * 0.09));
    }
  };

  function vibrate(ms = 25) {
    try {
      if (window.AndroidBridge && window.AndroidBridge.vibrate) {
        window.AndroidBridge.vibrate(ms);
      } else if (navigator.vibrate) {
        navigator.vibrate(ms);
      }
    } catch (_) {}
  }

  function speak(text) {
    lastSpeakText = text;
    if (!state.tts || !text) return;
    try {
      if (window.AndroidBridge && window.AndroidBridge.speak) {
        window.AndroidBridge.speak(text);
        return;
      }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US";
        u.rate = 0.94;
        u.pitch = 1.12;
        window.speechSynthesis.speak(u);
      }
    } catch (_) {}
  }

  function showToast(msg, bg = "#16a34a") {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.style.background = bg;
    el.classList.remove("hidden");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add("hidden"), 1100);
  }

  function cheerMascot() {
    const m = document.getElementById("game-mascot");
    if (!m) return;
    m.classList.remove("cheer");
    void m.offsetWidth;
    m.classList.add("cheer");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function updateHud() {
    document.getElementById("total-stars").textContent = totalStars();
    document.getElementById("btn-sound").textContent = state.sfx ? "🔊" : "🔇";
    document.getElementById("toggle-tts").textContent = state.tts ? "ON" : "OFF";
    document.getElementById("toggle-tts").className = `candy-btn small ${state.tts ? "green" : "pink"}`;
    document.getElementById("toggle-sfx").textContent = state.sfx ? "ON" : "OFF";
    document.getElementById("toggle-sfx").className = `candy-btn small ${state.sfx ? "green" : "pink"}`;
    document.getElementById("parent-progress").textContent = `${totalDone()} / 144`;
  }

  function setScreen(name) {
    currentScreen = name;
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(`screen-${name}`).classList.add("active");

    const back = document.getElementById("btn-back");
    const brand = document.getElementById("brand-badge");
    const lvlPill = document.getElementById("level-pill");
    const topTitle = document.getElementById("top-title");

    back.classList.toggle("hidden", name === "home");
    brand.classList.toggle("hidden", name !== "home");
    lvlPill.classList.toggle("hidden", name !== "game");
    topTitle.classList.toggle("hidden", name === "home" || name === "levels");
    updateHud();
  }

  // ---------- Home World Lobby ----------
  function renderHome() {
    const grid = document.getElementById("world-grid");
    grid.innerHTML = "";
    window.WORLDS.forEach(w => {
      const done = worldDoneCount(w.id);
      const pct = Math.round((done / 12) * 100);
      const card = document.createElement("button");
      card.className = "world-card";
      card.style.background = w.gradient;
      card.innerHTML = `
        <div class="world-icon-wrap"><img src="${w.icon}" alt="${w.title}" /></div>
        <div class="world-info">
          <div class="world-title">${w.title}</div>
          <div class="world-meta">${done} / 12 Done • ${w.badge}</div>
          <div class="world-progress"><div class="world-progress-fill" style="width:${pct}%"></div></div>
        </div>
      `;
      card.addEventListener("click", () => {
        sfx.tap();
        vibrate(18);
        openWorld(w);
      });
      grid.appendChild(card);
    });
    setScreen("home");
  }

  // ---------- Level Select ----------
  function openWorld(world) {
    currentWorld = world;
    document.getElementById("levels-world-title").textContent = world.title;
    document.getElementById("levels-world-desc").textContent = world.desc;
    const grid = document.getElementById("levels-grid");
    grid.innerHTML = "";
    for (let i = 0; i < 12; i++) {
      const stars = state.completed[`${world.id}_${i}`] || 0;
      const btn = document.createElement("button");
      btn.className = `lvl-btn ${stars > 0 ? "done" : ""}`;
      btn.innerHTML = `
        <span class="lvl-num">${i + 1}</span>
        <span class="lvl-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
      `;
      btn.addEventListener("click", () => {
        sfx.tap();
        vibrate(18);
        startLevel(world, i);
      });
      grid.appendChild(btn);
    }
    setScreen("levels");
    speak(`${world.title}. Pick a level!`);
  }

  // ---------- Win Celebration ----------
  function triggerWin() {
    const key = `${currentWorld.id}_${currentLevelIdx}`;
    state.completed[key] = 3;
    saveState();
    updateHud();
    sfx.win();
    vibrate(60);

    const overlay = document.getElementById("win-overlay");
    document.getElementById("win-title").textContent =
      currentLevelIdx === 11 ? "World Complete!" : "Awesome Job!";
    document.getElementById("win-sub").textContent =
      `${currentWorld.title} — Level ${currentLevelIdx + 1} Complete!`;
    document.getElementById("btn-win-next").textContent =
      currentLevelIdx === 11 ? "All Games →" : "Next Level →";
    overlay.classList.remove("hidden");
    speak("Awesome job! You earned three stars!");

    const conf = document.getElementById("confetti-layer");
    conf.innerHTML = "";
    const colors = ["#fde047", "#ff2ebd", "#38bdf8", "#4ade80", "#fb923c", "#a78bfa"];
    for (let i = 0; i < 36; i++) {
      const p = document.createElement("div");
      p.className = "confetti-piece";
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = `${Math.random() * 0.4}s`;
      p.style.animationDuration = `${1.4 + Math.random() * 0.9}s`;
      conf.appendChild(p);
    }
  }

  // ---------- Trophy Room ----------
  function renderTrophies() {
    document.getElementById("top-title").textContent = "Trophy Room";
    document.getElementById("trophy-summary").textContent =
      `${totalDone()} of 144 activities completed • ${totalStars()} / 432 Stars!`;
    const grid = document.getElementById("trophy-grid");
    grid.innerHTML = "";
    window.WORLDS.forEach(w => {
      const done = worldDoneCount(w.id);
      const unlocked = done >= 3;
      const card = document.createElement("div");
      card.className = `trophy-card ${unlocked ? "" : "locked"}`;
      card.innerHTML = `
        <img src="${w.icon}" alt="${w.title}" />
        <div>
          <div class="trophy-card-title">${w.title}</div>
          <div class="trophy-card-sub">${done}/12 Levels • ${unlocked ? "Sticker Unlocked! ★" : "Complete 3 to unlock"}</div>
        </div>
      `;
      grid.appendChild(card);
    });
    setScreen("trophies");
  }

  // ---------- Pointer Drag Helper ----------
  function makeDraggable(el, onDrop) {
    el.addEventListener("pointerdown", (e) => {
      if (el.classList.contains("done")) return;
      e.preventDefault();
      sfx.tap();
      vibrate(14);
      const rect = el.getBoundingClientRect();
      const ghost = el.cloneNode(true);
      ghost.classList.add("dragging-ghost");
      ghost.style.width = `${rect.width}px`;
      ghost.style.height = `${rect.height}px`;
      ghost.style.left = `${e.clientX}px`;
      ghost.style.top = `${e.clientY}px`;
      document.body.appendChild(ghost);

      let moved = false;
      const startX = e.clientX, startY = e.clientY;

      function onMove(ev) {
        if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 6) moved = true;
        ghost.style.left = `${ev.clientX}px`;
        ghost.style.top = `${ev.clientY}px`;
      }
      function onUp(ev) {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        ghost.remove();
        if (moved) {
          const hit = document.elementsFromPoint(ev.clientX, ev.clientY);
          onDrop(hit);
        }
      }
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  }

  // ---------- Shape SVG Helper ----------
  function shapeSvg(shape, color, size = 56, isHole = false) {
    const fill = isHole ? "#334155" : color;
    const stroke = isHole ? "#fef08a" : "#ffffff";
    const sw = isHole ? 3 : 3.5;
    const paths = {
      star: `<polygon points="50,6 62,36 94,38 69,58 77,90 50,72 23,90 31,58 6,38 38,36" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
      hex: `<polygon points="28,10 72,10 94,50 72,90 28,90 6,50" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
      circle: `<circle cx="50" cy="50" r="40" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`,
      square: `<rect x="14" y="14" width="72" height="72" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`,
      triangle: `<polygon points="50,10 92,86 8,86" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
      diamond: `<polygon points="50,6 92,50 50,94 8,50" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
      heart: `<path d="M50 86 C20 64 6 46 6 29 C6 15 17 6 30 6 C39 6 46 11 50 18 C54 11 61 6 70 6 C83 6 94 15 94 29 C94 46 80 64 50 86 Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`
    };
    return `<svg viewBox="0 0 100 100" width="${size}" height="${size}">${paths[shape] || paths.star}</svg>`;
  }

  // ---------- Start Activity ----------
  function startLevel(world, idx) {
    currentWorld = world;
    currentLevelIdx = idx;
    const data = window.ACTIVITIES[world.id][idx];
    const gameScreen = document.getElementById("screen-game");
    gameScreen.className = `screen active screen-${world.bg}`;
    document.getElementById("top-title").textContent = world.title;
    document.getElementById("level-pill").textContent = `Level ${idx + 1} / 12`;
    document.getElementById("bottom-banner-text").textContent = world.banner;

    const stage = document.getElementById("game-stage");
    stage.innerHTML = "";

    setScreen("game");
    if (data.speak) speak(data.speak);

    switch (world.id) {
      case "numbers": renderNumbers(stage, data); break;
      case "complete": renderComplete(stage, data); break;
      case "compare": renderCompare(stage, data); break;
      case "opposites": renderMatchGame(stage, data, "opposites"); break;
      case "colors": renderColors(stage, data); break;
      case "abc": renderMatchGame(stage, data, "abc"); break;
      case "odd": renderOdd(stage, data); break;
      case "shadow": renderMatchGame(stage, data, "shadow"); break;
      case "math": renderMath(stage, data); break;
      case "memory": renderMemory(stage, data); break;
      case "tracing": renderTracing(stage, data); break;
      case "words": renderWords(stage, data); break;
    }
  }

  // ---------- 1. Missing Numbers ----------
  function renderNumbers(stage, data) {
    let remaining = data.missing.length;
    let selectedJarVal = null;

    const board = document.createElement("div");
    board.className = "board-box";
    const row = document.createElement("div");
    row.className = "bee-row";

    const dropzones = {};
    data.seq.forEach((num, idx) => {
      const slot = document.createElement("div");
      slot.className = "bee-slot";
      const isMissing = data.missing.includes(idx);
      slot.innerHTML = `
        <img src="${window.IMG_MAP.bee}" class="bee-img" alt="Bee" />
        <div class="jar-wrap ${isMissing ? "jar-dropzone" : ""}" data-expect="${num}">
          <img src="${window.IMG_MAP.honey}" alt="Honey Jar" />
          <span class="jar-num">${isMissing ? "?" : num}</span>
        </div>
      `;
      const jarEl = slot.querySelector(".jar-wrap");
      if (isMissing) {
        dropzones[num] = jarEl;
        jarEl.addEventListener("click", () => {
          if (selectedJarVal !== null) tryPlaceNumber(selectedJarVal, jarEl);
        });
      }
      row.appendChild(slot);
    });
    board.appendChild(row);
    stage.appendChild(board);

    const tray = document.createElement("div");
    tray.className = "tray-box";
    const options = shuffle([...data.missing.map(i => data.seq[i]), ...data.extras]);

    function tryPlaceNumber(val, targetEl) {
      if (!targetEl || targetEl.dataset.filled === "1") return;
      const expect = Number(targetEl.dataset.expect);
      if (Number(val) === expect) {
        sfx.good();
        vibrate(30);
        cheerMascot();
        targetEl.dataset.filled = "1";
        targetEl.classList.remove("jar-dropzone", "highlight");
        targetEl.querySelector(".jar-num").textContent = expect;
        const srcBtn = tray.querySelector(`[data-val="${val}"]`);
        if (srcBtn) { srcBtn.style.opacity = "0.2"; srcBtn.style.pointerEvents = "none"; srcBtn.classList.add("done"); }
        selectedJarVal = null;
        showToast(`${expect}! Great job!`);
        speak(`${expect}!`);
        remaining--;
        if (remaining === 0) setTimeout(triggerWin, 450);
      } else {
        sfx.wrong();
        showToast("Try again!", "#ef4444");
      }
    }

    options.forEach(val => {
      const btn = document.createElement("div");
      btn.className = "jar-wrap drag-jar";
      btn.dataset.val = val;
      btn.innerHTML = `<img src="${window.IMG_MAP.honey}" alt="${val}" /><span class="jar-num">${val}</span>`;
      btn.addEventListener("click", () => {
        if (btn.classList.contains("done")) return;
        sfx.tap();
        tray.querySelectorAll(".drag-jar").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        selectedJarVal = val;
      });
      makeDraggable(btn, (hits) => {
        const dz = hits.find(el => el.classList && el.classList.contains("jar-dropzone"));
        if (dz) tryPlaceNumber(val, dz);
      });
      tray.appendChild(btn);
    });
    stage.appendChild(tray);
  }

  // ---------- 2. Complete the Picture ----------
  function renderComplete(stage, data) {
    let remaining = data.targets.length;
    let selectedPiece = null;

    const board = document.createElement("div");
    board.className = "board-box board-white";
    const row = document.createElement("div");
    row.className = "puzzle-row";

    const tray = document.createElement("div");
    tray.className = "tray-box";

    function tryPlace(pieceKey, cardEl, pieceBtn) {
      if (cardEl.dataset.filled === "1") return;
      if (cardEl.dataset.expect === pieceKey) {
        sfx.good();
        vibrate(28);
        cheerMascot();
        cardEl.dataset.filled = "1";
        const overlay = cardEl.querySelector(".half-missing-overlay, .shape-hole");
        if (overlay) {
          if (data.mode === "shape") {
            const t = data.targets.find(x => x.shape === pieceKey);
            overlay.innerHTML = shapeSvg(t.shape, t.color, 64, false);
          } else {
            overlay.remove();
          }
        }
        if (pieceBtn) { pieceBtn.style.opacity = "0.2"; pieceBtn.style.pointerEvents = "none"; pieceBtn.classList.add("done"); }
        selectedPiece = null;
        showToast("Perfect fit!");
        remaining--;
        if (remaining === 0) setTimeout(triggerWin, 450);
      } else {
        sfx.wrong();
        showToast("Try the other piece!", "#ef4444");
      }
    }

    if (data.mode === "half") {
      data.targets.forEach(name => {
        const card = document.createElement("div");
        card.className = "puzzle-card";
        card.dataset.expect = name;
        card.innerHTML = `<img src="${window.IMG_MAP[name]}" alt="${name}" /><div class="half-missing-overlay">?</div>`;
        card.addEventListener("click", () => {
          if (selectedPiece) tryPlace(selectedPiece.key, card, selectedPiece.btn);
        });
        row.appendChild(card);
      });
      const pieceNames = shuffle([...data.targets, ...data.distractors]);
      pieceNames.forEach(name => {
        const btn = document.createElement("button");
        btn.className = "puzzle-piece-btn";
        btn.innerHTML = `<img src="${window.IMG_MAP[name]}" class="half-crop-img" alt="${name}" />`;
        btn.addEventListener("click", () => {
          sfx.tap();
          tray.querySelectorAll(".puzzle-piece-btn").forEach(b => b.classList.remove("selected"));
          btn.classList.add("selected");
          selectedPiece = { key: name, btn };
        });
        makeDraggable(btn, (hits) => {
          const card = hits.find(el => el.classList && el.classList.contains("puzzle-card"));
          if (card) tryPlace(name, card, btn);
        });
        tray.appendChild(btn);
      });
    } else {
      data.targets.forEach(t => {
        const card = document.createElement("div");
        card.className = "puzzle-card pink";
        card.dataset.expect = t.shape;
        card.innerHTML = `<img src="${window.IMG_MAP[t.img]}" alt="${t.img}" /><div class="shape-hole">${shapeSvg(t.shape, t.color, 64, true)}</div>`;
        card.addEventListener("click", () => {
          if (selectedPiece) tryPlace(selectedPiece.key, card, selectedPiece.btn);
        });
        row.appendChild(card);
      });
      shuffle(data.targets).forEach(t => {
        const btn = document.createElement("button");
        btn.className = "puzzle-piece-btn";
        btn.innerHTML = shapeSvg(t.shape, t.color, 62, false);
        btn.addEventListener("click", () => {
          sfx.tap();
          tray.querySelectorAll(".puzzle-piece-btn").forEach(b => b.classList.remove("selected"));
          btn.classList.add("selected");
          selectedPiece = { key: t.shape, btn };
        });
        makeDraggable(btn, (hits) => {
          const card = hits.find(el => el.classList && el.classList.contains("puzzle-card"));
          if (card) tryPlace(t.shape, card, btn);
        });
        tray.appendChild(btn);
      });
    }

    board.appendChild(row);
    stage.appendChild(board);
    stage.appendChild(tray);
  }

  // ---------- 3. Count & Compare ----------
  function renderCompare(stage, data) {
    const ribbon = document.createElement("div");
    ribbon.className = "prompt-ribbon";
    ribbon.textContent = data.label;
    stage.appendChild(ribbon);

    if (data.mode === "size") {
      const targetSize = data.goal === "biggest" ? Math.max(...data.sizes) : Math.min(...data.sizes);
      const grid = document.createElement("div");
      grid.className = "compare-grid-4";
      data.sizes.forEach(sz => {
        const card = document.createElement("button");
        card.className = "compare-card";
        card.innerHTML = `<img src="${window.IMG_MAP[data.img]}" style="width:${sz}px;height:${sz}px;object-fit:contain;" alt="item" />`;
        card.addEventListener("click", () => {
          if (sz === targetSize) {
            card.classList.add("correct");
            sfx.good(); cheerMascot(); vibrate(30);
            showToast(data.goal === "biggest" ? "Yes! Biggest!" : "Yes! Smallest!");
            setTimeout(triggerWin, 480);
          } else {
            card.classList.add("wrong");
            sfx.wrong();
            setTimeout(() => card.classList.remove("wrong"), 380);
          }
        });
        grid.appendChild(card);
      });
      stage.appendChild(grid);
    } else {
      const isLeftWin = data.goal === "more" ? data.left > data.right : data.left < data.right;
      const split = document.createElement("div");
      split.className = "compare-split-2";
      [data.left, data.right].forEach((count, idx) => {
        const card = document.createElement("button");
        card.className = "count-card";
        for (let k = 0; k < count; k++) {
          const im = document.createElement("img");
          im.src = window.IMG_MAP[data.img];
          im.className = "count-item-img";
          card.appendChild(im);
        }
        card.addEventListener("click", () => {
          const win = (idx === 0 && isLeftWin) || (idx === 1 && !isLeftWin);
          if (win) {
            card.classList.add("correct");
            sfx.good(); cheerMascot(); vibrate(30);
            showToast(`${count}! Correct!`);
            setTimeout(triggerWin, 480);
          } else {
            card.classList.add("wrong");
            sfx.wrong();
            setTimeout(() => card.classList.remove("wrong"), 380);
          }
        });
        split.appendChild(card);
      });
      stage.appendChild(split);
    }
  }

  // ---------- 4, 6, 8. Glowing Line Matching (Opposites / ABC / Shadow) ----------
  function renderMatchGame(stage, data, mode) {
    let pairs = [];
    if (mode === "opposites") {
      pairs = data.pairs.map((p, i) => ({
        id: i, color: p.color,
        leftHtml: `<img src="${window.IMG_MAP[p.l.img]}" /><span class="match-word">${p.l.word}</span>`,
        rightHtml: `<img src="${window.IMG_MAP[p.r.img]}" /><span class="match-word">${p.r.word}</span>`,
        speak: `${p.l.word} and ${p.r.word}!`
      }));
    } else if (mode === "abc") {
      pairs = data.pairs.map((p, i) => ({
        id: i, color: p.c,
        leftHtml: `<span class="match-letter" style="color:${p.c}">${p.ch}</span>`,
        rightHtml: `<img src="${window.IMG_MAP[p.img]}" /><span class="match-word">${p.w}</span>`,
        speak: `${p.ch} is for ${p.w}!`
      }));
    } else {
      const cols = ["#22c55e", "#f59e0b", "#0ea5e9"];
      pairs = data.items.map((name, i) => ({
        id: i, color: cols[i % cols.length],
        leftHtml: `<img src="${window.IMG_MAP[name]}" alt="${name}" />`,
        rightHtml: `<img src="${window.IMG_MAP[name]}" alt="shadow" />`,
        rightShadow: true,
        speak: `Great shadow match!`
      }));
    }

    const wrap = document.createElement("div");
    wrap.className = "board-box";
    const board = document.createElement("div");
    board.className = "match-board";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "match-svg");
    board.appendChild(svg);

    const leftCol = document.createElement("div");
    leftCol.className = "match-col left";
    const rightCol = document.createElement("div");
    rightCol.className = "match-col right";

    let selLeft = null;
    let matchedCount = 0;

    function drawLine(lEl, rEl, color) {
      const bRect = board.getBoundingClientRect();
      const lDot = lEl.querySelector(".match-dot").getBoundingClientRect();
      const rDot = rEl.querySelector(".match-dot").getBoundingClientRect();
      const x1 = lDot.left + lDot.width / 2 - bRect.left;
      const y1 = lDot.top + lDot.height / 2 - bRect.top;
      const x2 = rDot.left + rDot.width / 2 - bRect.left;
      const y2 = rDot.top + rDot.height / 2 - bRect.top;

      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", x1);
      line.setAttribute("y1", y1);
      line.setAttribute("x2", x2);
      line.setAttribute("y2", y2);
      line.setAttribute("stroke", color);
      line.setAttribute("stroke-width", "10");
      line.setAttribute("stroke-linecap", "round");
      svg.appendChild(line);
    }

    pairs.forEach(p => {
      const tile = document.createElement("div");
      tile.className = "match-tile";
      tile.dataset.id = p.id;
      tile.innerHTML = `${p.leftHtml}<span class="match-dot"></span>`;
      tile.addEventListener("click", () => {
        if (tile.classList.contains("matched")) return;
        sfx.tap();
        leftCol.querySelectorAll(".match-tile").forEach(t => t.classList.remove("selected"));
        tile.classList.add("selected");
        selLeft = { el: tile, pair: p };
      });
      leftCol.appendChild(tile);
    });

    shuffle(pairs).forEach(p => {
      const tile = document.createElement("div");
      tile.className = `match-tile ${p.rightShadow ? "shadow" : ""}`;
      tile.dataset.id = p.id;
      tile.innerHTML = `<span class="match-dot"></span>${p.rightHtml}`;
      tile.addEventListener("click", () => {
        if (tile.classList.contains("matched") || !selLeft) return;
        if (Number(tile.dataset.id) === selLeft.pair.id) {
          selLeft.el.classList.remove("selected");
          selLeft.el.classList.add("matched");
          tile.classList.add("matched");
          drawLine(selLeft.el, tile, selLeft.pair.color);
          sfx.good(); cheerMascot(); vibrate(28);
          speak(selLeft.pair.speak);
          showToast("Matched! ★");
          selLeft = null;
          matchedCount++;
          if (matchedCount === pairs.length) setTimeout(triggerWin, 520);
        } else {
          tile.classList.add("wrong");
          sfx.wrong();
          setTimeout(() => tile.classList.remove("wrong"), 360);
        }
      });
      rightCol.appendChild(tile);
    });

    board.appendChild(leftCol);
    board.appendChild(rightCol);
    wrap.appendChild(board);
    stage.appendChild(wrap);
  }

  // ---------- 5. Color Sorting Baskets ----------
  function renderColors(stage, data) {
    let remaining = data.items.length;
    let selectedCard = null;

    const topRow = document.createElement("div");
    topRow.className = "sort-items-row";

    const basketsRow = document.createElement("div");
    basketsRow.className = "baskets-row";

    function trySort(color, cardEl) {
      if (cardEl.classList.contains("done")) return;
      if (cardEl.dataset.color === color) {
        cardEl.classList.add("done");
        cardEl.classList.remove("selected");
        sfx.good(); cheerMascot(); vibrate(26);
        showToast(`${color.toUpperCase()}! Yay!`);
        speak(color);
        selectedCard = null;
        remaining--;
        if (remaining === 0) setTimeout(triggerWin, 450);
      } else {
        sfx.wrong();
        showToast("Wrong basket!", "#ef4444");
      }
    }

    data.items.forEach(item => {
      const card = document.createElement("div");
      card.className = "sort-card";
      card.dataset.color = item.c;
      card.innerHTML = `<img src="${window.IMG_MAP[item.img]}" alt="${item.img}" />`;
      card.addEventListener("click", () => {
        if (card.classList.contains("done")) return;
        sfx.tap();
        topRow.querySelectorAll(".sort-card").forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        selectedCard = card;
      });
      makeDraggable(card, (hits) => {
        const b = hits.find(el => el.classList && el.classList.contains("basket-zone"));
        if (b) trySort(b.dataset.color, card);
      });
      topRow.appendChild(card);
    });

    [
      { color: "blue", img: "bBlue", label: "BLUE" },
      { color: "green", img: "bGreen", label: "GREEN" },
      { color: "red", img: "bRed", label: "RED" }
    ].forEach(b => {
      const zone = document.createElement("div");
      zone.className = "basket-zone";
      zone.dataset.color = b.color;
      zone.innerHTML = `<img src="${window.IMG_MAP[b.img]}" alt="${b.label}" /><span class="basket-label">${b.label}</span>`;
      zone.addEventListener("click", () => {
        if (selectedCard) trySort(b.color, selectedCard);
      });
      basketsRow.appendChild(zone);
    });

    stage.appendChild(topRow);
    stage.appendChild(basketsRow);
  }

  // ---------- 7. Odd One Out ----------
  function renderOdd(stage, data) {
    const ribbon = document.createElement("div");
    ribbon.className = "prompt-ribbon";
    ribbon.textContent = "Tap the Odd One Out!";
    stage.appendChild(ribbon);

    const grid = document.createElement("div");
    grid.className = "odd-grid";
    data.items.forEach((name, idx) => {
      const card = document.createElement("button");
      card.className = "odd-card";
      card.innerHTML = `<img src="${window.IMG_MAP[name]}" alt="${name}" />`;
      card.addEventListener("click", () => {
        if (idx === data.answer) {
          card.classList.add("correct");
          sfx.good(); cheerMascot(); vibrate(30);
          showToast("Found it! ★");
          setTimeout(triggerWin, 450);
        } else {
          card.classList.add("wrong");
          sfx.wrong();
          setTimeout(() => card.classList.remove("wrong"), 360);
        }
      });
      grid.appendChild(card);
    });
    stage.appendChild(grid);
  }

  // ---------- 9. Patterns & Early Math ----------
  function renderMath(stage, data) {
    const board = document.createElement("div");
    board.className = "board-box";
    const tray = document.createElement("div");
    tray.className = "tray-box";

    if (data.mode === "pattern") {
      const ribbon = document.createElement("div");
      ribbon.className = "prompt-ribbon";
      ribbon.textContent = "What Comes Next?";
      stage.appendChild(ribbon);

      const list = data.imgs || data.seq;
      const row = document.createElement("div");
      row.className = "pattern-row";
      list.forEach(name => {
        const s = document.createElement("div");
        s.className = "pattern-slot";
        s.innerHTML = `<img src="${window.IMG_MAP[name]}" alt="${name}" />`;
        row.appendChild(s);
      });
      const q = document.createElement("div");
      q.className = "pattern-slot missing";
      q.textContent = "?";
      row.appendChild(q);
      board.appendChild(row);

      shuffle(data.choices).forEach(name => {
        const btn = document.createElement("button");
        btn.className = "puzzle-piece-btn";
        btn.innerHTML = `<img src="${window.IMG_MAP[name]}" style="width:66px;height:66px;object-fit:contain;" />`;
        btn.addEventListener("click", () => {
          if (name === data.answer) {
            q.innerHTML = `<img src="${window.IMG_MAP[name]}" />`;
            q.classList.remove("missing");
            sfx.good(); cheerMascot(); vibrate(30);
            showToast("Pattern Complete!");
            setTimeout(triggerWin, 450);
          } else {
            btn.classList.add("wrong");
            sfx.wrong();
            setTimeout(() => btn.classList.remove("wrong"), 360);
          }
        });
        tray.appendChild(btn);
      });
    } else {
      const ans = data.a + data.b;
      const ribbon = document.createElement("div");
      ribbon.className = "prompt-ribbon";
      ribbon.textContent = `${data.a} + ${data.b} = ?`;
      stage.appendChild(ribbon);

      const expr = document.createElement("div");
      expr.className = "math-expr";
      const g1 = document.createElement("div"); g1.className = "math-group";
      for (let i = 0; i < data.a; i++) g1.innerHTML += `<img src="${window.IMG_MAP[data.img]}" />`;
      const plus = document.createElement("div"); plus.className = "math-op"; plus.textContent = "+";
      const g2 = document.createElement("div"); g2.className = "math-group";
      for (let i = 0; i < data.b; i++) g2.innerHTML += `<img src="${window.IMG_MAP[data.img]}" />`;
      expr.appendChild(g1); expr.appendChild(plus); expr.appendChild(g2);
      board.appendChild(expr);

      shuffle(data.choices).forEach(num => {
        const btn = document.createElement("button");
        btn.className = "math-choice-btn";
        btn.textContent = num;
        btn.addEventListener("click", () => {
          if (num === ans) {
            sfx.good(); cheerMascot(); vibrate(30);
            showToast(`${ans}! Awesome math!`);
            setTimeout(triggerWin, 450);
          } else {
            btn.classList.add("wrong");
            sfx.wrong();
            setTimeout(() => btn.classList.remove("wrong"), 360);
          }
        });
        tray.appendChild(btn);
      });
    }

    stage.appendChild(board);
    stage.appendChild(tray);
  }

  // ---------- 10. Memory Flip ----------
  function renderMemory(stage, data) {
    const cards = shuffle(data.pairs.flatMap(name => [name, name])).map((name, idx) => ({
      id: idx,
      name,
      flipped: false,
      matched: false
    }));
    const grid = document.createElement("div");
    grid.className = `memory-grid cols-${data.pairs.length}`;

    let firstCard = null;
    let locked = false;
    let matchedCount = 0;

    cards.forEach(card => {
      const button = document.createElement("button");
      button.className = "mem-card";
      button.type = "button";
      button.setAttribute("aria-label", "Face-down card");
      button.innerHTML = `
        <span class="mem-inner">
          <span class="mem-face mem-front">?</span>
          <span class="mem-face mem-back">
            <img src="${window.IMG_MAP[card.name]}" alt="${card.name}" />
          </span>
        </span>
      `;
      button.addEventListener("click", () => {
        if (locked || card.flipped || card.matched) return;
        sfx.tap();
        card.flipped = true;
        button.classList.add("flipped");
        button.setAttribute("aria-label", card.name);

        if (!firstCard) {
          firstCard = { card, button };
          return;
        }

        if (firstCard.card.name === card.name) {
          firstCard.card.matched = true;
          card.matched = true;
          firstCard.button.classList.add("matched");
          button.classList.add("matched");
          sfx.good();
          cheerMascot();
          vibrate(28);
          matchedCount++;
          firstCard = null;
          if (matchedCount === data.pairs.length) setTimeout(triggerWin, 450);
          return;
        }

        locked = true;
        const previous = firstCard;
        firstCard = null;
        sfx.wrong();
        setTimeout(() => {
          previous.card.flipped = false;
          card.flipped = false;
          previous.button.classList.remove("flipped");
          button.classList.remove("flipped");
          previous.button.setAttribute("aria-label", "Face-down card");
          button.setAttribute("aria-label", "Face-down card");
          locked = false;
        }, 850);
      });
      grid.appendChild(button);
    });

    stage.appendChild(grid);
  }

  // ---------- 11. Letter & Number Tracing ----------
  function renderTracing(stage, data) {
    const prompt = document.createElement("div");
    prompt.className = "prompt-ribbon";
    prompt.textContent = data.hint;

    const wrap = document.createElement("div");
    wrap.className = "trace-wrap";
    const guide = document.createElement("div");
    guide.className = "trace-guide";
    guide.textContent = data.ch;

    const canvas = document.createElement("canvas");
    canvas.className = "trace-canvas";
    canvas.setAttribute("aria-label", `Trace ${data.ch}`);
    wrap.appendChild(guide);
    wrap.appendChild(canvas);

    const controls = document.createElement("div");
    controls.className = "trace-controls";
    const meter = document.createElement("div");
    meter.className = "trace-meter";
    meter.setAttribute("role", "progressbar");
    meter.setAttribute("aria-label", "Tracing progress");
    meter.setAttribute("aria-valuemin", "0");
    meter.setAttribute("aria-valuemax", "100");
    const fill = document.createElement("div");
    fill.className = "trace-meter-fill";
    meter.appendChild(fill);

    const clear = document.createElement("button");
    clear.className = "candy-btn pink";
    clear.type = "button";
    clear.textContent = "Clear";
    const done = document.createElement("button");
    done.className = "candy-btn green";
    done.type = "button";
    done.textContent = "Done";
    controls.append(meter, clear, done);
    stage.append(prompt, wrap, controls);

    const context = canvas.getContext("2d");
    let drawing = false;
    let distance = 0;
    let previousPoint = null;
    let completed = false;
    const requiredDistance = 420;

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.lineCap = "round";
      context.lineJoin = "round";
      context.lineWidth = 12;
      context.shadowBlur = 8;
      context.shadowColor = "#f472b6";
    }

    function pointFromEvent(event) {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function updateProgress() {
      const progress = Math.min(100, Math.round((distance / requiredDistance) * 100));
      fill.style.width = `${progress}%`;
      meter.setAttribute("aria-valuenow", progress);
    }

    resizeCanvas();
    canvas.addEventListener("pointerdown", event => {
      event.preventDefault();
      drawing = true;
      previousPoint = pointFromEvent(event);
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove", event => {
      if (!drawing || !previousPoint) return;
      const point = pointFromEvent(event);
      const length = Math.hypot(point.x - previousPoint.x, point.y - previousPoint.y);
      distance += length;
      context.strokeStyle = `hsl(${(distance * 2) % 360} 95% 58%)`;
      context.beginPath();
      context.moveTo(previousPoint.x, previousPoint.y);
      context.lineTo(point.x, point.y);
      context.stroke();
      previousPoint = point;
      updateProgress();
    });
    function stopDrawing() {
      drawing = false;
      previousPoint = null;
    }
    canvas.addEventListener("pointerup", stopDrawing);
    canvas.addEventListener("pointercancel", stopDrawing);
    clear.addEventListener("click", () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      distance = 0;
      updateProgress();
      sfx.tap();
    });
    done.addEventListener("click", () => {
      if (completed) return;
      if (distance < requiredDistance) {
        showToast("Keep tracing to fill the bar!", "#0ea5e9");
        return;
      }
      completed = true;
      sfx.good();
      cheerMascot();
      vibrate(30);
      speak(`${data.ch}! Great tracing!`);
      setTimeout(triggerWin, 450);
    });

  }

  // ---------- 12. Word Builder ----------
  function renderWords(stage, data) {
    const image = document.createElement("img");
    image.className = "word-hero-img";
    image.src = window.IMG_MAP[data.img];
    image.alt = data.img;

    const slots = document.createElement("div");
    slots.className = "word-slots-row";
    const letters = data.word.split("");
    const slotElements = letters.map(() => {
      const slot = document.createElement("div");
      slot.className = "word-slot";
      slot.setAttribute("aria-label", "Empty letter slot");
      slots.appendChild(slot);
      return slot;
    });

    const tray = document.createElement("div");
    tray.className = "tray-box";
    const phonics = {
      A: "ah", B: "buh", C: "kuh", D: "duh", E: "eh", F: "fff",
      G: "guh", H: "huh", I: "ih", K: "kuh", L: "lll", M: "mmm",
      N: "nnn", O: "oh", P: "puh", R: "rrr", S: "sss", T: "tuh",
      U: "uh", Y: "yuh"
    };
    let nextLetter = 0;

    shuffle([...letters, ...data.extras]).forEach(letter => {
      const tile = document.createElement("button");
      tile.className = "letter-tile-btn";
      tile.type = "button";
      tile.textContent = letter;
      tile.setAttribute("aria-label", `Letter ${letter}`);
      tile.addEventListener("click", () => {
        if (tile.classList.contains("used")) return;
        if (letter === letters[nextLetter]) {
          tile.classList.add("used");
          const slot = slotElements[nextLetter];
          slot.textContent = letter;
          slot.classList.add("filled");
          slot.setAttribute("aria-label", `Letter ${letter}`);
          nextLetter++;
          sfx.good();
          speak(`${letter}, ${phonics[letter] || letter}`);
          if (nextLetter === letters.length) {
            showToast(`${data.word}! Great spelling!`);
            speak(data.word);
            cheerMascot();
            vibrate(30);
            setTimeout(triggerWin, 500);
          }
        } else {
          tile.classList.add("wrong");
          sfx.wrong();
          setTimeout(() => tile.classList.remove("wrong"), 360);
        }
      });
      tray.appendChild(tile);
    });

    stage.append(image, slots, tray);
  }

  // ---------- Parental Gate ----------
  function openParentalGate() {
    const a = 4 + Math.floor(Math.random() * 6);
    const b = 3 + Math.floor(Math.random() * 6);
    const sum = a + b;
    document.getElementById("gate-question").textContent = `${a} + ${b} = ?`;
    document.getElementById("gate-error").textContent = "";
    document.getElementById("parent-gate-view").classList.remove("hidden");
    document.getElementById("parent-settings-view").classList.add("hidden");
    const opts = shuffle([sum, sum + 2, sum - 1]);
    const container = document.getElementById("gate-options");
    container.innerHTML = "";
    opts.forEach(val => {
      const btn = document.createElement("button");
      btn.className = "candy-btn blue";
      btn.textContent = val;
      btn.addEventListener("click", () => {
        if (val === sum) {
          sfx.good();
          document.getElementById("parent-gate-view").classList.add("hidden");
          document.getElementById("parent-settings-view").classList.remove("hidden");
          updateHud();
        } else {
          sfx.wrong();
          document.getElementById("gate-error").textContent = "Oops! Try again.";
        }
      });
      container.appendChild(btn);
    });
    document.getElementById("parent-overlay").classList.remove("hidden");
  }

  // ---------- Navigation & Hardware Back ----------
  function goBack() {
    sfx.tap();
    if (!document.getElementById("win-overlay").classList.contains("hidden")) {
      document.getElementById("win-overlay").classList.add("hidden");
      return true;
    }
    if (!document.getElementById("parent-overlay").classList.contains("hidden")) {
      document.getElementById("parent-overlay").classList.add("hidden");
      return true;
    }
    if (currentScreen === "game") {
      openWorld(currentWorld);
      return true;
    }
    if (currentScreen === "levels" || currentScreen === "trophies") {
      renderHome();
      return true;
    }
    return false;
  }
  window.__handleAndroidBack = goBack;

  // ---------- Wire UI Events ----------
  document.getElementById("btn-back").addEventListener("click", goBack);
  document.getElementById("btn-stars").addEventListener("click", () => { sfx.tap(); renderTrophies(); });
  document.getElementById("btn-sound").addEventListener("click", () => {
    state.sfx = !state.sfx;
    saveState(); updateHud();
    if (state.sfx) sfx.tap();
  });
  document.getElementById("btn-speak").addEventListener("click", () => { sfx.tap(); speak(lastSpeakText); });
  document.getElementById("btn-parents").addEventListener("click", () => { sfx.tap(); openParentalGate(); });
  document.getElementById("btn-close-parent").addEventListener("click", () => {
    document.getElementById("parent-overlay").classList.add("hidden");
  });
  document.getElementById("toggle-tts").addEventListener("click", () => {
    state.tts = !state.tts; saveState(); updateHud();
  });
  document.getElementById("toggle-sfx").addEventListener("click", () => {
    state.sfx = !state.sfx; saveState(); updateHud();
  });
  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    state.completed = {}; saveState(); updateHud();
    showToast("Progress reset!", "#0ea5e9");
    renderHome();
    document.getElementById("parent-overlay").classList.add("hidden");
  });
  document.getElementById("btn-win-replay").addEventListener("click", () => {
    document.getElementById("win-overlay").classList.add("hidden");
    startLevel(currentWorld, currentLevelIdx);
  });
  document.getElementById("btn-win-next").addEventListener("click", () => {
    document.getElementById("win-overlay").classList.add("hidden");
    if (currentLevelIdx < 11) {
      startLevel(currentWorld, currentLevelIdx + 1);
    } else {
      renderHome();
    }
  });

  // Boot!
  renderHome();
})();
