window.UNITS = window.UNITS || {};
window.UNITS[87] = {
  num: 87,
  hook: "many와 few는 셀 수 있는 것, much와 little은 셀 수 없는 것. a가 붙으면 긍정",
  timeline: { title: "양의 눈금", left: "없음", right: "많음", scale: [
    { v: 8, label: "few / little", sub: "거의 없다 (부정)" },
    { v: 36, label: "a few / a little", sub: "조금 있다 (긍정)" },
    { v: 64, label: "some", sub: "얼마간" },
    { v: 92, label: "a lot of", sub: "많다 (many · much)" }
  ] },
  form: {
    head: ["", "셀 수 있는 (복수)", "셀 수 없는"],
    rows: [
      ["많다", "many, a lot of, plenty of", "much, a lot of, plenty of"],
      ["조금 있다", "a few", "a little"],
      ["거의 없다", "few, very few", "little, very little"],
      ["질문", "How many?", "How much?"]
    ],
    note: "긍정문에서 much는 딱딱해요: I have a lot of money (much money보다 자연스러움)",
    modes: {
      "긍정": ["I have **a lot of** friends here.", "I have **a few** questions.", "There's **plenty of** time."],
      "부정": ["I don't have **much** time.", "There aren't **many** people.", "He has **few** friends. (거의 없음)"],
      "의문": ["How **many** people came?", "How **much** sugar do you want?", "Do you have **much** work today?"]
    }
  },
  points: [
    {
      h: "much / many / a lot of",
      body: "much와 many는 주로 부정문·의문문, 긍정문에는 a lot of가 자연스러워요.",
      ex: [
        ["We don't have **much** time.", "시간 별로 없어."],
        ["Were there **many** people at the concert?", "콘서트에 사람 많았어?"],
        ["She has **a lot of** experience.", "그녀는 경험이 많아."],
        ["Don't worry. We have **plenty of** food.", "걱정 마. 음식 충분해."]
      ]
    },
    {
      h: "a few / a little: 조금 있다",
      body: "적지만 있다는 긍정적인 느낌이에요.",
      ex: [
        ["I have **a few** friends in Busan.", "부산에 친구가 몇 명 있어."],
        ["Can I have **a little** milk in my coffee?", "커피에 우유 조금만 넣어 줄래?"]
      ]
    },
    {
      h: "few / little: 거의 없다",
      body: "a를 빼면 '거의 없다'는 부정적인 느낌이 돼요.",
      ex: [
        ["**Few** people know this secret.", "이 비밀을 아는 사람은 거의 없어."],
        ["There's **little** hope now.", "이제 희망이 거의 없어."]
      ],
      vs: [["Hurry! We have a little time. (뜻이 약함)", "Hurry! We have little time."]]
    }
  ],
  traps: [
    "only a few / only a little = 아주 조금밖에",
    "quite a few = 꽤 많이"
  ],
  next: [88, 69],
  exercises: [
    {
      id: "87.1",
      instr: "much 또는 many를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "How ___ money do you need?", a: ["much"] },
        { n: 2, q: "There weren't ___ people on the bus.", a: ["many"] },
        { n: 3, q: "I don't eat ___ meat.", a: ["much"] },
        { n: 4, q: "How ___ countries have you visited?", a: ["many"] },
        { n: 5, q: "We didn't get ___ information.", a: ["much"] }
      ]
    },
    {
      id: "87.2",
      instr: "few / a few / little / a little 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I'm staying here for ___ days. Then I'm going home.", a: ["a few"] },
        { n: 2, q: "Could you speak ___ more slowly?", a: ["a little"] },
        { n: 3, q: "It's a boring town. ___ tourists ever come here.", a: ["Few / Very few"] },
        { n: 4, q: "He's very lazy. He does ___ work.", a: ["little / very little"] },
        { n: 5, q: "I have ___ friends in this city, so I'm not lonely.", a: ["a few"] },
        { n: 6, q: "Add ___ salt. Not too much.", a: ["a little"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "How ___ coffee do you drink a day?", o: ["many", "much", "few"], a: 1, why: "coffee는 불가산이라 much예요." },
    { t: "mc", q: "I have ___ friends here, so I'm happy.", o: ["few", "a few", "a little"], a: 1, why: "조금 있다는 긍정은 a few예요." },
    { t: "mc", q: "There's ___ water left. We need to find some fast.", o: ["a little", "little", "few"], a: 1, why: "거의 없다는 부정적 느낌은 little이에요." },
    { t: "order", ko: "시간 별로 없어.", w: ["We", "don't", "have", "much", "time."] },
    { t: "order", ko: "부산에 친구가 몇 명 있어.", w: ["I", "have", "a", "few", "friends", "in", "Busan."] },
    { t: "order", ko: "이 비밀을 아는 사람은 거의 없어.", w: ["Few", "people", "know", "this", "secret."] },
    { t: "spot", s: "There were too much people at the mall.", bad: [3], fix: "There were too many people at the mall.", why: "people은 복수라 many예요." },
    { t: "spot", s: "Can I have a few milk?", bad: [3, 4], fix: "Can I have a little milk?", why: "milk는 불가산이라 a little이에요." },
    { t: "write", ko: "음식 충분해.", a: ["We have plenty of food / There's plenty of food / There is plenty of food / We have a lot of food / We have enough food / There's enough food"] },
    { t: "write", ko: "질문 몇 개 있어요.", a: ["I have a few questions / I've got a few questions / I have some questions"] },
    { t: "write", ko: "콘서트에 사람 많았어?", a: ["Were there many people at the concert / Were there a lot of people at the concert / Was the concert crowded"] }
  ]
};
