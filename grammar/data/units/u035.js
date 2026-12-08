window.UNITS = window.UNITS || {};
window.UNITS[35] = {
  num: 35,
  hook: "안 그러면 곤란해지는 일은 had better. 진작 했어야 할 일은 It's time",
  timeline: { title: "얼마나 급한가", left: "여유 있음", right: "지금 당장", scale: [
    { v: 30, label: "should", sub: "그러는 게 좋겠어" },
    { v: 65, label: "had better", sub: "안 그러면 문제 생겨" },
    { v: 92, label: "It's (high) time ~ did", sub: "진작 했어야 해" }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["had better ('d better) + 원형", "~하는 게 좋을 거야 (안 하면 곤란)", "You'd better hurry or you'll miss the bus."],
      ["had better not + 원형", "~하지 않는 게 좋을 거야", "You'd better not be late."],
      ["It's time + to 원형", "~할 시간이다", "It's time to go."],
      ["It's time + 주어 + 과거형", "진작 ~했어야 할 때다 (늦었다)", "It's time you went to bed."]
    ],
    note: "had better는 형태만 과거, 뜻은 지금·미래예요. had better to (✗)",
    modes: {
      "긍정": ["We**'d better leave** now.", "You**'d better charge** your phone.", "It's time we **went** home."],
      "부정": ["You**'d better not tell** Mina.", "We**'d better not be** late.", "I**'d better not eat** any more."],
      "의문": ["Hadn't we **better ask** first?", "Isn't it time you **got** a new phone?", "What time is it? — Time **to go**."]
    }
  },
  points: [
    {
      h: "had better: 안 그러면 곤란해",
      body: "should보다 강해요. 하지 않으면 안 좋은 결과가 생긴다는 경고가 담겨 있어요. 일반적인 조언보다는 구체적인 상황에 써요.",
      ex: [
        ["It's going to rain. You**'d better take** an umbrella.", "비 오겠다. 우산 챙기는 게 좋을 거야."],
        ["The store closes at 9. We**'d better hurry**.", "가게 9시에 닫아. 서두르는 게 좋겠어."],
        ["You**'d better not** be late again, or you'll be in trouble.", "또 늦지 않는 게 좋을 거야. 안 그러면 혼나."]
      ],
      vs: [["You'd better not to go.", "You'd better not go."]]
    },
    {
      h: "It's time to ~",
      body: "이제 ~할 시간이라는 뜻이에요.",
      ex: [
        ["It's 11 o'clock. **It's time to go** to bed.", "11시야. 잘 시간이야."],
        ["**It's time for** lunch. Let's go.", "점심시간이다. 가자."]
      ]
    },
    {
      h: "It's time + 과거형: 진작 했어야지",
      body: "모양은 과거형이지만 뜻은 '지금'이에요. '벌써 했어야 하는데 아직 안 했다'는 느낌이에요.",
      ex: [
        ["You're 30! **It's time** you **learned** to cook.", "너 서른이야! 요리 좀 배울 때도 됐잖아."],
        ["This phone is so old. **It's** high **time** I **got** a new one.", "이 폰 너무 오래됐어. 진작 바꿨어야 했는데."]
      ]
    }
  ],
  traps: [
    "had better는 'd better로 줄여 말할 때가 대부분이에요. 빠르게 말하면 'better'만 들리기도 해요.",
    "It's time 뒤 과거형 대신 should를 쓰면 틀려요: It's time you went (✗ you should go)."
  ],
  next: [33, 36],
  exercises: [
    {
      id: "35.1",
      instr: "had better ('d better) 또는 had better not으로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "You look sick. You ___ (go) home.", a: ["'d better go / had better go"] },
        { n: 2, q: "The roads are icy. We ___ (drive) too fast.", a: ["'d better not drive / had better not drive"] },
        { n: 3, q: "The movie starts in 10 minutes. We ___ (hurry).", a: ["'d better hurry / had better hurry"] },
        { n: 4, q: "It's a secret. You ___ (tell) anyone.", a: ["'d better not tell / had better not tell"] },
        { n: 5, q: "My battery is at 3%. I ___ (charge) my phone.", a: ["'d better charge / had better charge"] },
        { n: 6, q: "The boss is in a bad mood. You ___ (be) late today.", a: ["'d better not be / had better not be"] }
      ]
    },
    {
      id: "35.2",
      instr: "It's time + 주어 + 과거형으로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "You've been playing games for hours. It's time you ___ (stop).", a: ["stopped"] },
        { n: 2, q: "This laptop is ten years old. It's time I ___ (buy) a new one.", a: ["bought"] },
        { n: 3, q: "It's nearly midnight. It's time we ___ (go) home.", a: ["went"] },
        { n: 4, q: "You're 25. It's time you ___ (learn) to drive.", a: ["learned / learnt"] },
        { n: 5, q: "The kids are still awake! It's time they ___ (be) in bed.", a: ["were"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "It's late. We'd better ___ home.", o: ["to go", "go", "going"], a: 1, why: "had better 뒤에는 원형이에요." },
    { t: "mc", q: "You'd ___ be late again.", o: ["better not", "not better", "better don't"], a: 0, why: "부정은 had better not + 원형이에요." },
    { t: "mc", q: "It's time you ___ a job.", o: ["get", "got", "should get"], a: 1, why: "It's time + 주어 뒤에는 과거형이에요." },
    { t: "order", ko: "우산 챙기는 게 좋을 거야.", w: ["You'd", "better", "take", "an", "umbrella."] },
    { t: "order", ko: "잘 시간이야.", w: ["It's", "time", "to", "go", "to", "bed."] },
    { t: "order", ko: "진작 새 폰 샀어야 했는데.", w: ["It's", "high", "time", "I", "got", "a", "new", "phone."] },
    { t: "spot", s: "You had better to leave now.", bad: [3], fix: "You had better leave now.", why: "had better 뒤에 to는 없어요." },
    { t: "spot", s: "It's time you go to bed.", bad: [3], fix: "It's time you went to bed.", why: "It's time + 주어 뒤에는 과거형이에요." },
    { t: "write", ko: "서두르는 게 좋겠어.", a: ["We'd better hurry / We had better hurry / You'd better hurry / You had better hurry"] },
    { t: "write", ko: "미나한테는 말하지 않는 게 좋을 거야.", a: ["You'd better not tell Mina / You had better not tell Mina"] },
    { t: "write", ko: "이제 갈 시간이야.", a: ["It's time to go / It is time to go / It's time to leave / It is time to leave / It's time for us to go / It's time we left / It's time we went"] }
  ]
};
