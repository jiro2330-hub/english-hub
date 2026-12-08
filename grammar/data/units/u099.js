window.UNITS = window.UNITS || {};
window.UNITS[99] = {
  num: 99,
  hook: "형용사가 여러 개면 의견 → 사실 순서. look, feel, sound 뒤에는 부사가 아니라 형용사",
  timeline: { title: "형용사 순서", rows: [
    { label: "순서", boxes: ["의견", "크기", "나이", "색", "재료"], hi: [0] },
    { label: "예", boxes: ["a lovely", "big", "old", "red", "wooden", "box"], hi: [0] },
    { label: "감각동사", boxes: ["You", "look", "tired"], hi: [2] }
  ] },
  form: {
    head: ["모양", "예"],
    rows: [
      ["의견 형용사 → 사실 형용사", "a beautiful old house, a nice new car"],
      ["사실 형용사 순서: 크기 → 모양 → 나이 → 색 → 출신 → 재료", "a small round wooden table"],
      ["be / look / feel / sound / taste / smell / seem + 형용사", "You look great. That sounds fun."],
      ["get / become + 형용사", "It's getting cold."]
    ],
    note: "같은 종류의 색 형용사는 and로: a black and white photo",
    modes: {
      "긍정": ["She has **beautiful long** hair.", "This soup **tastes good**.", "You **look tired**."],
      "부정": ["It doesn't **sound right**.", "I don't **feel well**.", "That **doesn't smell good**."],
      "의문": ["Do I **look OK**?", "Does that **sound interesting**?", "Why do you **seem so happy**?"]
    }
  },
  points: [
    {
      h: "형용사 순서: 의견 먼저",
      body: "nice, lovely, beautiful 같은 의견이 먼저, 그다음 크기·나이·색·재료 순서예요.",
      ex: [
        ["We stayed in a **lovely little** hotel.", "아담하고 예쁜 호텔에 묵었어."],
        ["I bought a **big black leather** bag.", "커다란 검정 가죽 가방을 샀어."],
        ["She lives in a **beautiful old** house.", "그녀는 아름다운 옛날 집에 살아."]
      ],
      vs: [["an old beautiful house", "a beautiful old house"]]
    },
    {
      h: "감각동사 + 형용사",
      body: "look, feel, sound, taste, smell, seem 뒤는 주어의 상태라서 형용사예요.",
      ex: [
        ["You **look** really **happy** today.", "오늘 정말 행복해 보여."],
        ["This bread **smells amazing**.", "이 빵 냄새 끝내준다."],
        ["Your plan **sounds good** to me.", "네 계획 좋은 것 같아."]
      ],
      vs: [["The food tastes deliciously.", "The food tastes delicious."]]
    }
  ],
  traps: [
    "look + 부사는 '보다'라는 동작: She looked at me angrily.",
    "the first two days (✗ the two first days)"
  ],
  next: [100, 98],
  exercises: [
    {
      id: "99.1",
      instr: "형용사를 올바른 순서로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "a ___ table (wooden / small)", a: ["small wooden"] },
        { n: 2, q: "a ___ car (red / new / nice)", a: ["nice new red"] },
        { n: 3, q: "a ___ house (old / beautiful)", a: ["beautiful old"] },
        { n: 4, q: "a ___ sweater (wool / gray / warm)", a: ["warm gray wool / warm grey wool"] },
        { n: 5, q: "an ___ painting (Italian / old / interesting)", a: ["interesting old Italian"] }
      ]
    },
    {
      id: "99.2",
      instr: "감각동사 + 형용사로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "You didn't sleep, right? You ___ (look / tired).", a: ["look tired"] },
        { n: 2, q: "This coffee ___ (taste / strong).", a: ["tastes strong"] },
        { n: 3, q: "Your idea ___ (sound / interesting).", a: ["sounds interesting"] },
        { n: 4, q: "I ___ (feel / sick). I think I'll go home.", a: ["feel sick"] },
        { n: 5, q: "The kitchen ___ (smell / wonderful).", a: ["smells wonderful"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "She bought a ___ dress.", o: ["red beautiful", "beautiful red", "red and beautiful"], a: 1, why: "의견(beautiful) → 색(red) 순서예요." },
    { t: "mc", q: "This soup tastes ___ .", o: ["well", "good", "goodly"], a: 1, why: "taste 뒤에는 형용사예요." },
    { t: "mc", q: "You look ___ today.", o: ["happily", "happy", "happiness"], a: 1, why: "look(~해 보이다) 뒤에는 형용사예요." },
    { t: "order", ko: "아담하고 예쁜 호텔에 묵었어.", w: ["We", "stayed", "in", "a", "lovely", "little", "hotel."] },
    { t: "order", ko: "이 빵 냄새 끝내준다.", w: ["This", "bread", "smells", "amazing."] },
    { t: "order", ko: "네 계획 좋은 것 같아.", w: ["Your", "plan", "sounds", "good", "to", "me."] },
    { t: "spot", s: "She has a wooden old big table.", bad: [3, 4, 5], fix: "She has a big old wooden table.", why: "크기 → 나이 → 재료 순서예요." },
    { t: "spot", s: "The music sounds beautifully.", bad: [3], fix: "The music sounds beautiful.", why: "sound 뒤에는 형용사예요." },
    { t: "write", ko: "오늘 피곤해 보여.", a: ["You look tired today"] },
    { t: "write", ko: "점점 추워지고 있어.", a: ["It's getting cold / It is getting cold / It's getting colder / It is getting colder"] },
    { t: "write", ko: "그거 재밌겠다.", a: ["That sounds fun / That sounds interesting / That sounds like fun / It sounds fun / That sounds great"] }
  ]
};
