window.UNITS = window.UNITS || {};
window.UNITS[9] = {
  num: 9,
  hook: "과거에 시작해서 지금까지 쭉, 또는 방금까지 계속하던 일",
  timeline: "perfect-cont",
  form: {
    head: ["주어", "have / has been", "동사 + -ing"],
    rows: [
      ["I / we / you / they", "have been ('ve been)", "working"],
      ["he / she / it", "has been ('s been)", "waiting"]
    ],
    note: "How long have you been + -ing? · for + 기간, since + 시작점",
    modes: {
      "긍정": ["I**'ve been waiting** for 20 minutes.", "It**'s been raining** all day.", "She**'s been learning** Spanish since May."],
      "부정": ["I **haven't been waiting** long.", "It **hasn't been raining** much lately.", "She **hasn't been learning** Spanish for long."],
      "의문": ["How long **have** you **been waiting**?", "**Has** it **been raining**?", "How long **has** she **been learning** Spanish?"]
    }
  },
  points: [
    {
      h: "방금까지 하던 일, 흔적이 남아 있을 때",
      body: "행동은 막 끝났거나 아직 진행 중이고, 그 흔적이 지금 보여요.",
      ex: [
        ["You're out of breath. **Have** you **been running**?", "숨차 보이네. 뛰었어?"],
        ["The ground is wet. It**'s been raining**.", "땅이 젖었어. 비가 왔나 봐."],
        ["Sorry, my eyes are red. I**'ve been staring** at a screen all day.", "미안, 눈이 빨개. 하루 종일 화면만 봤거든."]
      ]
    },
    {
      h: "얼마나 오래 계속해 왔는지",
      body: "How long, for, since와 함께 '지금까지 계속'을 말해요.",
      ex: [
        ["I**'ve been waiting** for you for 30 minutes!", "너 30분이나 기다렸어!"],
        ["How long **have** you **been working** here?", "여기서 일한 지 얼마나 됐어?"],
        ["We**'ve been living** in this apartment since 2021.", "우리 2021년부터 이 아파트에 살고 있어."]
      ],
      vs: [["I'm waiting here for an hour.", "I've been waiting here for an hour."]]
    },
    {
      h: "요즘 계속 반복하는 일",
      body: "lately, recently와 함께 '요즘 들어 계속 ~해 왔다'를 말해요.",
      ex: [
        ["I**'ve been going** to bed too late recently.", "요즘 너무 늦게 자고 있어."],
        ["She**'s been working** out every morning lately.", "그녀는 요즘 매일 아침 운동하고 있어."]
      ]
    }
  ],
  traps: [
    "know, like, believe 같은 상태동사는 현재완료 진행형 대신 현재완료를 써요: I've known her for years (✗ I've been knowing).",
    "'지금 하는 중'만 말할 땐 현재진행형, '언제부터/얼마나'가 붙으면 현재완료 진행형이에요."
  ],
  next: [10, 11],
  exercises: [
    {
      id: "9.1",
      instr: "상황을 보고 현재완료 진행형으로 설명하세요.",
      items: [
        { n: 1, ex: true, q: "Jun is sweating. He ___ (run).", a: ["'s been running / has been running"] },
        { n: 2, q: "Your eyes are red. ___ (you / cry)?", a: ["Have you been crying"] },
        { n: 3, q: "The kitchen smells great. Mom ___ (bake).", a: ["'s been baking / has been baking"] },
        { n: 4, q: "I'm so tired. I ___ (study) all night.", a: ["'ve been studying / have been studying"] },
        { n: 5, q: "The streets are wet. It ___ (rain).", a: ["'s been raining / has been raining"] },
        { n: 6, q: "My phone is hot. I ___ (play) games for hours.", a: ["'ve been playing / have been playing"] }
      ]
    },
    {
      id: "9.2",
      instr: "How long, for, since를 넣어 현재완료 진행형으로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "It started raining two hours ago. It's still raining.\nIt ___ for two hours.", a: ["'s been raining / has been raining"] },
        { n: 2, q: "I started learning English five years ago. I'm still learning.\nI ___ English for five years.", a: ["'ve been learning / have been learning"] },
        { n: 3, q: "Mina started working at the startup in March.\nShe ___ there since March.", a: ["'s been working / has been working"] },
        { n: 4, q: "You're waiting for the bus. Ask how long.\nHow long ___ ?", a: ["have you been waiting"] },
        { n: 5, q: "We started driving at 6 a.m. It's 1 p.m. now.\nWe ___ for seven hours.", a: ["'ve been driving / have been driving"] },
        { n: 6, q: "Jun started playing the drums when he was 12.\nHe ___ the drums since he was 12.", a: ["'s been playing / has been playing"] },
        { n: 7, q: "I ___ (not / feel) well lately. I think I need a break.", a: ["haven't been feeling / have not been feeling"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ here for an hour! Where are you?", o: ["am waiting", "have been waiting", "wait"], a: 1, why: "'한 시간째 기다리는 중'은 현재완료 진행형이에요." },
    { t: "mc", q: "You look tired. What ___ ?", o: ["have you been doing", "are you doing", "did you do"], a: 0, why: "피곤한 흔적의 원인을 묻는 거라 현재완료 진행형이에요." },
    { t: "mc", q: "I ___ her since we were kids.", o: ["have been knowing", "know", "have known"], a: 2, why: "know는 상태동사라 현재완료(have known)를 써요." },
    { t: "order", ko: "너 30분이나 기다렸어!", w: ["I've", "been", "waiting", "for", "you", "for", "30", "minutes!"] },
    { t: "order", ko: "여기서 일한 지 얼마나 됐어?", w: ["How", "long", "have", "you", "been", "working", "here?"] },
    { t: "order", ko: "요즘 너무 늦게 자고 있어.", w: ["I've", "been", "going", "to", "bed", "too", "late", "recently."] },
    { t: "spot", s: "I am living in Seoul since 2020.", bad: [1, 2], fix: "I have been living in Seoul since 2020.", why: "since와 함께 '그때부터 지금까지'는 현재완료 진행형이에요." },
    { t: "spot", s: "She has been knowing him for ten years.", bad: [2, 3], fix: "She has known him for ten years.", why: "know는 진행형을 안 써서 has known이에요." },
    { t: "write", ko: "하루 종일 비가 오고 있어.", a: ["It's been raining all day / It has been raining all day"] },
    { t: "write", ko: "영어 공부한 지 얼마나 됐어?", a: ["How long have you been studying English / How long have you been learning English"] },
    { t: "write", ko: "나 두 시간째 이 버그를 고치고 있어.", a: ["I've been fixing this bug for two hours / I have been fixing this bug for two hours / I've been trying to fix this bug for two hours / I have been trying to fix this bug for two hours / I've been fixing this bug for 2 hours / I have been fixing this bug for 2 hours"] }
  ]
};
