window.UNITS = window.UNITS || {};
window.UNITS[66] = {
  num: 66,
  hook: "afraid to do는 '무서워서 안 한다', afraid of doing은 '그 일이 일어날까 봐 걱정'",
  timeline: { title: "afraid / sorry / interested", rows: [
    { label: "일부러 안 함", boxes: ["afraid", "to", "jump"], hi: [1] },
    { label: "일어날까 걱정", boxes: ["afraid", "of", "falling"], hi: [1] },
    { label: "하고 싶어", boxes: ["interested", "in", "learning"], hi: [1] },
    { label: "알고 싶어", boxes: ["interested", "to", "hear"], hi: [1] }
  ] },
  form: {
    head: ["형용사", "+ to (의도한 행동)", "+ 전치사 -ing"],
    rows: [
      ["afraid", "무서워서 ~하지 못하다", "afraid of -ing: (사고처럼) ~할까 봐 겁나다"],
      ["interested", "interested to hear / know: 들어 보고 싶다", "interested in -ing: ~하는 데 관심 있다"],
      ["sorry", "sorry to hear / say: 지금 ~하게 되어 유감", "sorry for -ing: 과거에 한 일을 사과"]
    ],
    note: "sorry for -ing 대신 I'm sorry I + 과거형도 자주 써요",
    modes: {
      "긍정": ["I'm **afraid of losing** my phone.", "I'm **interested in learning** Japanese.", "I'm **sorry to hear** that."],
      "부정": ["She was **afraid to tell** her parents.", "I'm **not interested in watching** sports.", "I'm **sorry for not calling** you."],
      "의문": ["Are you **afraid of flying**?", "Would you be **interested to know** the result?", "Why are you **afraid to ask**?"]
    }
  },
  points: [
    {
      h: "afraid to vs afraid of -ing",
      body: "afraid to는 일부러 하는 행동을 겁나서 못 하는 것, afraid of -ing는 원치 않는 일이 일어날까 봐 걱정하는 거예요.",
      ex: [
        ["I was **afraid to say** anything in the meeting.", "회의에서 겁나서 아무 말도 못 했어."],
        ["Hold the rail. I'm **afraid of slipping** on the ice.", "난간 잡아. 얼음에 미끄러질까 봐 무서워."]
      ]
    },
    {
      h: "interested in -ing vs interested to",
      body: "in -ing는 관심 있는 활동, to hear / know / see는 '알게 되면 좋겠다'예요.",
      ex: [
        ["Are you **interested in joining** our study group?", "우리 스터디 들어올 생각 있어?"],
        ["I'd be **interested to hear** your opinion.", "네 의견 들어 보고 싶어."]
      ]
    },
    {
      h: "sorry to vs sorry for -ing",
      body: "sorry to는 지금 상황에 대한 유감, sorry for -ing는 이미 한 일에 대한 사과예요.",
      ex: [
        ["**Sorry to bother** you, but can I ask a question?", "방해해서 미안한데 질문 하나 해도 될까?"],
        ["**Sorry for being** late. / Sorry I'm late.", "늦어서 미안해."]
      ],
      vs: [["I'm sorry for hear that.", "I'm sorry to hear that."]]
    }
  ],
  traps: [
    "I'm afraid (that) ~ = 유감스럽지만: I'm afraid I can't come.",
    "certain / sure to (확실히 ~할 것) vs sure of -ing (본인이 확신)"
  ],
  next: [60, 65],
  exercises: [
    {
      id: "66.1",
      instr: "to + 원형 또는 전치사 + -ing로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "The path was icy, so I was afraid ___ (fall).", a: ["of falling"] },
        { n: 2, q: "He was afraid ___ (ask) his boss for a raise.", a: ["to ask"] },
        { n: 3, q: "I'm interested ___ (start) my own business.", a: ["in starting"] },
        { n: 4, q: "I'd be interested ___ (know) what he said.", a: ["to know"] },
        { n: 5, q: "I'm sorry ___ (hear) about your grandfather.", a: ["to hear"] },
        { n: 6, q: "I'm sorry ___ (shout) at you yesterday.", a: ["for shouting"] },
        { n: 7, q: "Don't be afraid ___ (make) mistakes.", a: ["to make / of making"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I'm sorry ___ that.", o: ["for hearing", "to hear", "hear"], a: 1, why: "지금 들은 소식에 대한 유감은 sorry to hear예요." },
    { t: "mc", q: "She's afraid ___ her job.", o: ["to lose", "of losing", "losing"], a: 1, why: "원치 않는 일이 일어날까 걱정은 afraid of -ing예요." },
    { t: "mc", q: "Are you interested ___ for this job?", o: ["to apply", "in applying", "applying"], a: 1, why: "관심 있는 활동은 interested in -ing예요." },
    { t: "order", ko: "방해해서 미안한데 질문 하나 해도 될까?", w: ["Sorry", "to", "bother", "you,", "but", "can", "I", "ask", "a", "question?"] },
    { t: "order", ko: "얼음에 미끄러질까 봐 무서워.", w: ["I'm", "afraid", "of", "slipping", "on", "the", "ice."] },
    { t: "order", ko: "네 의견 들어 보고 싶어.", w: ["I'd", "be", "interested", "to", "hear", "your", "opinion."] },
    { t: "spot", s: "I'm sorry for hear about your dog.", bad: [2, 3], fix: "I'm sorry to hear about your dog.", why: "소식에 대한 유감은 sorry to hear예요." },
    { t: "spot", s: "He's interested to learn photography as a hobby.", bad: [2, 3], fix: "He's interested in learning photography as a hobby.", why: "관심 있는 활동은 interested in -ing예요." },
    { t: "write", ko: "늦어서 미안해.", a: ["Sorry for being late / I'm sorry for being late / I am sorry for being late / Sorry I'm late / I'm sorry I'm late"] },
    { t: "write", ko: "실수하는 걸 두려워하지 마.", a: ["Don't be afraid to make mistakes / Don't be afraid of making mistakes / Do not be afraid to make mistakes / Do not be afraid of making mistakes"] },
    { t: "write", ko: "나 일본어 배우는 데 관심 있어.", a: ["I'm interested in learning Japanese / I am interested in learning Japanese"] }
  ]
};
