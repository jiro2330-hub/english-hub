window.UNITS = window.UNITS || {};
window.UNITS[61] = {
  num: 61,
  hook: "be used to는 '익숙하다', used to는 '예전엔 ~했다'. 생김새는 비슷해도 완전히 달라요",
  timeline: { title: "used to 세 갈래", rows: [
    { label: "예전 습관", boxes: ["I", "used to", "live", "in Busan"], hi: [1] },
    { label: "익숙함", boxes: ["I'm", "used to", "living", "alone"], hi: [2] },
    { label: "익숙해짐", boxes: ["I", "got used to", "driving", "on the left"], hi: [2] }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["used to + 원형", "예전엔 ~했다 (지금은 아님)", "I used to smoke."],
      ["be used to + -ing / 명사", "~에 익숙하다", "I'm used to working late."],
      ["get used to + -ing / 명사", "~에 익숙해지다", "You'll get used to it."]
    ],
    note: "be / get used to의 to는 전치사라 뒤에 -ing나 명사가 와요",
    modes: {
      "긍정": ["I**'m used to getting** up at 6.", "She**'s** finally **getting used to** the cold.", "I **used to** hate coffee."],
      "부정": ["I**'m not used to** spicy food.", "I **couldn't get used to** the noise.", "I **didn't use to** like vegetables."],
      "의문": ["**Are** you **used to** the new job yet?", "Did you **get used to** living abroad?", "**Did** you **use to** play the piano?"]
    }
  },
  points: [
    {
      h: "be used to -ing: 익숙하다",
      body: "이미 해 봐서 이상하지 않은 상태예요. used to 뒤에 원형이 아니라 -ing나 명사가 와요.",
      ex: [
        ["I live alone, so I**'m used to cooking** for myself.", "혼자 살아서 혼자 밥해 먹는 데 익숙해."],
        ["He**'s not used to** wearing a suit.", "그는 정장 입는 게 익숙하지 않아."],
        ["Nurses **are used to** working at night.", "간호사들은 밤에 일하는 데 익숙해."]
      ],
      vs: [["I'm used to work late.", "I'm used to working late."]]
    },
    {
      h: "get used to -ing: 익숙해지다",
      body: "처음엔 낯설었지만 점점 익숙해지는 과정이에요.",
      ex: [
        ["It took me a year to **get used to** the weather in London.", "런던 날씨에 익숙해지는 데 1년 걸렸어."],
        ["Don't worry. You**'ll get used to** it.", "걱정 마. 곧 익숙해질 거야."]
      ]
    },
    {
      h: "used to do와 구분하기",
      body: "used to + 원형은 '예전엔 그랬다'는 과거 습관이에요 (Unit 18).",
      ex: [
        ["I **used to drive** to work. Now I take the subway.", "예전엔 차로 출근했어. 지금은 지하철 타."],
        ["I**'m used to driving** in heavy traffic.", "막히는 길 운전하는 데 익숙해."]
      ]
    }
  ],
  traps: [
    "I am used to 뒤에 동사 원형을 쓰는 실수가 가장 흔해요.",
    "be used to = be accustomed to"
  ],
  next: [18, 62],
  exercises: [
    {
      id: "61.1",
      instr: "be used to / get used to / used to 중 알맞게 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I've lived in Seoul for years, so I ___ the crowds.", a: ["am used to / 'm used to"] },
        { n: 2, q: "When I was a child, I ___ (play) outside every day.", a: ["used to play"] },
        { n: 3, q: "The new job is hard, but I'm slowly ___ it.", a: ["getting used to"] },
        { n: 4, q: "She works nights, so she ___ (sleep) during the day.", a: ["is used to sleeping / 's used to sleeping"] },
        { n: 5, q: "I'm not ___ (drive) on the left. It feels strange.", a: ["used to driving"] },
        { n: 6, q: "It took a while, but I ___ the new keyboard.", a: ["got used to"] },
        { n: 7, q: "We ___ (have) a dog, but he died last year.", a: ["used to have"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I'm used to ___ early.", o: ["get up", "getting up", "got up"], a: 1, why: "be used to 뒤에는 -ing예요." },
    { t: "mc", q: "I ___ play tennis, but I stopped.", o: ["used to", "am used to", "got used to"], a: 0, why: "예전 습관은 used to + 원형이에요." },
    { t: "mc", q: "Don't worry. You'll soon ___ the noise.", o: ["used to", "get used to", "use to"], a: 1, why: "익숙해지는 과정은 get used to예요." },
    { t: "order", ko: "혼자 사는 데 익숙해.", w: ["I'm", "used", "to", "living", "alone."] },
    { t: "order", ko: "곧 익숙해질 거야.", w: ["You'll", "get", "used", "to", "it."] },
    { t: "order", ko: "그는 정장 입는 게 익숙하지 않아.", w: ["He's", "not", "used", "to", "wearing", "a", "suit."] },
    { t: "spot", s: "I'm used to work late at night.", bad: [3], fix: "I'm used to working late at night.", why: "be used to 뒤에는 -ing예요." },
    { t: "spot", s: "I am used to play the piano as a kid.", bad: [1], fix: "I used to play the piano as a kid.", why: "예전 습관이면 be 없이 used to + 원형이에요." },
    { t: "write", ko: "매운 음식에 익숙하지 않아.", a: ["I'm not used to spicy food / I am not used to spicy food / I'm not used to eating spicy food / I am not used to eating spicy food"] },
    { t: "write", ko: "새 일에 익숙해지고 있어.", a: ["I'm getting used to my new job / I am getting used to my new job / I'm getting used to the new job / I am getting used to the new job"] },
    { t: "write", ko: "예전엔 커피를 싫어했어.", a: ["I used to hate coffee / I used to dislike coffee / I didn't use to like coffee"] }
  ]
};
