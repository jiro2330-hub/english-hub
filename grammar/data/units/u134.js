window.UNITS = window.UNITS || {};
window.UNITS[134] = {
  num: 134,
  hook: "hear about(소식) vs hear of(존재), think about(곰곰이) vs think of(떠올리다)",
  timeline: { title: "about vs of", rows: [
    { label: "hear", boxes: ["hear about", "소식·자세한 이야기"], hi: [0] },
    { label: "", boxes: ["hear of", "들어 본 적 (존재)"], hi: [0] },
    { label: "think", boxes: ["think about", "곰곰이 생각"], hi: [0] },
    { label: "", boxes: ["think of", "떠올리다·의견"], hi: [0] }
  ] },
  form: {
    head: ["동사", "about", "of"],
    rows: [
      ["hear", "소식을 듣다: Did you hear about the accident?", "존재를 알다: I've never heard of him."],
      ["think", "곰곰이 생각하다: I'm thinking about it.", "떠올리다·의견: What do you think of it? I can't think of his name."],
      ["dream", "꿈에서 보다: I dreamt about you.", "꿈꾸다(바라다): I dream of living abroad."],
      ["remind", "-", "remind A of B: 떠올리게 하다 / remind A about B: 잊지 않게 알려주다"],
      ["complain", "complain (to 사람) about 일", "-"]
    ],
    note: "hear from = 연락을 받다: I haven't heard from Mina for months.",
    modes: {
      "긍정": ["I **heard about** your new job!", "This song **reminds** me **of** summer.", "I'm **thinking about** moving."],
      "부정": ["I've never **heard of** that band.", "I can't **think of** her name.", "Don't **complain about** the food."],
      "의문": ["What do you **think of** my idea?", "Have you **heard from** Jun?", "Did you **hear about** the storm?"]
    }
  },
  points: [
    {
      h: "hear about / of / from",
      body: "about은 소식, of는 존재를 아는지, from은 연락이에요.",
      ex: [
        ["Did you **hear about** Mina? She's getting married!", "미나 소식 들었어? 결혼한대!"],
        ["\"Do you know BTS?\" \"Who hasn't **heard of** them?\"", "\"BTS 알아?\" \"모르는 사람이 어딨어?\""],
        ["I haven't **heard from** him in years.", "몇 년째 그에게서 연락이 없어."]
      ]
    },
    {
      h: "think about / think of",
      body: "about은 시간을 들여 고민, of는 떠오르는 생각·의견이에요.",
      ex: [
        ["Give me a day to **think about** it.", "하루만 생각해 볼게."],
        ["What do you **think of** the new design?", "새 디자인 어때?"],
        ["I can't **think of** a good title.", "좋은 제목이 안 떠올라."]
      ],
      vs: [["What do you think about of it?", "What do you think of it? / What do you think about it?"]]
    },
    {
      h: "remind A of / about",
      body: "of는 닮아서 떠오르게 함, about은 잊지 말라고 알려 줌이에요.",
      ex: [
        ["You **remind** me **of** my sister.", "너 보면 우리 언니 생각나."],
        ["Can you **remind** me **about** the meeting tomorrow?", "내일 회의 잊지 않게 알려 줄래?"]
      ]
    }
  ],
  traps: [
    "dream of 는 '간절히 바라다'로도 자주 써요.",
    "complain about 일 / complain of 증상 (의학): complain of a headache"
  ],
  next: [133, 135],
  exercises: [
    {
      id: "134.1",
      instr: "about / of / from 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "Have you heard ___ the new café downtown?", a: ["about"] },
        { n: 2, q: "I've never heard ___ that singer. Who is she?", a: ["of"] },
        { n: 3, q: "Have you heard ___ your sister lately?", a: ["from"] },
        { n: 4, q: "What did you think ___ the movie?", a: ["of / about"] },
        { n: 5, q: "I can't think ___ his name. It's on the tip of my tongue.", a: ["of"] },
        { n: 6, q: "This smell reminds me ___ my grandma's kitchen.", a: ["of"] },
        { n: 7, q: "I'm thinking ___ changing jobs.", a: ["about / of"] },
        { n: 8, q: "The neighbors complained ___ the noise.", a: ["about"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I've never heard ___ that place.", o: ["about", "of", "from"], a: 1, why: "존재를 아는지는 hear of예요." },
    { t: "mc", q: "You remind me ___ my dad.", o: ["about", "of", "from"], a: 1, why: "닮아서 떠오르게 하면 remind A of B예요." },
    { t: "mc", q: "I haven't heard ___ Jun for weeks.", o: ["from", "of", "about"], a: 0, why: "연락은 hear from이에요." },
    { t: "order", ko: "하루만 생각해 볼게.", w: ["Give", "me", "a", "day", "to", "think", "about", "it."] },
    { t: "order", ko: "새 디자인 어때?", w: ["What", "do", "you", "think", "of", "the", "new", "design?"] },
    { t: "order", ko: "너 보면 우리 언니 생각나.", w: ["You", "remind", "me", "of", "my", "sister."] },
    { t: "spot", s: "Did you hear of the accident on the highway?", bad: [3], fix: "Did you hear about the accident on the highway?", why: "사건 소식은 hear about이에요." },
    { t: "spot", s: "I can't think about a good name.", bad: [3], fix: "I can't think of a good name.", why: "떠올리지 못한다는 건 think of예요." },
    { t: "write", ko: "미나 소식 들었어?", a: ["Did you hear about Mina / Have you heard about Mina / Did you hear the news about Mina"] },
    { t: "write", ko: "몇 년째 그에게서 연락이 없어.", a: ["I haven't heard from him in years / I haven't heard from him for years / I have not heard from him in years / I have not heard from him for years"] },
    { t: "write", ko: "좋은 제목이 안 떠올라.", a: ["I can't think of a good title / I cannot think of a good title"] }
  ]
};
