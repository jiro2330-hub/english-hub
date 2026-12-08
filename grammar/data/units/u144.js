window.UNITS = window.UNITS || {};
window.UNITS[144] = {
  num: 144,
  hook: "grow up, bring up, look up, pick up, catch up — 일상에서 매일 쓰는 up 구동사",
  timeline: { title: "자주 쓰는 up 구동사", rows: [
    { label: "자라다", boxes: ["grow up", "bring up (기르다)"], hi: [0, 1] },
    { label: "찾다", boxes: ["look up", "사전·검색에서"], hi: [0] },
    { label: "데리러", boxes: ["pick up", "사람·물건"], hi: [0] },
    { label: "따라잡다", boxes: ["catch up (with)", "keep up (with)"], hi: [0, 1] }
  ] },
  form: {
    head: ["구동사", "뜻", "예"],
    rows: [
      ["grow up", "자라다", "I grew up in Mokpo."],
      ["bring up", "(아이를) 기르다 / (화제를) 꺼내다", "She was brought up by her grandma."],
      ["look up", "(사전·인터넷에서) 찾아보다", "Look it up online."],
      ["pick up", "데리러 가다 / 줍다 / (언어를) 익히다", "I'll pick you up at 7."],
      ["catch up (with)", "따라잡다 / 밀린 것을 하다·근황 나누다", "Let's catch up soon!"],
      ["keep up (with)", "뒤처지지 않다", "I can't keep up with you."],
      ["hang up", "전화를 끊다", "Don't hang up!"],
      ["take up", "(취미를) 시작하다 / (공간·시간을) 차지하다", "I took up yoga."]
    ],
    note: "pick up a language = 자연스럽게 익히다",
    modes: {
      "긍정": ["I **grew up** in the countryside.", "I'll **pick** you **up** at the station.", "Let's **catch up** over coffee."],
      "부정": ["Don't **hang up** on me!", "I can't **keep up** with all this work.", "Don't **bring up** politics at dinner."],
      "의문": ["Where did you **grow up**?", "Can you **look** it **up**?", "When did you **take up** golf?"]
    }
  },
  points: [
    {
      h: "grow up / bring up",
      body: "스스로 자라는 건 grow up, 누군가가 기르는 건 bring up이에요.",
      ex: [
        ["I **grew up** near the sea.", "나는 바닷가 근처에서 자랐어."],
        ["My grandparents **brought** me **up**.", "조부모님이 날 키우셨어."],
        ["Don't **bring up** that topic again.", "그 얘기 다시 꺼내지 마."]
      ],
      vs: [["I was grown up in Seoul.", "I grew up in Seoul. / I was brought up in Seoul."]]
    },
    {
      h: "look up / pick up",
      body: "찾아보기, 그리고 데리러 가거나 주워 들거나 익히는 거예요.",
      ex: [
        ["If you don't know a word, **look** it **up**.", "모르는 단어는 찾아봐."],
        ["Can you **pick** me **up** from work?", "회사로 데리러 와 줄래?"],
        ["She **picked up** Spanish while living in Mexico.", "그녀는 멕시코에 살면서 스페인어를 익혔어."]
      ]
    },
    {
      h: "catch up / keep up / take up",
      body: "따라잡기, 뒤처지지 않기, 새로 시작하기예요.",
      ex: [
        ["It's been ages! Let's **catch up** this weekend.", "진짜 오랜만이다! 이번 주말에 만나서 근황 얘기하자."],
        ["Slow down. I can't **keep up**.", "천천히 가. 못 따라가겠어."],
        ["I **took up** running last year.", "작년에 달리기를 시작했어."]
      ]
    }
  ],
  traps: [
    "hang up on 사람 = (일방적으로) 전화를 끊어 버리다",
    "Unit 145: away / back"
  ],
  next: [143, 145],
  exercises: [
    {
      id: "144.1",
      instr: "괄호의 구동사를 알맞은 형태로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "Where did you ___ (grow up)?", a: ["grow up"] },
        { n: 2, q: "I don't know this word. I'll ___ (look up / it).", a: ["look it up"] },
        { n: 3, q: "Can you ___ (pick up / me) at the airport tomorrow?", a: ["pick me up"] },
        { n: 4, q: "She was ___ (bring up) by her aunt.", a: ["brought up"] },
        { n: 5, q: "Let's meet for lunch and ___ (catch up).", a: ["catch up"] },
        { n: 6, q: "He walks so fast that I can't ___ (keep up) with him.", a: ["keep up"] },
        { n: 7, q: "I ___ (take up) painting last year. It's relaxing.", a: ["took up"] },
        { n: 8, q: "She got angry and ___ (hang up) the phone.", a: ["hung up"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ in a small town.", o: ["grew up", "brought up", "was grown up"], a: 0, why: "스스로 자란 건 grew up이에요." },
    { t: "mc", q: "If you don't know a word, ___ .", o: ["look up it", "look it up", "look up"], a: 1, why: "대명사는 가운데예요." },
    { t: "mc", q: "I'll ___ you up at the station at 7.", o: ["pick", "take", "bring"], a: 0, why: "데리러 가다 = pick someone up이에요." },
    { t: "order", ko: "조부모님이 날 키우셨어.", w: ["My", "grandparents", "brought", "me", "up."] },
    { t: "order", ko: "회사로 데리러 와 줄래?", w: ["Can", "you", "pick", "me", "up", "from", "work?"] },
    { t: "order", ko: "작년에 달리기를 시작했어.", w: ["I", "took", "up", "running", "last", "year."] },
    { t: "spot", s: "I was grown up in Daegu.", bad: [1, 2], fix: "I grew up in Daegu.", why: "grow up은 수동태로 쓰지 않아요." },
    { t: "spot", s: "Can you pick up me after school?", bad: [3, 4], fix: "Can you pick me up after school?", why: "대명사는 가운데예요." },
    { t: "write", ko: "어디서 자랐어?", a: ["Where did you grow up"] },
    { t: "write", ko: "끊지 마!", a: ["Don't hang up / Do not hang up"] },
    { t: "write", ko: "천천히 가. 못 따라가겠어.", a: ["Slow down. I can't keep up / Slow down, I can't keep up / Slow down. I cannot keep up / Slow down, I can't keep up with you"] }
  ]
};
