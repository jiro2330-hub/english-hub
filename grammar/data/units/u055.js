window.UNITS = window.UNITS || {};
window.UNITS[55] = {
  num: 55,
  hook: "누군가에게 ~하게 하다. want, ask, tell은 사람 + to, make와 let은 사람 + 원형",
  timeline: { title: "사람을 사이에 넣기", rows: [
    { label: "to 있음", boxes: ["want / ask / tell", "you", "to", "come"], hi: [2] },
    { label: "to 없음", boxes: ["make / let", "you", "come"], hi: [0] },
    { label: "help", boxes: ["help", "you", "(to)", "move"], hi: [2] }
  ] },
  form: {
    head: ["동사", "모양", "예"],
    rows: [
      ["want · would like · expect", "+ 사람 + to 원형", "I want you to be honest."],
      ["ask · tell · advise · remind · warn · allow", "+ 사람 + to 원형", "She reminded me to buy milk."],
      ["make · let", "+ 사람 + 원형 (to 없음)", "My boss made me redo it. · Let me help."],
      ["help", "+ 사람 + (to) 원형", "Can you help me (to) carry this?"]
    ],
    note: "want that ~ 구조는 쓰지 않아요: I want you to come (✗ I want that you come)",
    modes: {
      "긍정": ["I **want you to** meet my parents.", "The teacher **made us rewrite** the essay.", "**Let me** know if you need anything."],
      "부정": ["I **don't want you to** worry.", "My parents **didn't let me** go out.", "Remind me **not to** forget my keys."],
      "의문": ["**Do** you **want me to** come with you?", "What **did** the doctor **advise you to** do?", "Will you **let me** pay?"]
    }
  },
  points: [
    {
      h: "사람 + to 원형",
      body: "원하고, 부탁하고, 시키고, 상기시키는 동사는 '사람 + to + 원형'이에요.",
      ex: [
        ["My mom **wants me to** call her every Sunday.", "엄마는 내가 일요일마다 전화하길 바라셔."],
        ["Can you **remind me to** buy milk?", "나 우유 사라고 좀 알려 줄래?"],
        ["The doctor **advised me to** rest for a week.", "의사가 일주일 쉬라고 했어."]
      ],
      vs: [["I want that you stay.", "I want you to stay."]]
    },
    {
      h: "make · let + 사람 + 원형",
      body: "make는 '억지로 ~하게 하다', let은 '~하게 허락하다'. 둘 다 to가 없어요.",
      ex: [
        ["That movie **made me cry**.", "그 영화 보고 울었어. (그 영화가 날 울게 만들었어)"],
        ["My boss **made me work** late again.", "사장님이 또 야근시켰어."],
        ["**Let me** carry that for you.", "그거 내가 들어 줄게."]
      ],
      vs: [["She let me to use her car.", "She let me use her car."]]
    },
    {
      h: "help는 둘 다 OK",
      body: "help 뒤에는 to가 있어도 없어도 돼요.",
      ex: [
        ["Can you **help me move** this sofa?", "이 소파 옮기는 것 좀 도와줄래?"],
        ["This app **helps you to** sleep better.", "이 앱은 잠을 더 잘 자게 도와줘."]
      ]
    }
  ],
  traps: [
    "수동태가 되면 make에도 to가 붙어요: I was made to wait.",
    "let의 수동은 be allowed to: I wasn't allowed to go."
  ],
  next: [54, 46],
  exercises: [
    {
      id: "55.1",
      instr: "괄호의 단어로 '사람 + to 원형' 또는 '사람 + 원형'을 완성하세요.",
      items: [
        { n: 1, ex: true, q: "I want ___ (you / meet) my sister.", a: ["you to meet"] },
        { n: 2, q: "Mina asked ___ (me / help) her with her CV.", a: ["me to help"] },
        { n: 3, q: "The teacher made ___ (us / write) the essay again.", a: ["us write"] },
        { n: 4, q: "My parents never let ___ (me / stay) out late.", a: ["me stay"] },
        { n: 5, q: "Can you remind ___ (me / call) the dentist?", a: ["me to call"] },
        { n: 6, q: "The doctor told ___ (Jun / not / drink) alcohol.", a: ["Jun not to drink"] },
        { n: 7, q: "Could you help ___ (me / carry) these boxes?", a: ["me carry / me to carry"] },
        { n: 8, q: "Sad movies always make ___ (me / cry).", a: ["me cry"] }
      ]
    },
    {
      id: "55.2",
      instr: "들은 말을 '동사 + 사람 + to'로 바꾸세요.",
      items: [
        { n: 1, ex: true, q: "Mina to Jun: \"Please be on time.\"\nMina asked Jun ___ on time.", a: ["to be"] },
        { n: 2, q: "Doctor to me: \"You should exercise more.\"\nThe doctor advised me ___ more.", a: ["to exercise"] },
        { n: 3, q: "Jun to me: \"Don't forget your passport!\"\nJun reminded me ___ my passport.", a: ["not to forget"] },
        { n: 4, q: "Mom to me: \"I'd like you to visit more often.\"\nMom wants me ___ more often.", a: ["to visit"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I want ___ honest with me.", o: ["that you are", "you to be", "you be"], a: 1, why: "want + 사람 + to 원형이에요." },
    { t: "mc", q: "My boss made me ___ the report again.", o: ["to write", "write", "writing"], a: 1, why: "make + 사람 + 원형이에요." },
    { t: "mc", q: "She didn't let us ___ photos.", o: ["take", "to take", "taking"], a: 0, why: "let + 사람 + 원형이에요." },
    { t: "order", ko: "나 우유 사라고 좀 알려 줄래?", w: ["Can", "you", "remind", "me", "to", "buy", "milk?"] },
    { t: "order", ko: "그거 내가 들어 줄게.", w: ["Let", "me", "carry", "that", "for", "you."] },
    { t: "order", ko: "그 영화 보고 울었어.", w: ["That", "movie", "made", "me", "cry."] },
    { t: "spot", s: "I want that you come to my party.", bad: [2, 3], fix: "I want you to come to my party.", why: "want 뒤에 that절은 안 써요." },
    { t: "spot", s: "Let me to explain.", bad: [2], fix: "Let me explain.", why: "let + 사람 + 원형이에요." },
    { t: "write", ko: "같이 가 줄까?", a: ["Do you want me to come with you / Do you want me to go with you / Would you like me to come with you / Would you like me to go with you / Should I come with you / Shall I come with you"] },
    { t: "write", ko: "필요한 거 있으면 알려 줘.", a: ["Let me know if you need anything / Let me know if you need something / If you need anything, let me know"] },
    { t: "write", ko: "사장님이 또 야근시켰어.", a: ["My boss made me work late again / My boss made me stay late again"] }
  ]
};
