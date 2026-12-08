window.UNITS = window.UNITS || {};
window.UNITS[227] = {
  num: 227,
  hook: "처음은 a, 다시 말할 땐 the, 전체를 말할 땐 관사 없이 복수형",
  timeline: { title: "a / the / 없음", rows: [
    { label: "처음", boxes: ["a", "dog"], hi: [0] },
    { label: "다시", boxes: ["the", "dog"], hi: [0] },
    { label: "전체", boxes: ["-", "dogs (개라는 동물 전반)"], hi: [1] },
    { label: "몇몇", boxes: ["some", "dogs"], hi: [0] }
  ] },
  form: {
    head: ["관사", "언제", "예"],
    rows: [
      ["a / an", "처음 등장, 직업, 여럿 중 하나", "I saw a cat. She's a nurse."],
      ["the", "앞에서 말한 것, 서로 아는 것, 하나뿐인 것", "The cat was black. Close the door."],
      ["관사 없음", "복수·불가산 명사로 일반적인 것", "Cats are independent. I love music."],
      ["some", "복수·불가산 중 일부", "I bought some apples."]
    ],
    note: "the를 붙이면 '특정한 그것': I love the music in this movie.",
    modes: {
      "긍정": ["I bought **a** shirt. **The** shirt was cheap.", "**Dogs** are loyal.", "She's **an** engineer."],
      "부정": ["I don't like **horror movies**.", "I don't have **a** car.", "I couldn't find **the** remote."],
      "의문": ["Is there **a** bank near here?", "Where's **the** bathroom?", "Do you like **cats**?"]
    }
  },
  points: [
    {
      h: "이야기 속 관사 흐름",
      body: "이야기에서는 처음 a로 등장시키고, 그다음부터 the로 받아요.",
      ex: [
        ["I stayed in **a** small hotel. **The** hotel had **a** lovely garden. **The** garden was full of roses.", "작은 호텔에 묵었어. 호텔엔 예쁜 정원이 있었고, 정원은 장미로 가득했어."]
      ],
      vs: [["I'm student.", "I'm a student."]]
    },
    {
      h: "일반 vs 특정",
      body: "사람·사물 전반을 말할 땐 관사 없이, 특정한 무리면 the예요.",
      ex: [
        ["**Children** need a lot of sleep.", "아이들은 잠을 많이 자야 해. (아이들 전반)"],
        ["**The children** next door are very noisy.", "옆집 아이들이 정말 시끄러워. (특정)"]
      ]
    }
  ],
  traps: ["the + 하나뿐인 것: the sun, the internet", "Unit 71~75"],
  next: [71, 72, 73, 75],
  exercises: [
    {
      id: "R27.1",
      instr: "Mina의 여행기예요. a / an / the 중 넣으세요. 필요 없으면 - 또는 x.",
      items: [
        { n: 1, ex: true, q: "Last summer I went to ___ island in the south.", a: ["an"] },
        { n: 2, q: "I stayed in ___ small guesthouse near the beach.", a: ["a"] },
        { n: 3, q: "___ guesthouse was run by an old couple.", a: ["The"] },
        { n: 4, q: "___ old man was ___ fisherman.", a: ["The", "a"] },
        { n: 5, q: "Every morning he caught ___ fish and cooked them for breakfast.", a: ["-"] },
        { n: 6, q: "I think ___ people on that island are the friendliest I've ever met.", a: ["the"] },
        { n: 7, q: "I love ___ islands. They're so peaceful.", a: ["-"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I bought a shirt and a jacket. ___ jacket was expensive.", o: ["A", "The", "-"], a: 1, why: "앞에서 말한 그 재킷이라 the예요." },
    { t: "mc", q: "My brother is ___ engineer.", o: ["a", "an", "the"], a: 1, why: "직업에는 a / an, engineer는 모음 소리라 an이에요." },
    { t: "mc", q: "I love ___ .", o: ["the music", "music", "a music"], a: 1, why: "음악 전반은 관사 없이 써요." },
    { t: "order", ko: "옆집 아이들이 정말 시끄러워.", w: ["The", "children", "next", "door", "are", "very", "noisy."] },
    { t: "order", ko: "이 근처에 은행 있어요?", w: ["Is", "there", "a", "bank", "near", "here?"] },
    { t: "spot", s: "I saw a dog in the park. A dog was very big.", bad: [7], fix: "I saw a dog in the park. The dog was very big.", why: "앞에서 말한 그 개는 the예요." },
    { t: "spot", s: "The money can't buy happiness.", bad: [0], fix: "Money can't buy happiness.", why: "일반적인 돈은 관사 없이 써요." },
    { t: "write", ko: "나는 학생이야.", a: ["I'm a student / I am a student"] },
    { t: "write", ko: "아이들은 잠을 많이 자야 해.", a: ["Children need a lot of sleep / Children need lots of sleep / Kids need a lot of sleep"] }
  ]
};
