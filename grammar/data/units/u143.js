window.UNITS = window.UNITS || {};
window.UNITS[143] = {
  num: 143,
  hook: "up은 '완전히, 끝까지'라는 뜻도 있어요. eat up, use up, clean up, give up",
  timeline: { title: "up = 완전히 / 다가감", rows: [
    { label: "다 끝냄", boxes: ["eat up / use up / drink up", "남김없이"], hi: [0] },
    { label: "정리", boxes: ["clean up / tidy up", "깨끗이"], hi: [0] },
    { label: "그만둠", boxes: ["give up", "포기"], hi: [0] },
    { label: "나타남", boxes: ["show up / turn up / come up", "나타나다"], hi: [0] }
  ] },
  form: {
    head: ["구동사", "뜻", "예"],
    rows: [
      ["eat up / drink up / use up", "다 먹다 / 다 마시다 / 다 써 버리다", "We've used up all the paper."],
      ["clean up / tidy up", "깨끗이 치우다", "Clean up your room."],
      ["give up (-ing)", "포기하다, 끊다", "I gave up coffee."],
      ["show up / turn up", "나타나다", "He didn't show up."],
      ["come up (with)", "(일이) 생기다 / (아이디어를) 내놓다", "Something came up. She came up with a plan."],
      ["end up (-ing)", "결국 ~하게 되다", "We ended up staying home."],
      ["make up", "지어내다 / 화해하다", "He made up an excuse."],
      ["set up", "세우다, 설치하다", "She set up her own company."]
    ],
    note: "end up + -ing / 장소: We ended up in a small bar.",
    modes: {
      "긍정": ["**Eat up** your vegetables.", "We **ended up** taking a taxi.", "She **came up with** a great idea."],
      "부정": ["Don't **give up**.", "He never **showed up**.", "I didn't **make** it **up**. It's true!"],
      "의문": ["Who's going to **clean up**?", "Did anyone **turn up**?", "How did you **end up** here?"]
    }
  },
  points: [
    {
      h: "완전히: eat up, use up, clean up",
      body: "끝까지 다 해서 남는 게 없는 거예요.",
      ex: [
        ["Someone has **used up** all the hot water!", "누가 뜨거운 물을 다 써 버렸어!"],
        ["Let's **clean up** before Mom gets home.", "엄마 오시기 전에 치우자."]
      ]
    },
    {
      h: "give up / end up",
      body: "포기하는 것, 그리고 계획과 달리 결국 그렇게 되는 것이에요.",
      ex: [
        ["Never **give up** on your dreams.", "꿈을 절대 포기하지 마."],
        ["We wanted to go out, but we **ended up** watching TV.", "나가려 했는데 결국 TV만 봤어."]
      ],
      vs: [["We ended up to stay home.", "We ended up staying home."]]
    },
    {
      h: "나타남·생김: show up, come up",
      body: "사람이 나타나거나 일·생각이 생겨나는 거예요.",
      ex: [
        ["Only five people **showed up** to the meeting.", "회의에 다섯 명밖에 안 왔어."],
        ["Sorry, something **came up**. I can't come.", "미안, 일이 생겼어. 못 가."],
        ["Who **came up with** this idea?", "이 아이디어 누가 낸 거야?"]
      ]
    }
  ],
  traps: [
    "make up with 사람 = 화해하다",
    "Unit 144: up 구동사 2 (grow up, bring up, look up …)"
  ],
  next: [142, 144],
  exercises: [
    {
      id: "143.1",
      instr: "괄호의 구동사를 알맞은 형태로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "Don't ___ (give up). You're almost there!", a: ["give up"] },
        { n: 2, q: "We waited for an hour, but Jun never ___ (show up).", a: ["showed up / turned up"] },
        { n: 3, q: "We planned to walk, but we ___ (end up) taking a taxi.", a: ["ended up"] },
        { n: 4, q: "Who ___ (come up with) this brilliant idea?", a: ["came up with"] },
        { n: 5, q: "Please ___ (clean up) the kitchen after you cook.", a: ["clean up"] },
        { n: 6, q: "Sorry, I can't make it. Something ___ (come up).", a: ["has come up / came up"] },
        { n: 7, q: "He didn't want to go, so he ___ (make up) an excuse.", a: ["made up"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "We ended up ___ pizza.", o: ["order", "ordering", "to order"], a: 1, why: "end up + -ing예요." },
    { t: "mc", q: "He didn't ___ to the party.", o: ["show up", "give up", "use up"], a: 0, why: "나타나다 = show up이에요." },
    { t: "mc", q: "She ___ a great solution.", o: ["came up with", "came up", "ended up"], a: 0, why: "아이디어를 내놓다 = come up with예요." },
    { t: "order", ko: "엄마 오시기 전에 치우자.", w: ["Let's", "clean", "up", "before", "Mom", "gets", "home."] },
    { t: "order", ko: "미안, 일이 생겼어.", w: ["Sorry,", "something", "came", "up."] },
    { t: "order", ko: "꿈을 절대 포기하지 마.", w: ["Never", "give", "up", "on", "your", "dreams."] },
    { t: "spot", s: "We ended up to eat at home.", bad: [3, 4], fix: "We ended up eating at home.", why: "end up + -ing예요." },
    { t: "spot", s: "Who came up this plan?", bad: [1, 2], fix: "Who came up with this plan?", why: "아이디어를 내놓다 = come up with예요." },
    { t: "write", ko: "누가 뜨거운 물을 다 써 버렸어!", a: ["Someone has used up all the hot water / Someone used up all the hot water / Somebody has used up all the hot water / Somebody used up all the hot water"] },
    { t: "write", ko: "그는 결국 안 나타났어.", a: ["He never showed up / He didn't show up / He never turned up / He didn't turn up / He did not show up"] },
    { t: "write", ko: "포기하지 마.", a: ["Don't give up / Do not give up / Never give up"] }
  ]
};
