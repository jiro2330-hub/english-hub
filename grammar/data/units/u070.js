window.UNITS = window.UNITS || {};
window.UNITS[70] = {
  num: 70,
  hook: "같은 단어도 '하나의 것'이면 가산, '물질·전체'면 불가산이에요",
  timeline: { title: "뜻에 따라 달라지는 명사", rows: [
    { label: "a hair", boxes: ["a hair", "머리카락 한 올"], hi: [0] },
    { label: "hair", boxes: ["hair", "머리 전체"], hi: [0] },
    { label: "a paper", boxes: ["a paper", "신문 한 부"], hi: [0] },
    { label: "paper", boxes: ["paper", "종이 (재료)"], hi: [0] }
  ] },
  form: {
    head: ["단어", "가산 (하나의 것)", "불가산 (물질·전체)"],
    rows: [
      ["hair", "a hair: 털 한 올", "hair: 머리카락 전체"],
      ["paper", "a paper: 신문, 논문", "paper: 종이"],
      ["room", "a room: 방", "room: 공간, 자리"],
      ["time", "a time: 한 번, 경험", "time: 시간"],
      ["experience", "an experience: (한 번의) 경험", "experience: 경력, 노하우"],
      ["coffee", "a coffee: 커피 한 잔", "coffee: 커피 (음료 전체)"]
    ],
    note: "a coffee, two teas처럼 음료는 주문할 땐 셀 수 있어요",
    modes: {
      "긍정": ["There's **a hair** in my soup!", "She has long **hair**.", "I had **a great time**."],
      "부정": ["I don't have **time**.", "There isn't **room** for a piano.", "He doesn't have much **experience**."],
      "의문": ["Can I have **two coffees**, please?", "Did you buy **a paper** this morning?", "Is there **room** for one more?"]
    }
  },
  points: [
    {
      h: "같은 단어, 다른 뜻",
      body: "구체적인 하나면 가산, 재료나 개념 전체면 불가산이에요.",
      ex: [
        ["I need some **paper** to write on.", "쓸 종이가 필요해."],
        ["I bought **a paper** at the station.", "역에서 신문 한 부 샀어."],
        ["We had **a great time** in Jeju.", "제주에서 정말 즐거웠어."],
        ["Hurry up! We don't have much **time**.", "서둘러! 시간 별로 없어."]
      ]
    },
    {
      h: "experience",
      body: "한 번 겪은 일은 an experience, 쌓인 경력은 experience예요.",
      ex: [
        ["Skydiving was **an amazing experience**.", "스카이다이빙은 굉장한 경험이었어."],
        ["Do you have **experience** in marketing?", "마케팅 경력 있으세요?"]
      ],
      vs: [["She has a lot of experiences in sales.", "She has a lot of experience in sales."]]
    },
    {
      h: "늘 불가산인 단어들",
      body: "bread, luggage, furniture, information, news, progress, scenery, behavior는 언제나 셀 수 없어요.",
      ex: [
        ["You've made great **progress**.", "정말 많이 늘었어."],
        ["I'd like **a loaf of bread**.", "빵 한 덩이 주세요."]
      ]
    }
  ],
  traps: [
    "travel(여행 일반)은 불가산, a trip / a journey는 가산이에요.",
    "work(일), job(일자리) — a work (✗)"
  ],
  next: [69, 71],
  exercises: [
    {
      id: "70.1",
      instr: "a / an을 넣으세요. 필요 없으면 - 또는 x를 쓰세요.",
      items: [
        { n: 1, ex: true, q: "There's ___ hair in my coffee!", a: ["a"] },
        { n: 2, q: "Mina has beautiful long ___ hair.", a: ["-"] },
        { n: 3, q: "I'd like ___ coffee and a muffin, please.", a: ["a"] },
        { n: 4, q: "Is there ___ room in the car for my bag?", a: ["-"] },
        { n: 5, q: "We had ___ wonderful time at the party.", a: ["a"] },
        { n: 6, q: "Do you have ___ experience with kids?", a: ["-"] },
        { n: 7, q: "Meeting the president was ___ unforgettable experience.", a: ["an"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I need some ___ to print this.", o: ["papers", "paper", "a paper"], a: 1, why: "재료로서의 종이는 불가산이에요." },
    { t: "mc", q: "She has ten years of ___ in teaching.", o: ["experiences", "experience", "an experience"], a: 1, why: "경력은 불가산 experience예요." },
    { t: "mc", q: "We had ___ great time.", o: ["a", "-", "the"], a: 0, why: "한 번의 즐거운 경험은 a great time이에요." },
    { t: "order", ko: "수프에 머리카락이 있어!", w: ["There's", "a", "hair", "in", "my", "soup!"] },
    { t: "order", ko: "시간 별로 없어.", w: ["We", "don't", "have", "much", "time."] },
    { t: "order", ko: "커피 두 잔 주세요.", w: ["Can", "I", "have", "two", "coffees,", "please?"] },
    { t: "spot", s: "He has a lot of experiences in finance.", bad: [5], fix: "He has a lot of experience in finance.", why: "경력은 불가산 experience예요." },
    { t: "spot", s: "There isn't a room for another bed.", bad: [2], fix: "There isn't room for another bed.", why: "공간·자리 뜻의 room은 불가산이에요." },
    { t: "write", ko: "정말 많이 늘었어.", a: ["You've made great progress / You have made great progress / You've made a lot of progress / You have made a lot of progress"] },
    { t: "write", ko: "마케팅 경력 있으세요?", a: ["Do you have experience in marketing / Do you have any experience in marketing / Do you have marketing experience / Do you have any marketing experience"] },
    { t: "write", ko: "제주에서 정말 즐거웠어.", a: ["We had a great time in Jeju / I had a great time in Jeju / We had a wonderful time in Jeju / I had a wonderful time in Jeju"] }
  ]
};
