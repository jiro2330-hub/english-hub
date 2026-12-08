window.UNITS = window.UNITS || {};
window.UNITS[21] = {
  num: 21,
  hook: "말하는 그 순간 정한 일은 will. 제안하고, 약속하고, 부탁할 때도 will",
  timeline: "decide-now",
  form: {
    head: ["모양", "쓰임", "예"],
    rows: [
      ["I'll + 원형", "지금 막 결정", "I'm cold. I'll close the window."],
      ["I'll / I won't", "제안 · 약속 · 거절", "I'll help you. · I won't tell anyone."],
      ["Will you ~?", "부탁", "Will you pass me the salt?"],
      ["Should I / we ~? (미국식)", "제안 · 의견 묻기 (영국: Shall I ~?)", "Should I open the window?"]
    ],
    note: "will not = won't · 이미 정해 둔 계획에는 will 대신 be going to나 현재진행형 (Unit 19, 20)",
    modes: {
      "긍정": ["I**'ll call** you back in five minutes.", "Don't worry, I**'ll fix** it.", "I**'ll have** an iced latte, please."],
      "부정": ["I **won't tell** anyone. I promise.", "The door **won't open**!", "I **won't be** late again."],
      "의문": ["**Will** you **help** me with this box?", "**Should** I **turn** on the heater?", "Where **should** we **meet**?"]
    }
  },
  points: [
    {
      h: "지금 막 정한 일",
      body: "말하기 전엔 계획이 없었고, 말하는 순간 결정한 거예요.",
      ex: [
        ["Oh, the printer's out of paper. I**'ll get** some.", "아, 프린터 종이가 없네. 내가 가져올게."],
        ["'What would you like?' 'I**'ll have** the bulgogi burger.'", "'뭐로 하시겠어요?' '불고기 버거로 할게요.'"],
        ["I'm too tired to cook. I think I**'ll order** delivery.", "요리하기엔 너무 피곤해. 배달 시켜야겠다."]
      ],
      vs: [["I'm cold. I close the window.", "I'm cold. I'll close the window."]]
    },
    {
      h: "제안 · 약속 · 거절",
      body: "도와주겠다고 나서거나, 약속하거나, 하지 않겠다고 할 때도 will이에요.",
      ex: [
        ["That bag looks heavy. I**'ll carry** it for you.", "그 가방 무거워 보인다. 내가 들어 줄게."],
        ["I **won't forget** your birthday this year. I promise!", "올해는 네 생일 안 잊을게. 약속해!"],
        ["My laptop **won't turn** on. What should I do?", "노트북이 안 켜져. 어떡하지? (사물이 '말을 안 들음')"]
      ]
    },
    {
      h: "Will you ~? 와 Should I ~?",
      body: "Will you ~?는 부탁, Should I / we ~?는 '내가 ~할까? / 우리 ~할까?' 하는 제안이에요. 미국에서는 Shall I ~?를 거의 쓰지 않아요.",
      ex: [
        ["**Will** you **send** me the link?", "링크 좀 보내 줄래?"],
        ["It's hot in here. **Should** I **open** the window?", "여기 덥다. 창문 열까?"],
        ["What time **should** we **meet**?", "우리 몇 시에 만날까?"]
      ]
    }
  ],
  traps: [
    "이미 정한 계획에 will을 쓰면 어색해요: I'm meeting Jun tonight (✗ I'll meet Jun tonight, 미리 약속했다면).",
    "won't는 '사물이 말을 안 듣는다'는 뜻으로도 써요: The car won't start."
  ],
  next: [22, 23],
  exercises: [
    {
      id: "21.1",
      instr: "상황에 맞게 I'll + 동사로 완성하세요.",
      words: ["call", "carry", "~close", "have", "lend", "show"],
      items: [
        { n: 1, ex: true, q: "It's cold in here. — I ___ the window.", a: ["'ll close / will close"] },
        { n: 2, q: "I don't know how to use this app. — Don't worry, I ___ you.", a: ["'ll show / will show"] },
        { n: 3, q: "I left my wallet at home! — No problem. I ___ you some money.", a: ["'ll lend / will lend"] },
        { n: 4, q: "These boxes are so heavy. — I ___ one for you.", a: ["'ll carry / will carry"] },
        { n: 5, q: "(at a café) Hmm... I ___ a hot chocolate, please.", a: ["'ll have / will have"] },
        { n: 6, q: "I'm in a meeting right now. I ___ you back later.", a: ["'ll call / will call"] }
      ]
    },
    {
      id: "21.2",
      instr: "will / won't / should 중 알맞은 형태로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I promise I ___ (not / tell) anyone your secret.", a: ["won't tell / will not tell"] },
        { n: 2, q: "This jar ___ (not / open). Can you try?", a: ["won't open / will not open"] },
        { n: 3, q: "___ (I / turn) on the air conditioner? It's really hot.", a: ["Should I turn / Shall I turn"] },
        { n: 4, q: "___ (you / help) me move this sofa?", a: ["Will you help"] },
        { n: 5, q: "Where ___ (we / go) for dinner tonight?", a: ["should we go / shall we go"] },
        { n: 6, q: "Thanks for lending me the book. I ___ (give) it back on Monday.", a: ["'ll give / will give"] },
        { n: 7, q: "I ___ (not / be) late again. Sorry!", a: ["won't be / will not be"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "'There's someone at the door.' 'OK, I ___ it.'", o: ["get", "'ll get", "'m getting"], a: 1, why: "말하는 순간 결정한 거라 will이에요." },
    { t: "mc", q: "It's hot. ___ I open the window?", o: ["Will", "Should", "Do"], a: 1, why: "'내가 ~할까?' 제안은 미국에선 Should I ~?예요." },
    { t: "mc", q: "My car ___ start. I'll be late.", o: ["doesn't", "won't", "isn't"], a: 1, why: "사물이 말을 안 들을 때 won't를 써요." },
    { t: "order", ko: "내가 들어 줄게.", w: ["I'll", "carry", "it", "for", "you."] },
    { t: "order", ko: "우리 몇 시에 만날까?", w: ["What", "time", "should", "we", "meet?"] },
    { t: "order", ko: "아무한테도 말 안 할게.", w: ["I", "won't", "tell", "anyone."] },
    { t: "spot", s: "Wait, I help you with that.", bad: [2], fix: "Wait, I'll help you with that.", why: "지금 막 도와주겠다고 정한 거라 I'll이에요." },
    { t: "spot", s: "Shall you send me the file?", bad: [0], fix: "Will you send me the file?", why: "상대에게 부탁할 땐 Will you ~?예요." },
    { t: "write", ko: "내가 이따가 다시 전화할게.", a: ["I'll call you back later / I will call you back later / I'll call you later / I will call you later"] },
    { t: "write", ko: "창문 닫을까?", a: ["Should I close the window / Shall I close the window"] },
    { t: "write", ko: "다시는 안 늦을게.", a: ["I won't be late again / I will not be late again"] }
  ]
};
