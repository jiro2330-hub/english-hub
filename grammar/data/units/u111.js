window.UNITS = window.UNITS || {};
window.UNITS[111] = {
  num: 111,
  hook: "still은 아직 계속, yet은 아직 안 (또는 벌써?), already는 예상보다 일찍. 끝난 건 not … any more",
  timeline: { title: "still / yet / already", left: "예상보다 늦음", right: "예상보다 이름", scale: [
    { v: 12, label: "not … yet", sub: "아직 안 했다" },
    { v: 40, label: "still", sub: "아직도 계속" },
    { v: 70, label: "… yet?", sub: "벌써 했어?" },
    { v: 92, label: "already", sub: "벌써 했다" }
  ] },
  form: {
    head: ["단어", "뜻", "위치", "예"],
    rows: [
      ["still", "아직도 (계속)", "중간 (동사 앞 / be 뒤)", "I'm still waiting."],
      ["yet", "아직 (부정) / 벌써 (의문)", "문장 끝", "He hasn't called yet. Is it ready yet?"],
      ["already", "벌써, 이미", "중간 또는 끝", "I've already eaten."],
      ["not … any more / any longer", "더 이상 ~않다", "문장 끝", "She doesn't live here any more."],
      ["no longer", "더 이상 ~않다 (격식)", "중간", "She no longer lives here."]
    ],
    note: "still + 부정: I still haven't finished. (아직도 못 끝냈다 — 답답함)",
    modes: {
      "긍정": ["It's **still** raining.", "I've **already** seen that movie.", "She **no longer** works here."],
      "부정": ["I haven't finished **yet**.", "I **still** haven't heard from him.", "I don't smoke **any more**."],
      "의문": ["Are you **still** at the office?", "Have you eaten **yet**?", "Has the bus left **already**?"]
    }
  },
  points: [
    {
      h: "still: 아직도 계속",
      body: "어떤 상황이 예상보다 오래 이어지고 있어요.",
      ex: [
        ["Are you **still** working on that report?", "아직도 그 보고서 작업 중이야?"],
        ["I've told him twice, but he **still** doesn't understand.", "두 번이나 말했는데 아직도 이해를 못 해."]
      ]
    },
    {
      h: "yet: 아직 / 벌써",
      body: "부정문에서는 '아직 안', 의문문에서는 '벌써 ~했어?'. 주로 현재완료와 써요.",
      ex: [
        ["The package hasn't arrived **yet**.", "택배가 아직 안 왔어."],
        ["Have you decided **yet**?", "결정했어?"]
      ],
      vs: [["I haven't yet finished. (격식)", "I haven't finished yet."]]
    },
    {
      h: "already: 예상보다 이르게",
      body: "생각보다 일찍 일어난 일이에요.",
      ex: [
        ["\"Do you want lunch?\" \"No thanks, I've **already** eaten.\"", "\"점심 먹을래?\" \"아니, 벌써 먹었어.\""],
        ["It's **already** 11 o'clock!", "벌써 11시야!"]
      ]
    },
    {
      h: "not … any more / no longer",
      body: "예전엔 그랬지만 지금은 아니에요.",
      ex: [
        ["I **don't** live in Busan **any more**.", "이제 부산에 안 살아."],
        ["This product is **no longer** available.", "이 상품은 더 이상 판매하지 않습니다."]
      ],
      vs: [["I no more drink coffee.", "I don't drink coffee any more."]]
    }
  ],
  traps: [
    "미국 영어는 anymore를 붙여 써요.",
    "still은 부정문에서 not 앞: I still don't know."
  ],
  next: [110, 112],
  exercises: [
    {
      id: "111.1",
      instr: "still / yet / already 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "It's 10 a.m. and Jun is ___ in bed.", a: ["still"] },
        { n: 2, q: "Have you finished your homework ___ ?", a: ["yet"] },
        { n: 3, q: "Don't tell me the ending. I haven't seen it ___ .", a: ["yet"] },
        { n: 4, q: "\"Let's book a table.\" \"I've ___ done it.\"", a: ["already"] },
        { n: 5, q: "I've waited an hour, and he ___ hasn't come.", a: ["still"] },
        { n: 6, q: "Wow, you're ___ here? You're so early!", a: ["already"] }
      ]
    },
    {
      id: "111.2",
      instr: "any more 또는 no longer로 같은 뜻을 쓰세요.",
      items: [
        { n: 1, ex: true, q: "She used to work here, but now she doesn't.\nShe doesn't work here ___ .", a: ["any more / anymore"] },
        { n: 2, q: "He used to smoke, but he stopped.\nHe ___ smokes.", a: ["no longer"] },
        { n: 3, q: "We used to be friends, but not now.\nWe aren't friends ___ .", a: ["any more / anymore"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I haven't had lunch ___ .", o: ["still", "yet", "already"], a: 1, why: "부정문 끝의 '아직'은 yet이에요." },
    { t: "mc", q: "Is it ___ raining?", o: ["yet", "still", "already"], a: 1, why: "계속되고 있는지는 still이에요." },
    { t: "mc", q: "I don't work there ___ .", o: ["no longer", "any more", "yet"], a: 1, why: "not + any more예요. no longer는 not과 같이 쓰지 않아요." },
    { t: "order", ko: "택배가 아직 안 왔어.", w: ["The", "package", "hasn't", "arrived", "yet."] },
    { t: "order", ko: "벌써 11시야!", w: ["It's", "already", "11", "o'clock!"] },
    { t: "order", ko: "이제 부산에 안 살아.", w: ["I", "don't", "live", "in", "Busan", "any", "more."] },
    { t: "spot", s: "I yet haven't finished the book.", bad: [1], fix: "I haven't finished the book yet.", why: "yet은 문장 끝에 와요." },
    { t: "spot", s: "She doesn't no longer work here.", bad: [1], fix: "She no longer works here.", why: "no longer는 이미 부정이라 doesn't와 같이 쓰지 않아요." },
    { t: "write", ko: "아직도 사무실이야?", a: ["Are you still at the office / Are you still at work / Are you still in the office"] },
    { t: "write", ko: "벌써 먹었어.", a: ["I've already eaten / I have already eaten / I already ate / I've eaten already / I have eaten already"] },
    { t: "write", ko: "결정했어?", a: ["Have you decided yet / Did you decide yet / Have you decided"] }
  ]
};
