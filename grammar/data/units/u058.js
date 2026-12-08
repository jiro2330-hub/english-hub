window.UNITS = window.UNITS || {};
window.UNITS[58] = {
  num: 58,
  hook: "like, love, hate는 -ing도 to도 OK. would like는 언제나 to",
  timeline: { title: "like 계열", rows: [
    { label: "평소 취향", boxes: ["like / love / hate", "+", "-ing / to"], hi: [2] },
    { label: "지금 바람", boxes: ["would like / love", "+", "to 원형"], hi: [2] },
    { label: "과거 아쉬움", boxes: ["would like", "+", "to have p.p."], hi: [2] }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["like / love / hate / prefer + -ing", "평소 즐기는 것 (취향)", "I love cooking."],
      ["like + to", "좋다고 생각해서 하는 것 (습관·선택)", "I like to get up early."],
      ["would like / love / hate + to", "지금·특정 상황의 바람", "I'd love to come!"],
      ["would like + to have p.p.", "그때 ~했으면 좋았을 텐데", "I'd like to have seen that show."]
    ],
    note: "enjoy, mind, can't stand는 -ing만. would like는 to만",
    modes: {
      "긍정": ["I **love traveling** alone.", "I**'d love to** visit Iceland.", "I **like to** check my email first thing."],
      "부정": ["I **hate waiting** in line.", "I **wouldn't like to** be famous.", "I **can't stand being** late."],
      "의문": ["**Do** you **like cooking**?", "**Would** you **like to** join us?", "What **would** you **like to** do tonight?"]
    }
  },
  points: [
    {
      h: "평소 취향: like -ing / like to",
      body: "둘 다 쓸 수 있어요. -ing는 즐기는 느낌, to는 '좋은 선택이라 그렇게 한다'는 느낌이 조금 더 있어요.",
      ex: [
        ["I **love watching** old movies on rainy days.", "비 오는 날 옛날 영화 보는 걸 좋아해."],
        ["I **like to save** some money every month.", "매달 조금씩 저축하는 걸 좋아해. (좋은 습관이라)"],
        ["I **can't stand waiting** in long lines.", "긴 줄 서는 거 진짜 못 참아."]
      ]
    },
    {
      h: "지금 바람: would like to",
      body: "would like / love / hate / prefer 뒤에는 항상 to예요. 공손하게 원하는 걸 말할 때 써요.",
      ex: [
        ["**I'd like to** book a table for two.", "두 명 자리 예약하고 싶어요."],
        ["**I'd love to** come to your wedding!", "결혼식 꼭 가고 싶어!"],
        ["**Would you like to** see the menu?", "메뉴 보시겠어요?"]
      ],
      vs: [["I would like going to Japan.", "I would like to go to Japan."]]
    },
    {
      h: "그때 ~했더라면: would like to have p.p.",
      body: "과거에 하지 못한 일에 대한 아쉬움이에요.",
      ex: [
        ["**I'd like to have seen** your face when you heard the news!", "그 소식 들었을 때 네 얼굴 봤으면 좋았을 텐데!"],
        ["**I'd love to have gone**, but I was working.", "가고 싶었는데 일하는 중이었어."]
      ]
    }
  ],
  traps: [
    "Do you like ~? (평소 취향)과 Would you like ~? (지금 원하는지)를 구분하세요.",
    "can't stand, enjoy, mind는 -ing만 와요."
  ],
  next: [59, 37],
  exercises: [
    {
      id: "58.1",
      instr: "괄호의 동사를 알맞은 형태로 넣으세요. 둘 다 되는 곳도 있어요.",
      items: [
        { n: 1, ex: true, q: "I love ___ (cook) for my friends.", a: ["cooking / to cook"] },
        { n: 2, q: "I'd love ___ (visit) Iceland one day.", a: ["to visit"] },
        { n: 3, q: "I can't stand ___ (wait) for people who are late.", a: ["waiting"] },
        { n: 4, q: "Would you like ___ (join) us for dinner?", a: ["to join"] },
        { n: 5, q: "Jun hates ___ (get) up early.", a: ["getting / to get"] },
        { n: 6, q: "I enjoy ___ (walk) by the river in the evening.", a: ["walking"] },
        { n: 7, q: "I'd like ___ (have) seen that concert, but I was sick.", a: ["to have"] }
      ]
    },
    {
      id: "58.2",
      instr: "Do you like 또는 Would you like로 질문을 완성하세요.",
      items: [
        { n: 1, ex: true, q: "(평소 취향) ___ watching horror movies?", a: ["Do you like"] },
        { n: 2, q: "(지금 권함) ___ something to drink?", a: ["Would you like"] },
        { n: 3, q: "(지금 초대) ___ to come to my party?", a: ["Would you like"] },
        { n: 4, q: "(평소 취향) ___ spicy food?", a: ["Do you like"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I'd like ___ a table for two, please.", o: ["booking", "to book", "book"], a: 1, why: "would like 뒤에는 to예요." },
    { t: "mc", q: "I can't stand ___ to loud music.", o: ["to listen", "listening", "listen"], a: 1, why: "can't stand 뒤에는 -ing예요." },
    { t: "mc", q: "'___ coffee?' 'Yes, I drink it every day.'", o: ["Would you like", "Do you like", "Are you like"], a: 1, why: "평소 취향을 묻는 건 Do you like예요." },
    { t: "order", ko: "결혼식 꼭 가고 싶어!", w: ["I'd", "love", "to", "come", "to", "your", "wedding!"] },
    { t: "order", ko: "긴 줄 서는 거 진짜 못 참아.", w: ["I", "can't", "stand", "waiting", "in", "long", "lines."] },
    { t: "order", ko: "메뉴 보시겠어요?", w: ["Would", "you", "like", "to", "see", "the", "menu?"] },
    { t: "spot", s: "I would like visiting Paris.", bad: [3], fix: "I would like to visit Paris.", why: "would like 뒤에는 to + 원형이에요." },
    { t: "spot", s: "Do you like some tea? I just made it.", bad: [0], fix: "Would you like some tea? I just made it.", why: "지금 권할 땐 Would you like예요." },
    { t: "write", ko: "두 명 자리 예약하고 싶어요.", a: ["I'd like to book a table for two / I would like to book a table for two / I'd like to make a reservation for two / I would like to make a reservation for two / I'd like to reserve a table for two"] },
    { t: "write", ko: "비 오는 날 영화 보는 걸 좋아해.", a: ["I love watching movies on rainy days / I like watching movies on rainy days / I love to watch movies on rainy days / I like to watch movies on rainy days / I like watching films on rainy days / I love watching films on rainy days"] },
    { t: "write", ko: "가고 싶었는데 일하는 중이었어.", a: ["I'd love to have gone, but I was working / I would love to have gone, but I was working / I'd like to have gone, but I was working / I wanted to go, but I was working / I wanted to go but I was working"] }
  ]
};
