window.UNITS = window.UNITS || {};
window.UNITS[36] = {
  num: 36,
  hook: "실제가 아니라 머릿속으로 그려 보는 일. 그리고 과거의 will, 과거의 습관",
  timeline: { title: "would의 여러 얼굴", left: "과거", right: "상상", scale: [
    { v: 8, label: "would (과거 습관)", sub: "예전엔 ~하곤 했다" },
    { v: 35, label: "would (과거의 will)", sub: "~할 거라고 했다" },
    { v: 70, label: "would have done", sub: "~했을 텐데 (안 함)" },
    { v: 95, label: "would", sub: "~할 텐데 (상상)" }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["would + 원형", "상상 · 가정 (지금)", "It would be nice to live by the sea."],
      ["would have + p.p.", "상상 (과거, 실제론 안 일어남)", "I would have called, but I lost my phone."],
      ["would + 원형", "과거에서 본 미래 (will의 과거)", "He said he would help me."],
      ["would + 원형", "과거의 반복 습관", "When I was a kid, we would go camping every summer."],
      ["wouldn't + 원형", "과거에 ~하려 하지 않았다", "The car wouldn't start."]
    ],
    note: "would는 'd로 줄여요: I'd, you'd, it'd",
    modes: {
      "긍정": ["It **would be** great to see you.", "I **would have helped** if you'd asked.", "She said she**'d call** me."],
      "부정": ["I **wouldn't do** that if I were you.", "I **wouldn't have known** without you.", "He **wouldn't listen** to me."],
      "의문": ["What **would** you **do** with a million dollars?", "**Would** you **have come** if I'd invited you?", "**Would** it **be** OK if I left early?"]
    }
  },
  points: [
    {
      h: "상상해 보는 일",
      body: "실제로 일어나지 않는 상황을 떠올릴 때 would를 써요.",
      ex: [
        ["It **would be** amazing to work from Bali for a month.", "한 달 동안 발리에서 일하면 끝내줄 텐데."],
        ["I **wouldn't live** in a big city. It's too noisy.", "나는 대도시에선 안 살 것 같아. 너무 시끄러워."],
        ["I **would have called** you, but my phone died.", "전화했을 텐데 폰이 꺼졌어."]
      ]
    },
    {
      h: "과거에서 본 미래",
      body: "말한 시점이 과거면 will이 would로 바뀌어요 (Unit 47 간접화법).",
      ex: [
        ["Jun: 'I**'ll** be late.' → Jun said he **would be** late.", "준은 늦을 거라고 했어."],
        ["I knew you**'d like** this place.", "네가 여기 좋아할 줄 알았어."],
        ["The door **wouldn't open**, so I climbed through the window.", "문이 안 열려서 창문으로 넘어갔어."]
      ],
      vs: [["She promised she will call me. (과거에 약속)", "She promised she would call me."]]
    },
    {
      h: "예전에 하곤 했던 일",
      body: "과거에 반복하던 행동을 추억하듯 말할 때 would를 써요. 상태(be, have, live)에는 쓰지 않고 used to를 써요.",
      ex: [
        ["When I was little, my grandma **would tell** me stories every night.", "어릴 때 할머니가 매일 밤 이야기를 해 주시곤 했어."],
        ["Every summer we**'d go** to the beach.", "여름마다 우리는 바다에 가곤 했어."]
      ],
      vs: [["I would live in Busan when I was a kid.", "I used to live in Busan when I was a kid."]]
    }
  ],
  traps: [
    "'d는 had일 수도 would일 수도 있어요: I'd gone = had, I'd go = would.",
    "if절에는 보통 would를 안 써요: If I had time, I would ... (✗ If I would have time)."
  ],
  next: [37, 38],
  exercises: [
    {
      id: "36.1",
      instr: "would + 원형 또는 would have + p.p.로 상상을 완성하세요.",
      items: [
        { n: 1, ex: true, q: "It ___ (be) nice to have a long vacation.", a: ["would be / 'd be"] },
        { n: 2, q: "I ___ (not / want) to be famous. No privacy!", a: ["wouldn't want / would not want"] },
        { n: 3, q: "Why didn't you ask me? I ___ (help) you.", a: ["would have helped / would've helped / 'd have helped"] },
        { n: 4, q: "I'm glad we took a taxi. The bus ___ (take) forever.", a: ["would have taken / would've taken / 'd have taken"] },
        { n: 5, q: "What ___ (you / do) if you won the lottery?", a: ["would you do"] },
        { n: 6, q: "I didn't go to the party. I ___ (enjoy) it, but I was too tired.", a: ["would have enjoyed / would've enjoyed / 'd have enjoyed"] }
      ]
    },
    {
      id: "36.2",
      instr: "would 또는 wouldn't를 넣어 과거의 일을 말하세요.",
      items: [
        { n: 1, ex: true, q: "Mina promised she ___ text me when she arrived.", a: ["would / 'd"] },
        { n: 2, q: "I tried to open the jar, but it ___ open.", a: ["wouldn't / would not"] },
        { n: 3, q: "When we were kids, we ___ play outside until it got dark.", a: ["would / used to / 'd"] },
        { n: 4, q: "I knew you ___ love this song.", a: ["would / 'd"] },
        { n: 5, q: "I asked him many times, but he ___ tell me the truth.", a: ["wouldn't / would not"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "It ___ be great to see you again.", o: ["will have", "would", "would have"], a: 1, why: "지금의 상상은 would + 원형이에요." },
    { t: "mc", q: "I ___ come to your party, but I was sick.", o: ["would", "would have", "will"], a: 1, why: "과거에 실제로 안 일어난 상상은 would have p.p.예요." },
    { t: "mc", q: "My laptop ___ turn on, so I couldn't work.", o: ["wouldn't", "won't", "didn't would"], a: 0, why: "과거에 '말을 안 들었다'는 wouldn't예요." },
    { t: "order", ko: "전화했을 텐데 폰이 꺼졌어.", w: ["I", "would", "have", "called,", "but", "my", "phone", "died."] },
    { t: "order", ko: "네가 여기 좋아할 줄 알았어.", w: ["I", "knew", "you'd", "like", "this", "place."] },
    { t: "order", ko: "여름마다 바다에 가곤 했어.", w: ["Every", "summer", "we'd", "go", "to", "the", "beach."] },
    { t: "spot", s: "She said she will call me later.", bad: [3], fix: "She said she would call me later.", why: "말한 시점이 과거라 will이 would로 바뀌어요." },
    { t: "spot", s: "I would have help you if you'd asked.", bad: [3], fix: "I would have helped you if you'd asked.", why: "would have 뒤에는 과거분사예요." },
    { t: "write", ko: "나라면 그렇게 안 할 거야.", a: ["I wouldn't do that / I would not do that / I wouldn't do that if I were you / If I were you, I wouldn't do that / If I were you I wouldn't do that"] },
    { t: "write", ko: "백만 달러가 생기면 뭐 할 거야?", a: ["What would you do with a million dollars / What would you do if you had a million dollars / What would you do if you got a million dollars"] },
    { t: "write", ko: "준은 늦을 거라고 했어.", a: ["Jun said he would be late / Jun said he'd be late / Jun said that he would be late / Jun said that he'd be late"] }
  ]
};
