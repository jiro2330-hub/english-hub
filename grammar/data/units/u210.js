window.UNITS = window.UNITS || {};
window.UNITS[210] = {
  num: 210,
  hook: "미래를 말하는 데 will만 있는 게 아니에요. 정해진 약속은 현재진행, 시간표는 현재 단순",
  timeline: "plan",
  form: {
    head: ["모양", "쓰임", "예"],
    rows: [
      ["현재진행", "이미 잡아 둔 약속·계획", "I'm meeting Mina tomorrow."],
      ["현재 단순", "시간표·일정표", "The train leaves at 8:15."],
      ["will", "말하는 순간 결정, 제안·약속, 예측", "I'll help you. It'll be fine."],
      ["should I / we", "제안·의견 묻기 (미국식)", "Should I open the window?"],
      ["when / if / until 절 안", "미래라도 현재형", "I'll call you when I arrive."]
    ],
    note: "When I will arrive (✗) — 시간·조건 절 안에서는 will을 쓰지 않아요",
    modes: {
      "긍정": ["I**'m flying** to Jeju on Friday.", "The concert **starts** at 7.", "Don't worry. I**'ll** do it."],
      "부정": ["I**'m not working** tomorrow.", "The store **doesn't open** until 10.", "I **won't** tell anyone."],
      "의문": ["What **are** you **doing** this weekend?", "What time **does** the movie **start**?", "**Should** we go?"]
    }
  },
  points: [
    {
      h: "계획 vs 즉석 결정",
      body: "이미 정해 둔 건 현재진행, 지금 막 정한 건 will이에요.",
      ex: [
        ["\"Are you free tonight?\" \"No, I**'m having** dinner with my parents.\"", "\"오늘 밤 시간 돼?\" \"아니, 부모님이랑 저녁 약속 있어.\""],
        ["\"The phone's ringing.\" \"I**'ll** get it.\"", "\"전화 와.\" \"내가 받을게.\""]
      ]
    },
    {
      h: "when 절 안은 현재형",
      body: "미래 일이어도 when / if / as soon as / until 안에서는 현재형이에요.",
      ex: [
        ["I**'ll** text you as soon as I **get** home.", "집에 도착하자마자 문자할게."]
      ],
      vs: [["I'll wait until you will come.", "I'll wait until you come."]]
    }
  ],
  traps: ["시간표 동사: leave, start, open, close, arrive, begin", "Unit 19, 21, 22, 25"],
  next: [19, 21, 22, 25],
  exercises: [
    {
      id: "R10.1",
      instr: "Mina와 Jun이 주말 계획을 이야기해요. 현재진행, 현재 단순, will 중 알맞게 넣으세요.",
      items: [
        { n: 1, ex: true, q: "MINA: What ___ you ___ (do) on Saturday?", a: ["are", "doing"] },
        { n: 2, q: "JUN: I ___ (go) to Busan. My train ___ (leave) at 7:30.", a: ["'m going / am going", "leaves"] },
        { n: 3, q: "MINA: Oh, I'd love to come! ___ (there / be) any seats left?", a: ["Are there / Will there be"] },
        { n: 4, q: "JUN: I'm not sure. I ___ (check) the app for you.", a: ["'ll check / will check"] },
        { n: 5, q: "MINA: Thanks! I ___ (pay) you back when we ___ (meet).", a: ["'ll pay / will pay", "meet"] },
        { n: 6, q: "JUN: There's one seat. ___ I book it now?", a: ["Should / Shall"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ my grandparents this weekend. I've already bought the tickets.", o: ["will visit", "am visiting", "visit"], a: 1, why: "이미 정한 계획은 현재진행이에요." },
    { t: "mc", q: "The bus ___ at 6:40 tomorrow.", o: ["leaves", "is leaving", "will leaving"], a: 0, why: "시간표는 현재 단순이에요." },
    { t: "mc", q: "I'll call you when I ___ .", o: ["will arrive", "arrive", "am arriving"], a: 1, why: "when 절 안은 현재형이에요." },
    { t: "order", ko: "부모님이랑 저녁 약속 있어.", w: ["I'm", "having", "dinner", "with", "my", "parents."] },
    { t: "order", ko: "집에 도착하자마자 문자할게.", w: ["I'll", "text", "you", "as", "soon", "as", "I", "get", "home."] },
    { t: "spot", s: "I'll wait here until you will come back.", bad: [5], fix: "I'll wait here until you come back.", why: "until 절 안은 현재형이에요." },
    { t: "spot", s: "The first train is leaving at 5:30 every morning.", bad: [3, 4], fix: "The first train leaves at 5:30 every morning.", why: "매일 정해진 시간표는 현재 단순이에요." },
    { t: "write", ko: "이번 주말에 뭐 해?", a: ["What are you doing this weekend / What are you doing on the weekend / What are you going to do this weekend"] },
    { t: "write", ko: "내가 받을게.", a: ["I'll get it / I will get it / I'll answer it"] }
  ]
};
