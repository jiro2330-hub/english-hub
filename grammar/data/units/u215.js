window.UNITS = window.UNITS || {};
window.UNITS[215] = {
  num: 215,
  hook: "must는 내 판단, have to는 바깥 규칙. 부정에서는 뜻이 완전히 갈라져요",
  timeline: { title: "의무와 불필요", rows: [
    { label: "꼭 해야", boxes: ["must / have to"], hi: [0] },
    { label: "하면 안 돼", boxes: ["mustn't"], hi: [0] },
    { label: "안 해도 돼", boxes: ["don't have to", "needn't", "don't need to"], hi: [0, 1, 2] },
    { label: "하는 게 좋아", boxes: ["should"], hi: [0] }
  ] },
  form: {
    head: ["표현", "뜻", "예"],
    rows: [
      ["must", "꼭 ~해야 (말하는 사람의 판단)", "I must call Mom tonight."],
      ["have to", "~해야 (규칙·상황)", "I have to wear a uniform at work."],
      ["mustn't", "~하면 안 된다 (금지)", "You mustn't smoke here."],
      ["don't have to / needn't", "~할 필요 없다", "You don't have to come."],
      ["should / shouldn't", "~하는 게 좋다 / 안 하는 게 좋다", "You should see a doctor."],
      ["had to / didn't have to", "과거 (must의 과거)", "I had to work late."]
    ],
    note: "needn't have done = 했는데 할 필요 없었다 / didn't need to = 필요 없어서 안 했다",
    modes: {
      "긍정": ["I **have to** get up at 6 for work.", "You **must** try this cake!", "You **should** take a break."],
      "부정": ["You **mustn't** tell anyone.", "You **don't have to** pay. It's free.", "You **shouldn't** work so hard."],
      "의문": ["**Do** I **have to** bring anything?", "**Must** you go so soon?", "**Should** I call him?"]
    }
  },
  points: [
    {
      h: "mustn't vs don't have to",
      body: "mustn't는 '하지 마', don't have to는 '안 해도 돼'예요. 시험 단골이에요.",
      ex: [
        ["You **mustn't** park here. It's a fire lane.", "여기 주차하면 안 돼. 소방차 전용이야."],
        ["You **don't have to** park here. There's free parking next door.", "여기 주차 안 해도 돼. 옆에 무료 주차장 있어."]
      ],
      vs: [["You mustn't come if you're busy.", "You don't have to come if you're busy."]]
    },
    {
      h: "과거: had to",
      body: "must는 과거형이 없어서 had to를 써요.",
      ex: [
        ["I **had to** wait an hour for the bus yesterday.", "어제 버스를 한 시간 기다려야 했어."],
        ["I **didn't have to** wear a suit. It was casual.", "정장 안 입어도 됐어. 편한 자리였어."]
      ]
    }
  ],
  traps: ["must have done은 추측 (복습 14)", "Unit 31~34"],
  next: [31, 32, 33, 34],
  exercises: [
    {
      id: "R15.1",
      instr: "Mina가 새 직장 규칙을 설명해요. must / mustn't / have to / don't have to / should 중 알맞게 넣으세요.",
      items: [
        { n: 1, ex: true, q: "We ___ wear a uniform, but we can wear jeans on Fridays.", a: ["have to / must"] },
        { n: 2, q: "We ___ use our phones on the store floor. The manager is very strict about it.", a: ["mustn't / must not / can't"] },
        { n: 3, q: "I ___ work on Sundays, which is great.", a: ["don't have to / do not have to / don't need to"] },
        { n: 4, q: "Yesterday I ___ (have to) stay late because of the stock check.", a: ["had to"] },
        { n: 5, q: "If you want my advice, you ___ ask for a raise next year.", a: ["should"] },
        { n: 6, q: "You ___ bring your own lunch. There's a free canteen.", a: ["don't have to / do not have to / needn't / don't need to"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "You ___ touch that. It's very hot!", o: ["don't have to", "mustn't", "needn't"], a: 1, why: "금지는 mustn't예요." },
    { t: "mc", q: "It's Saturday. I ___ get up early.", o: ["mustn't", "don't have to", "shouldn't to"], a: 1, why: "할 필요가 없다는 don't have to예요." },
    { t: "mc", q: "I ___ work late yesterday.", o: ["must", "had to", "have to"], a: 1, why: "must의 과거는 had to예요." },
    { t: "order", ko: "여기 주차하면 안 돼.", w: ["You", "mustn't", "park", "here."] },
    { t: "order", ko: "어제 버스를 한 시간 기다려야 했어.", w: ["I", "had", "to", "wait", "an", "hour", "for", "the", "bus", "yesterday."] },
    { t: "spot", s: "You mustn't come if you don't want to.", bad: [1], fix: "You don't have to come if you don't want to.", why: "안 해도 된다는 don't have to예요." },
    { t: "spot", s: "I must to finish this today.", bad: [2], fix: "I must finish this today.", why: "must 뒤에는 to 없이 원형이에요." },
    { t: "write", ko: "뭐 가져가야 해?", a: ["Do I have to bring anything / Do I need to bring anything / Should I bring anything / Should I bring something"] },
    { t: "write", ko: "병원에 가 보는 게 좋겠어.", a: ["You should see a doctor / You should go to the doctor / You should go to a doctor / You should go to the hospital"] }
  ]
};
