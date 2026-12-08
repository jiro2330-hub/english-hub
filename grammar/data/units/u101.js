window.UNITS = window.UNITS || {};
window.UNITS[101] = {
  num: 101,
  hook: "good의 부사는 well. hard, fast, late는 모양 그대로 부사이고, hardly·lately는 뜻이 완전히 달라요",
  timeline: { title: "모양이 같거나 뜻이 바뀌는 부사", rows: [
    { label: "불규칙", boxes: ["good", "→", "well"], hi: [2] },
    { label: "그대로", boxes: ["hard / fast / late", "→", "hard / fast / late"], hi: [2] },
    { label: "뜻 변화", boxes: ["hard (열심히)", "≠", "hardly (거의 ~않다)"], hi: [2] }
  ] },
  form: {
    head: ["형용사", "부사", "주의"],
    rows: [
      ["good", "well", "well은 '건강한'이라는 형용사도 됨: I'm not well."],
      ["hard", "hard", "hardly = 거의 ~않다"],
      ["fast", "fast", "fastly (✗)"],
      ["late", "late", "lately = 최근에"],
      ["early / daily / straight", "early / daily / straight", "모양 그대로"]
    ],
    note: "hardly는 부정어라 not과 같이 쓰지 않아요: I hardly know him.",
    modes: {
      "긍정": ["She sings really **well**.", "He works **hard**.", "I got up **late** today."],
      "부정": ["I **hardly** slept last night.", "I don't feel **well**.", "I haven't seen him **lately**."],
      "의문": ["Did you sleep **well**?", "Why are you driving so **fast**?", "What have you been doing **lately**?"]
    }
  },
  points: [
    {
      h: "good → well",
      body: "good은 형용사, 동작을 꾸밀 땐 well이에요. 단, '몸이 괜찮은'의 well은 형용사예요.",
      ex: [
        ["Mina is a **good** cook. She cooks **well**.", "미나는 요리를 잘해."],
        ["\"How are you?\" \"I'm not very **well**.\"", "\"어때?\" \"몸이 좀 안 좋아.\""],
        ["She has a **well-paid** job. (p.p. 앞에도 well)", "그녀는 보수가 좋은 일을 해."]
      ],
      vs: [["You did good on the test.", "You did well on the test."]]
    },
    {
      h: "hard / fast / late는 그대로",
      body: "형용사와 부사 모양이 같아요. -ly를 붙이면 안 되거나 뜻이 바뀌어요.",
      ex: [
        ["She studied really **hard** for the exam.", "그녀는 시험을 위해 정말 열심히 공부했어."],
        ["Don't drive so **fast**!", "그렇게 빨리 운전하지 마!"],
        ["The train arrived **late**.", "기차가 늦게 도착했어."]
      ]
    },
    {
      h: "hardly / lately: 다른 뜻",
      body: "hardly는 '거의 ~않다', lately는 '최근에'예요. hardly any / hardly ever도 자주 써요.",
      ex: [
        ["I **hardly** know him. We've met only once.", "그 사람 거의 몰라. 한 번 만났어."],
        ["There's **hardly any** milk left.", "우유가 거의 안 남았어."],
        ["I **hardly ever** eat fast food.", "패스트푸드는 거의 안 먹어."],
        ["Have you seen any good movies **lately**?", "최근에 좋은 영화 봤어?"]
      ],
      vs: [["I worked hardly all day.", "I worked hard all day."]]
    }
  ],
  traps: [
    "I can hardly hear you = 거의 안 들려 (can't hardly ✗)",
    "nearly(거의 ~할 뻔) ≠ hardly(거의 ~않다)"
  ],
  next: [100, 102],
  exercises: [
    {
      id: "101.1",
      instr: "good 또는 well을 넣으세요.",
      items: [
        { n: 1, ex: true, q: "Jun speaks English very ___ .", a: ["well"] },
        { n: 2, q: "That's a ___ idea!", a: ["good"] },
        { n: 3, q: "I didn't sleep ___ last night.", a: ["well"] },
        { n: 4, q: "\"Are you ___ ?\" \"No, I have a cold.\"", a: ["well"] },
        { n: 5, q: "The movie was really ___ .", a: ["good"] }
      ]
    },
    {
      id: "101.2",
      instr: "hard / hardly / late / lately 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "He's been working ___ all week.", a: ["hard"] },
        { n: 2, q: "I can ___ hear you. Can you speak up?", a: ["hardly"] },
        { n: 3, q: "I've been really busy ___ .", a: ["lately"] },
        { n: 4, q: "Sorry I'm ___ . The bus didn't come.", a: ["late"] },
        { n: 5, q: "There's ___ any coffee left.", a: ["hardly"] },
        { n: 6, q: "It's raining ___ . Take an umbrella.", a: ["hard"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "You did ___ on the test!", o: ["good", "well", "goodly"], a: 1, why: "동사 did를 꾸미니 부사 well이에요." },
    { t: "mc", q: "I ___ know anyone here.", o: ["hard", "hardly", "don't hardly"], a: 1, why: "거의 ~않다는 hardly예요. not과 같이 쓰지 않아요." },
    { t: "mc", q: "He runs very ___ .", o: ["fast", "fastly", "faster"], a: 0, why: "fast는 부사도 fast예요." },
    { t: "order", ko: "그 사람 거의 몰라.", w: ["I", "hardly", "know", "him."] },
    { t: "order", ko: "최근에 좋은 영화 봤어?", w: ["Have", "you", "seen", "any", "good", "movies", "lately?"] },
    { t: "order", ko: "그녀는 정말 열심히 공부했어.", w: ["She", "studied", "really", "hard."] },
    { t: "spot", s: "I studied hardly for the test.", bad: [2], fix: "I studied hard for the test.", why: "열심히는 hard예요. hardly는 '거의 ~않다'예요." },
    { t: "spot", s: "She plays the piano very good.", bad: [5], fix: "She plays the piano very well.", why: "동작을 꾸미니 well이에요." },
    { t: "write", ko: "잘 잤어?", a: ["Did you sleep well"] },
    { t: "write", ko: "우유가 거의 안 남았어.", a: ["There's hardly any milk left / There is hardly any milk left / There's almost no milk left / There is almost no milk left"] },
    { t: "write", ko: "패스트푸드는 거의 안 먹어.", a: ["I hardly ever eat fast food / I rarely eat fast food / I almost never eat fast food / I seldom eat fast food"] }
  ]
};
