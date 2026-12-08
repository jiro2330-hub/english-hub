window.UNITS = window.UNITS || {};
window.UNITS[27] = {
  num: 27,
  hook: "could는 과거만이 아니에요. 지금의 가능성, 제안, 그리고 '그럴 수도 있었는데'",
  timeline: { title: "could의 여러 얼굴", left: "과거", right: "지금 · 미래", scale: [
    { v: 12, label: "could have done", sub: "할 수 있었는데 (안 함)" },
    { v: 40, label: "could (과거 능력)", sub: "~할 줄 알았다" },
    { v: 68, label: "could (가능성)", sub: "~일 수도 있다" },
    { v: 92, label: "could (제안)", sub: "~해도 되겠다" }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["could + 원형", "지금·미래의 가능성, 제안", "It could rain later. · We could go to the beach."],
      ["could have + p.p.", "과거에 가능했지만 실제로는 안 일어남", "You could have called me!"],
      ["couldn't + 원형", "도저히 ~할 수 없다", "I couldn't live without my phone."]
    ],
    note: "could have = could've (발음은 '쿠더브')",
    modes: {
      "긍정": ["We **could go** to Jeju this weekend.", "It **could be** true.", "You **could have told** me!"],
      "부정": ["I **couldn't eat** another bite.", "It **couldn't be** better.", "I **couldn't have done** it without you."],
      "의문": ["**Could** it **be** a mistake?", "**Could** we **meet** tomorrow instead?", "**Could** I **have done** something differently?"]
    }
  },
  points: [
    {
      h: "가능성과 제안",
      body: "could가 '지금이나 미래에 ~할 수도 있다', '~하는 것도 방법이야'라는 뜻이 돼요. can보다 확신이 약해요.",
      ex: [
        ["'What should we do tonight?' 'We **could watch** a movie.'", "'오늘 밤에 뭐 하지?' '영화 봐도 되고.'"],
        ["Take a jacket. It **could get** cold later.", "재킷 챙겨. 이따 추워질 수도 있어."],
        ["The delivery **could arrive** any minute now.", "택배가 지금이라도 올 수 있어."]
      ]
    },
    {
      h: "could have done: 할 수 있었는데",
      body: "과거에 가능했지만 실제로는 하지 않은 일이에요. 아쉬움이나 원망이 섞여요.",
      ex: [
        ["Why did you take a taxi? I **could have picked** you **up**.", "왜 택시 탔어? 내가 데리러 갈 수 있었는데."],
        ["We **could have won**, but we made too many mistakes.", "이길 수도 있었는데 실수를 너무 많이 했어."],
        ["You **could have told** me earlier!", "좀 더 일찍 말해 줄 수도 있었잖아!"]
      ],
      vs: [["I was so lucky. I could die in that accident.", "I was so lucky. I could have died in that accident."]]
    },
    {
      h: "couldn't: 도저히 안 되는 일",
      body: "couldn't + 원형은 '도저히 ~할 수 없을 것'이라는 강한 표현이에요. 비교급과 쓰면 '최고'라는 뜻이 돼요.",
      ex: [
        ["I **couldn't live** in a big city. It's too stressful.", "나는 대도시에선 못 살 거야. 너무 스트레스야."],
        ["I'm so happy. Things **couldn't be** better.", "너무 행복해. 더 좋을 수가 없어."],
        ["I **couldn't have done** it without your help.", "네 도움 없이는 절대 못 했을 거야."]
      ]
    }
  ],
  traps: [
    "could have 뒤에는 꼭 과거분사: could have gone (✗ could have go).",
    "'could of'는 틀린 철자예요. 발음이 비슷해서 생긴 실수예요."
  ],
  next: [26, 29],
  exercises: [
    {
      id: "27.1",
      instr: "could + 원형으로 제안이나 가능성을 말하세요.",
      items: [
        { n: 1, ex: true, q: "'Where should we eat?' 'We ___ (try) that new Thai place.'", a: ["could try"] },
        { n: 2, q: "Don't leave your bag there. Someone ___ (take) it.", a: ["could take"] },
        { n: 3, q: "'I'm bored.' 'You ___ (call) Mina. She's free today.'", a: ["could call"] },
        { n: 4, q: "Be careful on the stairs. You ___ (fall).", a: ["could fall"] },
        { n: 5, q: "I love this city. I ___ (live) here forever.", a: ["could live"] }
      ]
    },
    {
      id: "27.2",
      instr: "could have + p.p. 또는 couldn't have + p.p.로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "Why did you walk home? I ___ (give) you a ride.", a: ["could have given / could've given"] },
        { n: 2, q: "We ___ (win) the game, but we missed a penalty.", a: ["could have won / could've won"] },
        { n: 3, q: "Thank you so much. I ___ (do) it without you.", a: ["couldn't have done / could not have done"] },
        { n: 4, q: "You ___ (tell) me you were in town! I would have met you.", a: ["could have told / could've told"] },
        { n: 5, q: "The trip was perfect. It ___ (be) better.", a: ["couldn't have been / could not have been"] },
        { n: 6, q: "That was dangerous. You ___ (hurt) yourself.", a: ["could have hurt / could've hurt"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "You ___ me! I was waiting all day.", o: ["could call", "could have called", "can call"], a: 1, why: "과거에 할 수 있었는데 안 한 일이라 could have p.p.예요." },
    { t: "mc", q: "'What should we do?' 'We ___ go for a walk.'", o: ["could", "could have", "can't"], a: 0, why: "가벼운 제안은 could + 원형이에요." },
    { t: "mc", q: "I'm so full. I ___ eat another bite.", o: ["couldn't", "could", "could have"], a: 0, why: "'도저히 못 먹겠다'는 couldn't예요." },
    { t: "order", ko: "내가 데리러 갈 수 있었는데.", w: ["I", "could", "have", "picked", "you", "up."] },
    { t: "order", ko: "이따 추워질 수도 있어.", w: ["It", "could", "get", "cold", "later."] },
    { t: "order", ko: "네 도움 없이는 절대 못 했을 거야.", w: ["I", "couldn't", "have", "done", "it", "without", "you."] },
    { t: "spot", s: "You could have tell me earlier.", bad: [3], fix: "You could have told me earlier.", why: "could have 뒤에는 과거분사예요." },
    { t: "spot", s: "We could of won the game.", bad: [2], fix: "We could have won the game.", why: "could of는 틀린 철자예요. could have예요." },
    { t: "write", ko: "영화 봐도 되고.", a: ["We could watch a movie / We could see a movie / We could watch a film"] },
    { t: "write", ko: "좀 더 일찍 말해 줄 수도 있었잖아!", a: ["You could have told me earlier / You could've told me earlier / You could have told me sooner / You could've told me sooner"] },
    { t: "write", ko: "더 좋을 수가 없어.", a: ["It couldn't be better / It could not be better / Things couldn't be better / Things could not be better / Couldn't be better"] }
  ]
};
