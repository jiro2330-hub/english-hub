window.UNITS = window.UNITS || {};
window.UNITS[114] = {
  num: 114,
  hook: "in case는 '혹시 모르니까 미리'. if는 '그 일이 생기면 그때'",
  timeline: { title: "in case vs if", rows: [
    { label: "in case", boxes: ["지금 우산을 챙긴다", "←", "혹시 비 올까 봐"], hi: [0] },
    { label: "if", boxes: ["비가 오면", "→", "그때 우산을 산다"], hi: [2] }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["in case + 현재형", "혹시 ~할지 몰라서 (미리 대비)", "Take a jacket in case it gets cold."],
      ["in case + 과거형", "혹시 ~할까 봐 (과거에 대비)", "I wrote it down in case I forgot."],
      ["in case of + 명사", "~의 경우에 (안내문)", "In case of fire, use the stairs."],
      ["just in case", "만약을 위해", "I'll bring some cash, just in case."]
    ],
    note: "in case 뒤에 will을 쓰지 않아요: in case it will rain (✗)",
    modes: {
      "긍정": ["Take an umbrella **in case** it rains.", "I'll leave early **in case** there's traffic.", "Bring a charger, **just in case**."],
      "부정": ["I wrote it down **in case** I forgot.", "Lock the door **in case** someone comes.", "I didn't bring it — I should have, **just in case**."],
      "의문": ["Should I bring food **in case** we get hungry?", "Can I have your number **in case** I get lost?", "Why did you buy so much? — **Just in case**."]
    }
  },
  points: [
    {
      h: "in case: 미리 대비",
      body: "일어날지 모르는 일에 대비해서 지금 무언가를 해요.",
      ex: [
        ["I'll take my laptop **in case** I need to work.", "혹시 일해야 할지 몰라서 노트북 챙겨 갈게."],
        ["Save my number **in case** you need anything.", "필요한 거 있을지 모르니 내 번호 저장해 둬."]
      ],
      vs: [["Take a coat in case it will be cold.", "Take a coat in case it's cold."]]
    },
    {
      h: "in case vs if",
      body: "in case는 일이 일어나기 전에 행동, if는 일이 일어나면 그때 행동해요.",
      ex: [
        ["I'll buy some snacks **in case** the kids get hungry.", "애들 배고플까 봐 간식 사 둘게. (미리 산다)"],
        ["I'll buy some snacks **if** the kids get hungry.", "애들이 배고파하면 간식 살게. (그때 산다)"]
      ]
    },
    {
      h: "in case of / just in case",
      body: "in case of는 공지·안내문, just in case는 말끝에 '만약을 위해'예요.",
      ex: [
        ["**In case of** emergency, call 119.", "비상시에는 119에 전화하세요."],
        ["I don't think it'll rain, but take an umbrella **just in case**.", "비 안 올 것 같지만 혹시 모르니 우산 가져가."]
      ]
    }
  ],
  traps: [
    "in case = if (미국 일부 영어에서) — 시험에서는 '대비'의 뜻으로 구분하세요.",
    "Unit 115: unless / as long as"
  ],
  next: [115, 25],
  exercises: [
    {
      id: "114.1",
      instr: "in case를 써서 문장을 완성하세요. 빈칸 부분만 쓰세요.",
      items: [
        { n: 1, ex: true, q: "It might rain. Take an umbrella.\nTake an umbrella ___ .", a: ["in case it rains"] },
        { n: 2, q: "You might get hungry. Take a sandwich.\nTake a sandwich ___ .", a: ["in case you get hungry"] },
        { n: 3, q: "There might be traffic. Let's leave early.\nLet's leave early ___ .", a: ["in case there is traffic / in case there's traffic"] },
        { n: 4, q: "I thought I might forget it, so I wrote it down.\nI wrote it down ___ .", a: ["in case I forgot"] }
      ]
    },
    {
      id: "114.2",
      instr: "in case 또는 if를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I'll call you ___ I'm going to be late.", a: ["if"] },
        { n: 2, q: "Write down my address ___ you forget it.", a: ["in case"] },
        { n: 3, q: "___ you see Mina, say hi from me.", a: ["If"] },
        { n: 4, q: "I always carry some cash ___ my card doesn't work.", a: ["in case"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Take a jacket in case it ___ cold later.", o: ["will get", "gets", "got"], a: 1, why: "in case 뒤에는 현재형이에요." },
    { t: "mc", q: "I'll bring water ___ we get thirsty. (미리)", o: ["if", "in case", "in case of"], a: 1, why: "미리 대비는 in case예요." },
    { t: "mc", q: "___ fire, do not use the elevator.", o: ["In case", "In case of", "If"], a: 1, why: "명사 앞은 in case of예요." },
    { t: "order", ko: "혹시 일해야 할지 몰라서 노트북 챙겨 갈게.", w: ["I'll", "take", "my", "laptop", "in", "case", "I", "need", "to", "work."] },
    { t: "order", ko: "비상시에는 119에 전화하세요.", w: ["In", "case", "of", "emergency,", "call", "119."] },
    { t: "order", ko: "혹시 모르니 우산 가져가.", w: ["Take", "an", "umbrella", "just", "in", "case."] },
    { t: "spot", s: "Bring a map in case you will get lost.", bad: [6], fix: "Bring a map in case you get lost.", why: "in case 뒤에 will을 쓰지 않아요." },
    { t: "spot", s: "In case of it rains, we'll stay inside.", bad: [2], fix: "In case it rains, we'll stay inside.", why: "문장 앞에는 of 없이 in case예요." },
    { t: "write", ko: "만약을 위해 현금 좀 가져갈게.", a: ["I'll bring some cash, just in case / I will bring some cash, just in case / I'll take some cash, just in case / I'll bring some cash just in case / I'll take some cash just in case"] },
    { t: "write", ko: "혹시 길 잃을까 봐 번호 좀 줄래?", a: ["Can I have your number in case I get lost / Could I have your number in case I get lost / Can you give me your number in case I get lost"] },
    { t: "write", ko: "까먹을까 봐 적어 뒀어.", a: ["I wrote it down in case I forgot / I wrote it down in case I forget"] }
  ]
};
