window.UNITS = window.UNITS || {};
window.UNITS[105] = {
  num: 105,
  hook: "짧은 단어는 -er, 긴 단어는 more. good은 better, bad는 worse",
  timeline: { title: "비교급 만들기", rows: [
    { label: "1음절", boxes: ["cheap", "→", "cheaper"], hi: [2] },
    { label: "-y", boxes: ["easy", "→", "easier"], hi: [2] },
    { label: "2음절+", boxes: ["expensive", "→", "more expensive"], hi: [2] },
    { label: "불규칙", boxes: ["good / bad / far", "→", "better / worse / further"], hi: [2] }
  ] },
  form: {
    head: ["원형", "비교급", "규칙"],
    rows: [
      ["cheap, fast, old", "cheaper, faster, older", "1음절 + er"],
      ["big, hot, thin", "bigger, hotter, thinner", "단모음 + 단자음 → 자음 두 번"],
      ["easy, busy, happy", "easier, busier, happier", "y → ier"],
      ["modern, careful, expensive", "more modern, more careful, more expensive", "2음절 이상 more"],
      ["good / well, bad / badly, far", "better, worse, further / farther", "불규칙"]
    ],
    note: "quiet, narrow, clever, simple은 둘 다 가능: quieter / more quiet",
    modes: {
      "긍정": ["The subway is **faster** than the bus.", "This phone is **more expensive**.", "I feel **better** today."],
      "부정": ["It's **not cheaper** online.", "Today isn't **warmer** than yesterday.", "Things couldn't be **worse**."],
      "의문": ["Which is **bigger**?", "Is it **more comfortable**?", "Is your cold **better**?"]
    }
  },
  points: [
    {
      h: "-er과 more",
      body: "짧은 단어(대부분 1음절, -y로 끝나는 2음절)는 -er, 그 외는 more예요.",
      ex: [
        ["Seoul is **bigger** than Busan.", "서울이 부산보다 커."],
        ["This exam was **easier** than the last one.", "이번 시험이 지난번보다 쉬웠어."],
        ["Online shopping is **more convenient**.", "온라인 쇼핑이 더 편리해."]
      ],
      vs: [["more cheap / expensiver", "cheaper / more expensive"]]
    },
    {
      h: "부사의 비교",
      body: "-ly 부사는 more, 모양이 같은 부사(fast, hard, late)는 -er이에요.",
      ex: [
        ["Could you speak **more slowly**?", "좀 더 천천히 말해 줄래?"],
        ["I'll try to work **harder**.", "더 열심히 일하도록 할게."]
      ]
    },
    {
      h: "불규칙: better / worse / further",
      body: "good·well → better, bad·badly → worse, far → further / farther.",
      ex: [
        ["Your English is getting **better**.", "영어 실력이 늘고 있어."],
        ["The traffic is **worse** than usual.", "교통이 평소보다 더 막혀."],
        ["Is it much **further**?", "아직 많이 더 가야 해?"]
      ],
      vs: [["more good / gooder", "better"]]
    }
  ],
  traps: [
    "than 뒤 대명사: taller than me (회화) / taller than I am",
    "further = 추가의: further information (farther ✗)"
  ],
  next: [106, 108],
  exercises: [
    {
      id: "105.1",
      instr: "비교급으로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "The train is ___ (fast) than the bus.", a: ["faster"] },
        { n: 2, q: "This sofa is ___ (comfortable) than the old one.", a: ["more comfortable"] },
        { n: 3, q: "August is usually ___ (hot) than June.", a: ["hotter"] },
        { n: 4, q: "I think this question is ___ (easy).", a: ["easier"] },
        { n: 5, q: "Her cold is ___ (bad) today than yesterday.", a: ["worse"] },
        { n: 6, q: "Your plan is ___ (good) than mine.", a: ["better"] },
        { n: 7, q: "Could you drive ___ (carefully)?", a: ["more carefully"] },
        { n: 8, q: "The city is ___ (busy) at night than during the day.", a: ["busier"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "This bag is ___ than that one.", o: ["more cheap", "cheaper", "cheapper"], a: 1, why: "1음절은 -er이에요." },
    { t: "mc", q: "My new job is ___ than my old one.", o: ["interestinger", "more interesting", "most interesting"], a: 1, why: "긴 단어는 more예요." },
    { t: "mc", q: "I feel much ___ today.", o: ["gooder", "more good", "better"], a: 2, why: "good / well의 비교급은 better예요." },
    { t: "order", ko: "서울이 부산보다 커.", w: ["Seoul", "is", "bigger", "than", "Busan."] },
    { t: "order", ko: "좀 더 천천히 말해 줄래?", w: ["Could", "you", "speak", "more", "slowly?"] },
    { t: "order", ko: "교통이 평소보다 더 막혀.", w: ["The", "traffic", "is", "worse", "than", "usual."] },
    { t: "spot", s: "Today is more hot than yesterday.", bad: [2, 3], fix: "Today is hotter than yesterday.", why: "hot의 비교급은 hotter예요." },
    { t: "spot", s: "This book is more better than that one.", bad: [3], fix: "This book is better than that one.", why: "better에 more를 또 붙이지 않아요." },
    { t: "write", ko: "영어 실력이 늘고 있어.", a: ["Your English is getting better / My English is getting better / Your English is improving / My English is improving"] },
    { t: "write", ko: "지하철이 버스보다 빨라.", a: ["The subway is faster than the bus / The underground is faster than the bus / The metro is faster than the bus"] },
    { t: "write", ko: "이번 시험이 지난번보다 쉬웠어.", a: ["This exam was easier than the last one / This test was easier than the last one / This exam was easier than last time / This test was easier than last time"] }
  ]
};
