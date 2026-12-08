window.UNITS = window.UNITS || {};
window.UNITS[102] = {
  num: 102,
  hook: "so는 형용사·부사 앞, such는 명사 앞. 둘 다 '그렇게나'라는 감탄이에요",
  timeline: { title: "so / such", rows: [
    { label: "so", boxes: ["so", "kind / quickly"], hi: [0] },
    { label: "such", boxes: ["such", "a kind person"], hi: [0] },
    { label: "결과", boxes: ["so tired", "that", "I fell asleep"], hi: [1] }
  ] },
  form: {
    head: ["모양", "예"],
    rows: [
      ["so + 형용사 / 부사", "It's so hot. She speaks so fast."],
      ["such + (a / an) + (형용사) + 명사", "It's such a hot day. They're such nice people."],
      ["so + many / much / few / little + 명사", "so many people, so much time"],
      ["so / such … that ~", "It was so cold that we stayed in."]
    ],
    note: "such a 순서: such a nice day (a such nice day ✗ / so nice a day는 격식)",
    modes: {
      "긍정": ["The view was **so** beautiful.", "It was **such a** beautiful view.", "There were **so many** people."],
      "부정": ["I didn't know it was **so** far.", "I've never seen **such** a mess.", "It's not **such a** big deal."],
      "의문": ["Why are you **so** angry?", "Why is it **such a** problem?", "Was it really **so** expensive?"]
    }
  },
  points: [
    {
      h: "so + 형용사 / 부사",
      body: "명사 없이 형용사·부사만 있을 때 so예요.",
      ex: [
        ["I'm **so** tired today.", "오늘 너무 피곤해."],
        ["Why are you walking **so** slowly?", "왜 그렇게 천천히 걸어?"],
        ["I've never been **so** happy.", "이렇게 행복한 적 없었어."]
      ]
    },
    {
      h: "such + 명사",
      body: "명사가 있으면 such예요. 단수 셀 수 있는 명사엔 such a / an.",
      ex: [
        ["It's **such a** nice day!", "날씨 정말 좋다!"],
        ["They're **such** friendly people.", "다들 정말 친절한 사람들이야."],
        ["I had **such** fun last night.", "어젯밤 너무 재밌었어."]
      ],
      vs: [["It was so a good movie.", "It was such a good movie. / The movie was so good."]]
    },
    {
      h: "so / such … that",
      body: "'너무 ~해서 ~했다'는 결과를 붙여요. that은 생략 가능해요.",
      ex: [
        ["The soup was **so** spicy **(that)** I couldn't finish it.", "수프가 너무 매워서 다 못 먹었어."],
        ["It was **such** a long flight **(that)** I watched four movies.", "비행이 너무 길어서 영화를 네 편이나 봤어."]
      ]
    }
  ],
  traps: [
    "so much / so many + 명사: so many questions (such many ✗)",
    "such a lot of (= so many / so much)"
  ],
  next: [103, 101],
  exercises: [
    {
      id: "102.1",
      instr: "so / such / such a 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "It's ___ hot today. Let's go swimming.", a: ["so"] },
        { n: 2, q: "She's ___ good teacher. Everyone loves her.", a: ["such a"] },
        { n: 3, q: "I've never heard ___ beautiful music.", a: ["such"] },
        { n: 4, q: "Why do you always drive ___ fast?", a: ["so"] },
        { n: 5, q: "There were ___ many people that we couldn't get in.", a: ["so"] },
        { n: 6, q: "We had ___ great time in Busan.", a: ["such a"] },
        { n: 7, q: "The exam was ___ difficult that nobody passed.", a: ["so"] },
        { n: 8, q: "They're ___ nice neighbors.", a: ["such"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "It was ___ a boring movie.", o: ["so", "such", "very"], a: 1, why: "a + 명사 앞에는 such예요." },
    { t: "mc", q: "I'm ___ hungry I could eat a horse.", o: ["such", "so", "such a"], a: 1, why: "형용사만 있으면 so예요." },
    { t: "mc", q: "I have ___ much work to do.", o: ["such", "so", "such a"], a: 1, why: "much / many 앞에는 so예요." },
    { t: "order", ko: "날씨 정말 좋다!", w: ["It's", "such", "a", "nice", "day!"] },
    { t: "order", ko: "수프가 너무 매워서 다 못 먹었어.", w: ["The", "soup", "was", "so", "spicy", "that", "I", "couldn't", "finish", "it."] },
    { t: "order", ko: "왜 그렇게 천천히 걸어?", w: ["Why", "are", "you", "walking", "so", "slowly?"] },
    { t: "spot", s: "She's so a talented singer.", bad: [1, 2], fix: "She's such a talented singer.", why: "a + 명사 앞에는 such a예요." },
    { t: "spot", s: "There were such many cars on the road.", bad: [2, 3], fix: "There were so many cars on the road.", why: "many 앞에는 so예요." },
    { t: "write", ko: "오늘 너무 피곤해.", a: ["I'm so tired today / I am so tired today / I'm really tired today / I'm very tired today"] },
    { t: "write", ko: "어젯밤 너무 재밌었어.", a: ["I had such fun last night / I had so much fun last night / I had such a good time last night / I had such a great time last night"] },
    { t: "write", ko: "별일 아니야.", a: ["It's not such a big deal / It's not a big deal / It isn't such a big deal / It isn't a big deal / It's no big deal"] }
  ]
};
