window.UNITS = window.UNITS || {};
window.UNITS[20] = {
  num: 20,
  hook: "이미 마음먹은 일, 그리고 지금 보이는 증거로 짐작하는 일",
  timeline: "going-to",
  form: {
    head: ["주어", "be going to", "동사원형"],
    rows: [
      ["I", "am ('m) going to", "buy · study · quit"],
      ["he / she / it", "is ('s) going to", "rain · fall · win"],
      ["we / you / they", "are ('re) going to", "move · travel"]
    ],
    note: "과거에 하려던 일은 was / were going to: I was going to call you, but I forgot.",
    modes: {
      "긍정": ["I**'m going to start** running next week.", "Look at those clouds. It**'s going to rain**.", "We**'re going to move** in spring."],
      "부정": ["I**'m not going to buy** a new phone this year.", "It **isn't going to rain** today.", "We**'re not going to move** after all."],
      "의문": ["What **are** you **going to do** this weekend?", "**Is** it **going to rain**?", "When **are** you **going to move**?"]
    }
  },
  points: [
    {
      h: "이미 마음먹은 일",
      body: "말하기 전에 이미 결정한 계획이에요. 구체적인 약속까진 안 잡혀 있어도 돼요.",
      ex: [
        ["I**'m going to learn** to swim this summer.", "올여름엔 수영을 배울 거야."],
        ["We**'re going to save** money for a trip to Europe.", "유럽 여행 가려고 돈 모을 거야."],
        ["What **are** you **going to wear** to the wedding?", "결혼식에 뭐 입고 갈 거야?"]
      ]
    },
    {
      h: "지금 보이는 증거로 하는 예측",
      body: "눈앞의 상황을 보고 '곧 그렇게 되겠다'고 말할 때예요.",
      ex: [
        ["Look at the sky! It**'s going to snow**.", "하늘 좀 봐! 눈 오겠다."],
        ["Watch out! You**'re going to drop** your phone!", "조심해! 폰 떨어뜨리겠어!"],
        ["My battery is at 2%. It**'s going to die**.", "배터리 2%야. 곧 꺼지겠다."]
      ]
    },
    {
      h: "하려고 했는데 (was going to)",
      body: "과거에 계획했지만 실제로는 하지 않은 일이에요.",
      ex: [
        ["I **was going to call** you, but my phone died.", "전화하려고 했는데 폰이 꺼졌어."],
        ["We **were going to eat** out, but it rained.", "외식하려고 했는데 비가 왔어."]
      ],
      vs: [["I going to study tonight.", "I'm going to study tonight."]]
    }
  ],
  traps: [
    "be를 빼먹지 마세요: She's going to (✗ She going to).",
    "go to the gym은 going to go to the gym 또는 그냥 I'm going to the gym 둘 다 돼요."
  ],
  next: [19, 23],
  exercises: [
    {
      id: "20.1",
      instr: "be going to를 써서 계획을 말하세요.",
      items: [
        { n: 1, ex: true, q: "I've decided to learn Spanish. I ___ (learn) Spanish.", a: ["'m going to learn / am going to learn"] },
        { n: 2, q: "Jun has decided to sell his car. He ___ (sell) his car.", a: ["'s going to sell / is going to sell"] },
        { n: 3, q: "We've decided not to go out tonight. We ___ (not / go) out tonight.", a: ["'re not going to go / aren't going to go / are not going to go"] },
        { n: 4, q: "What ___ (you / do) with all that money?", a: ["are you going to do"] },
        { n: 5, q: "Mina ___ (quit) her job and travel for a year.", a: ["'s going to quit / is going to quit"] },
        { n: 6, q: "___ (you / watch) the final tonight?", a: ["Are you going to watch"] }
      ]
    },
    {
      id: "20.2",
      instr: "상황을 보고 be going to로 예측하거나, was / were going to로 말하세요.",
      items: [
        { n: 1, ex: true, q: "The sky is very dark. It ___ (rain).", a: ["'s going to rain / is going to rain"] },
        { n: 2, q: "The car in front is too close. We ___ (crash)!", a: ["'re going to crash / are going to crash"] },
        { n: 3, q: "My phone battery is at 1%. It ___ (die).", a: ["'s going to die / is going to die"] },
        { n: 4, q: "I ___ (text) you, but I forgot. Sorry!", a: ["was going to text"] },
        { n: 5, q: "We ___ (go) to the beach, but the weather was terrible.", a: ["were going to go"] },
        { n: 6, q: "She looks really pale. I think she ___ (faint).", a: ["'s going to faint / is going to faint"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Look at those clouds! It ___ rain.", o: ["will", "is going to", "going to"], a: 1, why: "지금 보이는 증거로 예측하면 be going to예요." },
    { t: "mc", q: "I ___ call you, but I fell asleep.", o: ["am going to", "was going to", "going to"], a: 1, why: "하려고 했지만 못 한 일은 was going to예요." },
    { t: "mc", q: "What ___ to do after graduation?", o: ["you going", "are you going", "do you going"], a: 1, why: "의문문은 Are you going to ~?예요." },
    { t: "order", ko: "올여름엔 수영을 배울 거야.", w: ["I'm", "going", "to", "learn", "to", "swim", "this", "summer."] },
    { t: "order", ko: "조심해! 폰 떨어뜨리겠어!", w: ["Watch", "out!", "You're", "going", "to", "drop", "your", "phone!"] },
    { t: "order", ko: "외식하려고 했는데 비가 왔어.", w: ["We", "were", "going", "to", "eat", "out,", "but", "it", "rained."] },
    { t: "spot", s: "She going to start a new job next month.", bad: [0, 1], fix: "She's going to start a new job next month.", why: "be(is)를 빠뜨리면 안 돼요." },
    { t: "spot", s: "I was going to called you, but I forgot.", bad: [4], fix: "I was going to call you, but I forgot.", why: "to 뒤에는 동사원형이에요." },
    { t: "write", ko: "곧 눈 오겠다.", a: ["It's going to snow / It is going to snow / It's going to snow soon / It is going to snow soon"] },
    { t: "write", ko: "결혼식에 뭐 입고 갈 거야?", a: ["What are you going to wear to the wedding / What're you going to wear to the wedding"] },
    { t: "write", ko: "새 폰 안 살 거야.", a: ["I'm not going to buy a new phone / I am not going to buy a new phone / I'm not going to get a new phone / I am not going to get a new phone"] }
  ]
};
