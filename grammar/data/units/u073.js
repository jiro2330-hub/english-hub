window.UNITS = window.UNITS || {};
window.UNITS[73] = {
  num: 73,
  hook: "the ocean, the movies는 the, TV, breakfast, work는 the 없이. 습관적인 짝이 있어요",
  timeline: { title: "the가 붙는 것과 안 붙는 것", rows: [
    { label: "the 있음", boxes: ["the movie theater", "the sea", "the radio"], hi: [0, 1, 2] },
    { label: "the 없음", boxes: ["TV", "breakfast", "next week"] }
  ] },
  form: {
    head: ["the를 쓰는 것", "the를 안 쓰는 것"],
    rows: [
      ["the sea, the sky, the ground, the countryside, the environment", "space (우주): travel in space"],
      ["the movie theater, the theater, the radio", "TV: watch TV (TV 기기는 the TV)"],
      ["-", "breakfast / lunch / dinner (형용사가 붙으면 a: a big lunch)"],
      ["the same", "next / last + 시간: next week, last year"],
      ["-", "번호 앞: page 30, gate 12, room 204"]
    ],
    note: "the TV는 TV 기기, TV는 방송·프로그램이에요",
    modes: {
      "긍정": ["Let's go to **the** beach.", "I usually watch **TV** after dinner.", "What did you have for **breakfast**?"],
      "부정": ["I don't listen to **the** radio much.", "I didn't have **lunch** today.", "We're not going away **next** week."],
      "의문": ["Do you often go to **the** movie theater?", "What's on **TV** tonight?", "Is the flight leaving from **gate** 5?"]
    }
  },
  points: [
    {
      h: "자연·환경, 문화 장소에는 the",
      body: "the sea, the sky, the ground, the countryside, the environment, the movie theater, the theater, the radio.",
      ex: [
        ["I love swimming in **the sea**.", "바다에서 수영하는 거 정말 좋아."],
        ["We need to protect **the environment**.", "환경을 보호해야 해."],
        ["Let's go to **the movie theater** tonight.", "오늘 밤 영화 보러 가자."]
      ]
    },
    {
      h: "TV, 식사, next / last, 번호는 the 없이",
      body: "습관처럼 the를 붙이지 않는 표현들이에요.",
      ex: [
        ["I fell asleep watching **TV**.", "TV 보다가 잠들었어."],
        ["Let's meet for **lunch** tomorrow.", "내일 점심 먹으면서 만나자."],
        ["I'll call you **next week**.", "다음 주에 전화할게."],
        ["Please open your books to **page 52**.", "책 52쪽을 펴세요."]
      ],
      vs: [["What did you have for the breakfast?", "What did you have for breakfast?"]]
    }
  ],
  traps: [
    "a meal에 형용사가 붙으면 a: We had a wonderful dinner.",
    "space(우주)는 the 없이, a space(빈 자리)는 가산이에요."
  ],
  next: [74, 72],
  exercises: [
    {
      id: "73.1",
      instr: "the를 넣거나, 필요 없으면 - 또는 x를 쓰세요.",
      items: [
        { n: 1, ex: true, q: "We spent the day at ___ beach.", a: ["the"] },
        { n: 2, q: "What's on ___ TV tonight?", a: ["-"] },
        { n: 3, q: "I listen to ___ radio in the car.", a: ["the"] },
        { n: 4, q: "I'm going to Busan ___ next week.", a: ["-"] },
        { n: 5, q: "What did you have for ___ dinner?", a: ["-"] },
        { n: 6, q: "She'd love to travel in ___ space one day.", a: ["-"] },
        { n: 7, q: "I prefer living in ___ countryside.", a: ["the"] },
        { n: 8, q: "Our flight leaves from ___ gate 21.", a: ["-"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I usually watch ___ in the evening.", o: ["the TV", "TV", "a TV"], a: 1, why: "방송을 보는 건 watch TV예요." },
    { t: "mc", q: "Let's go to ___ movie theater.", o: ["the", "a", "-"], a: 0, why: "극장은 the movie theater, 영화 보러 가다는 go to the movies예요." },
    { t: "mc", q: "I'll see you ___ week.", o: ["the next", "next", "a next"], a: 1, why: "next / last + 시간에는 the가 없어요." },
    { t: "order", ko: "바다에서 수영하는 거 정말 좋아.", w: ["I", "love", "swimming", "in", "the", "sea."] },
    { t: "order", ko: "TV 보다가 잠들었어.", w: ["I", "fell", "asleep", "watching", "TV."] },
    { t: "order", ko: "내일 점심 먹으면서 만나자.", w: ["Let's", "meet", "for", "lunch", "tomorrow."] },
    { t: "spot", s: "I had a sandwich for the lunch.", bad: [5], fix: "I had a sandwich for lunch.", why: "식사 이름 앞에는 the가 없어요." },
    { t: "spot", s: "We're going to Jeju the next month.", bad: [4], fix: "We're going to Jeju next month.", why: "next month에는 the가 없어요." },
    { t: "write", ko: "환경을 보호해야 해.", a: ["We need to protect the environment / We have to protect the environment / We should protect the environment / We must protect the environment"] },
    { t: "write", ko: "오늘 밤 영화 보러 가자.", a: ["Let's go to the movies tonight / Let's go to the cinema tonight / Let's see a movie tonight / Let's watch a movie tonight"] },
    { t: "write", ko: "아침 뭐 먹었어?", a: ["What did you have for breakfast / What did you eat for breakfast"] }
  ]
};
