window.UNITS = window.UNITS || {};
window.UNITS[76] = {
  num: 76,
  hook: "the + 단수로 '그 종류 전체'를 말할 수 있어요. the + 형용사는 '그런 사람들'",
  timeline: { title: "the로 묶는 전체", rows: [
    { label: "종류 전체", boxes: ["The giraffe", "is the tallest animal"], hi: [0] },
    { label: "발명품", boxes: ["Who invented", "the telephone?"], hi: [1] },
    { label: "악기", boxes: ["play", "the piano"], hi: [1] },
    { label: "사람들", boxes: ["the young", "the rich", "the poor"], hi: [0, 1, 2] }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["the + 동물 / 식물 단수", "그 종 전체", "The tiger is in danger."],
      ["the + 발명품·기계", "그 물건 전체 (개념)", "the wheel, the smartphone"],
      ["play the + 악기", "악기 연주", "She plays the violin."],
      ["the + 형용사", "그런 사람들 (복수 취급)", "the elderly, the unemployed"],
      ["the + 국적 (-sh / -ch / -ese)", "그 나라 사람들", "the French, the Japanese"]
    ],
    note: "-s로 끝나는 국적은 복수형: Koreans, Americans (the Koreans도 가능)",
    modes: {
      "긍정": ["**The whale** is the largest mammal.", "He plays **the guitar**.", "**The rich** are getting richer."],
      "부정": ["**The elderly** don't always get enough help.", "I can't play **the drums**.", "**The smartphone** wasn't invented by one person."],
      "의문": ["When was **the bicycle** invented?", "Do you play **the piano**?", "Are **the Japanese** polite?"]
    }
  },
  points: [
    {
      h: "the + 단수: 종 전체, 발명품",
      body: "개별 하나가 아니라 그 종류 전체를 대표해요. 과학·백과사전 문체에 많이 나와요.",
      ex: [
        ["**The cheetah** is the fastest land animal.", "치타는 가장 빠른 육상 동물이야."],
        ["**The printing press** changed the world.", "인쇄기는 세상을 바꿨어."]
      ]
    },
    {
      h: "play the + 악기",
      body: "악기 연주에는 the를 붙여요. 스포츠는 the 없이: play tennis.",
      ex: [
        ["My daughter is learning to play **the cello**.", "딸이 첼로를 배우고 있어."],
        ["I play **tennis** on weekends.", "주말에 테니스 쳐."]
      ],
      vs: [["She plays piano and the tennis.", "She plays the piano and tennis."]]
    },
    {
      h: "the + 형용사, the + 국적",
      body: "the young, the old, the rich, the poor, the sick, the homeless는 사람들 전체를 가리켜요. 복수 동사예요.",
      ex: [
        ["**The homeless** need more support in winter.", "노숙인들은 겨울에 더 많은 도움이 필요해."],
        ["**The French** are famous for their food.", "프랑스 사람들은 음식으로 유명해."]
      ],
      vs: [["The rich is not always happy.", "The rich are not always happy."]]
    }
  ],
  traps: [
    "한 사람은 the + 형용사로 못 써요: a rich man / a French woman",
    "the Koreans도 맞지만 일반적으로는 Koreans를 많이 써요."
  ],
  next: [75, 77],
  exercises: [
    {
      id: "76.1",
      instr: "the를 넣거나, 필요 없으면 - 또는 x를 쓰세요.",
      items: [
        { n: 1, ex: true, q: "___ elephant is the largest land animal.", a: ["The"] },
        { n: 2, q: "Can you play ___ guitar?", a: ["the"] },
        { n: 3, q: "I play ___ basketball after work.", a: ["-"] },
        { n: 4, q: "When was ___ telephone invented?", a: ["the"] },
        { n: 5, q: "Society should take care of ___ elderly.", a: ["the"] },
        { n: 6, q: "___ Japanese eat a lot of fish.", a: ["The"] }
      ]
    },
    {
      id: "76.2",
      instr: "the + 형용사로 바꿔 쓰세요.",
      items: [
        { n: 1, ex: true, q: "young people → ___", a: ["the young"] },
        { n: 2, q: "rich people → ___", a: ["the rich"] },
        { n: 3, q: "sick people → ___", a: ["the sick"] },
        { n: 4, q: "people without homes → ___", a: ["the homeless"] },
        { n: 5, q: "people without jobs → ___", a: ["the unemployed"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "My son plays ___ violin.", o: ["a", "the", "-"], a: 1, why: "악기 연주는 play the + 악기예요." },
    { t: "mc", q: "The poor ___ more help.", o: ["needs", "need", "needing"], a: 1, why: "the + 형용사는 복수 취급이에요." },
    { t: "mc", q: "___ is an endangered animal.", o: ["Tiger", "The tiger", "A tigers"], a: 1, why: "종 전체는 the + 단수예요." },
    { t: "order", ko: "딸이 첼로를 배우고 있어.", w: ["My", "daughter", "is", "learning", "to", "play", "the", "cello."] },
    { t: "order", ko: "치타는 가장 빠른 육상 동물이야.", w: ["The", "cheetah", "is", "the", "fastest", "land", "animal."] },
    { t: "order", ko: "노숙인들은 겨울에 더 많은 도움이 필요해.", w: ["The", "homeless", "need", "more", "support", "in", "winter."] },
    { t: "spot", s: "He plays the soccer every Sunday.", bad: [2], fix: "He plays soccer every Sunday.", why: "스포츠에는 the가 없어요." },
    { t: "spot", s: "The young is often impatient.", bad: [2], fix: "The young are often impatient.", why: "the + 형용사는 복수 동사예요." },
    { t: "write", ko: "피아노 칠 줄 알아?", a: ["Can you play the piano / Do you play the piano"] },
    { t: "write", ko: "자전거는 언제 발명됐어?", a: ["When was the bicycle invented / When was the bike invented"] },
    { t: "write", ko: "부자들이 항상 행복한 건 아니야.", a: ["The rich are not always happy / The rich aren't always happy / Rich people are not always happy / Rich people aren't always happy"] }
  ]
};
