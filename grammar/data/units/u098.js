window.UNITS = window.UNITS || {};
window.UNITS[98] = {
  num: 98,
  hook: "-ing는 감정을 주는 쪽, -ed는 감정을 느끼는 쪽. boring한 사람은 남을 지루하게 해요",
  timeline: { title: "감정의 방향", rows: [
    { label: "주는 쪽", boxes: ["The movie", "was", "boring"], hi: [2] },
    { label: "느끼는 쪽", boxes: ["I", "was", "bored"], hi: [2] }
  ] },
  form: {
    head: ["-ing (원인)", "-ed (느끼는 사람)"],
    rows: [
      ["boring", "bored"],
      ["interesting", "interested"],
      ["exciting", "excited"],
      ["tiring / exhausting", "tired / exhausted"],
      ["confusing", "confused"],
      ["embarrassing", "embarrassed"],
      ["surprising / shocking", "surprised / shocked"],
      ["disappointing", "disappointed"]
    ],
    note: "I'm boring은 '나는 지루한 사람이야'라는 뜻이 돼요",
    modes: {
      "긍정": ["The lecture was **boring**, so I was **bored**.", "I'm **excited** about the trip.", "The news was **shocking**."],
      "부정": ["I'm not **interested** in politics.", "The ending wasn't very **satisfying**.", "Don't be **embarrassed**."],
      "의문": ["Are you **tired**?", "Was the movie **interesting**?", "Why are you so **confused**?"]
    }
  },
  points: [
    {
      h: "-ing: 그것이 감정을 일으킨다",
      body: "사물·상황·사람이 다른 사람에게 그런 감정을 주는 성질이에요.",
      ex: [
        ["This job is really **tiring**.", "이 일 진짜 피곤해. (사람을 피곤하게 만드는 일)"],
        ["The instructions were **confusing**.", "설명서가 헷갈렸어."],
        ["It was an **amazing** experience.", "놀라운 경험이었어."]
      ]
    },
    {
      h: "-ed: 내가 그 감정을 느낀다",
      body: "사람(가끔 동물)이 느끼는 감정이에요.",
      ex: [
        ["I'm so **tired**. I need a nap.", "너무 피곤해. 낮잠 자야겠어."],
        ["I was **confused** by the instructions.", "설명서 보고 헷갈렸어."],
        ["She was **disappointed** with her test score.", "그녀는 시험 점수에 실망했어."]
      ],
      vs: [["I'm very interesting in history.", "I'm very interested in history."]]
    }
  ],
  traps: [
    "boring한 사람 = 남을 지루하게 하는 사람: He's so boring!",
    "감정 + 전치사: interested in, excited about, bored with, disappointed with"
  ],
  next: [97, 99],
  exercises: [
    {
      id: "98.1",
      instr: "-ing 또는 -ed 형태로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "The movie was so ___ (bore) that I fell asleep.", a: ["boring"] },
        { n: 2, q: "I'm really ___ (excite) about my trip to Japan.", a: ["excited"] },
        { n: 3, q: "This math problem is ___ (confuse).", a: ["confusing"] },
        { n: 4, q: "He was ___ (embarrass) when he fell in front of everyone.", a: ["embarrassed"] },
        { n: 5, q: "The results were ___ (disappoint). We expected more.", a: ["disappointing"] },
        { n: 6, q: "Are you ___ (interest) in joining the club?", a: ["interested"] },
        { n: 7, q: "I worked 12 hours today. I'm ___ (exhaust).", a: ["exhausted"] },
        { n: 8, q: "It's ___ (surprise) that nobody noticed.", a: ["surprising"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I was ___ during the meeting.", o: ["boring", "bored", "bore"], a: 1, why: "내가 느끼는 감정은 -ed예요." },
    { t: "mc", q: "The news was really ___ .", o: ["shocked", "shocking", "shock"], a: 1, why: "소식이 충격을 주는 거라 -ing예요." },
    { t: "mc", q: "I'm ___ about the concert tonight!", o: ["exciting", "excited", "excite"], a: 1, why: "내가 신나는 거라 excited예요." },
    { t: "order", ko: "너무 피곤해. 낮잠 자야겠어.", w: ["I'm", "so", "tired.", "I", "need", "a", "nap."] },
    { t: "order", ko: "설명서가 헷갈렸어.", w: ["The", "instructions", "were", "confusing."] },
    { t: "order", ko: "그녀는 시험 점수에 실망했어.", w: ["She", "was", "disappointed", "with", "her", "test", "score."] },
    { t: "spot", s: "I'm very interesting in learning Spanish.", bad: [2], fix: "I'm very interested in learning Spanish.", why: "내가 관심 있는 거라 interested예요." },
    { t: "spot", s: "The trip was so tired.", bad: [4], fix: "The trip was so tiring.", why: "여행이 피곤하게 만든 거라 tiring이에요." },
    { t: "write", ko: "그 영화 지루했어.", a: ["The movie was boring / That movie was boring / The film was boring / That film was boring"] },
    { t: "write", ko: "놀라운 경험이었어.", a: ["It was an amazing experience / That was an amazing experience / It was a surprising experience"] },
    { t: "write", ko: "부끄러워하지 마.", a: ["Don't be embarrassed / Do not be embarrassed / Don't be shy"] }
  ]
};
