window.UNITS = window.UNITS || {};
window.UNITS[42] = {
  num: 42,
  hook: "누가 했는지보다 무엇이 당했는지가 중요할 때, 주어 자리를 바꿔요",
  timeline: { title: "능동태 → 수동태", rows: [
    { label: "능동", boxes: ["Someone", "cleans", "the office", "every day"] },
    { label: "수동", boxes: ["The office", "is cleaned", "every day", "(by someone)"], hi: [0, 1] }
  ] },
  form: {
    head: ["시제", "모양", "예"],
    rows: [
      ["현재", "am / is / are + p.p.", "English is spoken here."],
      ["과거", "was / were + p.p.", "The bridge was built in 1990."],
      ["행위자", "by + 사람", "This song was written by IU."]
    ],
    note: "누가 했는지 모르거나 중요하지 않으면 by ~는 빼요",
    modes: {
      "긍정": ["This app **is used** by millions of people.", "My bike **was stolen** last night.", "The emails **are sent** automatically."],
      "부정": ["Cash **isn't accepted** here.", "The package **wasn't delivered**.", "Breakfast **isn't included**."],
      "의문": ["**Is** breakfast **included**?", "When **was** this photo **taken**?", "Where **are** these phones **made**?"]
    }
  },
  points: [
    {
      h: "무엇이 일어났는지가 중요할 때",
      body: "행위자가 누구인지 모르거나, 뻔하거나, 중요하지 않을 때 수동태를 써요.",
      ex: [
        ["My wallet **was stolen** on the subway.", "지하철에서 지갑을 도둑맞았어. (누가 훔쳤는지 모름)"],
        ["The meeting **was canceled** at the last minute.", "회의가 막판에 취소됐어."],
        ["Coffee **is grown** in Brazil and Vietnam.", "커피는 브라질과 베트남에서 재배돼."]
      ]
    },
    {
      h: "by + 행위자",
      body: "누가 했는지 말하고 싶을 때 by를 붙여요.",
      ex: [
        ["This photo **was taken by** my sister.", "이 사진은 우리 언니가 찍었어."],
        ["The company **was founded by** two students.", "그 회사는 학생 둘이 세웠어."]
      ],
      vs: [["The song was wrote by her.", "The song was written by her."]]
    },
    {
      h: "과거분사 정리",
      body: "수동태는 결국 be + 과거분사예요. 불규칙 과거분사를 덩어리로 익혀 두세요.",
      ex: [
        ["This bag **was made** in Italy.", "이 가방은 이탈리아에서 만들어졌어."],
        ["The results **will be sent** by email.", "결과는 이메일로 보내질 거예요."],
        ["**Were** you **told** about the change?", "변경 사항 들었어? (전달받았어?)"]
      ]
    }
  ],
  traps: [
    "목적어가 없는 동사(happen, arrive, die)는 수동태가 안 돼요: It happened (✗ It was happened).",
    "be를 빼먹지 마세요: The window was broken (✗ The window broken)."
  ],
  next: [43, 44],
  exercises: [
    {
      id: "42.1",
      instr: "괄호의 동사를 현재 수동태로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "English ___ (speak) in many countries.", a: ["is spoken"] },
        { n: 2, q: "The office ___ (clean) every evening.", a: ["is cleaned"] },
        { n: 3, q: "Smartphones ___ (use) everywhere these days.", a: ["are used"] },
        { n: 4, q: "Breakfast ___ (not / include) in the price.", a: ["isn't included / is not included"] },
        { n: 5, q: "How ___ (this word / pronounce)?", a: ["is this word pronounced"] },
        { n: 6, q: "Kimchi ___ (make) from cabbage and chili.", a: ["is made"] }
      ]
    },
    {
      id: "42.2",
      instr: "괄호의 동사를 과거 수동태로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "My bike ___ (steal) last night.", a: ["was stolen"] },
        { n: 2, q: "The game ___ (cancel) because of the rain.", a: ["was canceled / was cancelled"] },
        { n: 3, q: "These photos ___ (take) in Jeju.", a: ["were taken"] },
        { n: 4, q: "The first iPhone ___ (release) in 2007.", a: ["was released"] },
        { n: 5, q: "I ___ (not / invite) to the party.", a: ["wasn't invited / was not invited"] },
        { n: 6, q: "When ___ (this building / build)?", a: ["was this building built"] },
        { n: 7, q: "The package ___ (deliver) to the wrong address.", a: ["was delivered"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "This song ___ by a famous K-pop producer.", o: ["wrote", "was written", "was wrote"], a: 1, why: "수동태는 be + 과거분사예요." },
    { t: "mc", q: "The accident ___ at 3 a.m.", o: ["was happened", "happened", "is happened"], a: 1, why: "happen은 목적어가 없어서 수동태가 안 돼요." },
    { t: "mc", q: "Where ___ these shoes made?", o: ["did", "were", "are been"], a: 1, why: "수동태 의문문은 be동사를 앞으로 보내요." },
    { t: "order", ko: "지하철에서 지갑을 도둑맞았어.", w: ["My", "wallet", "was", "stolen", "on", "the", "subway."] },
    { t: "order", ko: "조식은 가격에 포함돼 있어요.", w: ["Breakfast", "is", "included", "in", "the", "price."] },
    { t: "order", ko: "이 사진은 누가 찍었어?", w: ["Who", "was", "this", "photo", "taken", "by?"] },
    { t: "spot", s: "The window broken by the kids.", bad: [2], fix: "The window was broken by the kids.", why: "수동태에는 be동사가 꼭 필요해요." },
    { t: "spot", s: "What was happened last night?", bad: [1, 2], fix: "What happened last night?", why: "happen은 수동태로 쓰지 않아요." },
    { t: "write", ko: "회의가 취소됐어.", a: ["The meeting was canceled / The meeting was cancelled / The meeting has been canceled / The meeting has been cancelled"] },
    { t: "write", ko: "현금은 안 받아요.", a: ["Cash isn't accepted / Cash is not accepted / Cash isn't accepted here / Cash is not accepted here / We don't accept cash"] },
    { t: "write", ko: "이 건물은 언제 지어졌어?", a: ["When was this building built"] }
  ]
};
