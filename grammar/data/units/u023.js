window.UNITS = window.UNITS || {};
window.UNITS[23] = {
  num: 23,
  hook: "언제 정했나가 갈라요. 지금 정하면 will, 전에 정해 뒀으면 going to",
  timeline: "will-vs-going",
  form: {
    head: ["", "will", "be going to"],
    rows: [
      ["결정 시점", "말하는 순간", "말하기 전에 이미"],
      ["예측 근거", "내 생각 · 믿음", "지금 보이는 증거"],
      ["예", "I'll answer it. (전화가 울리자)", "I'm going to quit. (이미 결심)"]
    ],
    note: "계획을 처음 말할 때는 going to, 그 자리에서 즉흥적으로 하겠다고 할 때는 will",
    modes: {
      "긍정": ["'The phone's ringing.' 'I**'ll get** it.'", "I**'m going to paint** my room this weekend.", "Look out! You**'re going to fall**!"],
      "부정": ["I **won't eat** that. It looks weird.", "I**'m not going to apply** for that job.", "It **isn't going to rain**. The sky is clear."],
      "의문": ["**Will** you **help** me?", "What **are** you **going to do** this weekend?", "**Is** it **going to snow**?"]
    }
  },
  points: [
    {
      h: "결정을 언제 했나",
      body: "같은 '할 거야'라도 이미 정해 둔 거면 going to, 지금 막 정한 거면 will이에요.",
      ex: [
        ["'We're out of milk.' 'Really? I**'ll buy** some on my way home.'", "'우유 떨어졌어.' '그래? 오는 길에 사 올게.' (지금 결정)"],
        ["'We're out of milk.' 'I know. I**'m going to buy** some later.'", "'우유 떨어졌어.' '알아. 이따 사 오려고.' (이미 결정)"]
      ]
    },
    {
      h: "예측: 증거 vs 생각",
      body: "지금 눈에 보이는 근거가 있으면 going to, 내 생각이나 믿음이면 will이에요.",
      ex: [
        ["Look at those dark clouds. It**'s going to rain**.", "저 먹구름 봐. 비 오겠다. (증거)"],
        ["I think it**'ll rain** later. It usually does in July.", "이따 비 올 것 같아. 7월엔 보통 그러니까. (생각)"]
      ],
      vs: [["Watch out! You'll hit that car! (눈앞의 상황)", "Watch out! You're going to hit that car!"]]
    },
    {
      h: "이어서 말할 때",
      body: "계획을 going to로 꺼낸 뒤, 자세한 내용은 will로 이어가도 자연스러워요.",
      ex: [
        ["We**'re going to have** a party. There**'ll be** about 20 people.", "우리 파티할 거야. 20명쯤 올 거야."],
        ["I**'m going to start** a YouTube channel. I think it**'ll be** fun.", "유튜브 채널 시작하려고. 재밌을 것 같아."]
      ]
    }
  ],
  traps: [
    "둘 다 가능한 경우도 많아요. 시험에서는 '결정 시점'과 '증거'를 먼저 확인하세요.",
    "식당 주문처럼 그 자리에서 고르는 건 will: I'll have the pasta."
  ],
  next: [20, 21],
  exercises: [
    {
      id: "23.1",
      instr: "will 또는 be going to로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "'Your shoes are dirty.' 'Oh, I didn't notice. I ___ (clean) them.'", a: ["'ll clean / will clean"] },
        { n: 2, q: "'Why are you buying paint?' 'I ___ (paint) my bedroom.'", a: ["'m going to paint / am going to paint"] },
        { n: 3, q: "'I've got a terrible headache.' 'Wait here. I ___ (get) you some water.'", a: ["'ll get / will get"] },
        { n: 4, q: "'Have you decided what to study?' 'Yes, I ___ (study) design.'", a: ["'m going to study / am going to study"] },
        { n: 5, q: "Look at that guy on the ladder! He ___ (fall)!", a: ["'s going to fall / is going to fall"] },
        { n: 6, q: "'Did you call Jun?' 'Oh no, I forgot! I ___ (call) him now.'", a: ["'ll call / will call"] },
        { n: 7, q: "We ___ (move) to Jeju next year. We've already bought a house.", a: ["'re going to move / are going to move / 're moving / are moving"] },
        { n: 8, q: "'What would you like?' 'I ___ (have) the fish, please.'", a: ["'ll have / will have"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "'The phone's ringing.' 'I ___ it.'", o: ["'m going to answer", "'ll answer", "answer"], a: 1, why: "전화가 울리는 걸 보고 그 순간 정한 거라 will이에요." },
    { t: "mc", q: "I've decided. I ___ sell my car.", o: ["'ll", "'m going to", "will to"], a: 1, why: "이미 결정한 계획이라 going to예요." },
    { t: "mc", q: "Look at the sky! It ___ snow.", o: ["will", "is going to", "shall"], a: 1, why: "지금 보이는 증거가 있으면 going to예요." },
    { t: "order", ko: "오는 길에 사 올게.", w: ["I'll", "buy", "some", "on", "my", "way", "home."] },
    { t: "order", ko: "이번 주말에 방 페인트칠할 거야.", w: ["I'm", "going", "to", "paint", "my", "room", "this", "weekend."] },
    { t: "order", ko: "조심해! 넘어지겠어!", w: ["Look", "out!", "You're", "going", "to", "fall!"] },
    { t: "spot", s: "I've already decided. I'll quit my job next month.", bad: [3], fix: "I've already decided. I'm going to quit my job next month.", why: "이미 결정한 일이라 going to가 맞아요." },
    { t: "spot", s: "Look at those clouds! It will rain.", bad: [5, 6], fix: "Look at those clouds! It's going to rain.", why: "눈앞의 증거로 하는 예측은 going to예요." },
    { t: "write", ko: "(전화가 울리자) 내가 받을게.", a: ["I'll get it / I will get it / I'll answer it / I will answer it"] },
    { t: "write", ko: "나 유튜브 채널 시작하려고.", a: ["I'm going to start a YouTube channel / I am going to start a YouTube channel"] },
    { t: "write", ko: "(주문하며) 파스타로 할게요.", a: ["I'll have the pasta / I will have the pasta / I'll have pasta / I'll have the pasta, please / I'll have the pasta please"] }
  ]
};
