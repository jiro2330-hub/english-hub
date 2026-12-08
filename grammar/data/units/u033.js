window.UNITS = window.UNITS || {};
window.UNITS[33] = {
  num: 33,
  hook: "~하는 게 좋겠다. 조언, 의견, 그리고 '원래 그래야 하는데'",
  timeline: { title: "얼마나 강하게 권하나", left: "약하게", right: "강하게", scale: [
    { v: 20, label: "You could", sub: "이런 방법도 있어" },
    { v: 50, label: "You should", sub: "그러는 게 좋겠어" },
    { v: 75, label: "You'd better", sub: "안 그러면 곤란해 (Unit 35)" },
    { v: 95, label: "You must", sub: "꼭 해야 해" }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["should + 원형", "~하는 게 좋겠다 (조언)", "You should see a doctor."],
      ["I think / I don't think ~ should", "의견을 부드럽게", "I don't think you should go."],
      ["should + 원형", "원래 ~일 것이다 (기대)", "The package should arrive today."],
      ["should have + p.p.", "~했어야 했는데 (후회)", "I should have saved my file."]
    ],
    note: "ought to = should (조금 더 격식): You ought to apologize",
    modes: {
      "긍정": ["You **should get** some rest.", "The train **should be** here soon.", "I **should have left** earlier."],
      "부정": ["You **shouldn't eat** so late.", "I don't think you **should buy** it.", "I **shouldn't have said** that."],
      "의문": ["**Should** I **call** her?", "What **should** I **wear**?", "Where **should** we **go** for dinner?"]
    }
  },
  points: [
    {
      h: "조언과 의견",
      body: "상대에게 좋은 방향을 권하거나, 옳다고 생각하는 걸 말할 때예요.",
      ex: [
        ["You look tired. You **should take** a day off.", "피곤해 보여. 하루 쉬는 게 좋겠어."],
        ["I don't think you **should quit** your job yet.", "아직 회사 그만두지 않는 게 좋을 것 같아."],
        ["What **should** I **get** Mina for her birthday?", "미나 생일 선물로 뭘 사면 좋을까?"]
      ]
    },
    {
      h: "원래 그럴 것이다",
      body: "일정이나 상식으로 볼 때 '~할 거다 / ~여야 정상이다'라는 기대예요.",
      ex: [
        ["The delivery **should arrive** by 6. It says so in the app.", "배송은 6시까지 올 거야. 앱에 그렇게 나와."],
        ["This **shouldn't take** long. Give me five minutes.", "이거 오래 안 걸릴 거야. 5분만 줘."],
        ["Prices are higher than they **should be**.", "가격이 원래 그래야 할 것보다 높아."]
      ]
    },
    {
      h: "should have done: 했어야 했는데",
      body: "과거에 하지 않은 일에 대한 후회나 비판이에요.",
      ex: [
        ["I **should have saved** my work. Now it's all gone!", "작업을 저장했어야 했는데. 다 날아갔어!"],
        ["You **shouldn't have eaten** so much. No wonder you feel sick.", "그렇게 많이 먹지 말았어야지. 속이 안 좋은 게 당연해."]
      ],
      vs: [["I should leave earlier yesterday.", "I should have left earlier yesterday."]]
    }
  ],
  traps: [
    "I think you shouldn't보다 I don't think you should가 자연스러워요.",
    "should have 뒤에는 항상 과거분사: should have gone (✗ should have go)."
  ],
  next: [34, 35],
  exercises: [
    {
      id: "33.1",
      instr: "should / shouldn't + 동사로 조언하세요.",
      items: [
        { n: 1, ex: true, q: "You've had a headache for days. You ___ (see) a doctor.", a: ["should see"] },
        { n: 2, q: "It's late. You ___ (drink) coffee now. You won't sleep.", a: ["shouldn't drink / should not drink"] },
        { n: 3, q: "That movie is great. You ___ (watch) it.", a: ["should watch"] },
        { n: 4, q: "I don't think you ___ (send) that email. You're too angry right now.", a: ["should send"] },
        { n: 5, q: "'I can't decide which phone to buy.' '___ (I / ask) the salesperson?'", a: ["Should I ask"] },
        { n: 6, q: "The bus left at 8. It ___ (be) here by now.", a: ["should be"] }
      ]
    },
    {
      id: "33.2",
      instr: "should / shouldn't have + p.p.로 후회를 말하세요.",
      items: [
        { n: 1, ex: true, q: "I missed the train. I ___ (leave) home earlier.", a: ["should have left / should've left"] },
        { n: 2, q: "I feel sick. I ___ (eat) so much cake.", a: ["shouldn't have eaten / should not have eaten"] },
        { n: 3, q: "My laptop crashed and I lost everything. I ___ (back up) my files.", a: ["should have backed up / should've backed up"] },
        { n: 4, q: "Mina is upset. You ___ (say) that to her.", a: ["shouldn't have said / should not have said"] },
        { n: 5, q: "The concert was amazing. You ___ (come)!", a: ["should have come / should've come"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "You look exhausted. You ___ go to bed early.", o: ["should", "should have", "shouldn't"], a: 0, why: "지금의 조언은 should + 원형이에요." },
    { t: "mc", q: "I failed the test. I ___ studied harder.", o: ["should", "should have", "must"], a: 1, why: "과거의 후회는 should have p.p.예요." },
    { t: "mc", q: "I ___ you should buy that car. It's too expensive.", o: ["think", "don't think", "think not"], a: 1, why: "부정 의견은 I don't think ~ should가 자연스러워요." },
    { t: "order", ko: "하루 쉬는 게 좋겠어.", w: ["You", "should", "take", "a", "day", "off."] },
    { t: "order", ko: "작업을 저장했어야 했는데.", w: ["I", "should", "have", "saved", "my", "work."] },
    { t: "order", ko: "생일 선물로 뭘 사면 좋을까?", w: ["What", "should", "I", "get", "her", "for", "her", "birthday?"] },
    { t: "spot", s: "You should to see a doctor.", bad: [2], fix: "You should see a doctor.", why: "조동사 뒤에는 to 없이 원형이에요." },
    { t: "spot", s: "I should have tell you the truth.", bad: [3], fix: "I should have told you the truth.", why: "should have 뒤에는 과거분사예요." },
    { t: "write", ko: "그 말은 하지 말았어야 했어.", a: ["I shouldn't have said that / I should not have said that / You shouldn't have said that / You should not have said that"] },
    { t: "write", ko: "오래 안 걸릴 거야.", a: ["It shouldn't take long / It should not take long / It won't take long / This shouldn't take long"] },
    { t: "write", ko: "그 사람한테 전화해야 할까?", a: ["Should I call him / Should I call her / Should I phone him / Should I phone her"] }
  ]
};
