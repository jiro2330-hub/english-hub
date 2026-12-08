window.UNITS = window.UNITS || {};
window.UNITS[90] = {
  num: 90,
  hook: "all은 묶음 전체, every는 하나하나 빠짐없이, whole은 한 덩어리 통째로",
  timeline: { title: "all / every / whole", rows: [
    { label: "all", boxes: ["all", "students", "(복수)"], hi: [0] },
    { label: "every", boxes: ["every", "student", "(단수)"], hi: [0] },
    { label: "whole", boxes: ["the", "whole", "day"], hi: [1] }
  ] },
  form: {
    head: ["모양", "뒤에 오는 것", "예"],
    rows: [
      ["all", "복수·불가산 명사", "all children, all the money"],
      ["every", "단수 명사 + 단수 동사", "Every child needs love."],
      ["the whole / my whole", "단수 명사 (한 덩어리 전체)", "the whole cake, my whole life"],
      ["everyone / everything", "단수 동사", "Everything is ready."],
      ["all day vs every day", "하루 종일 vs 매일", "I worked all day. I work every day."]
    ],
    note: "All is ready (✗) → Everything is ready (○). all은 혼자서 '모든 것'으로 잘 안 써요 (all = 유일한 것은 OK)",
    modes: {
      "긍정": ["**Every** room has a balcony.", "I ate **the whole** pizza.", "**Everyone** is here."],
      "부정": ["**Not every** store accepts cards.", "I didn't sleep **all night**.", "**Not everything** is about money."],
      "의문": ["Did you spend **the whole** day there?", "Is **everybody** ready?", "Do you go there **every** week?"]
    }
  },
  points: [
    {
      h: "every + 단수",
      body: "하나하나 다예요. 명사도 동사도 단수예요.",
      ex: [
        ["**Every** seat **was** taken.", "모든 자리가 차 있었어."],
        ["I check my email **every** morning.", "매일 아침 메일을 확인해."]
      ],
      vs: [["Every students have a laptop.", "Every student has a laptop."]]
    },
    {
      h: "whole: 통째로",
      body: "하나의 전체. 앞에 the / my / a를 붙여요.",
      ex: [
        ["She read **the whole** book in one night.", "그녀는 하룻밤에 책 한 권을 다 읽었어."],
        ["I've lived here **my whole** life.", "평생 여기서 살았어."]
      ]
    },
    {
      h: "all day vs every day",
      body: "all + 시간은 '~내내', every + 시간은 '~마다'예요.",
      ex: [
        ["It rained **all day**.", "하루 종일 비가 왔어."],
        ["I go running **every day**.", "나는 매일 달리기를 해."]
      ]
    },
    {
      h: "everything vs all",
      body: "'모든 것'은 보통 everything이에요. all은 '유일한 것'이라는 뜻일 때 써요.",
      ex: [
        ["**Everything** is fine.", "다 괜찮아."],
        ["**All** I want is some sleep.", "내가 원하는 건 잠뿐이야."]
      ]
    }
  ],
  traps: [
    "everyone = everybody (단수 동사)",
    "every two weeks = 2주마다"
  ],
  next: [91, 88],
  exercises: [
    {
      id: "90.1",
      instr: "all / every / whole 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I spent the ___ weekend cleaning the house.", a: ["whole"] },
        { n: 2, q: "___ student in the class passed the test.", a: ["Every"] },
        { n: 3, q: "We were so tired. We slept ___ afternoon.", a: ["all / the whole"] },
        { n: 4, q: "I go to the gym ___ Monday and Wednesday.", a: ["every"] },
        { n: 5, q: "___ children need love and attention.", a: ["All"] },
        { n: 6, q: "He ate the ___ cake by himself!", a: ["whole"] },
        { n: 7, q: "The bus comes ___ ten minutes.", a: ["every"] }
      ]
    },
    {
      id: "90.2",
      instr: "everything 또는 all을 넣으세요.",
      items: [
        { n: 1, ex: true, q: "___ I need is a cup of coffee.", a: ["All"] },
        { n: 2, q: "Is ___ OK? You look worried.", a: ["everything"] },
        { n: 3, q: "Thanks for ___ . You've been very kind.", a: ["everything"] },
        { n: 4, q: "___ he talks about is soccer.", a: ["All"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Every student ___ a laptop.", o: ["have", "has", "having"], a: 1, why: "every + 단수 → 단수 동사예요." },
    { t: "mc", q: "It rained ___ day yesterday.", o: ["every", "all", "whole"], a: 1, why: "~내내는 all day예요." },
    { t: "mc", q: "___ is ready. Let's eat.", o: ["All", "Everything", "Every"], a: 1, why: "'모든 것'은 everything이에요." },
    { t: "order", ko: "평생 여기서 살았어.", w: ["I've", "lived", "here", "my", "whole", "life."] },
    { t: "order", ko: "매일 아침 메일을 확인해.", w: ["I", "check", "my", "email", "every", "morning."] },
    { t: "order", ko: "내가 원하는 건 잠뿐이야.", w: ["All", "I", "want", "is", "some", "sleep."] },
    { t: "spot", s: "Every rooms have a sea view.", bad: [1, 2], fix: "Every room has a sea view.", why: "every + 단수 명사 + 단수 동사예요." },
    { t: "spot", s: "I worked hard whole the day.", bad: [3, 4], fix: "I worked hard the whole day.", why: "the whole + 명사 순서예요." },
    { t: "write", ko: "다 괜찮아.", a: ["Everything is fine / Everything's fine / Everything is OK / Everything's OK / Everything is okay / Everything's okay / Everything is all right"] },
    { t: "write", ko: "하루 종일 비가 왔어.", a: ["It rained all day / It rained the whole day / It was raining all day / It was raining the whole day"] },
    { t: "write", ko: "모두 여기 있어.", a: ["Everyone is here / Everybody is here / Everyone's here / Everybody's here"] }
  ]
};
