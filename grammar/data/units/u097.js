window.UNITS = window.UNITS || {};
window.UNITS[97] = {
  num: 97,
  hook: "명사 뒤 -ing는 '~하고 있는', -ed는 '~된'. who is / which was를 줄인 거예요",
  timeline: { title: "관계사절 줄이기", rows: [
    { label: "능동", boxes: ["the girl", "(who is)", "wearing a hat"], hi: [2] },
    { label: "수동", boxes: ["a car", "(which was)", "made in Korea"], hi: [2] },
    { label: "있다", boxes: ["There's a man", "waiting", "outside"], hi: [1] }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["명사 + -ing", "~하고 있는 (능동)", "the man sitting next to me"],
      ["명사 + p.p.", "~된, ~당한 (수동)", "the window broken by the kids"],
      ["There is / are + 명사 + -ing / p.p.", "~하는 / ~된 것이 있다", "There's a bus leaving at 8."],
      ["left", "남은", "Is there any cake left?"]
    ],
    note: "-ing는 '지금 하는 중'만이 아니라 늘 하는 일에도 써요: a road connecting two cities",
    modes: {
      "긍정": ["The woman **talking** to Jun is my aunt.", "I bought a car **made** in Germany.", "There's someone **knocking**."],
      "부정": ["Most of the people **invited** didn't come.", "Nobody **living** here likes the noise.", "There's no milk **left**."],
      "의문": ["Who's the guy **standing** by the door?", "Is this the room **reserved** for us?", "Is there any pizza **left**?"]
    }
  },
  points: [
    {
      h: "명사 + -ing: ~하고 있는",
      body: "그 명사가 스스로 하는 동작이에요. who / which + be를 뺀 모양이에요.",
      ex: [
        ["Who's the man **sitting** next to Mina?", "미나 옆에 앉아 있는 남자 누구야?"],
        ["The train **arriving** at platform 2 is for Busan.", "2번 승강장에 들어오는 열차는 부산행이에요."],
        ["I live in a building **overlooking** the river.", "강이 내려다보이는 건물에 살아."]
      ]
    },
    {
      h: "명사 + p.p.: ~된",
      body: "그 명사가 당한 일이에요.",
      ex: [
        ["The cake **made** by my mom was delicious.", "엄마가 만든 케이크 맛있었어."],
        ["Most of the people **invited** to the party came.", "파티에 초대받은 사람 대부분이 왔어."],
        ["Is there any coffee **left**?", "커피 남은 거 있어?"]
      ],
      vs: [["the photos taking in Jeju", "the photos taken in Jeju"]]
    }
  ],
  traps: [
    "the man who stole the car (✗ the man stealing the car — 한 번의 과거 행동은 줄이지 않아요)",
    "Unit 98: interesting / interested"
  ],
  next: [68, 98],
  exercises: [
    {
      id: "97.1",
      instr: "괄호의 동사를 -ing 또는 p.p.로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "The girl ___ (play) the piano is my niece.", a: ["playing"] },
        { n: 2, q: "Most of the goods ___ (sell) in this store are imported.", a: ["sold"] },
        { n: 3, q: "There's a man ___ (wait) for you outside.", a: ["waiting"] },
        { n: 4, q: "I found a wallet ___ (lose) by a tourist.", a: ["lost"] },
        { n: 5, q: "Is there any food ___ (leave)? I'm starving.", a: ["left"] },
        { n: 6, q: "People ___ (live) near the airport complain about the noise.", a: ["living"] },
        { n: 7, q: "The money ___ (steal) from the bank was never found.", a: ["stolen"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "The man ___ next to me was snoring.", o: ["sat", "sitting", "seated by"], a: 1, why: "~하고 있는 능동은 -ing예요." },
    { t: "mc", q: "I love the photos ___ in Jeju.", o: ["taking", "taken", "took"], a: 1, why: "찍힌 사진은 p.p.예요." },
    { t: "mc", q: "Is there any cake ___ ?", o: ["leaving", "left", "leave"], a: 1, why: "남은 = left예요." },
    { t: "order", ko: "미나 옆에 앉아 있는 남자 누구야?", w: ["Who's", "the", "man", "sitting", "next", "to", "Mina?"] },
    { t: "order", ko: "엄마가 만든 케이크 맛있었어.", w: ["The", "cake", "made", "by", "my", "mom", "was", "delicious."] },
    { t: "order", ko: "밖에서 누가 기다리고 있어.", w: ["There's", "someone", "waiting", "outside."] },
    { t: "spot", s: "The language speaking in Brazil is Portuguese.", bad: [2], fix: "The language spoken in Brazil is Portuguese.", why: "언어는 '말해지는' 거라 spoken이에요." },
    { t: "spot", s: "Who's the woman stood at the door?", bad: [3], fix: "Who's the woman standing at the door?", why: "서 있는 사람은 -ing예요." },
    { t: "write", ko: "커피 남은 거 있어?", a: ["Is there any coffee left / Is there coffee left"] },
    { t: "write", ko: "이거 한국에서 만든 차야.", a: ["This is a car made in Korea / It's a car made in Korea / It is a car made in Korea / This car was made in Korea"] },
    { t: "write", ko: "문 옆에 서 있는 남자 누구야?", a: ["Who's the man standing by the door / Who is the man standing by the door / Who's the guy standing by the door / Who is the guy standing by the door / Who's the man standing next to the door"] }
  ]
};
