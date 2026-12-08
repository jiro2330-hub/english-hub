window.UNITS = window.UNITS || {};
window.UNITS[91] = {
  num: 91,
  hook: "each는 하나씩 따로 보고, every는 전체를 한꺼번에 봐요",
  timeline: { title: "each vs every", rows: [
    { label: "each", boxes: ["●", "●", "●", "하나씩 따로"], hi: [3] },
    { label: "every", boxes: ["●●●", "빠짐없이 전부"], hi: [1] },
    { label: "둘이면", boxes: ["each", "(every ✗)"], hi: [0] }
  ] },
  form: {
    head: ["", "each", "every"],
    rows: [
      ["관점", "하나하나 개별로", "전체 (예외 없이)"],
      ["둘일 때", "가능: each hand", "불가: every hand (✗)"],
      ["혼자 쓰기", "each / each of them", "every one (띄어 씀)"],
      ["문장 뒤", "They each got a gift.", "-"],
      ["빈도", "-", "every day, every three hours, every other day"]
    ],
    note: "each / every + 단수 명사 + 단수 동사",
    modes: {
      "긍정": ["**Each** student has a locker.", "I see her **every** day.", "The tickets cost $10 **each**."],
      "부정": ["**Not every** answer was correct.", "I didn't read **every** page.", "**Not every** store opens on Sunday."],
      "의문": ["How much is **each** one?", "Do you go there **every** week?", "Did **each of** you get a copy?"]
    }
  },
  points: [
    {
      h: "each: 하나하나 따로",
      body: "개별로 하나씩 생각할 때예요. 둘일 때도 쓸 수 있어요.",
      ex: [
        ["**Each** apartment has its own entrance.", "각 집마다 출입구가 따로 있어."],
        ["She had a bag in **each** hand.", "그녀는 양손에 가방을 하나씩 들고 있었어."],
        ["The children **each** got a balloon.", "아이들이 각자 풍선을 하나씩 받았어."]
      ],
      vs: [["He had a ring on every hand.", "He had a ring on each hand."]]
    },
    {
      h: "every: 빠짐없이 전부",
      body: "all과 비슷하게 전체를 봐요. 빈도를 말할 때도 every예요.",
      ex: [
        ["**Every** seat in the theater was full.", "극장 자리가 전부 찼어."],
        ["Take this medicine **every** six hours.", "이 약은 6시간마다 드세요."],
        ["We meet **every other** week.", "우리는 격주로 만나."]
      ]
    },
    {
      h: "each of / every one of",
      body: "of + 복수 앞에는 each of 또는 every one of예요.",
      ex: [
        ["**Each of** the rooms is different.", "방이 각각 다 달라."],
        ["I've read **every one of** her books.", "그녀 책은 한 권도 빠짐없이 다 읽었어."]
      ],
      vs: [["Every of them came.", "Every one of them came. / Each of them came."]]
    }
  ],
  traps: [
    "everyone(모든 사람) vs every one(하나하나 모두)",
    "each other = 서로 (Unit 82)"
  ],
  next: [90, 92],
  exercises: [
    {
      id: "91.1",
      instr: "each 또는 every를 넣으세요. 둘 다 되면 하나만 쓰세요.",
      items: [
        { n: 1, ex: true, q: "There's a soap dispenser on ___ side of the sink.", a: ["each"] },
        { n: 2, q: "I've been to Jeju ___ summer since I was a kid.", a: ["every"] },
        { n: 3, q: "___ of the players shook hands with the coach.", a: ["Each"] },
        { n: 4, q: "The buses run ___ 15 minutes.", a: ["every"] },
        { n: 5, q: "These pens are $2 ___ .", a: ["each"] },
        { n: 6, q: "___ house on the street looks the same.", a: ["Every / Each"] },
        { n: 7, q: "I water the plants ___ other day.", a: ["every"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "She was holding a cup in ___ hand.", o: ["every", "each", "all"], a: 1, why: "둘일 때는 each만 가능해요." },
    { t: "mc", q: "The train leaves ___ 20 minutes.", o: ["each", "every", "all"], a: 1, why: "빈도는 every예요." },
    { t: "mc", q: "___ of the rooms has a TV.", o: ["Every", "Each", "All"], a: 1, why: "of 앞에서 단수 동사 has와 맞는 건 each예요." },
    { t: "order", ko: "아이들이 각자 풍선을 하나씩 받았어.", w: ["The", "children", "each", "got", "a", "balloon."] },
    { t: "order", ko: "이 약은 6시간마다 드세요.", w: ["Take", "this", "medicine", "every", "six", "hours."] },
    { t: "order", ko: "우리는 격주로 만나.", w: ["We", "meet", "every", "other", "week."] },
    { t: "spot", s: "Every of the students got a certificate.", bad: [0], fix: "Each of the students got a certificate.", why: "every of (✗) → each of / every one of예요." },
    { t: "spot", s: "Each players have a number on their shirt.", bad: [1, 2], fix: "Each player has a number on their shirt.", why: "each + 단수 명사 + 단수 동사예요." },
    { t: "write", ko: "그 표는 한 장에 만 원이야.", a: ["The tickets are 10,000 won each / The tickets cost 10,000 won each / The tickets are ten thousand won each / Each ticket is 10,000 won / Each ticket costs 10,000 won"] },
    { t: "write", ko: "방이 각각 다 달라.", a: ["Each of the rooms is different / Each room is different / Every room is different / The rooms are all different"] },
    { t: "write", ko: "버스는 15분마다 와.", a: ["The bus comes every 15 minutes / The bus comes every fifteen minutes / The buses come every 15 minutes / The buses come every fifteen minutes / The buses run every 15 minutes"] }
  ]
};
