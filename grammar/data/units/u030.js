window.UNITS = window.UNITS || {};
window.UNITS[30] = {
  num: 30,
  hook: "앞으로의 가능성, 그리고 '딱히 할 게 없으니 ~하는 게 낫겠다'",
  timeline: { title: "앞으로 할 확률", left: "안 할 듯", right: "할 거야", scale: [
    { v: 15, label: "might not", sub: "안 할지도" },
    { v: 45, label: "might / may", sub: "할지도" },
    { v: 80, label: "will probably", sub: "아마 할 거야" },
    { v: 98, label: "will", sub: "할 거야" }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["may / might + 원형", "미래에 ~할지도", "I might go to Japan next year."],
      ["might well / may well", "꽤 그럴 것 같다", "It might well rain."],
      ["might as well", "(별로 할 것도 없으니) ~하는 게 낫겠다", "We might as well walk."],
      ["might be able to / might have to", "다른 조동사 대신", "I might have to work late."]
    ],
    note: "may/might 뒤에는 can, must를 못 써요: might be able to, might have to",
    modes: {
      "긍정": ["I **might go** to the concert.", "It **may well snow** tonight.", "We **might as well** take a taxi."],
      "부정": ["I **might not come** to the party.", "She **may not be able to** join us.", "We **might not have to** wait long."],
      "의문": ["Do you think you **might come**?", "**Might** they **change** the date?", "Why not? We **might as well**."]
    }
  },
  points: [
    {
      h: "미래의 가능성",
      body: "아직 확실히 정하지 않았을 때 '~할지도 몰라'예요.",
      ex: [
        ["I **might buy** a new phone this year. I haven't decided.", "올해 폰 바꿀지도 몰라. 아직 못 정했어."],
        ["Take a map. You **might get** lost.", "지도 챙겨. 길 잃을 수도 있어."],
        ["I **may not have** time to call you tomorrow.", "내일 전화할 시간이 없을지도 몰라."]
      ]
    },
    {
      h: "might as well: 그러는 게 낫겠다",
      body: "더 좋은 선택지가 없을 때 '그냥 ~하자'는 뜻이에요.",
      ex: [
        ["The next bus is in an hour. We **might as well** walk.", "다음 버스가 한 시간 뒤야. 그냥 걷는 게 낫겠다."],
        ["We've got nothing else to do. We **might as well** watch a movie.", "딱히 할 것도 없는데 영화나 보자."]
      ]
    },
    {
      h: "might + 다른 조동사 의미",
      body: "might can, might must는 없어요. be able to, have to를 빌려 와요.",
      ex: [
        ["I **might be able to** help you next week.", "다음 주엔 도와줄 수 있을지도 몰라."],
        ["We **might have to** cancel the trip.", "여행을 취소해야 할 수도 있어."]
      ],
      vs: [["I might can come later.", "I might be able to come later."]]
    }
  ],
  traps: [
    "might well은 '꽤 그럴 것 같다'(확률 ↑), might as well은 '그냥 ~하는 게 낫다'(선택). 완전히 달라요.",
    "if와 함께: If you're free, I might call you."
  ],
  next: [29, 31],
  exercises: [
    {
      id: "30.1",
      instr: "might (not) + 원형으로 미래의 가능성을 말하세요.",
      items: [
        { n: 1, ex: true, q: "I haven't decided yet, but I ___ (study) abroad next year.", a: ["might study / may study"] },
        { n: 2, q: "Don't wait for me. I ___ (be) late.", a: ["might be / may be"] },
        { n: 3, q: "I'm not sure Jun will come. He ___ (not / feel) well.", a: ["might not feel / may not feel / might not be feeling / may not be feeling"] },
        { n: 4, q: "Be careful with that glass. You ___ (break) it.", a: ["might break / may break / could break"] },
        { n: 5, q: "I ___ (not / have) time to cook tonight. Let's order in.", a: ["might not have / may not have"] }
      ]
    },
    {
      id: "30.2",
      instr: "might as well / might be able to / might have to 중 알맞은 것으로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "The store's closed and there's nothing else to do. We ___ go home.", a: ["might as well"] },
        { n: 2, q: "I'm busy today, but I ___ help you tomorrow.", a: ["might be able to / may be able to"] },
        { n: 3, q: "If the train is late, we ___ take a taxi.", a: ["might have to / may have to"] },
        { n: 4, q: "It's only one more stop. We ___ walk.", a: ["might as well"] },
        { n: 5, q: "The weather looks bad. They ___ cancel the game.", a: ["might have to / may have to"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ go to the party. I'm not sure yet.", o: ["will", "might", "must"], a: 1, why: "확실하지 않은 미래는 might예요." },
    { t: "mc", q: "The next train is in an hour. We ___ get a coffee.", o: ["might well", "might as well", "might have"], a: 1, why: "'할 것도 없으니 그러는 게 낫겠다'는 might as well이에요." },
    { t: "mc", q: "I might ___ work late tonight.", o: ["must", "have to", "can"], a: 1, why: "might 뒤에는 must 대신 have to예요." },
    { t: "order", ko: "올해 폰 바꿀지도 몰라.", w: ["I", "might", "buy", "a", "new", "phone", "this", "year."] },
    { t: "order", ko: "그냥 걷는 게 낫겠다.", w: ["We", "might", "as", "well", "walk."] },
    { t: "order", ko: "여행을 취소해야 할 수도 있어.", w: ["We", "might", "have", "to", "cancel", "the", "trip."] },
    { t: "spot", s: "I might can join you later.", bad: [2], fix: "I might be able to join you later.", why: "might 뒤에 can은 못 와요." },
    { t: "spot", s: "We might must leave early.", bad: [2], fix: "We might have to leave early.", why: "might 뒤에 must는 못 와요." },
    { t: "write", ko: "늦을지도 몰라.", a: ["I might be late / I may be late"] },
    { t: "write", ko: "다음 주엔 도와줄 수 있을지도 몰라.", a: ["I might be able to help you next week / I may be able to help you next week"] },
    { t: "write", ko: "할 것도 없는데 영화나 보자.", a: ["We might as well watch a movie / We may as well watch a movie / We have nothing to do, so we might as well watch a movie"] }
  ]
};
