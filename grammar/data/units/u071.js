window.UNITS = window.UNITS || {};
window.UNITS[71] = {
  num: 71,
  hook: "직업, 정체, 설명에는 a. 여러 개는 some이나 아무것도 없이",
  timeline: { title: "a / an과 some", rows: [
    { label: "하나", boxes: ["She's", "a", "nurse"], hi: [1] },
    { label: "여럿 (정체)", boxes: ["They're", "nurses"], hi: [1] },
    { label: "몇몇", boxes: ["I met", "some", "nurses"], hi: [1] }
  ] },
  form: {
    head: ["상황", "단수", "복수"],
    rows: [
      ["무엇·누구인지 (정체·직업)", "It's a bird. · She's a doctor.", "They're birds. (some 없음)"],
      ["설명·묘사", "He's a nice guy.", "They're nice people."],
      ["일부 (몇몇)", "-", "I bought some apples."],
      ["일반적인 것 전체", "-", "I love apples. (some 없음)"]
    ],
    note: "직업 앞에 a를 빼먹는 실수가 아주 흔해요: I'm engineer (✗)",
    modes: {
      "긍정": ["My sister is **an** architect.", "I saw **some** beautiful birds.", "**Cats** are independent."],
      "부정": ["He isn't **a** student anymore.", "There weren't **any** taxis.", "I don't like **horror movies**."],
      "의문": ["Is she **a** teacher?", "Do you want **some** grapes?", "Are those **ducks** or **geese**?"]
    }
  },
  points: [
    {
      h: "a / an: 하나, 정체, 직업",
      body: "무엇인지, 누구인지, 어떤 종류인지 말할 때 단수 명사 앞에 a / an을 써요.",
      ex: [
        ["My brother is **an engineer**.", "우리 형은 엔지니어야."],
        ["What a lovely day! It's **a perfect day** for a picnic.", "날씨 좋다! 소풍 가기 딱 좋은 날이야."],
        ["A hammer is **a tool** for hitting nails.", "망치는 못 박는 도구야."]
      ],
      vs: [["I'm student.", "I'm a student."]]
    },
    {
      h: "some: 일부, 얼마간",
      body: "복수 명사나 불가산 명사의 '어느 정도'를 말할 때 써요. 정체를 말할 땐 some을 쓰지 않아요.",
      ex: [
        ["I bought **some** flowers for my mom.", "엄마 드리려고 꽃을 좀 샀어."],
        ["**Some** people are afraid of the dark.", "어떤 사람들은 어둠을 무서워해."],
        ["Those are **roses**. (✗ some roses)", "그건 장미야."]
      ]
    },
    {
      h: "일반적인 것: 복수형만",
      body: "어떤 종류 전체를 말할 땐 a도 some도 없이 복수형만 써요.",
      ex: [
        ["I love **dogs**.", "나는 개를 좋아해."],
        ["**Smartphones** have changed our lives.", "스마트폰은 우리 삶을 바꿨어."]
      ]
    }
  ],
  traps: [
    "a + 자음 소리, an + 모음 소리: a university, an hour",
    "I love the dogs = (특정한) 그 개들을 좋아해 — 의미가 달라져요."
  ],
  next: [72, 69],
  exercises: [
    {
      id: "71.1",
      instr: "a / an / some 중 넣으세요. 아무것도 필요 없으면 - 또는 x를 쓰세요.",
      items: [
        { n: 1, ex: true, q: "My aunt is ___ dentist.", a: ["a"] },
        { n: 2, q: "Jun is ___ honest person.", a: ["an"] },
        { n: 3, q: "I'm going to buy ___ vegetables at the market.", a: ["some"] },
        { n: 4, q: "I really like ___ cats. They're so cute.", a: ["-"] },
        { n: 5, q: "Is that ___ eagle or ___ hawk?", a: ["an", "a"] },
        { n: 6, q: "We need ___ eggs to make this cake.", a: ["some"] },
        { n: 7, q: "She wants to be ___ university professor.", a: ["a"] },
        { n: 8, q: "Bees are ___ insects.", a: ["-"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "My father is ___ .", o: ["engineer", "an engineer", "some engineer"], a: 1, why: "직업에는 a / an이 필요해요." },
    { t: "mc", q: "I'd like ___ water, please.", o: ["a", "some", "an"], a: 1, why: "불가산 명사의 일부는 some이에요." },
    { t: "mc", q: "I'm afraid of ___ .", o: ["spider", "spiders", "some spiders"], a: 1, why: "종류 전체는 복수형만 써요." },
    { t: "order", ko: "우리 형은 엔지니어야.", w: ["My", "brother", "is", "an", "engineer."] },
    { t: "order", ko: "엄마 드리려고 꽃을 좀 샀어.", w: ["I", "bought", "some", "flowers", "for", "my", "mom."] },
    { t: "order", ko: "어떤 사람들은 어둠을 무서워해.", w: ["Some", "people", "are", "afraid", "of", "the", "dark."] },
    { t: "spot", s: "My sister works as nurse in Seoul.", bad: [3, 4], fix: "My sister works as a nurse in Seoul.", why: "as + 직업에도 a가 필요해요." },
    { t: "spot", s: "I waited for a hour.", bad: [3], fix: "I waited for an hour.", why: "hour는 모음 소리로 시작해서 an이에요." },
    { t: "write", ko: "나는 학생이야.", a: ["I'm a student / I am a student"] },
    { t: "write", ko: "나는 개를 좋아해.", a: ["I like dogs / I love dogs"] },
    { t: "write", ko: "그는 좋은 사람이야.", a: ["He's a nice guy / He is a nice guy / He's a good person / He is a good person / He's a nice person / He is a nice person / He's a good guy"] }
  ]
};
