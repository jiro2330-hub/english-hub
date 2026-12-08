window.UNITS = window.UNITS || {};
window.UNITS[41] = {
  num: 41,
  hook: "wish 뒤에 무엇을 쓰느냐로 바라는 때가 달라져요. 과거 후회, 지금 아쉬움, 앞으로 바뀌었으면",
  timeline: { title: "언제에 대한 바람인가", left: "과거", right: "미래", scale: [
    { v: 10, label: "wish I had done", sub: "그때 했더라면" },
    { v: 50, label: "wish I did / were / could", sub: "지금 ~라면" },
    { v: 90, label: "wish sb would", sub: "앞으로 바뀌었으면" }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["wish + had p.p.", "과거에 대한 후회", "I wish I'd gone to bed earlier."],
      ["wish + 과거형 / could", "지금 현실에 대한 아쉬움", "I wish I had a car."],
      ["wish + 사람 + would", "상대·상황이 바뀌길 바람 (짜증)", "I wish you would stop talking."],
      ["hope + 현재형 / will", "실현 가능한 바람", "I hope you feel better soon."]
    ],
    note: "I wish I would ~는 쓰지 않아요. 내 일은 wish I could, 남의 행동은 wish you would",
    modes: {
      "긍정": ["I wish I **had** more time.", "I wish I**'d listened** to you.", "I wish it **would stop** raining."],
      "부정": ["I wish I **didn't have** to work today.", "I wish I **hadn't eaten** so much.", "I wish you **wouldn't interrupt** me."],
      "의문": ["Do you ever wish you **lived** abroad?", "Do you wish you**'d studied** something else?", "Don't you wish it **would snow**?"]
    }
  },
  points: [
    {
      h: "wish vs hope",
      body: "hope는 실제로 일어날 수 있는 일을 바랄 때, wish는 현실과 다른 일을 바랄 때예요.",
      ex: [
        ["I **hope** you **pass** the exam. Good luck!", "시험 붙길 바라. 행운을 빌어!"],
        ["I **wish** I **were** taller. (실제로 크지 않음)", "키가 더 컸으면 좋겠다."],
        ["**Wish** me luck!", "행운을 빌어 줘! (이 표현만 예외)"]
      ],
      vs: [["I wish you pass the test.", "I hope you pass the test."]]
    },
    {
      h: "wish + would: 바뀌었으면 하는 일",
      body: "다른 사람의 행동이나 상황이 바뀌길 바랄 때예요. 짜증이나 불만이 담기는 경우가 많아요.",
      ex: [
        ["I wish my neighbors **would turn** their music down.", "이웃들이 음악 좀 줄였으면 좋겠어."],
        ["I wish you **wouldn't leave** your socks on the floor.", "양말 좀 바닥에 두지 않았으면 좋겠어."],
        ["I wish it **would stop** raining.", "비가 좀 그쳤으면."]
      ],
      vs: [["I wish I would have a car.", "I wish I had a car."]]
    },
    {
      h: "세 가지를 한눈에",
      body: "바라는 때에 따라 모양이 달라져요.",
      ex: [
        ["I wish I **had gone** to the concert. (과거 후회)", "그 콘서트 갈걸."],
        ["I wish I **could go** to the concert. (지금 못 감)", "그 콘서트 갈 수 있으면 좋을 텐데."],
        ["I wish the concert **would start**. (빨리 시작했으면)", "콘서트 좀 시작했으면."]
      ]
    }
  ],
  traps: [
    "If only = I wish, 감정이 더 강해요: If only I had more time!",
    "I wish I was도 말할 땐 써요. 글에서는 were가 더 무난해요."
  ],
  next: [39, 40],
  exercises: [
    {
      id: "41.1",
      instr: "wish 또는 hope를 알맞은 형태로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I ___ you have a great trip!", a: ["hope"] },
        { n: 2, q: "I ___ I could speak French.", a: ["wish"] },
        { n: 3, q: "I ___ the weather is nice tomorrow.", a: ["hope"] },
        { n: 4, q: "I ___ I hadn't said that to her.", a: ["wish"] },
        { n: 5, q: "I ___ you feel better soon.", a: ["hope"] },
        { n: 6, q: "Mina ___ she lived closer to the city.", a: ["wishes"] }
      ]
    },
    {
      id: "41.2",
      instr: "괄호의 동사로 wish 문장을 완성하세요.",
      items: [
        { n: 1, ex: true, q: "My phone is so slow. I wish I ___ (have) a new one.", a: ["had"] },
        { n: 2, q: "I didn't buy that jacket. Now it's sold out. I wish I ___ (buy) it.", a: ["had bought / 'd bought"] },
        { n: 3, q: "It's been raining for days. I wish it ___ (stop).", a: ["would stop"] },
        { n: 4, q: "Jun always interrupts me. I wish he ___ (not / interrupt) me.", a: ["wouldn't interrupt / would not interrupt"] },
        { n: 5, q: "I can't play any instruments. I wish I ___ (play) the guitar.", a: ["could play"] },
        { n: 6, q: "I stayed up too late. I wish I ___ (go) to bed earlier.", a: ["had gone / 'd gone"] },
        { n: 7, q: "I have to work tomorrow. I wish I ___ (not / have) to work.", a: ["didn't have / did not have"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ you enjoy your vacation.", o: ["wish", "hope", "would"], a: 1, why: "실제로 일어날 수 있는 일을 바랄 땐 hope예요." },
    { t: "mc", q: "I wish my brother ___ his music down.", o: ["turns", "would turn", "turned down"], a: 1, why: "남의 행동이 바뀌길 바랄 땐 wish + would예요." },
    { t: "mc", q: "I wish I ___ harder for the exam last month.", o: ["studied", "had studied", "would study"], a: 1, why: "과거 후회는 wish + had p.p.예요." },
    { t: "order", ko: "비가 좀 그쳤으면.", w: ["I", "wish", "it", "would", "stop", "raining."] },
    { t: "order", ko: "그 콘서트 갈걸.", w: ["I", "wish", "I", "had", "gone", "to", "the", "concert."] },
    { t: "order", ko: "양말 좀 바닥에 두지 않았으면 좋겠어.", w: ["I", "wish", "you", "wouldn't", "leave", "your", "socks", "on", "the", "floor."] },
    { t: "spot", s: "I wish you pass your driving test.", bad: [1], fix: "I hope you pass your driving test.", why: "가능한 일을 바랄 땐 hope예요." },
    { t: "spot", s: "I wish I would have a bigger apartment.", bad: [3, 4], fix: "I wish I had a bigger apartment.", why: "내 지금 상황에 대한 바람은 wish + 과거형이에요." },
    { t: "write", ko: "키가 더 컸으면 좋겠다.", a: ["I wish I were taller / I wish I was taller"] },
    { t: "write", ko: "곧 나았으면 좋겠어.", a: ["I hope you feel better soon / I hope you get better soon / Hope you feel better soon / Hope you get better soon"] },
    { t: "write", ko: "그 말 하지 말걸.", a: ["I wish I hadn't said that / I wish I had not said that / I wish I hadn't said it / I shouldn't have said that"] }
  ]
};
