window.UNITS = window.UNITS || {};
window.UNITS[16] = {
  num: 16,
  hook: "과거의 그때까지 한동안 계속해 오던 일",
  timeline: "past-perfect-cont",
  form: {
    head: ["주어", "had been", "동사 + -ing"],
    rows: [
      ["모든 주어", "had been ('d been)", "waiting · running · working"]
    ],
    note: "현재완료 진행형(have been -ing)을 과거로 한 칸 옮긴 모양이에요",
    modes: {
      "긍정": ["I**'d been waiting** for an hour when the bus finally came.", "Her eyes were red. She **had been crying**.", "We **had been driving** for six hours, so we stopped."],
      "부정": ["I **hadn't been waiting** long when the bus came.", "She **hadn't been sleeping** well that week.", "We **hadn't been driving** for long."],
      "의문": ["How long **had** you **been waiting**?", "**Had** she **been crying**?", "How long **had** you **been driving**?"]
    }
  },
  points: [
    {
      h: "그때까지 얼마나 계속했나",
      body: "과거의 한 시점을 기준으로, 그 전부터 계속 이어져 온 행동이에요.",
      ex: [
        ["I**'d been waiting** for 40 minutes when Jun finally showed up.", "준이 드디어 나타났을 때 난 40분째 기다리던 중이었어."],
        ["We **had been living** in Busan for ten years before we moved.", "이사하기 전 우리는 부산에 10년 살고 있었어."]
      ]
    },
    {
      h: "그때 보이던 흔적의 원인",
      body: "과거에 본 결과(젖은 땅, 지친 얼굴)의 원인이 된 과정이에요.",
      ex: [
        ["The road was wet. It **had been raining**.", "길이 젖어 있었어. 비가 오고 있었던 거야."],
        ["Mina was out of breath. She**'d been running**.", "미나는 숨이 차 있었어. 뛰어왔던 거지."]
      ],
      vs: [["I was tired because I've been working all day.", "I was tired because I'd been working all day."]]
    },
    {
      h: "had done과 비교",
      body: "다 끝낸 결과는 had done, 계속하던 과정은 had been doing이에요.",
      ex: [
        ["I**'d been reading** for two hours, so my eyes hurt.", "두 시간째 책을 읽고 있었어서 눈이 아팠어. (과정)"],
        ["I**'d read** the whole book by midnight.", "자정 전에 그 책을 다 읽었었어. (결과)"]
      ]
    }
  ],
  traps: [
    "상태동사(know, have, be)는 과거완료 진행형 대신 과거완료: I'd known her for years.",
    "기준이 되는 과거 시점이 문장 안이나 앞 문맥에 꼭 있어야 해요."
  ],
  next: [15, 9],
  exercises: [
    {
      id: "16.1",
      instr: "괄호의 동사를 과거완료 진행형으로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "His clothes were dirty. He ___ (play) soccer.", a: ["had been playing / 'd been playing"] },
        { n: 2, q: "The ground was wet. It ___ (rain).", a: ["had been raining / 'd been raining"] },
        { n: 3, q: "I was exhausted. I ___ (work) since 6 a.m.", a: ["had been working / 'd been working"] },
        { n: 4, q: "We ___ (wait) for an hour when the doors finally opened.", a: ["had been waiting / 'd been waiting"] },
        { n: 5, q: "Her eyes were red. ___ (she / cry)?", a: ["Had she been crying"] },
        { n: 6, q: "He failed the test. He ___ (not / study) at all.", a: ["hadn't been studying / had not been studying"] }
      ]
    },
    {
      id: "16.2",
      instr: "과거완료 진행형 또는 과거완료로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I ___ (drive) for five hours, so I was really tired.", a: ["had been driving / 'd been driving"] },
        { n: 2, q: "By the time we arrived, they ___ (eat) all the pizza.", a: ["had eaten / 'd eaten"] },
        { n: 3, q: "My hands were sore. I ___ (type) all afternoon.", a: ["had been typing / 'd been typing"] },
        { n: 4, q: "I ___ (know) Mina for years before we became close.", a: ["had known / 'd known"] },
        { n: 5, q: "When I finally got through, I ___ (try) to call for 30 minutes.", a: ["had been trying / 'd been trying"] },
        { n: 6, q: "She ___ (finish) her degree before she started working.", a: ["had finished / 'd finished"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "When the bus finally came, I ___ for 40 minutes.", o: ["was waiting", "had been waiting", "have been waiting"], a: 1, why: "과거 시점까지 계속된 기간이라 had been -ing예요." },
    { t: "mc", q: "I ___ her for ten years before we got married.", o: ["had been knowing", "had known", "knew been"], a: 1, why: "know는 상태동사라 had known이에요." },
    { t: "mc", q: "He was out of breath because he ___ .", o: ["had been running", "has been running", "runs"], a: 0, why: "과거의 흔적(숨참)의 원인이라 과거완료 진행형이에요." },
    { t: "order", ko: "길이 젖어 있었어. 비가 오고 있었던 거야.", w: ["The", "road", "was", "wet.", "It", "had", "been", "raining."] },
    { t: "order", ko: "우리는 여섯 시간째 운전 중이었어.", w: ["We", "had", "been", "driving", "for", "six", "hours."] },
    { t: "order", ko: "하루 종일 일해서 피곤했어.", w: ["I", "was", "tired", "because", "I'd", "been", "working", "all", "day."] },
    { t: "spot", s: "I was tired because I have been working all day.", bad: [5, 6], fix: "I was tired because I had been working all day.", why: "기준이 과거라 had been -ing예요." },
    { t: "spot", s: "We had been knowing each other for years.", bad: [2, 3], fix: "We had known each other for years.", why: "know는 진행형을 안 써요." },
    { t: "write", ko: "걔는 울고 있었던 것 같았어.", a: ["It looked like she had been crying / It seemed like she had been crying / She looked like she had been crying / It looked like she'd been crying / She looked like she'd been crying / It looked like he had been crying / It seemed she had been crying"] },
    { t: "write", ko: "나는 한 시간째 기다리고 있었어.", a: ["I had been waiting for an hour / I'd been waiting for an hour / I had been waiting for one hour / I'd been waiting for one hour"] },
    { t: "write", ko: "얼마나 오래 운전하고 있었어?", a: ["How long had you been driving"] }
  ]
};
