window.UNITS = window.UNITS || {};
window.UNITS[65] = {
  num: 65,
  hook: "easy to understand, nice of you to help — 형용사 뒤에 to가 붙는 패턴들",
  timeline: { title: "형용사 + to", rows: [
    { label: "쉽고 어렵다", boxes: ["It is", "hard", "to", "understand", "him"], hi: [1] },
    { label: "주어 앞으로", boxes: ["He is", "hard", "to", "understand"], hi: [1] },
    { label: "사람 평가", boxes: ["It's", "nice", "of you", "to", "help"], hi: [2] }
  ] },
  form: {
    head: ["모양", "예"],
    rows: [
      ["It is + 형용사 + to ~", "It's easy to use this app."],
      ["명사 + is + 형용사 + to ~", "This app is easy to use."],
      ["It's + 형용사 + of 사람 + to ~", "It was kind of you to help."],
      ["sorry / glad / surprised + to ~", "I'm glad to hear that."],
      ["the first / last / next + to ~", "She was the first to arrive."]
    ],
    note: "This app is easy to use it (✗). 주어를 앞으로 빼면 뒤에서 또 쓰지 않아요",
    modes: {
      "긍정": ["This book **is easy to read**.", "**It was nice of you to** call.", "I'm **glad to** hear that."],
      "부정": ["His accent **isn't easy to** understand.", "**It was silly of me to** say that.", "I was **sorry to** hear the news."],
      "의문": ["**Is** this app **easy to use**?", "**Wasn't it kind of** her **to** wait?", "Who was **the last to** leave?"]
    }
  },
  points: [
    {
      h: "It's easy to ~ / ~ is easy to",
      body: "easy, hard, difficult, impossible, safe, dangerous 등은 두 모양 모두 가능해요.",
      ex: [
        ["**It's hard to** find a good apartment in Seoul.", "서울에서 좋은 집 구하기 힘들어."],
        ["A good apartment **is hard to find** in Seoul.", "서울에선 좋은 집이 구하기 힘들어."],
        ["This river **isn't safe to** swim in.", "이 강은 수영하기 안전하지 않아."]
      ],
      vs: [["This question is easy to answer it.", "This question is easy to answer."]]
    },
    {
      h: "It's nice of you to ~",
      body: "사람의 행동을 평가할 땐 of + 사람이에요. kind, nice, silly, stupid, careless, generous 등.",
      ex: [
        ["**It was really kind of you to** drive me home.", "집까지 태워다 줘서 정말 고마웠어."],
        ["**It was careless of me to** leave the door open.", "문을 열어 둔 건 내 부주의였어."]
      ]
    },
    {
      h: "감정 형용사 + to / the first to",
      body: "기쁘다, 미안하다, 놀랐다의 이유를 to로 붙여요. the first / last / only + to도 같은 패턴이에요.",
      ex: [
        ["I was **surprised to** see her there.", "거기서 그녀를 봐서 놀랐어."],
        ["Mina was **the first to** finish the test.", "미나가 시험을 제일 먼저 끝냈어."]
      ]
    }
  ],
  traps: [
    "It's kind for you (✗) → It's kind of you (○)",
    "It's difficult for me to ~: 그 일이 '누구에게' 어려운지는 for예요."
  ],
  next: [66, 64],
  exercises: [
    {
      id: "65.1",
      instr: "주어를 앞으로 빼서 다시 쓰세요.",
      items: [
        { n: 1, ex: true, q: "It's easy to use this camera.\nThis camera ___ .", a: ["is easy to use"] },
        { n: 2, q: "It's hard to read his handwriting.\nHis handwriting ___ .", a: ["is hard to read"] },
        { n: 3, q: "It was impossible to answer that question.\nThat question ___ .", a: ["was impossible to answer"] },
        { n: 4, q: "It's dangerous to cross this road.\nThis road ___ .", a: ["is dangerous to cross"] }
      ]
    },
    {
      id: "65.2",
      instr: "of 또는 for를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "It was very kind ___ you to help me.", a: ["of"] },
        { n: 2, q: "It's difficult ___ me to wake up early.", a: ["for"] },
        { n: 3, q: "It was stupid ___ me to forget my keys.", a: ["of"] },
        { n: 4, q: "It's important ___ children to get enough sleep.", a: ["for"] },
        { n: 5, q: "That was generous ___ him to pay for everyone.", a: ["of"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "It was nice ___ you to come.", o: ["for", "of", "to"], a: 1, why: "사람 행동 평가는 of + 사람이에요." },
    { t: "mc", q: "This song is easy to ___ .", o: ["sing it", "sing", "singing"], a: 1, why: "주어가 앞에 있으니 뒤에 it을 또 쓰지 않아요." },
    { t: "mc", q: "She was the last ___ the office.", o: ["leaving", "to leave", "left"], a: 1, why: "the last + to예요." },
    { t: "order", ko: "서울에서 좋은 집 구하기 힘들어.", w: ["It's", "hard", "to", "find", "a", "good", "apartment", "in", "Seoul."] },
    { t: "order", ko: "와 줘서 고마워.", w: ["It", "was", "nice", "of", "you", "to", "come."] },
    { t: "order", ko: "거기서 그녀를 봐서 놀랐어.", w: ["I", "was", "surprised", "to", "see", "her", "there."] },
    { t: "spot", s: "This app is easy to use it.", bad: [6], fix: "This app is easy to use.", why: "주어(This app)를 뒤에서 또 받지 않아요." },
    { t: "spot", s: "It was kind for you to help me.", bad: [3], fix: "It was kind of you to help me.", why: "사람 평가는 kind of you예요." },
    { t: "write", ko: "그 소식 들어서 기뻐.", a: ["I'm glad to hear that / I am glad to hear that / I'm happy to hear that / I am happy to hear that / I'm glad to hear the news"] },
    { t: "write", ko: "그의 글씨는 읽기 어려워.", a: ["His handwriting is hard to read / His handwriting is difficult to read / It's hard to read his handwriting / It is hard to read his handwriting"] },
    { t: "write", ko: "그 말 한 건 내가 바보 같았어.", a: ["It was stupid of me to say that / It was silly of me to say that / It was foolish of me to say that"] }
  ]
};
