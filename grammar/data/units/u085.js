window.UNITS = window.UNITS || {};
window.UNITS[85] = {
  num: 85,
  hook: "긍정은 some, 부정·의문은 any가 기본. 하지만 권유·부탁 의문문엔 some",
  timeline: { title: "some / any", rows: [
    { label: "긍정", boxes: ["I have", "some", "money"], hi: [1] },
    { label: "부정", boxes: ["I don't have", "any", "money"], hi: [1] },
    { label: "권유", boxes: ["Would you like", "some", "tea?"], hi: [1] },
    { label: "아무거나", boxes: ["Take", "any", "seat"], hi: [1] }
  ] },
  form: {
    head: ["상황", "some", "any"],
    rows: [
      ["긍정문", "I bought some bread.", "any = 아무거나: You can call me any time."],
      ["부정문", "-", "I didn't buy any bread."],
      ["의문문", "권유·부탁·yes 기대: Can I have some water?", "일반 질문: Did you buy any bread?"],
      ["if 절", "-", "If you need any help, call me."],
      ["-one / -thing / -where", "someone, something, somewhere", "anyone, anything, anywhere"]
    ],
    note: "hardly / never / without 뒤에도 any: without any problems",
    modes: {
      "긍정": ["I need **some** advice.", "**Someone** called you.", "Sit **anywhere** you like."],
      "부정": ["I don't have **any** plans.", "I didn't see **anyone**.", "He left without saying **anything**."],
      "의문": ["Do you have **any** questions?", "Would you like **some** cake?", "Is there **anything** I can do?"]
    }
  },
  points: [
    {
      h: "기본: 긍정 some, 부정·의문 any",
      body: "얼마간 있다는 긍정엔 some, 전혀 없다·있는지 모른다면 any예요.",
      ex: [
        ["I've got **some** good news.", "좋은 소식이 있어."],
        ["There aren't **any** seats left.", "남은 자리가 하나도 없어."],
        ["Do you have **any** brothers or sisters?", "형제자매 있어?"]
      ]
    },
    {
      h: "의문문인데 some",
      body: "권하거나 부탁할 때, 답이 yes일 거라 예상할 때는 의문문이어도 some이에요.",
      ex: [
        ["Would you like **some** coffee?", "커피 좀 드릴까요?"],
        ["Can I borrow **some** money?", "돈 좀 빌릴 수 있을까?"]
      ],
      vs: [["Would you like any tea? (권할 때)", "Would you like some tea?"]]
    },
    {
      h: "긍정문인데 any: 아무거나",
      body: "'무엇이든, 누구든, 어디든 상관없이'의 뜻이면 긍정문에도 any예요.",
      ex: [
        ["You can come **any time**.", "언제든 와도 돼."],
        ["**Anyone** can learn to cook.", "누구나 요리를 배울 수 있어."]
      ]
    }
  ],
  traps: [
    "something / anything에도 같은 규칙: Is there something wrong? (뭔가 문제 있다고 예상)",
    "some + 단수 = 어떤 (잘 모르는): Some guy called you."
  ],
  next: [86, 84],
  exercises: [
    {
      id: "85.1",
      instr: "some 또는 any를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I'm going to buy ___ fruit.", a: ["some"] },
        { n: 2, q: "Do you have ___ plans for the weekend?", a: ["any"] },
        { n: 3, q: "Would you like ___ water?", a: ["some"] },
        { n: 4, q: "We didn't get ___ help from them.", a: ["any"] },
        { n: 5, q: "You can take ___ bus. They all go downtown.", a: ["any"] },
        { n: 6, q: "If you have ___ questions, just ask.", a: ["any"] },
        { n: 7, q: "Can I have ___ more rice, please?", a: ["some"] }
      ]
    },
    {
      id: "85.2",
      instr: "some- 또는 any- + one / thing / where로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I can't find my keys ___ .", a: ["anywhere"] },
        { n: 2, q: "There's ___ at the door.", a: ["someone / somebody"] },
        { n: 3, q: "Did you say ___ ?", a: ["anything / something"] },
        { n: 4, q: "I'm hungry. I want ___ to eat.", a: ["something"] },
        { n: 5, q: "He left without telling ___ .", a: ["anyone / anybody"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Would you like ___ cookies?", o: ["any", "some", "no"], a: 1, why: "권할 땐 의문문이어도 some이에요." },
    { t: "mc", q: "I didn't buy ___ bread.", o: ["some", "any", "no"], a: 1, why: "부정문은 any예요." },
    { t: "mc", q: "You can sit ___ . It's free seating.", o: ["somewhere", "anywhere", "nowhere"], a: 1, why: "'아무 데나'는 anywhere예요." },
    { t: "order", ko: "남은 자리가 하나도 없어.", w: ["There", "aren't", "any", "seats", "left."] },
    { t: "order", ko: "커피 좀 드릴까요?", w: ["Would", "you", "like", "some", "coffee?"] },
    { t: "order", ko: "언제든 와도 돼.", w: ["You", "can", "come", "any", "time."] },
    { t: "spot", s: "I don't have some money with me.", bad: [3], fix: "I don't have any money with me.", why: "부정문은 any예요." },
    { t: "spot", s: "Can I get you any coffee? I just made some.", bad: [4], fix: "Can I get you some coffee? I just made some.", why: "권할 땐 some이에요." },
    { t: "write", ko: "질문 있어요?", a: ["Do you have any questions / Are there any questions / Have you got any questions / Any questions"] },
    { t: "write", ko: "뭐 먹을 거 있어?", a: ["Is there anything to eat / Do you have anything to eat / Have you got anything to eat / Is there something to eat"] },
    { t: "write", ko: "누군가 너한테 전화했어.", a: ["Someone called you / Somebody called you / Someone phoned you / Somebody phoned you"] }
  ]
};
