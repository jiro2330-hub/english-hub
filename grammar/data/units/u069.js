window.UNITS = window.UNITS || {};
window.UNITS[69] = {
  num: 69,
  hook: "셀 수 있으면 a와 복수형, 셀 수 없으면 둘 다 안 돼요. 영어 명사의 첫 갈림길이에요",
  timeline: { title: "셀 수 있나?", rows: [
    { label: "가산", boxes: ["a car", "two cars", "many cars"], hi: [0, 1] },
    { label: "불가산", boxes: ["water", "some water", "much water"], hi: [0] },
    { label: "✗", boxes: ["a water", "two waters", "an advice"] }
  ] },
  form: {
    head: ["", "셀 수 있는 명사", "셀 수 없는 명사"],
    rows: [
      ["단수", "a / an + 명사: a job", "그냥 쓰기: work"],
      ["복수", "-s: jobs", "복수 없음"],
      ["some / any", "some jobs", "some work"],
      ["많이", "many jobs", "much work"],
      ["몇 개", "a few jobs", "a little work"]
    ],
    note: "셀 수 없는 명사: water, rice, money, music, advice, information, news, furniture, luggage, traffic, weather, work",
    modes: {
      "긍정": ["I need **a** new **chair**.", "I need some **advice**.", "There's a lot of **traffic** today."],
      "부정": ["I don't have **much money**.", "There aren't **many people** here.", "We didn't get **any information**."],
      "의문": ["How **many cups** of coffee do you drink?", "How **much luggage** do you have?", "Is there **any news**?"]
    }
  },
  points: [
    {
      h: "셀 수 있는 명사",
      body: "하나, 둘 셀 수 있어요. 단수면 반드시 a / an / the / my 같은 걸 붙여요.",
      ex: [
        ["I'm looking for **a job**.", "일자리를 찾고 있어."],
        ["Do you have **an umbrella**?", "우산 있어?"],
        ["**Dogs** are loyal animals.", "개는 충직한 동물이야."]
      ],
      vs: [["I'm looking for job.", "I'm looking for a job."]]
    },
    {
      h: "셀 수 없는 명사",
      body: "덩어리, 물질, 추상적인 개념이에요. a도 -s도 붙지 않아요.",
      ex: [
        ["Can I give you some **advice**?", "조언 하나 해 줘도 될까?"],
        ["I need more **information**.", "정보가 더 필요해."],
        ["The **news** is good.", "좋은 소식이야. (news는 단수 취급)"]
      ],
      vs: [["She gave me an advice.", "She gave me some advice. / She gave me a piece of advice."]]
    },
    {
      h: "셀 때는 단위를 붙여요",
      body: "a piece of, a glass of, a cup of, a bottle of, a slice of 같은 단위로 셀 수 있게 만들어요.",
      ex: [
        ["Can I have **a glass of water**?", "물 한 잔 주실래요?"],
        ["That's **a useful piece of information**.", "그거 유용한 정보네."]
      ]
    }
  ],
  traps: [
    "한국어로 셀 수 있어 보여도 영어에선 불가산: 가구(furniture), 짐(luggage), 숙제(homework)",
    "work(일)는 불가산, job(일자리)은 가산이에요."
  ],
  next: [70, 71],
  exercises: [
    {
      id: "69.1",
      instr: "a / an / some 중 알맞은 것을 넣으세요. 아무것도 필요 없으면 - 또는 x를 쓰세요.",
      items: [
        { n: 1, ex: true, q: "I'm looking for ___ apartment near the station.", a: ["an"] },
        { n: 2, q: "We need to buy ___ new sofa.", a: ["a"] },
        { n: 3, q: "Can you give me ___ advice?", a: ["some"] },
        { n: 4, q: "I listen to ___ music when I work.", a: ["-"] },
        { n: 5, q: "She has ___ interesting job.", a: ["an"] },
        { n: 6, q: "There was ___ heavy traffic this morning.", a: ["-"] }
      ]
    },
    {
      id: "69.2",
      instr: "틀린 곳을 고쳐 문장 전체를 쓰세요. 맞으면 OK.",
      items: [
        { n: 1, ex: true, q: "I need an information. → ___", a: ["I need some information / I need information"] },
        { n: 2, q: "The news are bad. → ___", a: ["The news is bad"] },
        { n: 3, q: "We bought some new furnitures. → ___", a: ["We bought some new furniture"] },
        { n: 4, q: "How many luggage do you have? → ___", a: ["How much luggage do you have"] },
        { n: 5, q: "I have a lot of homework. → ___", a: ["OK"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "She gave me some good ___ .", o: ["advices", "advice", "an advice"], a: 1, why: "advice는 셀 수 없어요." },
    { t: "mc", q: "How ___ money do you need?", o: ["many", "much", "a lot"], a: 1, why: "money는 불가산이라 much예요." },
    { t: "mc", q: "I'm looking for ___ .", o: ["job", "a job", "jobs a"], a: 1, why: "job은 가산 명사라 단수면 a가 필요해요." },
    { t: "order", ko: "물 한 잔 주실래요?", w: ["Can", "I", "have", "a", "glass", "of", "water?"] },
    { t: "order", ko: "정보가 더 필요해.", w: ["I", "need", "more", "information."] },
    { t: "order", ko: "짐이 몇 개 있으세요?", w: ["How", "much", "luggage", "do", "you", "have?"] },
    { t: "spot", s: "Can you give me an advice?", bad: [4], fix: "Can you give me some advice?", why: "advice는 불가산이라 a / an이 붙지 않아요." },
    { t: "spot", s: "The weather are lovely today.", bad: [2], fix: "The weather is lovely today.", why: "weather는 불가산이라 단수 동사예요." },
    { t: "write", ko: "오늘 차가 많이 막혀.", a: ["There's a lot of traffic today / There is a lot of traffic today / There's heavy traffic today / The traffic is bad today / The traffic is heavy today"] },
    { t: "write", ko: "조언 하나 해 줘도 될까?", a: ["Can I give you some advice / Can I give you a piece of advice / Could I give you some advice / May I give you some advice"] },
    { t: "write", ko: "새 가구를 좀 샀어.", a: ["I bought some new furniture / We bought some new furniture / I bought new furniture"] }
  ]
};
