window.UNITS = window.UNITS || {};
window.UNITS[204] = {
  num: 204,
  hook: "결과·횟수에 관심이면 have done, 활동 자체·지금까지 이어짐에 관심이면 have been doing",
  timeline: "perfect-cont",
  form: {
    head: ["질문", "have done (단순)", "have been doing (진행)"],
    rows: [
      ["무엇에 관심?", "결과, 끝냄, 몇 개·몇 번", "활동 자체, 얼마나 오래"],
      ["예", "I've painted two rooms.", "I've been painting all day."],
      ["끝났나?", "끝남 (결과가 있음)", "아직 하는 중이거나 막 끝나 흔적이 남음"],
      ["상태동사", "I've known her for years.", "-(know, have=소유는 진행 불가)"]
    ],
    note: "How long …? 은 진행형, How many / How much …? 는 단순형",
    modes: {
      "긍정": ["I**'ve been reading** this book all week. I**'ve read** 200 pages.", "She**'s been crying**. Her eyes are red.", "We**'ve known** each other since school."],
      "부정": ["I **haven't finished** yet.", "I **haven't been sleeping** well lately.", "He **hasn't called** me back."],
      "의문": ["How long **have** you **been waiting**?", "How many emails **have** you **sent**?", "**Have** you **been crying**?"]
    }
  },
  points: [
    {
      h: "결과 vs 활동",
      body: "같은 일도 '얼마나 했나(결과)'면 단순, '계속 하고 있었다'면 진행이에요.",
      ex: [
        ["I**'ve been cleaning** the house all morning.", "아침 내내 집 청소하고 있었어. (활동)"],
        ["I**'ve cleaned** the kitchen and the bathroom.", "부엌이랑 화장실 청소 끝냈어. (결과)"],
        ["Your hands are dirty. **Have** you **been gardening**?", "손이 더럽네. 정원 일 하고 있었어? (흔적)"]
      ],
      vs: [["I've been writing three emails.", "I've written three emails."]]
    }
  ],
  traps: ["How long have you known …? (know는 진행 불가)", "Unit 12: for / since"],
  next: [7, 8, 9, 10, 11, 12],
  exercises: [
    {
      id: "R4.1",
      instr: "현재완료 단순(have done) 또는 진행(have been doing)으로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "You look hot. ___ you ___ (run)?", a: ["Have", "been running"] },
        { n: 2, q: "I ___ (write) emails all morning, and I still haven't finished.", a: ["'ve been writing / have been writing"] },
        { n: 3, q: "So far I ___ (send) about thirty.", a: ["'ve sent / have sent"] },
        { n: 4, q: "How long ___ you ___ (learn) English?", a: ["have", "been learning"] },
        { n: 5, q: "Mina ___ (lose) her phone. She can't find it anywhere.", a: ["has lost / 's lost"] },
        { n: 6, q: "We ___ (know) each other since primary school.", a: ["'ve known / have known"] },
        { n: 7, q: "It ___ (rain) for hours. The streets are flooded.", a: ["'s been raining / has been raining"] },
        { n: 8, q: "How many cups of coffee ___ you ___ (drink) today?", a: ["have", "drunk / had"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ this book three times.", o: ["have been reading", "have read", "am reading"], a: 1, why: "횟수(결과)는 현재완료 단순이에요." },
    { t: "mc", q: "How long ___ for the bus?", o: ["have you waited", "have you been waiting", "are you waiting"], a: 1, why: "지금까지 이어진 활동 기간은 진행형이 자연스러워요." },
    { t: "mc", q: "I ___ him for ten years.", o: ["have known", "have been knowing", "know"], a: 0, why: "know는 진행형이 안 돼요." },
    { t: "order", ko: "아침 내내 집 청소하고 있었어.", w: ["I've", "been", "cleaning", "the", "house", "all", "morning."] },
    { t: "order", ko: "오늘 커피 몇 잔 마셨어?", w: ["How", "many", "cups", "of", "coffee", "have", "you", "had", "today?"] },
    { t: "spot", s: "I've been drinking four cups of coffee today.", bad: [1, 2], fix: "I've drunk four cups of coffee today.", why: "잔 수(결과)는 단순형이에요." },
    { t: "spot", s: "How long have you been knowing Jun?", bad: [4, 5], fix: "How long have you known Jun?", why: "know는 진행형이 안 돼요." },
    { t: "write", ko: "얼마나 기다렸어?", a: ["How long have you been waiting / How long have you waited"] },
    { t: "write", ko: "손이 더럽네. 정원 일 하고 있었어?", a: ["Your hands are dirty. Have you been gardening / Your hands are dirty. Have you been working in the garden"] }
  ]
};
