window.UNITS = window.UNITS || {};
window.UNITS[77] = {
  num: 77,
  hook: "사람 이름, 나라, 도시, 산 하나는 the 없이. 복수·연합·바다·강은 the",
  timeline: { title: "이름 앞 the", rows: [
    { label: "the 없음", boxes: ["Korea", "Seoul", "Mount Everest", "Lake Baikal"] },
    { label: "the 있음", boxes: ["the USA", "the Alps", "the Pacific", "the Han River"], hi: [0, 1, 2, 3] }
  ] },
  form: {
    head: ["the 없이", "the와 함께"],
    rows: [
      ["사람 이름: Mina, Dr Kim", "가족 전체: the Kims (김 씨 가족)"],
      ["대륙·나라·주·도시: Asia, Japan, Texas, Busan", "Republic / Kingdom / States: the Republic of Korea, the UK, the USA"],
      ["산 하나·호수: Mount Halla, Lake Baikal", "산맥·섬 무리: the Alps, the Philippines"],
      ["-", "바다·강·운하·사막: the Atlantic, the Nile, the Sahara"]
    ],
    note: "the north of Korea vs North Korea — 지역을 말하면 the, 국가 이름이면 the 없이",
    modes: {
      "긍정": ["I've been to **Japan** and **the Philippines**.", "**The Han River** runs through Seoul.", "We climbed **Mount Halla**."],
      "부정": ["I've never been to **the UK**.", "**The Nile** isn't in Asia.", "I haven't visited **Lake Como**."],
      "의문": ["Have you crossed **the Pacific**?", "Is **the Sahara** the biggest desert?", "Where do **the Parks** live?"]
    }
  },
  points: [
    {
      h: "the 없이: 하나뿐인 고유한 이름",
      body: "사람, 대륙, 대부분의 나라, 도시, 산 하나, 호수 이름은 the를 붙이지 않아요.",
      ex: [
        ["**Seoul** is the capital of **South Korea**.", "서울은 한국의 수도야."],
        ["Have you ever climbed **Mount Fuji**?", "후지산 올라가 본 적 있어?"]
      ],
      vs: [["I visited the France last year.", "I visited France last year."]]
    },
    {
      h: "the와 함께: 복수, 연합, 물길",
      body: "Republic / Kingdom / States가 들어간 이름, 복수형 이름, 바다·강·사막에는 the를 써요.",
      ex: [
        ["My cousin lives in **the United States**.", "사촌이 미국에 살아."],
        ["We went hiking in **the Rockies**.", "로키산맥으로 등산 갔어."],
        ["**The Pacific** is the largest ocean.", "태평양은 가장 큰 바다야."]
      ]
    },
    {
      h: "지역: the north / the south",
      body: "어느 지역인지 말할 땐 the + 방위 + of예요. 이름에 방위가 붙은 나라는 the 없이 써요.",
      ex: [
        ["I grew up in **the south of** England.", "잉글랜드 남부에서 자랐어."],
        ["**South Africa** has three capitals.", "남아공은 수도가 세 개야."]
      ]
    }
  ],
  traps: [
    "the Netherlands는 예외로 the가 붙어요.",
    "Dr / Professor / President + 이름도 the 없이: President Lee"
  ],
  next: [78, 76],
  exercises: [
    {
      id: "77.1",
      instr: "the를 넣거나, 필요 없으면 - 또는 x를 쓰세요.",
      items: [
        { n: 1, ex: true, q: "My friend lives in ___ United Kingdom.", a: ["the"] },
        { n: 2, q: "___ Tokyo is a huge city.", a: ["-"] },
        { n: 3, q: "We sailed across ___ Atlantic.", a: ["the"] },
        { n: 4, q: "___ Mount Everest is the highest mountain in the world.", a: ["-"] },
        { n: 5, q: "They went skiing in ___ Alps.", a: ["the"] },
        { n: 6, q: "Have you been to ___ Canada?", a: ["-"] },
        { n: 7, q: "Manila is the capital of ___ Philippines.", a: ["the"] },
        { n: 8, q: "Busan is in ___ south of Korea.", a: ["the"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I'd love to visit ___ .", o: ["the Italy", "Italy", "an Italy"], a: 1, why: "대부분의 나라 이름은 the 없이 써요." },
    { t: "mc", q: "___ is the longest river in Africa.", o: ["Nile", "The Nile", "A Nile"], a: 1, why: "강 이름에는 the를 써요." },
    { t: "mc", q: "My uncle lives in ___ .", o: ["USA", "the USA", "a USA"], a: 1, why: "States가 들어간 이름이라 the USA예요." },
    { t: "order", ko: "사촌이 미국에 살아.", w: ["My", "cousin", "lives", "in", "the", "United", "States."] },
    { t: "order", ko: "후지산 올라가 본 적 있어?", w: ["Have", "you", "ever", "climbed", "Mount", "Fuji?"] },
    { t: "order", ko: "한강은 서울을 가로질러 흘러.", w: ["The", "Han", "River", "runs", "through", "Seoul."] },
    { t: "spot", s: "We traveled around the Spain last summer.", bad: [3], fix: "We traveled around Spain last summer.", why: "Spain에는 the가 없어요." },
    { t: "spot", s: "Pacific is the biggest ocean.", bad: [0], fix: "The Pacific is the biggest ocean.", why: "바다 이름에는 the가 필요해요." },
    { t: "write", ko: "영국에 가 본 적 없어.", a: ["I've never been to the UK / I have never been to the UK / I've never been to the United Kingdom / I have never been to the United Kingdom / I've never been to Britain"] },
    { t: "write", ko: "서울은 한국의 수도야.", a: ["Seoul is the capital of Korea / Seoul is the capital of South Korea / Seoul is the capital of the Republic of Korea"] },
    { t: "write", ko: "부산은 한국 남쪽에 있어.", a: ["Busan is in the south of Korea / Busan is in the south of South Korea"] }
  ]
};
