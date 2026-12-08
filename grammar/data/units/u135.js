window.UNITS = window.UNITS || {};
window.UNITS[135] = {
  num: 135,
  hook: "accuse of, pay for, suffer from, depend on — 동사의 '짝꿍 전치사' 모음 1",
  timeline: { title: "동사 + of / for / from / on", rows: [
    { label: "of", boxes: ["accuse / suspect / consist / approve", "of"], hi: [1] },
    { label: "for", boxes: ["pay / thank / blame / apologize", "for"], hi: [1] },
    { label: "from", boxes: ["suffer / protect / prevent", "from"], hi: [1] },
    { label: "on", boxes: ["depend / rely / spend / concentrate", "on"], hi: [1] }
  ] },
  form: {
    head: ["전치사", "동사", "예"],
    rows: [
      ["of", "accuse A of, suspect A of, consist of, approve of, die of", "The team consists of five people."],
      ["for", "pay for, thank A for, blame A for, apologize for, forgive A for", "Who paid for dinner?"],
      ["from", "suffer from, protect A from, prevent A from, borrow A from", "She suffers from migraines."],
      ["on", "depend / rely on, spend 돈·시간 on, concentrate on, insist on, congratulate A on", "It depends on the weather."]
    ],
    note: "It depends on … / It depends. (전치사 없이 짧게)",
    modes: {
      "긍정": ["I **paid for** the tickets.", "It **depends on** the price.", "She **suffers from** allergies."],
      "부정": ["Don't **blame** me **for** that.", "I can't **concentrate on** my work.", "My parents don't **approve of** my plan."],
      "의문": ["How much did you **pay for** it?", "Can I **rely on** you?", "What does the meal **consist of**?"]
    }
  },
  points: [
    {
      h: "pay for / spend on",
      body: "돈을 내는 대상은 pay for, 돈·시간을 쓰는 대상은 spend on이에요.",
      ex: [
        ["How much did you **pay for** your phone?", "폰 얼마 주고 샀어?"],
        ["I **spend** too much money **on** coffee.", "커피에 돈을 너무 많이 써."]
      ],
      vs: [["I paid the tickets.", "I paid for the tickets."]]
    },
    {
      h: "depend on / rely on",
      body: "~에 달려 있다, ~에 의지하다예요.",
      ex: [
        ["\"Are you coming?\" \"It **depends on** the weather.\"", "\"올 거야?\" \"날씨 봐서.\""],
        ["You can always **rely on** me.", "언제든 나한테 기대도 돼."]
      ],
      vs: [["It depends of you.", "It depends on you."]]
    },
    {
      h: "suffer from / accuse of / blame for",
      body: "병·고통은 from, 혐의는 of, 탓은 for예요.",
      ex: [
        ["Many people **suffer from** back pain.", "많은 사람이 허리 통증에 시달려."],
        ["They **accused** him **of** cheating.", "그들은 그가 부정행위를 했다고 비난했어."],
        ["Don't **blame** yourself **for** what happened.", "일어난 일로 자책하지 마."]
      ]
    }
  ],
  traps: [
    "pay + 사람 / 돈 / 청구서 (전치사 없음): pay the bill, pay me $10",
    "Unit 62: 동사 + 전치사 + -ing"
  ],
  next: [134, 136],
  exercises: [
    {
      id: "135.1",
      instr: "of / for / from / on 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "How much did you pay ___ those shoes?", a: ["for"] },
        { n: 2, q: "My grandpa suffers ___ high blood pressure.", a: ["from"] },
        { n: 3, q: "\"Are you going out tonight?\" \"It depends ___ how I feel.\"", a: ["on"] },
        { n: 4, q: "The police accused her ___ stealing.", a: ["of"] },
        { n: 5, q: "I can't concentrate ___ my homework with this noise.", a: ["on"] },
        { n: 6, q: "Thank you ___ your help.", a: ["for"] },
        { n: 7, q: "The test consists ___ three parts.", a: ["of"] },
        { n: 8, q: "Sunscreen protects your skin ___ the sun.", a: ["from"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "It depends ___ the weather.", o: ["of", "on", "from"], a: 1, why: "depend on이에요." },
    { t: "mc", q: "Who's going to pay ___ dinner?", o: ["-", "for", "on"], a: 1, why: "돈 내는 대상은 pay for예요." },
    { t: "mc", q: "He suffers ___ headaches.", o: ["of", "from", "with"], a: 1, why: "suffer from이에요." },
    { t: "order", ko: "커피에 돈을 너무 많이 써.", w: ["I", "spend", "too", "much", "money", "on", "coffee."] },
    { t: "order", ko: "언제든 나한테 기대도 돼.", w: ["You", "can", "always", "rely", "on", "me."] },
    { t: "order", ko: "일어난 일로 자책하지 마.", w: ["Don't", "blame", "yourself", "for", "what", "happened."] },
    { t: "spot", s: "It depends of the price.", bad: [2], fix: "It depends on the price.", why: "depend on이에요." },
    { t: "spot", s: "I paid the concert tickets online.", bad: [1], fix: "I paid for the concert tickets online.", why: "사는 물건 앞에는 pay for예요." },
    { t: "write", ko: "폰 얼마 주고 샀어?", a: ["How much did you pay for your phone / How much did you pay for the phone / How much was your phone"] },
    { t: "write", ko: "집중이 안 돼.", a: ["I can't concentrate / I cannot concentrate / I can't focus / I can't concentrate on anything"] },
    { t: "write", ko: "도와줘서 고마워.", a: ["Thank you for your help / Thanks for your help / Thank you for helping me / Thanks for helping me"] }
  ]
};
