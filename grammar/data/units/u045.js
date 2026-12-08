window.UNITS = window.UNITS || {};
window.UNITS[45] = {
  num: 45,
  hook: "'~라고들 한다' 소문과 일반적 생각을 말하는 두 가지 틀",
  timeline: { title: "People say he is rich", rows: [
    { label: "틀 1", boxes: ["It is said", "that", "he is rich"], hi: [0] },
    { label: "틀 2", boxes: ["He", "is said", "to be rich"], hi: [1, 2] },
    { label: "과거 일", boxes: ["He", "is said", "to have been rich"], hi: [2] }
  ] },
  form: {
    head: ["모양", "예"],
    rows: [
      ["It is said / believed / reported that ~", "It is said that the hotel is haunted."],
      ["주어 + is said / believed + to 원형", "The hotel is said to be haunted."],
      ["주어 + is said + to have p.p. (과거 일)", "He is said to have left the country."],
      ["be supposed to", "~라고들 한다 / ~하기로 되어 있다", ]
    ],
    note: "be supposed to는 두 가지 뜻: '~라고 한다'와 '~하기로 되어 있다(그런데 안 할 수도)'",
    modes: {
      "긍정": ["It **is said** that the lake is bottomless.", "The CEO **is believed to be** in Japan.", "You**'re supposed to** wear a mask here."],
      "부정": ["It **isn't known** why it happened.", "He **isn't thought to be** a suspect.", "You**'re not supposed to** park here."],
      "의문": ["**Is** it **true** that he's leaving?", "Who **is said to have** started it?", "What time **are** we **supposed to** be there?"]
    }
  },
  points: [
    {
      h: "It is said that ~ / He is said to ~",
      body: "보도나 소문처럼 '사람들이 ~라고 말한다'를 격식 있게 표현해요. say, believe, think, report, expect, know가 같은 틀로 와요.",
      ex: [
        ["**It is said that** this café has the best croissants in town.", "이 카페 크루아상이 동네 최고라고들 해."],
        ["This café **is said to have** the best croissants in town.", "같은 뜻 (주어를 앞으로)"],
        ["The fire **is believed to have started** in the kitchen.", "불은 부엌에서 시작된 것으로 추정돼."]
      ]
    },
    {
      h: "be supposed to: ~라고 한다",
      body: "be said to와 비슷하지만 일상 대화에서 훨씬 자주 써요.",
      ex: [
        ["This movie **is supposed to be** really scary.", "이 영화 엄청 무섭대."],
        ["The new iPhone **is supposed to come** out in September.", "새 아이폰 9월에 나온대."]
      ]
    },
    {
      h: "be supposed to: ~하기로 되어 있다",
      body: "규칙·약속·계획상 그래야 하는데, 실제로는 지켜지지 않을 때가 많아요.",
      ex: [
        ["You**'re supposed to** take your shoes off here.", "여기선 신발 벗어야 해."],
        ["I **was supposed to** call her, but I forgot.", "그녀한테 전화하기로 했는데 잊어버렸어."],
        ["You**'re not supposed to** eat in the library.", "도서관에서 먹으면 안 돼."]
      ],
      vs: [["We are supposed meet at 7.", "We are supposed to meet at 7."]]
    }
  ],
  traps: [
    "과거 일을 말할 땐 to have p.p.: He is said to have lived here (예전에 살았다고 한다).",
    "was supposed to는 '하기로 했는데 (안 했다)'는 뉘앙스가 강해요."
  ],
  next: [42, 46],
  exercises: [
    {
      id: "45.1",
      instr: "주어 + is said / believed + to ~ 틀로 바꾸세요.",
      items: [
        { n: 1, ex: true, q: "It is said that the castle is haunted.\nThe castle ___ haunted.", a: ["is said to be"] },
        { n: 2, q: "It is believed that the thief is still in the city.\nThe thief ___ still in the city.", a: ["is believed to be"] },
        { n: 3, q: "It is said that he speaks seven languages.\nHe ___ seven languages.", a: ["is said to speak"] },
        { n: 4, q: "It is thought that the fire started at midnight.\nThe fire ___ at midnight.", a: ["is thought to have started"] },
        { n: 5, q: "It is reported that two people were injured.\nTwo people ___ injured.", a: ["are reported to have been"] }
      ]
    },
    {
      id: "45.2",
      instr: "be supposed to의 알맞은 형태로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "I ___ meet Jun at 6, but I'm stuck in traffic.", a: ["'m supposed to / am supposed to"] },
        { n: 2, q: "You ___ (not) use your phone during the test.", a: ["'re not supposed to / aren't supposed to / are not supposed to"] },
        { n: 3, q: "This restaurant ___ be really good. Let's try it.", a: ["is supposed to / 's supposed to"] },
        { n: 4, q: "I ___ finish this yesterday, but I didn't have time.", a: ["was supposed to"] },
        { n: 5, q: "What time ___ (we) be at the airport?", a: ["are we supposed to"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "The hotel is said ___ haunted.", o: ["be", "to be", "being"], a: 1, why: "is said 뒤에는 to + 원형이에요." },
    { t: "mc", q: "He is believed ___ the country last week.", o: ["to leave", "to have left", "left"], a: 1, why: "과거의 일은 to have p.p.예요." },
    { t: "mc", q: "I was ___ to call her, but I forgot.", o: ["supposing", "supposed", "suppose"], a: 1, why: "be supposed to는 '하기로 되어 있었다'예요." },
    { t: "order", ko: "이 영화 엄청 무섭대.", w: ["This", "movie", "is", "supposed", "to", "be", "really", "scary."] },
    { t: "order", ko: "여기선 신발 벗어야 해.", w: ["You're", "supposed", "to", "take", "your", "shoes", "off", "here."] },
    { t: "order", ko: "불은 부엌에서 시작된 것으로 추정돼.", w: ["The", "fire", "is", "believed", "to", "have", "started", "in", "the", "kitchen."] },
    { t: "spot", s: "We are supposed meet at seven.", bad: [3], fix: "We are supposed to meet at seven.", why: "supposed 뒤에 to가 필요해요." },
    { t: "spot", s: "He is said to be lived here as a child.", bad: [4, 5], fix: "He is said to have lived here as a child.", why: "과거의 일은 to have p.p.예요." },
    { t: "write", ko: "도서관에서 먹으면 안 돼.", a: ["You're not supposed to eat in the library / You aren't supposed to eat in the library / You are not supposed to eat in the library / You can't eat in the library / You shouldn't eat in the library"] },
    { t: "write", ko: "그녀한테 전화하기로 했는데 잊어버렸어.", a: ["I was supposed to call her, but I forgot / I was supposed to call her but I forgot / I was meant to call her, but I forgot"] },
    { t: "write", ko: "이 카페가 동네 최고래.", a: ["This café is supposed to be the best in town / This cafe is supposed to be the best in town / This café is said to be the best in town / This cafe is said to be the best in town / They say this café is the best in town / They say this cafe is the best in town"] }
  ]
};
