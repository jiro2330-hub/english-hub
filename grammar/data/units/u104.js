window.UNITS = window.UNITS || {};
window.UNITS[104] = {
  num: 104,
  hook: "quite, pretty, rather, fairly는 모두 '꽤'. 하지만 세기와 느낌이 조금씩 달라요",
  timeline: { title: "꽤 ~한 정도", left: "약함", right: "강함", scale: [
    { v: 20, label: "fairly", sub: "그럭저럭" },
    { v: 50, label: "quite / pretty", sub: "꽤 (회화)" },
    { v: 78, label: "rather", sub: "생각보다 꽤 (주로 부정)" },
    { v: 96, label: "quite (+ 극단)", sub: "완전히" }
  ] },
  form: {
    head: ["단어", "느낌", "예"],
    rows: [
      ["fairly", "가장 약함, 그럭저럭", "My English is fairly good."],
      ["quite / pretty", "꽤 (pretty는 구어체)", "It's quite / pretty cold."],
      ["rather", "생각보다 꽤, 주로 부정적", "It's rather expensive."],
      ["quite + 극단 형용사", "완전히", "quite right, quite sure, quite impossible"]
    ],
    note: "어순: quite a nice day (a quite nice day도 가능하지만 quite a가 흔함)",
    modes: {
      "긍정": ["The test was **quite** easy.", "It's **pretty** cold today.", "The movie was **rather** long."],
      "부정": ["I'm not **quite** sure.", "That's not **quite** right.", "The hotel wasn't **quite** what I expected."],
      "의문": ["Is it **quite** far?", "Are you **quite** sure?", "Isn't it **rather** late?"]
    }
  },
  points: [
    {
      h: "quite / pretty: 꽤",
      body: "보통보다 좀 더라는 뜻이에요. pretty는 말할 때 많이 써요.",
      ex: [
        ["The restaurant was **quite** busy.", "식당이 꽤 붐볐어."],
        ["I'm **pretty** sure he's right.", "그 사람 말이 맞을 거야. (꽤 확신해)"],
        ["It's **quite a** long way from here.", "여기서 꽤 멀어."]
      ]
    },
    {
      h: "rather: 예상보다, 주로 아쉬움",
      body: "부정적이거나 예상 밖의 정도에 자주 써요.",
      ex: [
        ["It's **rather** cold for May.", "5월치고는 꽤 춥네."],
        ["The instructions were **rather** confusing.", "설명이 좀 헷갈렸어."]
      ]
    },
    {
      h: "quite = 완전히",
      body: "sure, right, different, impossible, amazing 같은 단어 앞의 quite는 '완전히'예요.",
      ex: [
        ["You're **quite** right.", "네 말이 전적으로 맞아."],
        ["I'm not **quite** ready yet.", "아직 완전히 준비된 건 아니야."]
      ],
      vs: [["It's fairly impossible.", "It's quite impossible."]]
    }
  ],
  traps: [
    "not quite = 완전히는 아닌: not quite finished",
    "would rather (Unit 59)와 다른 rather예요."
  ],
  next: [103, 105],
  exercises: [
    {
      id: "104.1",
      instr: "괄호 안에서 더 자연스러운 것을 고르세요.",
      items: [
        { n: 1, ex: true, q: "I'm not ___ sure what you mean. (quite / fairly)", a: ["quite"] },
        { n: 2, q: "You're ___ right. I was wrong. (quite / fairly)", a: ["quite"] },
        { n: 3, q: "The hotel was ___ expensive. We didn't expect that. (rather / fairly)", a: ["rather"] },
        { n: 4, q: "It's ___ a nice day today. (quite / pretty)", a: ["quite"] },
        { n: 5, q: "I'm ___ sure I locked the door. (pretty / rather)", a: ["pretty / quite"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I'm not ___ ready yet.", o: ["quite", "fairly", "rather"], a: 0, why: "not quite = 완전히는 아닌이에요." },
    { t: "mc", q: "It's ___ a long trip.", o: ["quite", "very", "fairly"], a: 0, why: "quite a + 명사 순서가 자연스러워요." },
    { t: "mc", q: "\"Is this right?\" \"Yes, you're ___ right.\"", o: ["fairly", "quite", "rather"], a: 1, why: "right 앞의 quite는 '완전히'예요." },
    { t: "order", ko: "식당이 꽤 붐볐어.", w: ["The", "restaurant", "was", "quite", "busy."] },
    { t: "order", ko: "그 사람 말이 맞을 거야.", w: ["I'm", "pretty", "sure", "he's", "right."] },
    { t: "order", ko: "5월치고는 꽤 춥네.", w: ["It's", "rather", "cold", "for", "May."] },
    { t: "spot", s: "It was a quite good movie.", bad: [2, 3], fix: "It was quite a good movie.", why: "quite a + 형용사 + 명사 순서가 자연스러워요." },
    { t: "spot", s: "I'm not fairly sure about that.", bad: [2], fix: "I'm not quite sure about that.", why: "not quite sure가 자연스러워요." },
    { t: "write", ko: "여기서 꽤 멀어.", a: ["It's quite far from here / It's pretty far from here / It's quite a long way from here / It's rather far from here"] },
    { t: "write", ko: "네 말이 전적으로 맞아.", a: ["You're quite right / You are quite right / You're absolutely right / You are absolutely right / You're completely right"] },
    { t: "write", ko: "아직 완전히 준비된 건 아니야.", a: ["I'm not quite ready yet / I am not quite ready yet / I'm not completely ready yet"] }
  ]
};
