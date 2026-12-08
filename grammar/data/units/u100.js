window.UNITS = window.UNITS || {};
window.UNITS[100] = {
  num: 100,
  hook: "형용사는 명사를, 부사는 동사·형용사·문장을 꾸며요. quick은 사람, quickly는 행동",
  timeline: { title: "형용사 vs 부사", rows: [
    { label: "형용사", boxes: ["a", "careful", "driver"], hi: [1] },
    { label: "부사", boxes: ["drive", "carefully"], hi: [1] },
    { label: "형용사 꾸밈", boxes: ["really", "expensive"], hi: [0] }
  ] },
  form: {
    head: ["형용사", "부사", "만드는 법"],
    rows: [
      ["quick, careful, quiet", "quickly, carefully, quietly", "+ ly"],
      ["easy, happy, angry", "easily, happily, angrily", "y → ily"],
      ["terrible, possible", "terribly, possibly", "le → ly"],
      ["fantastic, basic", "fantastically, basically", "ic → ically"],
      ["good", "well", "불규칙"]
    ],
    note: "-ly로 끝나지만 형용사: friendly, lonely, lovely, silly (부사 없음 → in a friendly way)",
    modes: {
      "긍정": ["She speaks English **fluently**.", "He's a **careful** driver.", "It's **unbelievably** cheap."],
      "부정": ["I didn't sleep **well**.", "He doesn't drive **carefully**.", "It wasn't **seriously** damaged."],
      "의문": ["Can you speak more **slowly**?", "Did you do **well** on the test?", "Why are you talking so **quietly**?"]
    }
  },
  points: [
    {
      h: "동사를 꾸밀 땐 부사",
      body: "어떻게 하는지는 -ly 부사예요.",
      ex: [
        ["Please drive **carefully**.", "조심히 운전해."],
        ["She **quickly** finished her lunch.", "그녀는 점심을 빨리 끝냈어."],
        ["You did that **perfectly**.", "완벽하게 해냈어."]
      ],
      vs: [["Speak more slow, please.", "Speak more slowly, please."]]
    },
    {
      h: "형용사·과거분사를 꾸밀 때도 부사",
      body: "really, extremely, terribly, completely 등이 형용사 앞에서 정도를 말해요.",
      ex: [
        ["This coffee is **extremely** hot.", "이 커피 엄청 뜨거워."],
        ["The house was **badly** damaged.", "집이 심하게 파손됐어."],
        ["I'm **terribly** sorry.", "정말 죄송해요."]
      ]
    },
    {
      h: "-ly인데 형용사",
      body: "friendly, lovely, lonely, silly, ugly는 형용사예요. 부사가 필요하면 in a ~ way.",
      ex: [
        ["Everyone was very **friendly**.", "모두 정말 친절했어."],
        ["He smiled at me **in a friendly way**.", "그는 나에게 다정하게 웃었어."]
      ]
    }
  ],
  traps: [
    "look, feel, sound + 형용사 (Unit 99)",
    "good(형) vs well(부): She's a good singer. She sings well. (Unit 101)"
  ],
  next: [101, 99],
  exercises: [
    {
      id: "100.1",
      instr: "형용사 또는 부사로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "She's a ___ (quick) learner. She learns ___ (quick).", a: ["quick", "quickly"] },
        { n: 2, q: "Please speak ___ (quiet). The baby is sleeping.", a: ["quietly"] },
        { n: 3, q: "The test was ___ (easy). I passed ___ (easy).", a: ["easy", "easily"] },
        { n: 4, q: "He's a ___ (careless) driver. He drives ___ (careless).", a: ["careless", "carelessly"] },
        { n: 5, q: "I'm ___ (terrible) sorry for the delay.", a: ["terribly"] },
        { n: 6, q: "The car was ___ (bad) damaged in the accident.", a: ["badly"] },
        { n: 7, q: "The staff at the hotel were very ___ (friend).", a: ["friendly"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Please drive ___ . The roads are icy.", o: ["careful", "carefully", "care"], a: 1, why: "동사(drive)를 꾸미니 부사예요." },
    { t: "mc", q: "It's ___ cold today.", o: ["extreme", "extremely", "extremes"], a: 1, why: "형용사(cold)를 꾸미니 부사예요." },
    { t: "mc", q: "The people here are very ___ .", o: ["friendly", "friendlily", "friend"], a: 0, why: "friendly는 -ly지만 형용사예요." },
    { t: "order", ko: "조심히 운전해.", w: ["Please", "drive", "carefully."] },
    { t: "order", ko: "이 커피 엄청 뜨거워.", w: ["This", "coffee", "is", "extremely", "hot."] },
    { t: "order", ko: "그녀는 영어를 유창하게 해.", w: ["She", "speaks", "English", "fluently."] },
    { t: "spot", s: "He speaks very slow.", bad: [3], fix: "He speaks very slowly.", why: "동사 speak를 꾸미니 부사 slowly예요." },
    { t: "spot", s: "The building was bad damaged by the fire.", bad: [3], fix: "The building was badly damaged by the fire.", why: "damaged(과거분사)를 꾸미니 badly예요." },
    { t: "write", ko: "좀 더 천천히 말해 줄래요?", a: ["Can you speak more slowly / Could you speak more slowly / Can you speak a bit more slowly / Could you speak a little more slowly / Could you speak a bit more slowly"] },
    { t: "write", ko: "정말 죄송해요.", a: ["I'm terribly sorry / I am terribly sorry / I'm really sorry / I am really sorry / I'm very sorry / I am very sorry / I'm so sorry / I'm extremely sorry"] },
    { t: "write", ko: "완벽하게 해냈어.", a: ["You did that perfectly / You did it perfectly / You did it perfectly well"] }
  ]
};
