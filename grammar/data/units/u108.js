window.UNITS = window.UNITS || {};
window.UNITS[108] = {
  num: 108,
  hook: "여럿 중 제일은 the + -est / the most. 범위는 in + 장소, of + 무리",
  timeline: { title: "최상급 만들기", rows: [
    { label: "짧은 말", boxes: ["the", "longest"], hi: [1] },
    { label: "긴 말", boxes: ["the", "most", "enjoyable"], hi: [1] },
    { label: "범위", boxes: ["the best", "in the world / of all"], hi: [1] },
    { label: "경험", boxes: ["the best movie", "I've ever seen"], hi: [1] }
  ] },
  form: {
    head: ["원형", "비교급", "최상급"],
    rows: [
      ["long, cheap", "longer, cheaper", "the longest, the cheapest"],
      ["big, hot", "bigger, hotter", "the biggest, the hottest"],
      ["easy, happy", "easier, happier", "the easiest, the happiest"],
      ["interesting, expensive", "more …", "the most interesting, the most expensive"],
      ["good / bad / far", "better / worse / further", "the best / the worst / the furthest"]
    ],
    note: "장소·조직 앞은 in (in Korea, in my class), 무리 앞은 of (of all, of the three)",
    modes: {
      "긍정": ["It's **the tallest** building **in** Seoul.", "That was **the best** meal **I've ever had**.", "She's **the most** talented **of** all."],
      "부정": ["It's **not the cheapest**, but it's good.", "That's **the worst** idea I've ever heard.", "He's **one of the least** experienced."],
      "의문": ["What's **the highest** mountain **in** Korea?", "Who's **the oldest** in your family?", "What's **the most** useful app?"]
    }
  },
  points: [
    {
      h: "the + -est / the most",
      body: "셋 이상 중에서 제일이에요. 앞에 the나 소유격을 붙여요.",
      ex: [
        ["Hallasan is **the highest** mountain **in** South Korea.", "한라산은 한국에서 제일 높은 산이야."],
        ["This is **the most** popular café **in** this area.", "여기가 이 동네에서 제일 인기 있는 카페야."],
        ["He's **my best** friend.", "그는 내 제일 친한 친구야."]
      ],
      vs: [["the most cheap / the expensivest", "the cheapest / the most expensive"]]
    },
    {
      h: "in vs of",
      body: "장소·단체 안에서는 in, 무리·기간 중에서는 of예요.",
      ex: [
        ["Mina is the fastest runner **in** our class.", "미나가 우리 반에서 제일 빨라."],
        ["It was the happiest day **of** my life.", "내 인생에서 가장 행복한 날이었어."],
        ["This is the cheapest **of** the three.", "셋 중에 이게 제일 싸."]
      ],
      vs: [["the best restaurant of Seoul", "the best restaurant in Seoul"]]
    },
    {
      h: "최상급 + I've ever …",
      body: "지금까지 경험한 것 중 최고라는 표현이에요. 현재완료와 함께 써요.",
      ex: [
        ["That's **the funniest** movie **I've ever seen**.", "내가 본 영화 중에 제일 웃겨."],
        ["It's **one of the best** books I've ever read.", "내가 읽은 책 중에 손꼽히게 좋아."]
      ]
    }
  ],
  traps: [
    "one of the + 최상급 + 복수명사: one of the best restaurants",
    "the least = 가장 덜: the least expensive"
  ],
  next: [107, 105],
  exercises: [
    {
      id: "108.1",
      instr: "최상급으로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "It's the ___ (cold) day of the year.", a: ["coldest"] },
        { n: 2, q: "That was the ___ (good) concert I've ever been to.", a: ["best"] },
        { n: 3, q: "This is the ___ (expensive) restaurant in town.", a: ["most expensive"] },
        { n: 4, q: "Who is the ___ (young) person in your family?", a: ["youngest"] },
        { n: 5, q: "It was the ___ (bad) day of my life.", a: ["worst"] },
        { n: 6, q: "She's one of the ___ (funny) people I know.", a: ["funniest"] },
        { n: 7, q: "What's the ___ (big) city in Canada?", a: ["biggest"] }
      ]
    },
    {
      id: "108.2",
      instr: "in 또는 of를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "He's the tallest player ___ the team.", a: ["in"] },
        { n: 2, q: "It was the best day ___ the trip.", a: ["of"] },
        { n: 3, q: "This is the oldest temple ___ Korea.", a: ["in"] },
        { n: 4, q: "She's the smartest ___ all the students.", a: ["of"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "It's the ___ building in the city.", o: ["most tall", "tallest", "taller"], a: 1, why: "짧은 단어는 the + -est예요." },
    { t: "mc", q: "That's the best movie I've ___ seen.", o: ["never", "ever", "already"], a: 1, why: "최상급 + I've ever seen이에요." },
    { t: "mc", q: "She's the youngest ___ the family.", o: ["of", "in", "at"], a: 1, why: "가족·단체 안에서는 in이에요." },
    { t: "order", ko: "한라산은 한국에서 제일 높은 산이야.", w: ["Hallasan", "is", "the", "highest", "mountain", "in", "South", "Korea."] },
    { t: "order", ko: "내가 본 영화 중에 제일 웃겨.", w: ["That's", "the", "funniest", "movie", "I've", "ever", "seen."] },
    { t: "order", ko: "셋 중에 이게 제일 싸.", w: ["This", "is", "the", "cheapest", "of", "the", "three."] },
    { t: "spot", s: "It's the most cheap hotel in the area.", bad: [2, 3], fix: "It's the cheapest hotel in the area.", why: "cheap의 최상급은 the cheapest예요." },
    { t: "spot", s: "She's one of the best singer in Korea.", bad: [5], fix: "She's one of the best singers in Korea.", why: "one of the + 최상급 + 복수명사예요." },
    { t: "write", ko: "내 인생에서 가장 행복한 날이었어.", a: ["It was the happiest day of my life / That was the happiest day of my life"] },
    { t: "write", ko: "가족 중에 누가 제일 나이가 많아?", a: ["Who's the oldest in your family / Who is the oldest in your family / Who's the oldest person in your family / Who is the oldest person in your family"] },
    { t: "write", ko: "그는 내 제일 친한 친구야.", a: ["He's my best friend / He is my best friend"] }
  ]
};
