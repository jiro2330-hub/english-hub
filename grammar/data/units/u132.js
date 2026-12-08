window.UNITS = window.UNITS || {};
window.UNITS[132] = {
  num: 132,
  hook: "말하다·쓰다·듣다는 to, 보다·겨냥하다는 at. 같은 동사도 전치사가 바뀌면 뜻이 달라져요",
  timeline: { title: "to와 at", rows: [
    { label: "to", boxes: ["talk / speak / listen / write / explain", "to", "사람"], hi: [1] },
    { label: "at", boxes: ["look / stare / glance / smile / laugh", "at", "대상"], hi: [1] },
    { label: "차이", boxes: ["throw to (받으라고)", "throw at (맞히려고)"], hi: [0, 1] }
  ] },
  form: {
    head: ["전치사", "동사"],
    rows: [
      ["to", "talk / speak to, listen to, write (a letter) to, apologize to, explain something to, describe something to, happen to, belong to"],
      ["at", "look / stare / glance at, laugh / smile at, aim / point / shoot at"],
      ["to vs at", "throw / shout to 사람 (전달) — throw / shout at 사람 (공격·화)"],
      ["전치사 없음", "call / phone / text someone, answer someone, discuss something"]
    ],
    note: "explain me (✗) → explain it to me (○) / discuss about (✗) → discuss it",
    modes: {
      "긍정": ["Can I **talk to** you for a minute?", "**Look at** this!", "Please **explain** it **to** me."],
      "부정": ["You're not **listening to** me.", "Don't **laugh at** him.", "I didn't **shout at** anyone."],
      "의문": ["Who does this bag **belong to**?", "What are you **looking at**?", "What **happened to** your arm?"]
    }
  },
  points: [
    {
      h: "to: 말·글·소리를 상대에게",
      body: "누구에게 말하고 쓰고 설명하고 사과하는지는 to예요.",
      ex: [
        ["I need to **talk to** you about something.", "너한테 할 얘기가 있어."],
        ["I **apologized to** her for being late.", "늦은 거 그녀에게 사과했어."],
        ["Could you **explain** this rule **to** me?", "이 규칙 좀 설명해 줄래?"]
      ],
      vs: [["Can you explain me this?", "Can you explain this to me?"]]
    },
    {
      h: "at: 시선·겨냥",
      body: "보거나 웃거나 겨누는 대상은 at이에요.",
      ex: [
        ["Why are you **staring at** me?", "왜 날 빤히 봐?"],
        ["Everyone **laughed at** his joke.", "다들 그의 농담에 웃었어."]
      ]
    },
    {
      h: "throw / shout: to vs at",
      body: "to는 받으라고·들으라고, at은 맞히려고·화나서예요.",
      ex: [
        ["**Throw** the ball **to** me!", "공 나한테 던져! (받게)"],
        ["Don't **shout at** me. I'm not deaf.", "나한테 소리 지르지 마. 귀 안 먹었어."]
      ]
    }
  ],
  traps: [
    "call / phone 뒤에는 to 없이: I'll call you. (call to you ✗)",
    "listen to music (listen music ✗)"
  ],
  next: [133, 136],
  exercises: [
    {
      id: "132.1",
      instr: "to 또는 at을 넣으세요. 필요 없으면 - 또는 x.",
      items: [
        { n: 1, ex: true, q: "Can I speak ___ the manager, please?", a: ["to"] },
        { n: 2, q: "Look ___ that beautiful sunset!", a: ["at"] },
        { n: 3, q: "I like listening ___ podcasts on the bus.", a: ["to"] },
        { n: 4, q: "Why are you laughing ___ me?", a: ["at"] },
        { n: 5, q: "Who does this umbrella belong ___ ?", a: ["to"] },
        { n: 6, q: "I'll call ___ you tonight.", a: ["-"] },
        { n: 7, q: "Can you explain the plan ___ everyone?", a: ["to"] },
        { n: 8, q: "Please don't shout ___ me. I'm trying my best.", a: ["at"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Can you explain this ___ ?", o: ["me", "to me", "at me"], a: 1, why: "explain something to 사람이에요." },
    { t: "mc", q: "What are you looking ___ ?", o: ["to", "at", "for at"], a: 1, why: "시선은 look at이에요." },
    { t: "mc", q: "I'll ___ you tomorrow.", o: ["call to", "call", "call at"], a: 1, why: "call은 전치사 없이 써요." },
    { t: "order", ko: "너한테 할 얘기가 있어.", w: ["I", "need", "to", "talk", "to", "you", "about", "something."] },
    { t: "order", ko: "왜 날 빤히 봐?", w: ["Why", "are", "you", "staring", "at", "me?"] },
    { t: "order", ko: "이 가방 누구 거야?", w: ["Who", "does", "this", "bag", "belong", "to?"] },
    { t: "spot", s: "He explained me the rules.", bad: [2], fix: "He explained the rules to me.", why: "explain + 것 + to 사람이에요." },
    { t: "spot", s: "I like listening music when I study.", bad: [2, 3], fix: "I like listening to music when I study.", why: "listen to예요." },
    { t: "write", ko: "늦은 거 그녀에게 사과했어.", a: ["I apologized to her for being late / I apologised to her for being late"] },
    { t: "write", ko: "나한테 소리 지르지 마.", a: ["Don't shout at me / Do not shout at me / Don't yell at me / Stop shouting at me"] },
    { t: "write", ko: "팔이 왜 그래?", a: ["What happened to your arm / What's wrong with your arm / What is wrong with your arm"] }
  ]
};
