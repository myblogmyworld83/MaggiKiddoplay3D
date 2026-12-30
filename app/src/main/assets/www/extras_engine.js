// MaggiKiddoplay3D v2.0 — Renderers for 5 Original Arcade Math Games & 12 English Tenses
// Exposes window.EXTRAS_RENDER(worldId, stage, data, ctx)

window.EXTRAS_RENDER = function (worldId, stage, data, ctx) {
  const { sfx, vibrate, speak, showToast, cheerMascot, triggerWin, shuffle } = ctx;

  function slimeSvg(color) {
    return `<svg class="slime-bob" width="110" height="104" viewBox="0 0 110 104">
      <path d="M16,78 C14,42 30,18 55,18 C80,18 96,42 94,78 C95,90 82,96 72,91 C63,87 60,96 52,92 C44,88 38,96 29,92 C20,88 16,86 16,78 Z" fill="${color}" stroke="#ffffff" stroke-width="4"/>
      <ellipse cx="38" cy="36" rx="9" ry="5" fill="rgba(255,255,255,0.45)" transform="rotate(-18 38 36)"/>
      <circle cx="40" cy="54" r="9" fill="#fff"/><circle cx="38" cy="54" r="4.5" fill="#0f172a"/>
      <circle cx="70" cy="54" r="9" fill="#fff"/><circle cx="68" cy="54" r="4.5" fill="#0f172a"/>
      <path d="M40,70 Q55,80 70,70" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  }

  function fishSvg(color) {
    return `<svg width="116" height="72" viewBox="0 0 116 72">
      <polygon points="88,36 112,16 112,56" fill="${color}" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="52" cy="36" rx="42" ry="26" fill="${color}" stroke="#fff" stroke-width="3.5"/>
      <circle cx="26" cy="29" r="6" fill="#fff"/><circle cx="24" cy="29" r="3" fill="#0f172a"/>
      <path d="M12,40 Q18,45 24,42" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }

  // ---------- 1. SLIME BLASTER ----------
  if (worldId === "slimebattle") {
    const scene = document.createElement("div");
    scene.className = "arcade-scene scene-slime";
    scene.innerHTML = `
      <div class="arcade-top-row">
        <div class="arcade-coin-pill">★ +3</div>
        <div class="arcade-eq-pill">${data.eq} ?</div>
        <div class="arcade-coin-pill">⚡ ZAP</div>
      </div>
      <div class="slime-arena">
        <img src="assets/mascot_thumb.webp" class="slime-hero" alt="Hero" />
        <div class="star-beam" id="star-beam"></div>
        <div class="slime-monster-wrap" id="slime-wrap">${slimeSvg(data.color || "#4ade80")}</div>
      </div>
      <div class="arcade-choices" id="slime-opts"></div>
    `;
    stage.appendChild(scene);
    speak(data.eq.replace("=", "equals what?"));

    const optsBox = scene.querySelector("#slime-opts");
    const slimeWrap = scene.querySelector("#slime-wrap");
    const beam = scene.querySelector("#star-beam");

    shuffle(data.opts).forEach(val => {
      const btn = document.createElement("button");
      btn.className = "arcade-btn";
      btn.textContent = val;
      btn.addEventListener("click", () => {
        if (val === data.ans) {
          btn.classList.add("correct");
          beam.classList.add("fire");
          sfx.good(); vibrate(35); cheerMascot();
          setTimeout(() => slimeWrap.classList.add("hit"), 120);
          showToast(`ZAP! ${window.randomPraise ? window.randomPraise() : "Nice!"}`);
          setTimeout(triggerWin, 620);
        } else {
          btn.classList.add("wrong");
          slimeWrap.classList.add("closer");
          sfx.wrong();
          setTimeout(() => {
            btn.classList.remove("wrong");
            slimeWrap.classList.remove("closer");
          }, 420);
        }
      });
      optsBox.appendChild(btn);
    });
    return true;
  }

  // ---------- 2. RESCUE FRIEND CAGE ----------
  if (worldId === "rescuecage") {
    let step = 0;
    const total = data.qs.length;
    const scene = document.createElement("div");
    scene.className = "arcade-scene scene-cage";
    scene.innerHTML = `
      <div class="arcade-top-row">
        <div class="cage-locks" id="cage-locks">
          ${data.qs.map((_, i) => `<div class="lock-badge" data-i="${i}">🔒</div>`).join("")}
        </div>
        <div class="arcade-eq-pill" id="cage-eq"></div>
        <div class="arcade-coin-pill">SAVE!</div>
      </div>
      <div class="cage-stage">
        <div class="cage-box" id="cage-box">
          <img src="${window.IMG_MAP[data.friend] || window.IMG_MAP.duck}" alt="${data.friend}" />
          <div class="cage-bars"></div>
        </div>
      </div>
      <div class="arcade-choices" id="cage-opts"></div>
    `;
    stage.appendChild(scene);

    function renderStep() {
      const q = data.qs[step];
      scene.querySelector("#cage-eq").textContent = `${q.eq} ?`;
      speak(q.eq.replace("=", "equals what?"));
      const box = scene.querySelector("#cage-opts");
      box.innerHTML = "";
      shuffle(q.opts).forEach(val => {
        const btn = document.createElement("button");
        btn.className = "arcade-btn";
        btn.textContent = val;
        btn.addEventListener("click", () => {
          if (val === q.ans) {
            btn.classList.add("correct");
            sfx.good(); vibrate(28); cheerMascot();
            const lk = scene.querySelector(`.lock-badge[data-i="${step}"]`);
            if (lk) { lk.classList.add("unlocked"); lk.textContent = "🔓"; }
            step++;
            if (step >= total) {
              scene.querySelector("#cage-box").classList.add("open");
              showToast("Friend rescued! ★");
              speak("Yay! You rescued your friend!");
              setTimeout(triggerWin, 720);
            } else {
              showToast("Lock opened!");
              setTimeout(renderStep, 420);
            }
          } else {
            btn.classList.add("wrong");
            sfx.wrong();
            setTimeout(() => btn.classList.remove("wrong"), 340);
          }
        });
        box.appendChild(btn);
      });
    }
    renderStep();
    return true;
  }

  // ---------- 3. NUMBER FISHING ----------
  if (worldId === "fishing") {
    const colors = ["#ec4899", "#22c55e", "#f59e0b", "#a855f7"];
    const scene = document.createElement("div");
    scene.className = "arcade-scene scene-fishing";
    scene.innerHTML = `
      <div class="arcade-top-row">
        <div class="arcade-coin-pill">🎣 FISH</div>
        <div class="arcade-eq-pill">${data.eq} = ?</div>
        <div class="arcade-coin-pill">SPLASH</div>
      </div>
      <div class="fish-pond" id="fish-pond"></div>
    `;
    stage.appendChild(scene);
    speak(`Catch the fish for ${data.eq}`);

    const pond = scene.querySelector("#fish-pond");
    shuffle(data.fish).forEach((num, idx) => {
      const btn = document.createElement("button");
      btn.className = "fish-btn";
      btn.innerHTML = `${fishSvg(colors[idx % colors.length])}<span class="fish-num">${num}</span>`;
      btn.addEventListener("click", () => {
        if (num === data.ans) {
          btn.classList.add("caught");
          sfx.good(); vibrate(30); cheerMascot();
          showToast(`${window.randomPraise ? window.randomPraise() : "Caught it!"}`);
          setTimeout(triggerWin, 580);
        } else {
          btn.classList.add("wrong");
          sfx.wrong();
          setTimeout(() => btn.classList.remove("wrong"), 360);
        }
      });
      pond.appendChild(btn);
    });
    return true;
  }

  // ---------- 4. SPACE CHAIN MATH ----------
  if (worldId === "spacechain") {
    const scene = document.createElement("div");
    scene.className = "arcade-scene scene-space";
    scene.innerHTML = `
      <div class="arcade-top-row">
        <div class="arcade-coin-pill">🚀 SPACE</div>
        <div class="arcade-eq-pill">Solve the Chain!</div>
        <div class="arcade-coin-pill">⭐ CHAIN</div>
      </div>
      <div class="space-chain">
        <div class="space-orb">${data.start}</div>
        <div class="space-op"><span>${data.ops[0]}</span><span>➜</span></div>
        <div class="space-orb">${data.mid[0]}</div>
        <div class="space-op"><span>${data.ops[1]}</span><span>➜</span></div>
        <div class="space-orb">${data.mid[1]}</div>
        <div class="space-op"><span>${data.ops[2]}</span><span>➜</span></div>
        <div class="space-orb target" id="space-target">?</div>
      </div>
      <div class="arcade-choices" id="space-opts"></div>
    `;
    stage.appendChild(scene);
    speak(`Start at ${data.mid[1]}, then ${data.ops[2]}`);

    const optsBox = scene.querySelector("#space-opts");
    shuffle(data.opts).forEach(val => {
      const btn = document.createElement("button");
      btn.className = "arcade-btn";
      btn.textContent = val;
      btn.addEventListener("click", () => {
        if (val === data.ans) {
          btn.classList.add("correct");
          scene.querySelector("#space-target").textContent = val;
          sfx.good(); vibrate(30); cheerMascot();
          showToast(`${window.randomPraise ? window.randomPraise() : "Star unlocked!"}`);
          setTimeout(triggerWin, 520);
        } else {
          btn.classList.add("wrong");
          sfx.wrong();
          setTimeout(() => btn.classList.remove("wrong"), 340);
        }
      });
      optsBox.appendChild(btn);
    });
    return true;
  }

  // ---------- 5. SNOWBALL MISSING NUMBER ----------
  if (worldId === "snowball") {
    const scene = document.createElement("div");
    scene.className = "arcade-scene scene-snow";
    scene.innerHTML = `
      <div class="arcade-top-row">
        <div class="arcade-coin-pill">❄️ SNOW</div>
        <div class="snow-sign" id="snow-sign">${data.eq}</div>
        <div class="arcade-coin-pill">🎯 TOSS</div>
      </div>
      <div class="snowballs-row" id="snow-balls"></div>
    `;
    stage.appendChild(scene);
    speak(data.eq.replace("?", "what number"));

    const row = scene.querySelector("#snow-balls");
    shuffle(data.balls).forEach(num => {
      const btn = document.createElement("button");
      btn.className = "snowball-btn";
      btn.textContent = num;
      btn.addEventListener("click", () => {
        if (num === data.ans) {
          btn.classList.add("correct");
          scene.querySelector("#snow-sign").textContent = data.eq.replace("?", num);
          sfx.good(); vibrate(30); cheerMascot();
          showToast(`Bullseye! ${window.randomPraise ? window.randomPraise() : "Awesome!"}`);
          setTimeout(triggerWin, 520);
        } else {
          btn.classList.add("wrong");
          sfx.wrong();
          setTimeout(() => btn.classList.remove("wrong"), 340);
        }
      });
      row.appendChild(btn);
    });
    return true;
  }

  // ---------- 6. ALL 12 ENGLISH TENSES ----------
  if (worldId.startsWith("t_")) {
    const qHtml = data.q.replace("___", `<span class="blank" id="tense-blank">?</span>`);
    const card = document.createElement("div");
    card.className = "tense-card";
    card.innerHTML = `
      <div class="tense-badges">
        <span class="tense-pill cat">${data.group} Tense</span>
        <span class="tense-pill formula">${data.name}: ${data.formula}</span>
      </div>
      <div class="tense-example-box">
        <div class="tense-example-text">💡 Example: ${data.ex}</div>
        <button class="candy-btn blue small" id="btn-hear-ex">🔊 Hear</button>
      </div>
      <div class="tense-question">${qHtml}</div>
      <div class="tense-options" id="tense-opts"></div>
      <div class="tense-tip" id="tense-tip"></div>
    `;
    stage.appendChild(card);

    card.querySelector("#btn-hear-ex").addEventListener("click", () => {
      sfx.tap();
      speak(data.ex);
    });
    speak(`${data.name}. Example: ${data.ex}`);

    const optsBox = card.querySelector("#tense-opts");
    shuffle(data.opts).forEach(opt => {
      const btn = document.createElement("button");
      btn.className = "tense-opt-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        if (opt === data.ans) {
          btn.classList.add("correct");
          card.querySelector("#tense-blank").textContent = opt;
          card.querySelector("#tense-tip").textContent = `✓ ${data.tip}`;
          sfx.good(); vibrate(28); cheerMascot();
          speak(data.q.replace("___", opt));
          showToast(window.randomPraise ? window.randomPraise() : "Correct!");
          setTimeout(triggerWin, 820);
        } else {
          btn.classList.add("wrong");
          card.querySelector("#tense-tip").style.color = "#dc2626";
          card.querySelector("#tense-tip").textContent = `Try again! Hint: ${data.tip}`;
          sfx.wrong();
          setTimeout(() => btn.classList.remove("wrong"), 360);
        }
      });
      optsBox.appendChild(btn);
    });
    return true;
  }

  return false;
};
