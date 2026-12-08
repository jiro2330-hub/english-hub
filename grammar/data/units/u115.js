window.UNITS = window.UNITS || {};
window.UNITS[115] = {
  num: 115,
  hook: "unless는 '~하지 않으면', as long as / provided는 '~하기만 하면'. 조건을 세우는 말이에요",
  timeline: { title: "조건을 거는 말", rows: [
    { label: "unless", boxes: ["unless", "=", "if … not"], hi: [0] },
    { label: "조건만 맞으면", boxes: ["as long as / so long as", "provided / providing (that)"], hi: [0, 1] },
    { label: "시제", boxes: ["unless / as long as", "+", "현재형 (will ✗)"], hi: [2] }
  ] },
  form: {
    head: ["말", "뜻", "예"],
    rows: [
      ["unless", "~하지 않으면 (= if … not)", "I'll go unless it rains."],
      ["as long as / so long as", "~하기만 하면, ~하는 한", "You can stay as long as you're quiet."],
      ["provided / providing (that)", "~라는 조건으로 (격식)", "I'll help provided that you pay me."]
    ],
    note: "미래 뜻이어도 이 말들 뒤에는 현재형: unless it rains (will rain ✗)",
    modes: {
      "긍정": ["You can borrow it **as long as** you return it.", "I'll come **provided** I finish work.", "**Unless** you hurry, you'll miss it."],
      "부정": ["Don't call me **unless** it's urgent.", "I won't go **unless** you come too.", "It won't work **unless** you plug it in."],
      "의문": ["Can I go out **as long as** I'm back by 10?", "Will you come **provided** it's free?", "Why not, **unless** you're busy?"]
    }
  },
  points: [
    {
      h: "unless = if … not",
      body: "'~하지 않는다면'이에요. unless 뒤에 not을 또 쓰지 않아요.",
      ex: [
        ["**Unless** you leave now, you'll be late.", "지금 안 나가면 늦을 거야. (= If you don't leave now)"],
        ["Don't text me **unless** it's important.", "중요한 거 아니면 문자하지 마."]
      ],
      vs: [["Unless you don't hurry, you'll miss the bus.", "Unless you hurry, you'll miss the bus."]]
    },
    {
      h: "as long as / provided: ~하기만 하면",
      body: "그 조건만 지켜지면 된다는 뜻이에요.",
      ex: [
        ["You can use my car **as long as** you drive carefully.", "조심해서 운전하기만 하면 내 차 써도 돼."],
        ["We'll start at 10, **provided** everyone is here.", "다들 와 있으면 10시에 시작할게요."]
      ]
    },
    {
      h: "뒤에는 현재형",
      body: "if처럼 미래 일이어도 현재형으로 써요.",
      ex: [
        ["I'll lend you the money **as long as** you **pay** me back next week.", "다음 주에 갚기만 하면 돈 빌려줄게."]
      ],
      vs: [["unless it will rain", "unless it rains"]]
    }
  ],
  traps: [
    "as long as는 '~하는 동안 내내'의 뜻도 있어요: as long as I live",
    "Unit 25: when / if 뒤 현재형과 같은 규칙"
  ],
  next: [114, 38],
  exercises: [
    {
      id: "115.1",
      instr: "unless를 써서 같은 뜻으로 바꾸세요. 빈칸 부분만 쓰세요.",
      items: [
        { n: 1, ex: true, q: "If you don't hurry, you'll be late.\n___ , you'll be late.", a: ["Unless you hurry"] },
        { n: 2, q: "I won't go if you don't come with me.\nI won't go ___ .", a: ["unless you come with me"] },
        { n: 3, q: "If it doesn't rain, we'll have a picnic.\nWe'll have a picnic ___ .", a: ["unless it rains"] },
        { n: 4, q: "Don't call me if it isn't urgent.\nDon't call me ___ .", a: ["unless it's urgent / unless it is urgent"] }
      ]
    },
    {
      id: "115.2",
      instr: "unless 또는 as long as를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "You can watch TV ___ you finish your homework first.", a: ["as long as / so long as / provided / providing"] },
        { n: 2, q: "I'll be there at 8 ___ the train is late.", a: ["unless"] },
        { n: 3, q: "The plant will grow ___ you water it regularly.", a: ["as long as / so long as / provided / providing"] },
        { n: 4, q: "We can't go in ___ we have tickets.", a: ["unless"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I'll go ___ it rains.", o: ["unless", "as long as", "in case"], a: 0, why: "비가 오지 않으면 간다 → unless예요." },
    { t: "mc", q: "You can stay ___ you're quiet.", o: ["unless", "as long as", "despite"], a: 1, why: "조용히 하기만 하면 → as long as예요." },
    { t: "mc", q: "Unless you ___ now, you'll be late.", o: ["leave", "don't leave", "will leave"], a: 0, why: "unless 뒤엔 not 없이, 현재형이에요." },
    { t: "order", ko: "중요한 거 아니면 문자하지 마.", w: ["Don't", "text", "me", "unless", "it's", "important."] },
    { t: "order", ko: "조심해서 운전하기만 하면 내 차 써도 돼.", w: ["You", "can", "use", "my", "car", "as", "long", "as", "you", "drive", "carefully."] },
    { t: "order", ko: "지금 안 나가면 늦을 거야.", w: ["Unless", "you", "leave", "now,", "you'll", "be", "late."] },
    { t: "spot", s: "Unless you don't study, you won't pass.", bad: [2], fix: "Unless you study, you won't pass.", why: "unless에 이미 not의 뜻이 있어요." },
    { t: "spot", s: "You can go out as long as you will be home by ten.", bad: [8], fix: "You can go out as long as you are home by ten.", why: "as long as 뒤에는 현재형이에요." },
    { t: "write", ko: "급한 일 아니면 전화하지 마.", a: ["Don't call me unless it's urgent / Do not call me unless it is urgent / Don't call me unless it is urgent / Don't call unless it's urgent"] },
    { t: "write", ko: "돌려주기만 하면 빌려 가도 돼.", a: ["You can borrow it as long as you return it / You can borrow it as long as you give it back / You can borrow it provided you return it / You can borrow it so long as you give it back"] },
    { t: "write", ko: "너도 같이 안 가면 나도 안 가.", a: ["I won't go unless you come too / I won't go unless you go too / I will not go unless you come too / I won't go unless you come with me"] }
  ]
};
