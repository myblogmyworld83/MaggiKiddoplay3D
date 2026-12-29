// MaggiKiddoplay3D v2.0 — 5 Original Arcade Math Worlds (60 Levels) + 12 English Tenses (144 Levels)
// Total added: +204 activities -> 264 + 204 = 468 TOTAL INTERACTIVE ACTIVITIES!
// 100% original content, zero copyrighted assets.

(function () {
  "use strict";

  const NEW_WORLDS = [
    // --- 5 ARCADE MATH WORLDS (60 levels) ---
    {
      id: "slimebattle",
      cat: "arcade",
      title: "Slime Blaster",
      banner: "BLAST THE SILLY SLIME!",
      desc: "Solve math to fire star beams!",
      icon: "assets/ball.webp",
      bg: "meadow",
      gradient: "linear-gradient(135deg, #6366f1, #312e81)",
      badge: "12 Levels"
    },
    {
      id: "rescuecage",
      cat: "arcade",
      title: "Rescue Friend",
      banner: "UNLOCK ALL 3 LOCKS!",
      desc: "Solve sums to open the cage!",
      icon: "assets/bunny.webp",
      bg: "meadow",
      gradient: "linear-gradient(135deg, #f59e0b, #b45309)",
      badge: "12 Levels"
    },
    {
      id: "fishing",
      cat: "arcade",
      title: "Number Fishing",
      banner: "CATCH THE RIGHT FISH!",
      desc: "Tap the fish with the answer!",
      icon: "assets/dolphin.webp",
      bg: "meadow",
      gradient: "linear-gradient(135deg, #0ea5e9, #0369a1)",
      badge: "12 Levels"
    },
    {
      id: "spacechain",
      cat: "arcade",
      title: "Space Chain",
      banner: "COSMIC NUMBER CHAIN",
      desc: "Follow + and − orbs to solve!",
      icon: "assets/trophy.webp",
      bg: "meadow",
      gradient: "linear-gradient(135deg, #a855f7, #4c1d95)",
      badge: "12 Levels"
    },
    {
      id: "snowball",
      cat: "arcade",
      title: "Snowball Math",
      banner: "FILL THE MISSING NUMBER",
      desc: "Toss the right snowball!",
      icon: "assets/ice.webp",
      bg: "meadow",
      gradient: "linear-gradient(135deg, #38bdf8, #0284c7)",
      badge: "12 Levels"
    },

    // --- 12 ENGLISH TENSES WORLDS (144 levels) ---
    {
      id: "t_sp", cat: "tenses", title: "Simple Present",
      banner: "SIMPLE PRESENT TENSE", desc: "Subject + V1 / V1+s (habits & facts)",
      icon: "assets/apple.webp", bg: "meadow", gradient: "linear-gradient(135deg, #22c55e, #15803d)", badge: "12 Levels"
    },
    {
      id: "t_pc", cat: "tenses", title: "Present Continuous",
      banner: "PRESENT CONTINUOUS", desc: "am / is / are + V-ing (happening now)",
      icon: "assets/bee.webp", bg: "wood", gradient: "linear-gradient(135deg, #10b981, #047857)", badge: "12 Levels"
    },
    {
      id: "t_pp", cat: "tenses", title: "Present Perfect",
      banner: "PRESENT PERFECT TENSE", desc: "have / has + V3 (just finished)",
      icon: "assets/honey_jar.webp", bg: "meadow", gradient: "linear-gradient(135deg, #14b8a6, #0f766e)", badge: "12 Levels"
    },
    {
      id: "t_ppc", cat: "tenses", title: "Present Perf. Cont.",
      banner: "PRESENT PERFECT CONTINUOUS", desc: "have / has been + V-ing",
      icon: "assets/frog.webp", bg: "wood", gradient: "linear-gradient(135deg, #06b6d4, #0e7490)", badge: "12 Levels"
    },
    {
      id: "t_spa", cat: "tenses", title: "Simple Past",
      banner: "SIMPLE PAST TENSE", desc: "Subject + V2 (finished in past)",
      icon: "assets/duck.webp", bg: "meadow", gradient: "linear-gradient(135deg, #f59e0b, #b45309)", badge: "12 Levels"
    },
    {
      id: "t_pac", cat: "tenses", title: "Past Continuous",
      banner: "PAST CONTINUOUS TENSE", desc: "was / were + V-ing",
      icon: "assets/turtle.webp", bg: "wood", gradient: "linear-gradient(135deg, #fb923c, #c2410c)", badge: "12 Levels"
    },
    {
      id: "t_pap", cat: "tenses", title: "Past Perfect",
      banner: "PAST PERFECT TENSE", desc: "had + V3 (before another past event)",
      icon: "assets/cat.webp", bg: "meadow", gradient: "linear-gradient(135deg, #ef4444, #b91c1c)", badge: "12 Levels"
    },
    {
      id: "t_papc", cat: "tenses", title: "Past Perf. Cont.",
      banner: "PAST PERFECT CONTINUOUS", desc: "had been + V-ing",
      icon: "assets/ladybug.webp", bg: "wood", gradient: "linear-gradient(135deg, #f43f5e, #be123c)", badge: "12 Levels"
    },
    {
      id: "t_sf", cat: "tenses", title: "Simple Future",
      banner: "SIMPLE FUTURE TENSE", desc: "will + V1 (plans & tomorrow)",
      icon: "assets/penguin.webp", bg: "meadow", gradient: "linear-gradient(135deg, #3b82f6, #1d4ed8)", badge: "12 Levels"
    },
    {
      id: "t_fc", cat: "tenses", title: "Future Continuous",
      banner: "FUTURE CONTINUOUS TENSE", desc: "will be + V-ing",
      icon: "assets/strawberry.webp", bg: "wood", gradient: "linear-gradient(135deg, #6366f1, #4338ca)", badge: "12 Levels"
    },
    {
      id: "t_fp", cat: "tenses", title: "Future Perfect",
      banner: "FUTURE PERFECT TENSE", desc: "will have + V3",
      icon: "assets/grapes.webp", bg: "meadow", gradient: "linear-gradient(135deg, #8b5cf6, #6d28d9)", badge: "12 Levels"
    },
    {
      id: "t_fpc", cat: "tenses", title: "Future Perf. Cont.",
      banner: "FUTURE PERFECT CONTINUOUS", desc: "will have been + V-ing",
      icon: "assets/watermelon.webp", bg: "wood", gradient: "linear-gradient(135deg, #ec4899, #9d174d)", badge: "12 Levels"
    }
  ];

  window.WORLDS = window.WORLDS.concat(NEW_WORLDS);

  // 1. SLIME BLASTER (12 levels — Addition, Subtraction, Multiplication, Division)
  const slimebattle = [
    { eq: "2 × 5 =", ans: 10, opts: [10, 7, 12, 5], color: "#4ade80" },
    { eq: "4 + 5 =", ans: 9, opts: [8, 9, 10, 7], color: "#38bdf8" },
    { eq: "12 − 4 =", ans: 8, opts: [6, 7, 8, 9], color: "#fbbf24" },
    { eq: "3 × 4 =", ans: 12, opts: [10, 12, 14, 9], color: "#a78bfa" },
    { eq: "15 ÷ 3 =", ans: 5, opts: [3, 4, 5, 6], color: "#f472b6" },
    { eq: "8 + 7 =", ans: 15, opts: [14, 15, 16, 13], color: "#34d399" },
    { eq: "18 − 9 =", ans: 9, opts: [8, 9, 10, 11], color: "#60a5fa" },
    { eq: "5 × 5 =", ans: 25, opts: [20, 22, 25, 30], color: "#fb923c" },
    { eq: "20 ÷ 4 =", ans: 5, opts: [4, 5, 6, 8], color: "#4ade80" },
    { eq: "6 × 4 =", ans: 24, opts: [20, 22, 24, 28], color: "#facc15" },
    { eq: "19 − 7 =", ans: 12, opts: [11, 12, 13, 14], color: "#c084fc" },
    { eq: "36 ÷ 6 =", ans: 6, opts: [5, 6, 7, 8], color: "#f87171" }
  ];

  // 2. RESCUE FRIEND CAGE (12 levels x 3 locks each!)
  const rescuecage = [
    { friend: "duck", qs: [{ eq: "12 − 8 =", ans: 4, opts: [2,4,6,8] }, { eq: "3 + 5 =", ans: 8, opts: [6,7,8,9] }, { eq: "2 × 3 =", ans: 6, opts: [5,6,7,8] }] },
    { friend: "bunny", qs: [{ eq: "9 − 3 =", ans: 6, opts: [4,5,6,7] }, { eq: "4 + 4 =", ans: 8, opts: [6,8,9,10] }, { eq: "6 ÷ 2 =", ans: 3, opts: [2,3,4,5] }] },
    { friend: "frog", qs: [{ eq: "5 + 6 =", ans: 11, opts: [9,10,11,12] }, { eq: "10 − 7 =", ans: 3, opts: [2,3,4,5] }, { eq: "2 × 4 =", ans: 8, opts: [6,7,8,9] }] },
    { friend: "penguin", qs: [{ eq: "14 − 5 =", ans: 9, opts: [7,8,9,10] }, { eq: "7 + 5 =", ans: 12, opts: [11,12,13,14] }, { eq: "8 ÷ 2 =", ans: 4, opts: [2,3,4,6] }] },
    { friend: "cat", qs: [{ eq: "3 × 3 =", ans: 9, opts: [6,8,9,12] }, { eq: "11 − 4 =", ans: 7, opts: [5,6,7,8] }, { eq: "6 + 6 =", ans: 12, opts: [10,11,12,14] }] },
    { friend: "turtle", qs: [{ eq: "15 − 6 =", ans: 9, opts: [7,8,9,10] }, { eq: "4 × 2 =", ans: 8, opts: [6,8,10,12] }, { eq: "9 ÷ 3 =", ans: 3, opts: [2,3,4,5] }] },
    { friend: "ladybug", qs: [{ eq: "8 + 6 =", ans: 14, opts: [12,13,14,15] }, { eq: "16 − 8 =", ans: 8, opts: [6,7,8,9] }, { eq: "5 × 2 =", ans: 10, opts: [8,9,10,12] }] },
    { friend: "bee", qs: [{ eq: "12 ÷ 3 =", ans: 4, opts: [2,3,4,6] }, { eq: "7 + 8 =", ans: 15, opts: [13,14,15,16] }, { eq: "13 − 5 =", ans: 8, opts: [6,7,8,9] }] },
    { friend: "dolphin", qs: [{ eq: "4 × 3 =", ans: 12, opts: [9,10,12,15] }, { eq: "17 − 9 =", ans: 8, opts: [7,8,9,10] }, { eq: "10 ÷ 2 =", ans: 5, opts: [3,4,5,6] }] },
    { friend: "rduck", qs: [{ eq: "9 + 6 =", ans: 15, opts: [14,15,16,17] }, { eq: "16 ÷ 4 =", ans: 4, opts: [3,4,5,6] }, { eq: "3 × 5 =", ans: 15, opts: [12,15,18,20] }] },
    { friend: "ant", qs: [{ eq: "20 − 7 =", ans: 13, opts: [11,12,13,14] }, { eq: "5 × 4 =", ans: 20, opts: [15,18,20,24] }, { eq: "18 ÷ 3 =", ans: 6, opts: [4,5,6,7] }] },
    { friend: "trophy", qs: [{ eq: "6 × 3 =", ans: 18, opts: [15,18,21,24] }, { eq: "24 ÷ 4 =", ans: 6, opts: [4,5,6,8] }, { eq: "19 − 8 =", ans: 11, opts: [9,10,11,12] }] }
  ];

  // 3. NUMBER FISHING (12 levels)
  const fishing = [
    { eq: "4 + 2", ans: 6, fish: [3, 6, 5] },
    { eq: "3 + 5", ans: 8, fish: [7, 8, 9] },
    { eq: "9 − 4", ans: 5, fish: [4, 5, 6] },
    { eq: "2 × 3", ans: 6, fish: [5, 6, 8] },
    { eq: "10 − 3", ans: 7, fish: [6, 7, 8] },
    { eq: "8 ÷ 2", ans: 4, fish: [2, 4, 6] },
    { eq: "6 + 6", ans: 12, fish: [10, 11, 12] },
    { eq: "3 × 4", ans: 12, fish: [9, 12, 15] },
    { eq: "14 − 6", ans: 8, fish: [7, 8, 9] },
    { eq: "15 ÷ 5", ans: 3, fish: [3, 4, 5] },
    { eq: "5 × 3", ans: 15, fish: [12, 15, 18] },
    { eq: "24 ÷ 6", ans: 4, fish: [3, 4, 6] }
  ];

  // 4. SPACE CHAIN MATH (12 levels)
  const spacechain = [
    { start: 4, ops: ["-2", "+6", "-3"], mid: [2, 8], ans: 5, opts: [7, 5, 4] },
    { start: 3, ops: ["+4", "-2", "+1"], mid: [7, 5], ans: 6, opts: [5, 6, 8] },
    { start: 10, ops: ["-4", "+2", "-5"], mid: [6, 8], ans: 3, opts: [2, 3, 4] },
    { start: 5, ops: ["+5", "-3", "+2"], mid: [10, 7], ans: 9, opts: [8, 9, 10] },
    { start: 2, ops: ["+6", "-4", "×2"], mid: [8, 4], ans: 8, opts: [6, 8, 10] },
    { start: 9, ops: ["-3", "+6", "÷3"], mid: [6, 12], ans: 4, opts: [3, 4, 5] },
    { start: 6, ops: ["+2", "-5", "×3"], mid: [8, 3], ans: 9, opts: [6, 9, 12] },
    { start: 12, ops: ["-4", "+2", "÷2"], mid: [8, 10], ans: 5, opts: [4, 5, 6] },
    { start: 4, ops: ["×2", "+4", "-5"], mid: [8, 12], ans: 7, opts: [6, 7, 8] },
    { start: 7, ops: ["+3", "-2", "×2"], mid: [10, 8], ans: 16, opts: [14, 16, 18] },
    { start: 15, ops: ["-5", "+4", "÷2"], mid: [10, 14], ans: 7, opts: [6, 7, 8] },
    { start: 8, ops: ["+4", "÷3", "×5"], mid: [12, 4], ans: 20, opts: [16, 20, 24] }
  ];

  // 5. SNOWBALL MISSING NUMBER (12 levels)
  const snowball = [
    { eq: "4 + ? = 7", ans: 3, balls: [1, 2, 3, 4, 5, 6] },
    { eq: "2 + ? = 6", ans: 4, balls: [2, 3, 4, 5, 6, 1] },
    { eq: "? + 5 = 9", ans: 4, balls: [1, 3, 4, 5, 6, 2] },
    { eq: "8 − ? = 5", ans: 3, balls: [2, 3, 4, 5, 6, 7] },
    { eq: "10 − ? = 4", ans: 6, balls: [3, 4, 5, 6, 7, 8] },
    { eq: "3 × ? = 9", ans: 3, balls: [2, 3, 4, 5, 6, 1] },
    { eq: "2 × ? = 10", ans: 5, balls: [3, 4, 5, 6, 7, 8] },
    { eq: "12 ÷ ? = 4", ans: 3, balls: [2, 3, 4, 5, 6, 8] },
    { eq: "? + 7 = 15", ans: 8, balls: [5, 6, 7, 8, 9, 10] },
    { eq: "14 − ? = 9", ans: 5, balls: [3, 4, 5, 6, 7, 8] },
    { eq: "4 × ? = 16", ans: 4, balls: [2, 3, 4, 5, 6, 8] },
    { eq: "20 ÷ ? = 5", ans: 4, balls: [2, 3, 4, 5, 6, 10] }
  ];

  // Helper to build tense level objects concisely
  function mkTense(group, name, formula, items) {
    return items.map(it => ({
      group, name, formula,
      ex: it[0], q: it[1], ans: it[2], opts: it[3], tip: it[4]
    }));
  }

  // ---------- 12 ENGLISH TENSES (12 Examples & Interactive Quizzes Each = 144 Levels!) ----------
  Object.assign(window.ACTIVITIES, {
    slimebattle, rescuecage, fishing, spacechain, snowball,

    t_sp: mkTense("Present", "Simple Present", "S + V1 / V1+s", [
      ["I play football every day.", "I ___ football every day.", "play", ["play","plays","playing"], "Use V1 with 'I'."],
      ["She reads a book daily.", "She ___ a book daily.", "reads", ["read","reads","reading"], "Add -s with 'she'."],
      ["The sun rises in the east.", "The sun ___ in the east.", "rises", ["rise","rises","rose"], "Universal truth takes V1+s."],
      ["Birds fly in the sky.", "Birds ___ in the sky.", "fly", ["fly","flies","flew"], "Plural 'Birds' uses V1."],
      ["He drinks milk every morning.", "He ___ milk every morning.", "drinks", ["drink","drinks","drank"], "Use V1+s with 'he'."],
      ["We love our school.", "We ___ our school.", "love", ["love","loves","loved"], "Use V1 with 'we'."],
      ["Cats chase mice.", "Cats ___ mice.", "chase", ["chase","chases","chasing"], "Plural subject takes V1."],
      ["My dad cooks tasty food.", "My dad ___ tasty food.", "cooks", ["cook","cooks","cooked"], "Singular subject takes V1+s."],
      ["They walk to the park.", "They ___ to the park.", "walk", ["walk","walks","walked"], "Use V1 with 'they'."],
      ["Water boils at 100°C.", "Water ___ at 100°C.", "boils", ["boil","boils","boiled"], "Scientific fact takes V1+s."],
      ["You speak English well.", "You ___ English well.", "speak", ["speak","speaks","spoke"], "Use V1 with 'you'."],
      ["The dog barks loudly.", "The dog ___ loudly.", "barks", ["bark","barks","barked"], "Singular 'The dog' takes V1+s."]
    ]),

    t_pc: mkTense("Present", "Present Continuous", "S + am/is/are + V-ing", [
      ["I am reading a story now.", "I ___ a story now.", "am reading", ["am reading","is reading","read"], "Use 'am + V-ing' with 'I'."],
      ["She is dancing happily.", "She ___ happily right now.", "is dancing", ["is dancing","are dancing","dances"], "Use 'is + V-ing' with 'she'."],
      ["They are playing cricket.", "They ___ cricket now.", "are playing", ["is playing","are playing","play"], "Use 'are + V-ing' with 'they'."],
      ["The baby is sleeping.", "Look! The baby ___.", "is sleeping", ["am sleeping","is sleeping","sleeps"], "Action happening now."],
      ["We are learning English.", "We ___ English today.", "are learning", ["are learning","is learning","learn"], "Use 'are + V-ing' with 'we'."],
      ["He is eating an apple.", "He ___ an apple now.", "is eating", ["is eating","are eating","ate"], "Use 'is + V-ing' with 'he'."],
      ["It is raining outside.", "It ___ outside right now.", "is raining", ["is raining","are raining","rain"], "Use 'is + V-ing' with 'it'."],
      ["You are writing neatly.", "You ___ neatly now.", "are writing", ["is writing","are writing","write"], "Use 'are + V-ing' with 'you'."],
      ["The birds are singing.", "Listen! The birds ___.", "are singing", ["is singing","are singing","sang"], "Plural takes 'are + V-ing'."],
      ["My mom is baking a cake.", "My mom ___ a cake now.", "is baking", ["is baking","am baking","bakes"], "Singular takes 'is + V-ing'."],
      ["I am drawing a rainbow.", "I ___ a rainbow right now.", "am drawing", ["am drawing","are drawing","drew"], "Use 'am + V-ing' with 'I'."],
      ["The dog is running fast.", "The dog ___ fast now.", "is running", ["is running","are running","runs"], "Singular takes 'is + V-ing'."]
    ]),

    t_pp: mkTense("Present", "Present Perfect", "S + have/has + V3", [
      ["I have finished my work.", "I ___ my work.", "have finished", ["have finished","has finished","finish"], "Use 'have + V3' with 'I'."],
      ["She has eaten lunch.", "She ___ lunch already.", "has eaten", ["have eaten","has eaten","eats"], "Use 'has + V3' with 'she'."],
      ["They have won the match.", "They ___ the match!", "have won", ["has won","have won","win"], "Use 'have + V3' with 'they'."],
      ["He has written a letter.", "He ___ a letter.", "has written", ["have written","has written","wrote"], "Use 'has + V3' with 'he'."],
      ["We have visited Chennai.", "We ___ Chennai before.", "have visited", ["has visited","have visited","visit"], "Use 'have + V3' with 'we'."],
      ["The train has arrived.", "The train ___ just now.", "has arrived", ["have arrived","has arrived","arrives"], "Singular uses 'has + V3'."],
      ["You have done great!", "You ___ a great job!", "have done", ["has done","have done","did"], "Use 'have + V3' with 'you'."],
      ["She has lost her pencil.", "Oh no! She ___ her pencil.", "has lost", ["have lost","has lost","loses"], "Use 'has + V3' with 'she'."],
      ["I have seen that movie.", "I ___ that movie twice.", "have seen", ["has seen","have seen","saw"], "Use 'have + V3' with 'I'."],
      ["He has painted a star.", "He ___ a bright star.", "has painted", ["have painted","has painted","paints"], "Use 'has + V3' with 'he'."],
      ["They have built a house.", "They ___ a new house.", "have built", ["has built","have built","build"], "Use 'have + V3' with 'they'."],
      ["It has stopped raining.", "It ___ raining.", "has stopped", ["have stopped","has stopped","stops"], "Use 'has + V3' with 'it'."]
    ]),

    t_ppc: mkTense("Present", "Present Perfect Continuous", "S + have/has been + V-ing", [
      ["I have been studying for two hours.", "I ___ for two hours.", "have been studying", ["have been studying","has been studying","am studying"], "Use 'have been + V-ing' with 'I'."],
      ["She has been singing since morning.", "She ___ since morning.", "has been singing", ["have been singing","has been singing","is singing"], "Use 'has been + V-ing' with 'she'."],
      ["They have been playing since 4 PM.", "They ___ since 4 PM.", "have been playing", ["has been playing","have been playing","play"], "Use 'have been + V-ing' with 'they'."],
      ["He has been working all day.", "He ___ all day long.", "has been working", ["have been working","has been working","works"], "Use 'has been + V-ing' with 'he'."],
      ["It has been raining for an hour.", "It ___ for an hour.", "has been raining", ["have been raining","has been raining","rains"], "Use 'has been + V-ing' with 'it'."],
      ["We have been waiting for the bus.", "We ___ for the bus.", "have been waiting", ["has been waiting","have been waiting","wait"], "Use 'have been + V-ing' with 'we'."],
      ["You have been reading well.", "You ___ since noon.", "have been reading", ["has been reading","have been reading","read"], "Use 'have been + V-ing' with 'you'."],
      ["The dog has been barking.", "The dog ___ for ten minutes.", "has been barking", ["have been barking","has been barking","barks"], "Singular uses 'has been + V-ing'."],
      ["I have been drawing a cat.", "I ___ a cat since 5 PM.", "have been drawing", ["has been drawing","have been drawing","drew"], "Use 'have been + V-ing' with 'I'."],
      ["She has been cooking dinner.", "She ___ dinner for an hour.", "has been cooking", ["have been cooking","has been cooking","cooks"], "Use 'has been + V-ing' with 'she'."],
      ["They have been cleaning the room.", "They ___ the room all morning.", "have been cleaning", ["has been cleaning","have been cleaning","cleaned"], "Plural uses 'have been + V-ing'."],
      ["He has been learning piano.", "He ___ piano for a year.", "has been learning", ["have been learning","has been learning","learns"], "Use 'has been + V-ing' with 'he'."]
    ]),

    t_spa: mkTense("Past", "Simple Past", "S + V2 (past form)", [
      ["I played chess yesterday.", "I ___ chess yesterday.", "played", ["play","played","playing"], "Finished past action uses V2."],
      ["She went to school early.", "She ___ to school yesterday.", "went", ["go","went","gone"], "Past form of 'go' is 'went'."],
      ["We saw a rainbow.", "We ___ a rainbow yesterday.", "saw", ["see","saw","seen"], "Past form of 'see' is 'saw'."],
      ["He ate two mangoes.", "He ___ two mangoes.", "ate", ["eat","ate","eaten"], "Past form of 'eat' is 'ate'."],
      ["They won the game.", "They ___ the game last week.", "won", ["win","won","wins"], "Past form of 'win' is 'won'."],
      ["My dad bought a toy.", "My dad ___ a toy for me.", "bought", ["buy","bought","buys"], "Past form of 'buy' is 'bought'."],
      ["The bird flew away.", "The bird ___ away fast.", "flew", ["fly","flew","flies"], "Past form of 'fly' is 'flew'."],
      ["She wrote a cute poem.", "She ___ a cute poem.", "wrote", ["write","wrote","written"], "Past form of 'write' is 'wrote'."],
      ["I drank cold juice.", "I ___ cold juice.", "drank", ["drink","drank","drunk"], "Past form of 'drink' is 'drank'."],
      ["We visited the zoo.", "We ___ the zoo on Sunday.", "visited", ["visit","visited","visiting"], "Add -ed for regular past verbs."],
      ["He ran very fast.", "He ___ very fast.", "ran", ["run","ran","runs"], "Past form of 'run' is 'ran'."],
      ["They sang a sweet song.", "They ___ a sweet song.", "sang", ["sing","sang","sung"], "Past form of 'sing' is 'sang'."]
    ]),

    t_pac: mkTense("Past", "Past Continuous", "S + was/were + V-ing", [
      ["I was sleeping at 9 PM.", "I ___ at 9 PM last night.", "was sleeping", ["was sleeping","were sleeping","slept"], "Use 'was + V-ing' with 'I'."],
      ["They were playing outside.", "They ___ when it rained.", "were playing", ["was playing","were playing","play"], "Use 'were + V-ing' with 'they'."],
      ["She was reading a book.", "She ___ a book at 5 PM.", "was reading", ["was reading","were reading","reads"], "Use 'was + V-ing' with 'she'."],
      ["We were watching a movie.", "We ___ a movie last night.", "were watching", ["was watching","were watching","watch"], "Use 'were + V-ing' with 'we'."],
      ["He was riding his bike.", "He ___ his bike yesterday.", "was riding", ["was riding","were riding","rides"], "Use 'was + V-ing' with 'he'."],
      ["It was snowing heavily.", "It ___ all evening.", "was snowing", ["was snowing","were snowing","snows"], "Use 'was + V-ing' with 'it'."],
      ["You were smiling brightly.", "You ___ in the photo.", "were smiling", ["was smiling","were smiling","smile"], "Use 'were + V-ing' with 'you'."],
      ["The kids were laughing.", "The kids ___ loudly.", "were laughing", ["was laughing","were laughing","laugh"], "Plural uses 'were + V-ing'."],
      ["Mom was cooking rice.", "Mom ___ rice at noon.", "was cooking", ["was cooking","were cooking","cooks"], "Singular uses 'was + V-ing'."],
      ["The cat was chasing a ball.", "The cat ___ a yarn ball.", "was chasing", ["was chasing","were chasing","chases"], "Singular uses 'was + V-ing'."],
      ["I was painting a tree.", "I ___ a tree at 4 PM.", "was painting", ["was painting","were painting","paint"], "Use 'was + V-ing' with 'I'."],
      ["They were swimming happily.", "They ___ in the pool.", "were swimming", ["was swimming","were swimming","swam"], "Plural uses 'were + V-ing'."]
    ]),

    t_pap: mkTense("Past", "Past Perfect", "S + had + V3", [
      ["I had finished before dinner.", "I ___ before dinner.", "had finished", ["had finished","have finished","finish"], "Earlier past action uses 'had + V3'."],
      ["She had left before I arrived.", "She ___ before I arrived.", "had left", ["had left","has left","left"], "Use 'had + V3' for first event."],
      ["The bus had departed.", "The bus ___ when we came.", "had departed", ["had departed","has departed","depart"], "Use 'had + V3'."],
      ["They had eaten all the cake.", "They ___ all the cake.", "had eaten", ["had eaten","have eaten","eat"], "Past participle of 'eat' is 'eaten'."],
      ["He had written the exam.", "He ___ the exam early.", "had written", ["had written","has written","write"], "Use 'had + V3'."],
      ["We had cleaned the room.", "We ___ the room already.", "had cleaned", ["had cleaned","have cleaned","clean"], "Use 'had + V3'."],
      ["She had read that story.", "She ___ that story before.", "had read", ["had read","has read","reads"], "Use 'had + V3'."],
      ["I had locked the door.", "I ___ the door safely.", "had locked", ["had locked","have locked","lock"], "Use 'had + V3'."],
      ["The rain had stopped.", "The rain ___ by noon.", "had stopped", ["had stopped","has stopped","stops"], "Use 'had + V3'."],
      ["He had bought tickets.", "He ___ tickets earlier.", "had bought", ["had bought","has bought","buy"], "Use 'had + V3'."],
      ["They had seen the lion.", "They ___ the lion already.", "had seen", ["had seen","have seen","see"], "Use 'had + V3'."],
      ["We had reached home.", "We ___ home before dark.", "had reached", ["had reached","have reached","reach"], "Use 'had + V3'."]
    ]),

    t_papc: mkTense("Past", "Past Perfect Continuous", "S + had been + V-ing", [
      ["I had been reading for an hour.", "I ___ before you called.", "had been reading", ["had been reading","have been reading","read"], "Use 'had been + V-ing'."],
      ["She had been dancing for hours.", "She ___ before she rested.", "had been dancing", ["had been dancing","was dancing","dances"], "Ongoing action before a past moment."],
      ["They had been playing outside.", "They ___ until sunset.", "had been playing", ["had been playing","have been playing","play"], "Use 'had been + V-ing'."],
      ["He had been working hard.", "He ___ all morning.", "had been working", ["had been working","has been working","works"], "Use 'had been + V-ing'."],
      ["It had been raining all night.", "It ___ before dawn.", "had been raining", ["had been raining","has been raining","rains"], "Use 'had been + V-ing'."],
      ["We had been waiting long.", "We ___ when the bus came.", "had been waiting", ["had been waiting","have been waiting","wait"], "Use 'had been + V-ing'."],
      ["She had been cooking soup.", "She ___ before guests came.", "had been cooking", ["had been cooking","has been cooking","cooks"], "Use 'had been + V-ing'."],
      ["I had been walking fast.", "I ___ for thirty minutes.", "had been walking", ["had been walking","have been walking","walk"], "Use 'had been + V-ing'."],
      ["The birds had been singing.", "The birds ___ all dawn.", "had been singing", ["had been singing","have been singing","sang"], "Use 'had been + V-ing'."],
      ["He had been studying math.", "He ___ before the test.", "had been studying", ["had been studying","has been studying","studies"], "Use 'had been + V-ing'."],
      ["They had been painting.", "They ___ the fence all day.", "had been painting", ["had been painting","have been painting","paint"], "Use 'had been + V-ing'."],
      ["We had been traveling.", "We ___ for six hours.", "had been traveling", ["had been traveling","have been traveling","travel"], "Use 'had been + V-ing'."]
    ]),

    t_sf: mkTense("Future", "Simple Future", "S + will + V1", [
      ["I will visit you tomorrow.", "I ___ you tomorrow.", "will visit", ["will visit","visited","visits"], "Future action uses 'will + V1'."],
      ["She will sing on stage.", "She ___ on stage tonight.", "will sing", ["will sing","sang","sings"], "Use 'will + V1'."],
      ["They will play next week.", "They ___ next week.", "will play", ["will play","played","plays"], "Use 'will + V1'."],
      ["It will rain soon.", "Look at the clouds! It ___ soon.", "will rain", ["will rain","rained","rains"], "Prediction uses 'will + V1'."],
      ["We will learn fast.", "We ___ English fast!", "will learn", ["will learn","learned","learns"], "Use 'will + V1'."],
      ["He will buy a bicycle.", "He ___ a new bicycle.", "will buy", ["will buy","bought","buys"], "Use 'will + V1'."],
      ["You will win a prize.", "You ___ a gold prize!", "will win", ["will win","won","wins"], "Use 'will + V1'."],
      ["Mom will bake cookies.", "Mom ___ cookies tonight.", "will bake", ["will bake","baked","bakes"], "Use 'will + V1'."],
      ["I will help my friend.", "I ___ my friend tomorrow.", "will help", ["will help","helped","helps"], "Promise uses 'will + V1'."],
      ["The train will arrive at 6.", "The train ___ at 6 PM.", "will arrive", ["will arrive","arrived","arrives"], "Use 'will + V1'."],
      ["She will draw a flower.", "She ___ a pretty flower.", "will draw", ["will draw","drew","draws"], "Use 'will + V1'."],
      ["We will go to the beach.", "We ___ to the beach Sunday.", "will go", ["will go","went","goes"], "Use 'will + V1'."]
    ]),

    t_fc: mkTense("Future", "Future Continuous", "S + will be + V-ing", [
      ["I will be sleeping at 10 PM.", "I ___ at 10 PM tonight.", "will be sleeping", ["will be sleeping","will sleep","slept"], "Use 'will be + V-ing'."],
      ["She will be flying tomorrow.", "She ___ to Delhi tomorrow.", "will be flying", ["will be flying","will fly","flew"], "Action in progress in future."],
      ["They will be playing at 5 PM.", "They ___ football at 5 PM.", "will be playing", ["will be playing","will play","played"], "Use 'will be + V-ing'."],
      ["We will be studying tonight.", "We ___ for the quiz tonight.", "will be studying", ["will be studying","will study","studied"], "Use 'will be + V-ing'."],
      ["He will be driving home.", "He ___ home at 7 PM.", "will be driving", ["will be driving","will drive","drove"], "Use 'will be + V-ing'."],
      ["You will be shining bright!", "You ___ on stage soon!", "will be shining", ["will be shining","will shine","shone"], "Use 'will be + V-ing'."],
      ["It will be raining later.", "It ___ later this evening.", "will be raining", ["will be raining","will rain","rained"], "Use 'will be + V-ing'."],
      ["Mom will be cooking dinner.", "Mom ___ at 8 PM.", "will be cooking", ["will be cooking","will cook","cooked"], "Use 'will be + V-ing'."],
      ["The kids will be dancing.", "The kids ___ at the party.", "will be dancing", ["will be dancing","will dance","danced"], "Use 'will be + V-ing'."],
      ["I will be painting a sun.", "I ___ at noon tomorrow.", "will be painting", ["will be painting","will paint","painted"], "Use 'will be + V-ing'."],
      ["She will be reading.", "She ___ in the library.", "will be reading", ["will be reading","will read","reads"], "Use 'will be + V-ing'."],
      ["We will be cheering loudly!", "We ___ for your team!", "will be cheering", ["will be cheering","will cheer","cheered"], "Use 'will be + V-ing'."]
    ]),

    t_fp: mkTense("Future", "Future Perfect", "S + will have + V3", [
      ["I will have finished by 5 PM.", "I ___ my work by 5 PM.", "will have finished", ["will have finished","will finish","finished"], "Completed before a future time."],
      ["She will have arrived soon.", "She ___ by tomorrow noon.", "will have arrived", ["will have arrived","will arrive","arrived"], "Use 'will have + V3'."],
      ["They will have won by then.", "They ___ the cup by May.", "will have won", ["will have won","will win","won"], "Use 'will have + V3'."],
      ["He will have eaten dinner.", "He ___ before 9 PM.", "will have eaten", ["will have eaten","will eat","ate"], "Past participle of 'eat' is 'eaten'."],
      ["We will have learned all tenses.", "We ___ all 12 tenses!", "will have learned", ["will have learned","will learn","learn"], "Use 'will have + V3'."],
      ["The train will have left.", "The train ___ by 7 PM.", "will have left", ["will have left","will leave","left"], "Use 'will have + V3'."],
      ["You will have read 10 books.", "You ___ 10 books by June.", "will have read", ["will have read","will read","reads"], "Use 'will have + V3'."],
      ["She will have baked a cake.", "She ___ the cake by 4 PM.", "will have baked", ["will have baked","will bake","baked"], "Use 'will have + V3'."],
      ["I will have drawn the map.", "I ___ it before class.", "will have drawn", ["will have drawn","will draw","drew"], "Use 'will have + V3'."],
      ["They will have built it.", "They ___ the bridge by 2027.", "will have built", ["will have built","will build","built"], "Use 'will have + V3'."],
      ["He will have written a book.", "He ___ a story by Friday.", "will have written", ["will have written","will write","wrote"], "Use 'will have + V3'."],
      ["We will have reached home.", "We ___ before midnight.", "will have reached", ["will have reached","will reach","reached"], "Use 'will have + V3'."]
    ]),

    t_fpc: mkTense("Future", "Future Perfect Continuous", "S + will have been + V-ing", [
      ["I will have been studying for 2 hours.", "By 8 PM, I ___ for 2 hours.", "will have been studying", ["will have been studying","will study","am studying"], "Use 'will have been + V-ing'."],
      ["She will have been singing.", "By noon, she ___ for an hour.", "will have been singing", ["will have been singing","will sing","sings"], "Duration up to a future moment."],
      ["They will have been playing.", "By 6 PM, they ___ all afternoon.", "will have been playing", ["will have been playing","will play","played"], "Use 'will have been + V-ing'."],
      ["He will have been working.", "By Friday, he ___ here a year.", "will have been working", ["will have been working","will work","works"], "Use 'will have been + V-ing'."],
      ["We will have been waiting.", "By 5 PM, we ___ for an hour.", "will have been waiting", ["will have been waiting","will wait","waited"], "Use 'will have been + V-ing'."],
      ["It will have been raining.", "By night, it ___ all day.", "will have been raining", ["will have been raining","will rain","rained"], "Use 'will have been + V-ing'."],
      ["You will have been reading.", "By 9 PM, you ___ for 3 hours.", "will have been reading", ["will have been reading","will read","read"], "Use 'will have been + V-ing'."],
      ["Mom will have been cooking.", "By 7 PM, mom ___ since 5 PM.", "will have been cooking", ["will have been cooking","will cook","cooked"], "Use 'will have been + V-ing'."],
      ["They will have been traveling.", "By noon, they ___ for 5 hours.", "will have been traveling", ["will have been traveling","will travel","traveled"], "Use 'will have been + V-ing'."],
      ["She will have been dancing.", "By 8 PM, she ___ for 2 hours.", "will have been dancing", ["will have been dancing","will dance","danced"], "Use 'will have been + V-ing'."],
      ["I will have been painting.", "By 4 PM, I ___ all morning.", "will have been painting", ["will have been painting","will paint","painted"], "Use 'will have been + V-ing'."],
      ["He will have been practicing.", "By Sunday, he ___ a week.", "will have been practicing", ["will have been practicing","will practice","practiced"], "Use 'will have been + V-ing'."]
    ])
  });
})();
