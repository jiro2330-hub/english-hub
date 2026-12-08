window.UNITS = window.UNITS || {};
window.UNITS[216] = {
  num: 216,
  hook: "조언은 should, 경고는 had better, 부탁은 Could you…?, 권유는 Would you like…?",
  timeline: { title: "말의 목적에 맞는 조동사", rows: [
    { label: "조언", boxes: ["should / ought to"], hi: [0] },
    { label: "경고", boxes: ["had better (안 하면 곤란)"], hi: [0] },
    { label: "부탁", boxes: ["Can / Could / Would you …?"], hi: [0] },
    { label: "허락", boxes: ["Can / Could / May I …?"], hi: [0] },
    { label: "권유", boxes: ["Would you like …?"], hi: [0] }
  ] },
  form: {
    head: ["표현", "느낌", "예"],
    rows: [
      ["should / ought to", "~하는 게 좋겠다 (조언)", "You should get some rest."],
      ["had better ('d better)", "~하는 게 좋을 거야 (안 하면 문제)", "You'd better hurry or you'll miss it."],
      ["It's time + 과거형", "이제 ~할 때다", "It's time we went home."],
      ["should have done", "~했어야 했는데 (후회)", "I should have listened to you."],
      ["Could you … ? / Would you mind -ing?", "공손한 부탁", "Would you mind closing the door?"],
      ["Would you like … ? / I'd like …", "권유 / 원함", "Would you like some tea?"]
    ],
    note: "had better 뒤는 원형, 부정은 had better not",
    modes: {
      "긍정": ["You **should** try the local food.", "We**'d better** leave now.", "I **should have** booked earlier."],
      "부정": ["You **shouldn't** eat so late.", "You**'d better not** be late again.", "I **shouldn't have** said that."],
      "의문": ["**Should** I tell her?", "**Could** you help me with this?", "**Would** you **like** to join us?"]
    }
  },
  points: [
    {
      h: "should vs had better",
      body: "should는 일반 조언, had better는 지금 이 상황에서 안 하면 곤란하다는 경고예요.",
      ex: [
        ["You **should** read this book. It's great.", "이 책 읽어 봐. 좋아."],
        ["You**'d better** take an umbrella. It's going to pour.", "우산 챙기는 게 좋을 거야. 쏟아질 것 같아."]
      ],
      vs: [["You had better to go.", "You had better go."]]
    },
    {
      h: "should have done: 후회",
      body: "과거에 했어야 했는데 안 한 일, 하지 말았어야 했는데 한 일이에요.",
      ex: [
        ["I'm so tired. I **should have** gone to bed earlier.", "너무 피곤해. 더 일찍 잤어야 했는데."],
        ["You **shouldn't have** told him. Now everyone knows.", "그에게 말하지 말았어야지. 이제 다 알잖아."]
      ]
    }
  ],
  traps: ["Would you mind + -ing (Unit 53)", "Unit 33~37"],
  next: [33, 34, 35, 36, 37],
  exercises: [
    {
      id: "R16.1",
      instr: "상황에 맞게 should, had better, should have, Could you, Would you like 중 하나를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "\"I've got a terrible toothache.\" \"You ___ see a dentist.\"", a: ["should / ought to / 'd better / had better"] },
        { n: 2, q: "The last train leaves in ten minutes. We ___ run!", a: ["'d better / had better / should"] },
        { n: 3, q: "I failed the test. I ___ studied harder.", a: ["should have / ought to have"] },
        { n: 4, q: "___ pass me the salt, please?", a: ["Could you / Can you / Would you"] },
        { n: 5, q: "___ something to drink?", a: ["Would you like"] },
        { n: 6, q: "It's after midnight. It's time we ___ (go) home.", a: ["went"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "It's going to rain. You ___ take an umbrella.", o: ["had better", "had better to", "would better"], a: 0, why: "경고는 had better + 원형이에요." },
    { t: "mc", q: "I'm so full. I ___ eaten that last piece.", o: ["shouldn't", "shouldn't have", "mustn't have"], a: 1, why: "과거 후회는 shouldn't have p.p.예요." },
    { t: "mc", q: "___ you mind opening the window?", o: ["Would", "Should", "Will"], a: 0, why: "Would you mind -ing? 공손한 부탁이에요." },
    { t: "order", ko: "더 일찍 잤어야 했는데.", w: ["I", "should", "have", "gone", "to", "bed", "earlier."] },
    { t: "order", ko: "이제 집에 갈 시간이야.", w: ["It's", "time", "we", "went", "home."] },
    { t: "spot", s: "You'd better to hurry up.", bad: [2], fix: "You'd better hurry up.", why: "had better 뒤에는 원형이에요." },
    { t: "spot", s: "It's time we go to bed.", bad: [3], fix: "It's time we went to bed.", why: "It's time + 주어 + 과거형이에요." },
    { t: "write", ko: "그에게 말하지 말았어야지.", a: ["You shouldn't have told him / You should not have told him"] },
    { t: "write", ko: "같이 갈래요?", a: ["Would you like to join us / Would you like to come with us / Do you want to come with us / Would you like to come"] }
  ]
};
