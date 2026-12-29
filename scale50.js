// MaggiKiddoplay3D v2.1 — Scale all 39 Worlds to 50 Progressive Levels (1,950 TOTAL!)
// + 30+ varied appreciation messages & encouraging hints.
// Deterministic seeded generator so every level (1–50) is consistent and grows Easy -> Medium -> Hard.

(function () {
  "use strict";

  const LEVELS_PER_WORLD = 50;
  window.LEVELS_PER_WORLD = LEVELS_PER_WORLD;

  // ---------- 30+ Varied Appreciation Phrases ----------
  window.PRAISE_LIST = [
    "Brilliant work!",
    "You're a superstar!",
    "Fantastic thinking!",
    "Way to go, champ!",
    "High five!",
    "Boom! You nailed it!",
    "Whoa, so smart!",
    "Unstoppable!",
    "Pure genius!",
    "Spectacular job!",
    "You crushed it!",
    "Mega awesome!",
    "Gold medal effort!",
    "Hip hip hooray!",
    "Sharp eyes!",
    "Clever kiddo!",
    "Spot on!",
    "Keep shining, star!",
    "Awesome brain power!",
    "You rock!",
    "Outstanding!",
    "Wonderfully done!",
    "Bravo, champion!",
    "You mastered it!",
    "Super duper!",
    "Fabulous answer!",
    "Top notch!",
    "Way to solve it!",
    "Amazing focus!",
    "You're getting so fast!",
    "Terrific job!",
    "Magnificent!"
  ];

  window.RETRY_LIST = [
    "Almost there! Try once more!",
    "Good try! Look closely!",
    "You've got this!",
    "So close! Try again!",
    "Oops! Give it another shot!",
    "Nice effort! One more try!"
  ];

  let lastPraiseIdx = -1;
  window.randomPraise = function () {
    let idx = Math.floor(Math.random() * window.PRAISE_LIST.length);
    if (idx === lastPraiseIdx) idx = (idx + 1) % window.PRAISE_LIST.length;
    lastPraiseIdx = idx;
    return window.PRAISE_LIST[idx];
  };
  window.randomRetry = function () {
    return window.RETRY_LIST[Math.floor(Math.random() * window.RETRY_LIST.length)];
  };

  // Seeded PRNG (mulberry32)
  function rng(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function uniqOpts(r, ans, spread, minVal = 0) {
    const set = new Set([ans]);
    let tries = 0;
    while (set.size < 4 && tries < 40) {
      tries++;
      const d = (Math.floor(r() * spread) + 1) * (r() < 0.5 ? -1 : 1);
      const v = ans + d;
      if (v >= minVal && v !== ans) set.add(v);
    }
    return Array.from(set).sort((a, b) => a - b);
  }
  function uniq3(r, ans, spread, minVal = 0) {
    const set = new Set([ans]);
    let tries = 0;
    while (set.size < 3 && tries < 40) {
      tries++;
      const d = (Math.floor(r() * spread) + 1) * (r() < 0.5 ? -1 : 1);
      const v = ans + d;
      if (v >= minVal && v !== ans) set.add(v);
    }
    return Array.from(set);
  }

  const ASSETS_ALL = ["apple","bee","honey","frog","bunny","penguin","duck","cat","turtle","strawberry","grapes","watermelon","ladybug","pepper","dolphin","ant","fire","ice","ball","rduck","trophy"];
  const ANIMALS = ["frog","bunny","penguin","duck","cat","turtle","ladybug","bee","dolphin","rduck"];
  const FRUITS = ["apple","strawberry","grapes","watermelon","pepper"];
  const COLORS_LIST = [
    { img: "strawberry", c: "red" }, { img: "apple", c: "red" }, { img: "ladybug", c: "red" }, { img: "ant", c: "red" },
    { img: "dolphin", c: "blue" }, { img: "bunny", c: "blue" }, { img: "ice", c: "blue" },
    { img: "frog", c: "green" }, { img: "watermelon", c: "green" }, { img: "turtle", c: "green" }
  ];
  const WORD_BANK = [
    { word: "CAT", img: "cat" }, { word: "BEE", img: "bee" }, { word: "ANT", img: "ant" },
    { word: "ICE", img: "ice" }, { word: "DUCK", img: "duck" }, { word: "FROG", img: "frog" },
    { word: "BALL", img: "ball" }, { word: "FIRE", img: "fire" }, { word: "APPLE", img: "apple" },
    { word: "HONEY", img: "honey" }, { word: "BUNNY", img: "bunny" }, { word: "GRAPE", img: "grapes" },
    { word: "TURTLE", img: "turtle" }, { word: "PEPPER", img: "pepper" }, { word: "TROPHY", img: "trophy" },
    { word: "PENGUIN", img: "penguin" }, { word: "DOLPHIN", img: "dolphin" }, { word: "LADYBUG", img: "ladybug" },
    { word: "MELON", img: "watermelon" }, { word: "BERRY", img: "strawberry" }
  ];
  const TRACE_CHARS = [
    ["A","A for Apple","apple"],["B","B for Bee","bee"],["C","C for Cat","cat"],["D","D for Duck","duck"],
    ["E","E for Egg","trophy"],["F","F for Frog","frog"],["G","G for Grapes","grapes"],["H","H for Honey","honey"],
    ["I","I for Ice","ice"],["J","J for Jump","bunny"],["K","K for Kite","ball"],["L","L for Ladybug","ladybug"],
    ["M","M for Melon","watermelon"],["N","N for Nest","duck"],["O","O for Circle","ball"],["P","P for Penguin","penguin"],
    ["Q","Q for Queen","trophy"],["R","R for Red","apple"],["S","S for Strawberry","strawberry"],["T","T for Turtle","turtle"],
    ["U","U for Up","bee"],["V","V for Very Good","trophy"],["W","W for Watermelon","watermelon"],["X","X for X-Ray","ice"],
    ["Y","Y for Yellow","pepper"],["Z","Z for Zigzag","fire"],
    ["0","Number Zero","ball"],["1","Number One","apple"],["2","Number Two","duck"],["3","Number Three","frog"],
    ["4","Number Four","bee"],["5","Number Five","honey"],["6","Number Six","strawberry"],["7","Number Seven","grapes"],
    ["8","Number Eight","ladybug"],["9","Number Nine","trophy"]
  ];

  // Expand Tense worlds with 38+ additional rich progressive sentences (Easy -> Medium -> Hard)
  const SUBJS = [
    { s: "I", sg: false, p: "1" },
    { s: "You", sg: false, p: "2" },
    { s: "We", sg: false, p: "1p" },
    { s: "They", sg: false, p: "3p" },
    { s: "He", sg: true, p: "3s" },
    { s: "She", sg: true, p: "3s" },
    { s: "My brother", sg: true, p: "3s" },
    { s: "My sister", sg: true, p: "3s" },
    { s: "The teacher", sg: true, p: "3s" },
    { s: "The students", sg: false, p: "3p" },
    { s: "The puppy", sg: true, p: "3s" },
    { s: "The birds", sg: false, p: "3p" }
  ];
  const VERBS = [
    { v1:"play", v1s:"plays", ving:"playing", v2:"played", v3:"played", obj:"in the park" },
    { v1:"read", v1s:"reads", ving:"reading", v2:"read", v3:"read", obj:"a storybook" },
    { v1:"write", v1s:"writes", ving:"writing", v2:"wrote", v3:"written", obj:"neatly" },
    { v1:"eat", v1s:"eats", ving:"eating", v2:"ate", v3:"eaten", obj:"fresh mangoes" },
    { v1:"drink", v1s:"drinks", ving:"drinking", v2:"drank", v3:"drunk", obj:"cool water" },
    { v1:"sing", v1s:"sings", ving:"singing", v2:"sang", v3:"sung", obj:"a sweet song" },
    { v1:"draw", v1s:"draws", ving:"drawing", v2:"drew", v3:"drawn", obj:"a bright star" },
    { v1:"paint", v1s:"paints", ving:"painting", v2:"painted", v3:"painted", obj:"a rainbow" },
    { v1:"clean", v1s:"cleans", ving:"cleaning", v2:"cleaned", v3:"cleaned", obj:"the desk" },
    { v1:"watch", v1s:"watches", ving:"watching", v2:"watched", v3:"watched", obj:"the clouds" },
    { v1:"build", v1s:"builds", ving:"building", v2:"built", v3:"built", obj:"a sandcastle" },
    { v1:"help", v1s:"helps", ving:"helping", v2:"helped", v3:"helped", obj:"friends" },
    { v1:"learn", v1s:"learns", ving:"learning", v2:"learned", v3:"learned", obj:"English grammar" },
    { v1:"cook", v1s:"cooks", ving:"cooking", v2:"cooked", v3:"cooked", obj:"tasty soup" },
    { v1:"walk", v1s:"walks", ving:"walking", v2:"walked", v3:"walked", obj:"to school" },
    { v1:"dance", v1s:"dances", ving:"dancing", v2:"danced", v3:"danced", obj:"happily" },
    { v1:"open", v1s:"opens", ving:"opening", v2:"opened", v3:"opened", obj:"the window" },
    { v1:"visit", v1s:"visits", ving:"visiting", v2:"visited", v3:"visited", obj:"the zoo" }
  ];

  function genTenseLevel(worldId, idx, r) {
    const sub = pick(r, SUBJS);
    const v = pick(r, VERBS);
    const isI = sub.p === "1";
    const isSg = sub.sg;
    const amIsAre = isI ? "am" : (isSg ? "is" : "are");
    const haveHas = isSg ? "has" : "have";
    const wasWere = (isI || isSg) ? "was" : "were";
    const timeAdv = idx < 18 ? "" : (idx < 35 ? " carefully" : "");

    let group, name, formula, ans, opts, tail, tip;

    switch (worldId) {
      case "t_sp":
        group = "Present"; name = "Simple Present"; formula = "S + V1 / V1+s";
        ans = isSg ? v.v1s : v.v1;
        opts = [v.v1, v.v1s, v.ving];
        tail = `${v.obj} every day.`;
        tip = isSg ? `Singular '${sub.s}' takes ${v.v1s}.` : `Use base verb '${v.v1}' with '${sub.s}'.`;
        break;
      case "t_pc":
        group = "Present"; name = "Present Continuous"; formula = "S + am/is/are + V-ing";
        ans = `${amIsAre} ${v.ving}`;
        opts = [`${amIsAre} ${v.ving}`, `${isSg ? "are" : "is"} ${v.ving}`, ans === v.v1 ? v.v1s : v.v1];
        tail = `${v.obj} right now.`;
        tip = `Use '${amIsAre} + V-ing' for action happening now.`;
        break;
      case "t_pp":
        group = "Present"; name = "Present Perfect"; formula = "S + have/has + V3";
        ans = `${haveHas} ${v.v3}`;
        opts = [`${haveHas} ${v.v3}`, `${isSg ? "have" : "has"} ${v.v3}`, v.v2];
        tail = `${v.obj} already.`;
        tip = `Use '${haveHas} + V3' (${v.v3}).`;
        break;
      case "t_ppc":
        group = "Present"; name = "Present Perfect Continuous"; formula = "S + have/has been + V-ing";
        ans = `${haveHas} been ${v.ving}`;
        opts = [`${haveHas} been ${v.ving}`, `${isSg ? "have" : "has"} been ${v.ving}`, `${amIsAre} ${v.ving}`];
        tail = `${v.obj} for an hour.`;
        tip = `Ongoing from past to now uses '${haveHas} been + V-ing'.`;
        break;
      case "t_spa":
        group = "Past"; name = "Simple Past"; formula = "S + V2 (past form)";
        ans = v.v2;
        opts = [v.v1, v.v2, `${haveHas} ${v.v3}`];
        tail = `${v.obj} yesterday.`;
        tip = `Past form (V2) of '${v.v1}' is '${v.v2}'.`;
        break;
      case "t_pac":
        group = "Past"; name = "Past Continuous"; formula = "S + was/were + V-ing";
        ans = `${wasWere} ${v.ving}`;
        opts = [`${wasWere} ${v.ving}`, `${wasWere === "was" ? "were" : "was"} ${v.ving}`, v.v2];
        tail = `${v.obj} at 5 PM.`;
        tip = `Use '${wasWere} + V-ing' with '${sub.s}'.`;
        break;
      case "t_pap":
        group = "Past"; name = "Past Perfect"; formula = "S + had + V3";
        ans = `had ${v.v3}`;
        opts = [`had ${v.v3}`, `${haveHas} ${v.v3}`, v.v1];
        tail = `${v.obj} before dinner.`;
        tip = `Earlier past event uses 'had + ${v.v3}'.`;
        break;
      case "t_papc":
        group = "Past"; name = "Past Perfect Continuous"; formula = "S + had been + V-ing";
        ans = `had been ${v.ving}`;
        opts = [`had been ${v.ving}`, `${haveHas} been ${v.ving}`, `${wasWere} ${v.ving}`];
        tail = `${v.obj} before sunset.`;
        tip = `Use 'had been + V-ing' for ongoing past duration.`;
        break;
      case "t_sf":
        group = "Future"; name = "Simple Future"; formula = "S + will + V1";
        ans = `will ${v.v1}`;
        opts = [`will ${v.v1}`, v.v2, v.v1s];
        tail = `${v.obj} tomorrow.`;
        tip = `Future action uses 'will + ${v.v1}'.`;
        break;
      case "t_fc":
        group = "Future"; name = "Future Continuous"; formula = "S + will be + V-ing";
        ans = `will be ${v.ving}`;
        opts = [`will be ${v.ving}`, `will ${v.v1}`, `${amIsAre} ${v.ving}`];
        tail = `${v.obj} at 6 PM tomorrow.`;
        tip = `Future action in progress uses 'will be + V-ing'.`;
        break;
      case "t_fp":
        group = "Future"; name = "Future Perfect"; formula = "S + will have + V3";
        ans = `will have ${v.v3}`;
        opts = [`will have ${v.v3}`, `will ${v.v1}`, v.v2];
        tail = `${v.obj} by tomorrow evening.`;
        tip = `Completed before a future time uses 'will have + ${v.v3}'.`;
        break;
      default:
        group = "Future"; name = "Future Perfect Continuous"; formula = "S + will have been + V-ing";
        ans = `will have been ${v.ving}`;
        opts = [`will have been ${v.ving}`, `will ${v.v1}`, `had been ${v.ving}`];
        tail = `${v.obj} for two hours by noon.`;
        tip = `Future duration uses 'will have been + V-ing'.`;
        break;
    }

    // Ensure unique options
    opts = Array.from(new Set(opts));
    if (opts.length < 3) opts.push(v.ving);

    return {
      group, name, formula,
      ex: `${sub.s} ${ans} ${tail.replace(".", "")}${timeAdv}.`,
      q: `${sub.s} ___ ${tail}`,
      ans,
      opts,
      tip
    };
  }

  // ---------- Expand every single world to EXACTLY 50 progressive levels ----------
  window.WORLDS.forEach((w, wIdx) => {
    const id = w.id;
    const base = window.ACTIVITIES[id] || [];
    const r = rng(10000 + wIdx * 7919);

    // Update badge & description to show 50 levels
    w.badge = "50 Levels";

    // Build levels from base.length up to 50
    const list = base.slice(0, LEVELS_PER_WORLD);
    while (list.length < LEVELS_PER_WORLD) {
      const idx = list.length; // 12..49
      const diff = idx < 18 ? 1 : (idx < 34 ? 2 : 3); // 1=Easy, 2=Med, 3=Hard

      if (id.startsWith("t_")) {
        list.push(genTenseLevel(id, idx, r));
      } else if (id === "addition") {
        const max = diff === 1 ? 10 : (diff === 2 ? 25 : 60);
        const a = Math.floor(r() * max) + (diff === 3 ? 12 : 1);
        const b = Math.floor(r() * max) + (diff === 3 ? 9 : 1);
        const ans = a + b;
        list.push({ kind: "add", a, b, img: diff === 1 && a + b <= 10 ? pick(r, FRUITS) : undefined, ans, opts: uniq3(r, ans, diff === 1 ? 2 : 5, 1) });
      } else if (id === "subtraction") {
        const max = diff === 1 ? 14 : (diff === 2 ? 32 : 75);
        const b = Math.floor(r() * (max / 2)) + 1;
        const ans = Math.floor(r() * (max / 2)) + 1;
        const a = b + ans;
        list.push({ kind: "sub", a, b, img: diff === 1 && a <= 10 ? pick(r, FRUITS) : undefined, ans, opts: uniq3(r, ans, diff === 1 ? 2 : 5, 0) });
      } else if (id === "multiplication") {
        const maxA = diff === 1 ? 5 : (diff === 2 ? 9 : 12);
        const maxB = diff === 1 ? 5 : (diff === 2 ? 8 : 12);
        const a = Math.floor(r() * (maxA - 1)) + 2;
        const b = Math.floor(r() * (maxB - 1)) + 2;
        const ans = a * b;
        list.push({ kind: "mul", a, b, ans, opts: uniq3(r, ans, diff === 1 ? 3 : 6, 2) });
      } else if (id === "division") {
        const maxB = diff === 1 ? 5 : (diff === 2 ? 8 : 12);
        const maxQ = diff === 1 ? 6 : (diff === 2 ? 9 : 12);
        const b = Math.floor(r() * (maxB - 1)) + 2;
        const ans = Math.floor(r() * (maxQ - 1)) + 2;
        list.push({ kind: "div", a: b * ans, b, ans, opts: uniq3(r, ans, 2, 1) });
      } else if (id === "gtlt") {
        const max = diff === 1 ? 25 : (diff === 2 ? 80 : 199);
        const a = Math.floor(r() * max) + 1;
        const b = r() < 0.22 ? a : Math.floor(r() * max) + 1;
        list.push({ kind: "cmp", a, b, ans: a > b ? ">" : (a < b ? "<" : "=") });
      } else if (id === "counting") {
        const count = Math.min(20, 4 + (idx % 17));
        list.push({ kind: "cnt", count, img: pick(r, ASSETS_ALL), opts: uniq3(r, count, 2, 1) });
      } else if (id === "skipcount") {
        const step = pick(r, diff === 1 ? [2, 3, 5] : (diff === 2 ? [4, 6, 10] : [7, 8, 9, 12]));
        const start = (Math.floor(r() * 6) + 1) * step;
        const rev = diff === 3 && r() < 0.35;
        const seq = rev ? [start + step * 3, start + step * 2, start + step] : [start, start + step, start + step * 2];
        const ans = rev ? start : start + step * 3;
        list.push({ kind: "skip", seq, ans, opts: uniq3(r, ans, step, 0) });
      } else if (id === "operator") {
        const mode = Math.floor(r() * 3);
        const a = Math.floor(r() * (diff === 3 ? 12 : 9)) + 2;
        const b = Math.floor(r() * (diff === 3 ? 11 : 8)) + 2;
        if (mode === 0) list.push({ kind: "op", a, b, res: a + b, ans: "+" });
        else if (mode === 1) list.push({ kind: "op", a: a + b, b, res: a, ans: "−" });
        else list.push({ kind: "op", a, b, res: a * b, ans: "×" });
      } else if (id === "doublehalf") {
        if (r() < 0.5) {
          const n = Math.floor(r() * (diff === 3 ? 40 : 18)) + 2;
          list.push({ kind: "textq", q: `Double ${n} = ?`, ans: n * 2, opts: uniq3(r, n * 2, 4, 2) });
        } else {
          const h = Math.floor(r() * (diff === 3 ? 35 : 16)) + 2;
          list.push({ kind: "textq", q: `Half of ${h * 2} = ?`, ans: h, opts: uniq3(r, h, 3, 1) });
        }
      } else if (id === "mathmix") {
        const k = idx % 4;
        const a = Math.floor(r() * (diff === 3 ? 25 : 12)) + 2;
        const b = Math.floor(r() * (diff === 3 ? 12 : 8)) + 2;
        if (k === 0) list.push({ kind: "add", a, b, ans: a + b, opts: uniq3(r, a + b, 4, 1) });
        else if (k === 1) list.push({ kind: "sub", a: a + b, b, ans: a, opts: uniq3(r, a, 4, 1) });
        else if (k === 2) list.push({ kind: "mul", a: Math.min(12, a), b, ans: Math.min(12, a) * b, opts: uniq3(r, Math.min(12, a) * b, 5, 2) });
        else list.push({ kind: "div", a: b * Math.min(12, a), b, ans: Math.min(12, a), opts: uniq3(r, Math.min(12, a), 3, 1) });
      } else if (id === "slimebattle") {
        const cols = ["#4ade80","#38bdf8","#fbbf24","#a78bfa","#f472b6","#fb923c"];
        const k = idx % 4;
        const a = Math.floor(r() * (diff === 3 ? 12 : 9)) + 2;
        const b = Math.floor(r() * (diff === 3 ? 11 : 7)) + 2;
        if (k === 0) list.push({ eq: `${a * 2} + ${b} =`, ans: a * 2 + b, opts: uniqOpts(r, a * 2 + b, 4, 1), color: pick(r, cols) });
        else if (k === 1) list.push({ eq: `${a + b + 4} − ${b} =`, ans: a + 4, opts: uniqOpts(r, a + 4, 4, 1), color: pick(r, cols) });
        else if (k === 2) list.push({ eq: `${a} × ${b} =`, ans: a * b, opts: uniqOpts(r, a * b, 5, 2), color: pick(r, cols) });
        else list.push({ eq: `${a * b} ÷ ${b} =`, ans: a, opts: uniqOpts(r, a, 3, 1), color: pick(r, cols) });
      } else if (id === "rescuecage") {
        const qs = [0, 1, 2].map(j => {
          const a = Math.floor(r() * (diff === 3 ? 12 : 8)) + 2;
          const b = Math.floor(r() * (diff === 3 ? 10 : 7)) + 2;
          if (j === 0) return { eq: `${a + b} − ${b} =`, ans: a, opts: uniqOpts(r, a, 3, 1) };
          if (j === 1) return { eq: `${a} + ${b} =`, ans: a + b, opts: uniqOpts(r, a + b, 3, 2) };
          return { eq: `${a} × ${Math.min(6, b)} =`, ans: a * Math.min(6, b), opts: uniqOpts(r, a * Math.min(6, b), 4, 2) };
        });
        list.push({ friend: pick(r, ANIMALS), qs });
      } else if (id === "fishing") {
        const k = idx % 4;
        const a = Math.floor(r() * (diff === 3 ? 12 : 8)) + 2;
        const b = Math.floor(r() * (diff === 3 ? 9 : 6)) + 2;
        if (k === 0) list.push({ eq: `${a} + ${b}`, ans: a + b, fish: uniq3(r, a + b, 3, 1) });
        else if (k === 1) list.push({ eq: `${a + b} − ${b}`, ans: a, fish: uniq3(r, a, 3, 1) });
        else if (k === 2) list.push({ eq: `${a} × ${b}`, ans: a * b, fish: uniq3(r, a * b, 5, 2) });
        else list.push({ eq: `${a * b} ÷ ${b}`, ans: a, fish: uniq3(r, a, 3, 1) });
      } else if (id === "spacechain") {
        const s = Math.floor(r() * 8) + 4;
        const d1 = Math.floor(r() * 4) + 1;
        const m1 = s + d1;
        const d2 = Math.floor(r() * Math.min(4, m1 - 1)) + 1;
        const m2 = m1 - d2;
        const d3 = Math.floor(r() * (diff === 3 ? 12 : 6)) + 2;
        const ans = m2 + d3;
        list.push({ start: s, ops: [`+${d1}`, `−${d2}`, `+${d3}`], mid: [m1, m2], ans, opts: uniq3(r, ans, 3, 1) });
      } else if (id === "snowball") {
        const k = idx % 4;
        const a = Math.floor(r() * (diff === 3 ? 12 : 7)) + 2;
        const b = Math.floor(r() * (diff === 3 ? 10 : 6)) + 2;
        if (k === 0) list.push({ eq: `${a} + ? = ${a + b}`, ans: b, balls: uniqOpts(r, b, 3, 1).concat([b + 2, b + 3]).slice(0, 6) });
        else if (k === 1) list.push({ eq: `${a + b} − ? = ${a}`, ans: b, balls: uniqOpts(r, b, 3, 1).concat([b + 2, b + 3]).slice(0, 6) });
        else if (k === 2) list.push({ eq: `${a} × ? = ${a * b}`, ans: b, balls: uniqOpts(r, b, 3, 1).concat([b + 2, b + 3]).slice(0, 6) });
        else list.push({ eq: `${a * b} ÷ ? = ${a}`, ans: b, balls: uniqOpts(r, b, 3, 1).concat([b + 2, b + 3]).slice(0, 6) });
      } else if (id === "numbers") {
        const step = diff === 1 ? 1 : (diff === 2 ? pick(r, [2, 3, 5]) : pick(r, [4, 5, 10]));
        const start = (Math.floor(r() * (diff === 1 ? 12 : 6)) + 1) * step;
        const seq = [start, start + step, start + step * 2, start + step * 3];
        const m1 = Math.floor(r() * 4);
        const m2 = (m1 + 2) % 4;
        list.push({ seq, missing: diff === 1 ? [m1] : [m1, m2].sort(), extras: [start + step * 4, Math.max(0, start - step)], speak: "Fill the missing honey jars!" });
      } else if (id === "complete") {
        if (idx % 2 === 0) {
          const a1 = pick(r, ANIMALS), a2 = pick(r, ANIMALS.filter(x => x !== a1)), d = pick(r, ANIMALS.filter(x => x !== a1 && x !== a2));
          list.push({ mode: "half", targets: [a1, a2], distractors: [d], speak: "Complete both 3D picture halves!" });
        } else {
          const shapes = ["star","hex","circle","square","triangle","diamond","heart"];
          const s1 = pick(r, shapes), s2 = pick(r, shapes.filter(x => x !== s1));
          list.push({ mode: "shape", targets: [{ img: pick(r, FRUITS), shape: s1, color: "#facc15" }, { img: pick(r, FRUITS), shape: s2, color: "#22c55e" }], speak: "Match both shape cutouts!" });
        }
      } else if (id === "compare") {
        const im = pick(r, ASSETS_ALL);
        if (idx % 2 === 0) {
          const g = r() < 0.5 ? "biggest" : "smallest";
          list.push({ mode: "size", goal: g, img: im, label: `Select the ${g === "biggest" ? "Biggest" : "Smallest"} One!`, sizes: [48, 70, 92, 114].sort(() => r() - 0.5), speak: `Tap the ${g} one!` });
        } else {
          const left = Math.floor(r() * 7) + 2;
          const right = left + (r() < 0.5 ? 2 : -2) + (r() < 0.5 ? 1 : 0);
          const rr = Math.max(1, right === left ? left + 1 : right);
          const g = r() < 0.5 ? "more" : "fewer";
          list.push({ mode: "more", goal: g, img: im, left, right: rr, label: `Which Side Has ${g === "more" ? "More" : "Fewer"}?`, speak: `Which side has ${g}?` });
        }
      } else if (id === "opposites") {
        const src = base[idx % base.length];
        list.push(Object.assign({}, src));
      } else if (id === "colors") {
        const items = [0,1,2,3].map(() => pick(r, COLORS_LIST));
        list.push({ items, speak: "Sort all 4 items into the right color baskets!" });
      } else if (id === "abc") {
        const src = base[idx % base.length];
        list.push(Object.assign({}, src));
      } else if (id === "odd") {
        const main = pick(r, ASSETS_ALL);
        const odd = pick(r, ASSETS_ALL.filter(x => x !== main));
        const ans = Math.floor(r() * 4);
        const items = [main, main, main, main];
        items[ans] = odd;
        list.push({ items, answer: ans, speak: "Find the odd one out!" });
      } else if (id === "shadow") {
        const pool = ASSETS_ALL.slice().sort(() => r() - 0.5);
        list.push({ items: pool.slice(0, 3), speak: "Match each 3D toy to its shadow!" });
      } else if (id === "math") {
        const a = Math.floor(r() * (diff === 3 ? 9 : 5)) + 1;
        const b = Math.floor(r() * (diff === 3 ? 9 : 5)) + 1;
        if (idx % 2 === 0) {
          const x = pick(r, ASSETS_ALL), y = pick(r, ASSETS_ALL.filter(z => z !== x));
          list.push({ mode: "pattern", seq: [x, y, x, y, x], answer: y, choices: [y, x, pick(r, ASSETS_ALL.filter(z => z !== x && z !== y))], speak: "What comes next in the pattern?" });
        } else {
          list.push({ mode: "add", a, b, img: pick(r, FRUITS), choices: uniq3(r, a + b, 2, 1), speak: `${a} plus ${b} equals how many?` });
        }
      } else if (id === "memory") {
        const nPairs = diff === 1 ? 2 : (diff === 2 ? 3 : 4);
        const pool = ASSETS_ALL.slice().sort(() => r() - 0.5);
        list.push({ pairs: pool.slice(0, nPairs), speak: `Match all ${nPairs} pairs!` });
      } else if (id === "tracing") {
        const tc = TRACE_CHARS[idx % TRACE_CHARS.length];
        list.push({ ch: tc[0], hint: tc[1], img: tc[2], speak: `Trace ${tc[1]} carefully!` });
      } else if (id === "words") {
        const wb = WORD_BANK[idx % WORD_BANK.length];
        const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const ex1 = alpha[Math.floor(r() * 26)], ex2 = alpha[Math.floor(r() * 26)];
        list.push({ word: wb.word, img: wb.img, extras: [ex1, ex2].filter(c => !wb.word.includes(c)).slice(0, 2).concat(["X","Z"]).slice(0, 2), speak: `Spell ${wb.word}!` });
      } else {
        list.push(base[idx % base.length]);
      }
    }

    window.ACTIVITIES[id] = list;
  });
})();
