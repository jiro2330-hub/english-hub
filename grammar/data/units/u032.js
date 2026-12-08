window.UNITS = window.UNITS || {};
window.UNITS[32] = {
  num: 32,
  hook: "mustn't는 '하면 안 돼', don't have to와 needn't는 '안 해도 돼'. 뜻이 정반대예요",
  timeline: { title: "해도 되나, 안 해도 되나", left: "하면 안 됨", right: "꼭 해야 함", scale: [
    { v: 5, label: "mustn't", sub: "하지 마!" },
    { v: 50, label: "don't have to · needn't", sub: "해도 되고 안 해도 되고" },
    { v: 95, label: "must · have to", sub: "꼭 해야 함" }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["mustn't + 원형", "하면 안 된다 (금지)", "You mustn't park here."],
      ["don't have to + 원형", "안 해도 된다 (필요 없음)", "You don't have to come."],
      ["needn't + 원형", "안 해도 된다 (= don't need to)", "You needn't worry."],
      ["didn't need to / needn't have p.p.", "안 해도 됐다 / 안 해도 됐는데 했다", "I needn't have cooked. They'd already eaten."]
    ],
    note: "mustn't의 반대는 must가 아니라 '해도 된다'예요. 금지와 불필요를 구분하세요",
    modes: {
      "긍정": ["You **must wear** a helmet.", "You **have to show** your ticket.", "You **need to book** in advance."],
      "부정": ["You **mustn't touch** the paintings.", "You **don't have to bring** anything.", "You **needn't hurry**. We have time."],
      "의문": ["**Do** I **have to bring** anything?", "**Do** we **need to book**?", "**Must** we **leave** so early?"]
    }
  },
  points: [
    {
      h: "mustn't: 하면 안 돼",
      body: "금지예요. 규칙 위반이거나 위험하니까 하지 말라는 뜻이에요.",
      ex: [
        ["You **mustn't use** your phone during the exam.", "시험 중에는 휴대폰을 쓰면 안 돼."],
        ["We **mustn't be** late. The boss will be angry.", "우리 늦으면 안 돼. 사장님 화내실 거야."]
      ]
    },
    {
      h: "don't have to · needn't: 안 해도 돼",
      body: "필요가 없다는 거지 하지 말라는 게 아니에요. 원하면 해도 돼요.",
      ex: [
        ["You **don't have to dress** up. It's a casual party.", "차려입을 필요 없어. 편한 파티야."],
        ["You **needn't wait** for me. I'll be late.", "나 기다릴 필요 없어. 늦을 거야."],
        ["I **don't need to go** to the office on Fridays.", "금요일엔 사무실에 안 가도 돼."]
      ],
      vs: [["You mustn't come if you're tired. (금지로 들림)", "You don't have to come if you're tired."]]
    },
    {
      h: "didn't need to vs needn't have done",
      body: "didn't need to는 '필요 없었다(보통 안 함)', needn't have p.p.는 '필요 없었는데 해 버렸다'예요.",
      ex: [
        ["I **didn't need to take** a taxi. Jun gave me a ride.", "택시 탈 필요가 없었어. 준이 태워 줬거든."],
        ["I **needn't have brought** an umbrella. It didn't rain.", "우산 안 가져와도 됐는데. 비가 안 왔어."]
      ]
    }
  ],
  traps: [
    "mustn't 발음은 '머슨트', t가 하나 사라져요.",
    "needn't는 영국식 느낌. 말할 땐 don't need to가 더 흔해요."
  ],
  next: [31, 33],
  exercises: [
    {
      id: "32.1",
      instr: "mustn't 또는 don't have to를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "You ___ smoke in here. It's a hospital.", a: ["mustn't / must not"] },
        { n: 2, q: "You ___ bring food. There'll be plenty there.", a: ["don't have to / do not have to"] },
        { n: 3, q: "You ___ tell anyone. It's a secret.", a: ["mustn't / must not"] },
        { n: 4, q: "We ___ get up early tomorrow. It's Sunday!", a: ["don't have to / do not have to"] },
        { n: 5, q: "You ___ forget your passport. You can't fly without it.", a: ["mustn't / must not"] },
        { n: 6, q: "She ___ work on Saturdays. She works Monday to Friday.", a: ["doesn't have to / does not have to"] }
      ]
    },
    {
      id: "32.2",
      instr: "didn't need to 또는 needn't have + p.p.로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "I ___ (cook). They'd already eaten when they arrived.", a: ["needn't have cooked / need not have cooked"] },
        { n: 2, q: "I ___ (go) to the bank because my friend lent me some money.", a: ["didn't need to go / did not need to go"] },
        { n: 3, q: "We ___ (hurry). The movie started 20 minutes late.", a: ["needn't have hurried / need not have hurried"] },
        { n: 4, q: "She ___ (buy) a ticket. Entry was free.", a: ["didn't need to buy / did not need to buy"] },
        { n: 5, q: "I ___ (bring) a jacket. It was really warm.", a: ["needn't have brought / need not have brought"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "You ___ park here. It's for ambulances only.", o: ["don't have to", "mustn't", "needn't"], a: 1, why: "금지는 mustn't예요." },
    { t: "mc", q: "You ___ come if you don't want to.", o: ["mustn't", "don't have to", "can't"], a: 1, why: "'안 해도 된다'는 don't have to예요." },
    { t: "mc", q: "I ___ have bought so much food. Nobody was hungry.", o: ["didn't need", "needn't", "mustn't"], a: 1, why: "'필요 없었는데 해 버렸다'는 needn't have p.p.예요." },
    { t: "order", ko: "시험 중에는 휴대폰을 쓰면 안 돼.", w: ["You", "mustn't", "use", "your", "phone", "during", "the", "exam."] },
    { t: "order", ko: "차려입을 필요 없어.", w: ["You", "don't", "have", "to", "dress", "up."] },
    { t: "order", ko: "우산 안 가져와도 됐는데.", w: ["I", "needn't", "have", "brought", "an", "umbrella."] },
    { t: "spot", s: "It's free. You mustn't pay anything.", bad: [3], fix: "It's free. You don't have to pay anything.", why: "공짜라서 '낼 필요 없다'예요. mustn't는 금지예요." },
    { t: "spot", s: "She doesn't has to work today.", bad: [2], fix: "She doesn't have to work today.", why: "doesn't 뒤에는 have예요." },
    { t: "write", ko: "아무것도 안 가져와도 돼.", a: ["You don't have to bring anything / You don't need to bring anything / You needn't bring anything"] },
    { t: "write", ko: "이건 아무한테도 말하면 안 돼.", a: ["You mustn't tell anyone / You must not tell anyone / You mustn't tell anybody / You mustn't tell anyone about this / You must not tell anyone about this / You can't tell anyone"] },
    { t: "write", ko: "택시 탈 필요가 없었어.", a: ["I didn't need to take a taxi / I didn't have to take a taxi / I did not need to take a taxi"] }
  ]
};
