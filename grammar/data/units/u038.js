window.UNITS = window.UNITS || {};
window.UNITS[38] = {
  num: 38,
  hook: "일어날 수 있는 일은 If I do, 일어날 것 같지 않은 상상은 If I did",
  timeline: { title: "일어날 가능성", left: "상상 · 거의 없음", right: "충분히 있음", scale: [
    { v: 10, label: "If I won ~, I'd ~", sub: "로또 1등이라면 (상상)" },
    { v: 40, label: "If I had more time, I'd ~", sub: "지금 현실과 반대" },
    { v: 90, label: "If it rains, I'll ~", sub: "충분히 일어날 수 있음" }
  ] },
  form: {
    head: ["", "if절", "주절", "예"],
    rows: [
      ["가능한 미래", "if + 현재형", "will + 원형", "If it rains, we'll stay home."],
      ["상상 (지금·미래)", "if + 과거형", "would + 원형", "If I won the lottery, I'd travel the world."]
    ],
    note: "모양은 과거형이지만 뜻은 지금이에요. if절에는 would를 안 써요",
    modes: {
      "긍정": ["If I **see** Jun, I**'ll tell** him.", "If I **had** a car, I**'d drive** to work.", "If you **asked** her, she**'d help** you."],
      "부정": ["If you **don't hurry**, you**'ll miss** the bus.", "If I **didn't have** to work, I**'d go** with you.", "I **wouldn't do** that if I **were** you."],
      "의문": ["What **will** you **do** if you **don't get** the job?", "What **would** you **do** if you **lost** your phone?", "Where **would** you **live** if you **could** live anywhere?"]
    }
  },
  points: [
    {
      h: "If I do: 실제로 일어날 수 있는 일",
      body: "충분히 일어날 수 있다고 생각하면 if + 현재형, 주절은 will이에요.",
      ex: [
        ["If I **finish** work early, I**'ll call** you.", "일 일찍 끝나면 전화할게."],
        ["If it **rains** tomorrow, we**'ll cancel** the picnic.", "내일 비 오면 소풍 취소할 거야."]
      ]
    },
    {
      h: "If I did: 일어날 것 같지 않은 상상",
      body: "가능성이 낮거나 현실과 반대인 상황을 상상할 때는 if + 과거형, 주절은 would예요.",
      ex: [
        ["If I **won** the lottery, I**'d quit** my job.", "로또 되면 회사 그만둘 거야. (안 될 것 같지만)"],
        ["If I **had** more free time, I**'d learn** the piano.", "시간이 더 있으면 피아노를 배울 텐데. (지금 시간 없음)"],
        ["What **would** you **do** if you **saw** a ghost?", "귀신을 보면 어떻게 할 거야?"]
      ],
      vs: [["If I would have money, I would buy it.", "If I had money, I would buy it."]]
    },
    {
      h: "같은 상황, 다른 느낌",
      body: "말하는 사람이 가능성을 어떻게 보느냐에 따라 골라요.",
      ex: [
        ["If I **get** the job, I**'ll move** to Seoul. (면접 잘 봤음)", "그 일 붙으면 서울로 이사 갈 거야."],
        ["If I **got** the job, I**'d move** to Seoul. (가능성 낮다고 봄)", "그 일 붙는다면 서울로 이사 갈 텐데."]
      ]
    }
  ],
  traps: [
    "if절에 would 금지: If I had (✗ If I would have).",
    "주절에는 would 대신 could, might도 와요: If I had time, I could help you."
  ],
  next: [25, 39],
  exercises: [
    {
      id: "38.1",
      instr: "가능한 미래(현재형 + will)로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "If I ___ (see) Mina, I ___ (tell) her the news.", a: ["see", "'ll tell / will tell"] },
        { n: 2, q: "If you ___ (not / hurry), you ___ (miss) the train.", a: ["don't hurry / do not hurry", "'ll miss / will miss"] },
        { n: 3, q: "We ___ (go) to the beach if the weather ___ (be) nice.", a: ["'ll go / will go", "is"] },
        { n: 4, q: "If I ___ (have) time tonight, I ___ (call) you.", a: ["have", "'ll call / will call"] }
      ]
    },
    {
      id: "38.2",
      instr: "상상(과거형 + would)으로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "If I ___ (win) a million dollars, I ___ (buy) a house by the sea.", a: ["won", "'d buy / would buy"] },
        { n: 2, q: "If I ___ (have) a car, I ___ (not / take) the bus every day.", a: ["had", "wouldn't take / would not take"] },
        { n: 3, q: "What ___ (you / do) if you ___ (lose) your passport abroad?", a: ["would you do", "lost"] },
        { n: 4, q: "If Jun ___ (live) closer, we ___ (see) him more often.", a: ["lived", "'d see / would see"] },
        { n: 5, q: "I ___ (be) happier if I ___ (not / work) so much.", a: ["'d be / would be", "didn't work / did not work"] },
        { n: 6, q: "If you ___ (can) live anywhere, where ___ (you / live)?", a: ["could", "would you live"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "If I ___ rich, I'd travel all the time.", o: ["am", "were", "would be"], a: 1, why: "상상은 if + 과거형이에요 (be는 were가 자주 쓰여요)." },
    { t: "mc", q: "If it ___ tomorrow, we'll stay in.", o: ["rains", "rained", "would rain"], a: 0, why: "충분히 일어날 수 있는 일은 if + 현재형이에요." },
    { t: "mc", q: "What would you do if you ___ a snake?", o: ["see", "saw", "would see"], a: 1, why: "상상은 if + 과거형, 주절 would예요." },
    { t: "order", ko: "로또 되면 회사 그만둘 거야.", w: ["If", "I", "won", "the", "lottery,", "I'd", "quit", "my", "job."] },
    { t: "order", ko: "일 일찍 끝나면 전화할게.", w: ["If", "I", "finish", "work", "early,", "I'll", "call", "you."] },
    { t: "order", ko: "시간이 더 있으면 피아노를 배울 텐데.", w: ["If", "I", "had", "more", "time,", "I'd", "learn", "the", "piano."] },
    { t: "spot", s: "If I would have a car, I'd drive to work.", bad: [2, 3], fix: "If I had a car, I'd drive to work.", why: "if절에는 would를 안 써요." },
    { t: "spot", s: "If it will rain, we'll cancel the trip.", bad: [2], fix: "If it rains, we'll cancel the trip.", why: "if절에는 will도 안 써요." },
    { t: "write", ko: "시간 되면 도와줄게.", a: ["If I have time, I'll help you / If I have time I'll help you / I'll help you if I have time / I will help you if I have time"] },
    { t: "write", ko: "차가 있으면 운전해서 출근할 텐데.", a: ["If I had a car, I'd drive to work / If I had a car, I would drive to work / If I had a car I'd drive to work / I'd drive to work if I had a car / I would drive to work if I had a car"] },
    { t: "write", ko: "어디든 살 수 있다면 어디에 살 거야?", a: ["If you could live anywhere, where would you live / Where would you live if you could live anywhere"] }
  ]
};
