window.UNITS = window.UNITS || {};
window.UNITS[231] = {
  num: 231,
  hook: "명사를 꾸미면 형용사, 동사·형용사를 꾸미면 부사. -ing/-ed, so/such, enough/too까지",
  timeline: { title: "형용사·부사 체크리스트", rows: [
    { label: "자리", boxes: ["a careful driver", "drive carefully"], hi: [0, 1] },
    { label: "감정", boxes: ["boring (주는 쪽)", "bored (느끼는 쪽)"], hi: [0, 1] },
    { label: "강조", boxes: ["so + 형용사", "such + (a) + 명사"], hi: [0, 1] },
    { label: "정도", boxes: ["형용사 + enough", "too + 형용사"], hi: [0, 1] }
  ] },
  form: {
    head: ["주제", "규칙", "예"],
    rows: [
      ["형용사 vs 부사", "명사·be·look 뒤 → 형용사 / 동사 꾸밈 → 부사", "She looks happy. She smiled happily."],
      ["good / well", "well이 부사 (건강할 땐 형용사)", "You did well."],
      ["hard / hardly", "hardly = 거의 ~않다", "I hardly know him."],
      ["-ing / -ed", "원인 / 느끼는 사람", "The movie was boring. I was bored."],
      ["so / such", "so + 형용사, such + a + 명사", "so cold / such a cold day"],
      ["enough / too", "형용사 뒤 enough, 명사 앞 enough", "old enough / enough money / too hot"]
    ],
    note: "형용사 순서: 의견 → 크기 → 나이 → 색 → 재료 (a lovely little old wooden box)",
    modes: {
      "긍정": ["She sings **beautifully**.", "It was **such a** lovely day.", "I'm **old enough** to decide."],
      "부정": ["I was**n't interested** in the talk.", "It's **not warm enough** to swim.", "He **hardly** ever calls."],
      "의문": ["Did you sleep **well**?", "Why are you so **quiet**?", "Is it **too** expensive?"]
    }
  },
  points: [
    {
      h: "한 문단에 전부",
      body: "후기·리뷰를 쓸 때 이 규칙들이 한꺼번에 나와요.",
      ex: [
        ["The hotel was **amazing**. The staff were **extremely friendly** and the room was **so clean**.", "호텔 정말 좋았어. 직원들은 엄청 친절하고 방은 정말 깨끗했어."],
        ["It was **such a relaxing** stay. I was **too tired** to go out, so I **hardly** left the room!", "정말 편히 쉬었어. 너무 피곤해서 나갈 수가 없어서 방에서 거의 안 나왔어!"]
      ]
    }
  ],
  traps: ["Unit 98~104", "look + 형용사 (look tiredly ✗)"],
  next: [98, 99, 100, 101, 102, 103],
  exercises: [
    {
      id: "R31.1",
      instr: "Jun의 식당 리뷰예요. 괄호 안에서 맞는 것을 골라 쓰세요.",
      items: [
        { n: 1, ex: true, q: "The restaurant was ___ (real / really) good.", a: ["really"] },
        { n: 2, q: "The waiter spoke English ___ (perfect / perfectly).", a: ["perfectly"] },
        { n: 3, q: "The steak looked ___ (delicious / deliciously).", a: ["delicious"] },
        { n: 4, q: "I was ___ (amazing / amazed) by the dessert.", a: ["amazed"] },
        { n: 5, q: "It was ___ (so / such) a nice evening.", a: ["such"] },
        { n: 6, q: "The only problem: the portions weren't big ___ (enough / too).", a: ["enough"] },
        { n: 7, q: "I ___ (hard / hardly) had any room for coffee, though!", a: ["hardly"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "You look ___ today.", o: ["tiredly", "tired", "tiring"], a: 1, why: "look 뒤에는 형용사예요." },
    { t: "mc", q: "The lecture was so ___ that I fell asleep.", o: ["bored", "boring", "bore"], a: 1, why: "강의가 지루함을 주는 쪽이라 -ing예요." },
    { t: "mc", q: "He isn't ___ to drive.", o: ["enough old", "old enough", "too old"], a: 1, why: "형용사 + enough예요." },
    { t: "order", ko: "직원들이 엄청 친절했어.", w: ["The", "staff", "were", "extremely", "friendly."] },
    { t: "order", ko: "정말 편히 쉰 하루였어.", w: ["It", "was", "such", "a", "relaxing", "day."] },
    { t: "spot", s: "She speaks English very good.", bad: [4], fix: "She speaks English very well.", why: "동사를 꾸미니 well이에요." },
    { t: "spot", s: "It was so a beautiful day.", bad: [2, 3], fix: "It was such a beautiful day.", why: "a + 명사 앞에는 such예요." },
    { t: "write", ko: "그 영화 지루했어.", a: ["The movie was boring / That movie was boring / The film was boring / That film was boring"] },
    { t: "write", ko: "너무 피곤해서 나갈 수가 없어.", a: ["I'm too tired to go out / I am too tired to go out"] }
  ]
};
