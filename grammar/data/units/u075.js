window.UNITS = window.UNITS || {};
window.UNITS[75] = {
  num: 75,
  hook: "children은 아이들 전반, the children은 특정한 그 아이들",
  timeline: { title: "일반 vs 특정", rows: [
    { label: "일반", boxes: ["Children", "love games"], hi: [0] },
    { label: "특정", boxes: ["The children", "in my class", "love games"], hi: [0] },
    { label: "", boxes: ["I like music", "The music in this café is nice"] }
  ] },
  form: {
    head: ["일반 (전체)", "특정 (그것)"],
    rows: [
      ["Children learn fast.", "The children next door are noisy."],
      ["I love music.", "I like the music in this movie."],
      ["Life is short.", "the life of Mozart"],
      ["Crime is rising.", "The crime happened at night."]
    ],
    note: "일반적인 것을 말할 땐 복수형·불가산 명사에 the를 붙이지 않아요",
    modes: {
      "긍정": ["**Dogs** are loyal.", "**The dogs** next door bark all night.", "I love **coffee**."],
      "부정": ["I don't like **horror movies**.", "I didn't like **the movie** we saw.", "**Money** doesn't buy happiness."],
      "의문": ["Do you like **cats**?", "Did you feed **the cats**?", "Is **sugar** bad for you?"]
    }
  },
  points: [
    {
      h: "일반적으로 말할 때: the 없이",
      body: "사람·사물 전반, 추상 개념(life, love, history, nature)에는 the를 붙이지 않아요.",
      ex: [
        ["**Teenagers** spend a lot of time online.", "십대들은 온라인에서 시간을 많이 보내."],
        ["I'm interested in **history**.", "나는 역사에 관심 있어."],
        ["**Exercise** is good for your mental health.", "운동은 정신 건강에 좋아."]
      ],
      vs: [["The life is too short to worry.", "Life is too short to worry."]]
    },
    {
      h: "특정한 그것: the",
      body: "of ~, in ~, 관계사절처럼 범위를 좁히면 특정한 것이라 the를 써요.",
      ex: [
        ["**The people** at my new job are really friendly.", "새 직장 사람들이 정말 친절해."],
        ["**The history of Korea** is fascinating.", "한국의 역사는 정말 흥미로워."],
        ["Did you like **the food** at that restaurant?", "그 식당 음식 괜찮았어?"]
      ]
    }
  ],
  traps: [
    "most people (대부분의 사람들) — most of the people (그 사람들 중 대부분)",
    "범위를 좁히는 말이 붙어도 '일반'이면 the 없이: Korean food is spicy."
  ],
  next: [76, 74],
  exercises: [
    {
      id: "75.1",
      instr: "the를 넣거나, 필요 없으면 - 또는 x를 쓰세요.",
      items: [
        { n: 1, ex: true, q: "___ vegetables are good for you.", a: ["-"] },
        { n: 2, q: "___ vegetables in this salad are really fresh.", a: ["The"] },
        { n: 3, q: "I'm not very interested in ___ politics.", a: ["-"] },
        { n: 4, q: "___ people who live upstairs are very noisy.", a: ["The"] },
        { n: 5, q: "Do you believe in ___ love at first sight?", a: ["-"] },
        { n: 6, q: "Can you turn down ___ music? I'm trying to sleep.", a: ["the"] },
        { n: 7, q: "___ life in a big city can be stressful.", a: ["-"] },
        { n: 8, q: "Most ___ people like weekends.", a: ["-"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "___ is too short to waste.", o: ["The life", "Life", "A life"], a: 1, why: "일반적인 '삶'은 the 없이 써요." },
    { t: "mc", q: "Did you like ___ we had last night?", o: ["food", "the food", "a food"], a: 1, why: "어젯밤 먹은 특정 음식이라 the예요." },
    { t: "mc", q: "I'm afraid of ___ .", o: ["the snakes", "snakes", "a snakes"], a: 1, why: "뱀 전반은 복수형만 써요." },
    { t: "order", ko: "나는 역사에 관심 있어.", w: ["I'm", "interested", "in", "history."] },
    { t: "order", ko: "새 직장 사람들이 정말 친절해.", w: ["The", "people", "at", "my", "new", "job", "are", "really", "friendly."] },
    { t: "order", ko: "운동은 정신 건강에 좋아.", w: ["Exercise", "is", "good", "for", "your", "mental", "health."] },
    { t: "spot", s: "The money can't buy happiness.", bad: [0], fix: "Money can't buy happiness.", why: "일반적인 '돈'은 the 없이 써요." },
    { t: "spot", s: "Most of people work on weekdays.", bad: [1], fix: "Most people work on weekdays.", why: "일반적인 '대부분의 사람'은 most people이에요." },
    { t: "write", ko: "나는 커피를 좋아해.", a: ["I like coffee / I love coffee"] },
    { t: "write", ko: "그 식당 음식 괜찮았어?", a: ["Did you like the food at that restaurant / Was the food at that restaurant good / Was the food good at that restaurant / How was the food at that restaurant"] },
    { t: "write", ko: "음악 소리 좀 줄여 줄래?", a: ["Can you turn down the music / Could you turn down the music / Can you turn the music down / Could you turn the music down"] }
  ]
};
