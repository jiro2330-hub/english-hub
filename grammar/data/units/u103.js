window.UNITS = window.UNITS || {};
window.UNITS[103] = {
  num: 103,
  hook: "enough는 형용사 뒤, 명사 앞. too는 '지나쳐서 문제'라는 부정적인 뜻이에요",
  timeline: { title: "충분 vs 지나침", left: "모자람", right: "넘침", scale: [
    { v: 15, label: "not big enough", sub: "모자라다" },
    { v: 50, label: "big enough", sub: "딱 충분하다" },
    { v: 88, label: "too big", sub: "지나치다 (문제)" }
  ] },
  form: {
    head: ["모양", "예"],
    rows: [
      ["형용사 / 부사 + enough", "old enough, fast enough"],
      ["enough + 명사", "enough money, enough time"],
      ["too + 형용사 / 부사", "too hot, too quickly"],
      ["too much / too many + 명사", "too much sugar, too many people"],
      ["+ for 사람 + to 동사", "It's too hard for me to understand."]
    ],
    note: "too는 부정적: It's very big (좋을 수도) vs It's too big (문제 있음)",
    modes: {
      "긍정": ["You're **old enough** to decide.", "We have **enough** chairs.", "It's **too** expensive."],
      "부정": ["It's **not warm enough** to swim.", "I don't have **enough** time.", "Don't eat **too much**."],
      "의문": ["Is it **big enough**?", "Do we have **enough** food?", "Am I talking **too** fast?"]
    }
  },
  points: [
    {
      h: "enough: 위치가 핵심",
      body: "형용사·부사 뒤, 명사 앞이에요.",
      ex: [
        ["Is the room **big enough** for four people?", "그 방 네 명 쓰기에 충분히 커?"],
        ["I didn't study **hard enough**.", "충분히 열심히 공부 안 했어."],
        ["We don't have **enough time**.", "시간이 충분하지 않아."]
      ],
      vs: [["He's not enough old to drive.", "He's not old enough to drive."]]
    },
    {
      h: "too: 지나쳐서 문제",
      body: "기준보다 넘쳐서 안 된다는 뜻이에요. 셀 수 있으면 too many, 없으면 too much.",
      ex: [
        ["This coffee is **too** hot to drink.", "이 커피 너무 뜨거워서 못 마시겠어."],
        ["There are **too many** cars in the city.", "도시에 차가 너무 많아."],
        ["I ate **too much**. I feel sick.", "너무 많이 먹었어. 속이 안 좋아."]
      ]
    },
    {
      h: "for 사람 + to 동사",
      body: "누구에게 그런지, 무엇을 하기에 그런지 붙여요. 문장 끝에 it을 다시 쓰지 않아요.",
      ex: [
        ["This box is **too heavy for me to carry**.", "이 상자는 너무 무거워서 내가 못 들어."],
        ["The bag is **small enough to take** on the plane.", "가방이 기내에 들고 탈 만큼 작아."]
      ],
      vs: [["The tea is too hot to drink it.", "The tea is too hot to drink."]]
    }
  ],
  traps: [
    "too much + 불가산, too many + 복수",
    "enough of + the / my: I've had enough of this noise."
  ],
  next: [102, 104],
  exercises: [
    {
      id: "103.1",
      instr: "enough를 알맞은 자리에 넣어 빈칸을 채우세요.",
      items: [
        { n: 1, ex: true, q: "Is it ___ (warm) to go swimming?", a: ["warm enough"] },
        { n: 2, q: "We don't have ___ (chairs) for everyone.", a: ["enough chairs"] },
        { n: 3, q: "You're not ___ (old) to watch this movie.", a: ["old enough"] },
        { n: 4, q: "I couldn't run ___ (fast) to catch the bus.", a: ["fast enough"] },
        { n: 5, q: "Do you have ___ (money) for a taxi?", a: ["enough money"] }
      ]
    },
    {
      id: "103.2",
      instr: "too / too much / too many 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "There's ___ salt in this soup.", a: ["too much"] },
        { n: 2, q: "This jacket is ___ small for me.", a: ["too"] },
        { n: 3, q: "There were ___ people at the concert.", a: ["too many"] },
        { n: 4, q: "You work ___ . You need a break.", a: ["too much / too hard"] },
        { n: 5, q: "I'm ___ tired to cook tonight.", a: ["too"] },
        { n: 6, q: "I've got ___ things to do today.", a: ["too many"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "He's not ___ to drive.", o: ["enough old", "old enough", "too old"], a: 1, why: "형용사 + enough 순서예요." },
    { t: "mc", q: "There are ___ cars on the road.", o: ["too much", "too many", "enough much"], a: 1, why: "cars는 복수라 too many예요." },
    { t: "mc", q: "This box is too heavy for me to ___ .", o: ["carry it", "carry", "carrying"], a: 1, why: "문장 끝에 it을 다시 쓰지 않아요." },
    { t: "order", ko: "시간이 충분하지 않아.", w: ["We", "don't", "have", "enough", "time."] },
    { t: "order", ko: "이 커피 너무 뜨거워서 못 마시겠어.", w: ["This", "coffee", "is", "too", "hot", "to", "drink."] },
    { t: "order", ko: "그 방 네 명 쓰기에 충분히 커?", w: ["Is", "the", "room", "big", "enough", "for", "four", "people?"] },
    { t: "spot", s: "I don't have money enough.", bad: [3, 4], fix: "I don't have enough money.", why: "enough는 명사 앞이에요." },
    { t: "spot", s: "There is too many sugar in my coffee.", bad: [2, 3], fix: "There is too much sugar in my coffee.", why: "sugar는 불가산이라 too much예요." },
    { t: "write", ko: "너무 많이 먹었어.", a: ["I ate too much / I've eaten too much / I have eaten too much"] },
    { t: "write", ko: "오늘 밤은 너무 피곤해서 요리 못 하겠어.", a: ["I'm too tired to cook tonight / I am too tired to cook tonight"] },
    { t: "write", ko: "음식 충분히 있어?", a: ["Do we have enough food / Is there enough food / Have we got enough food / Do you have enough food"] }
  ]
};
