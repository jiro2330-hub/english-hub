window.UNITS = window.UNITS || {};
window.UNITS[96] = {
  num: 96,
  hook: "most of whom, all of which처럼 수량 + of + 관계사, 그리고 앞 문장 전체를 받는 which",
  timeline: { title: "덧붙이는 절 심화", rows: [
    { label: "수량", boxes: ["20 people,", "most of whom", "I knew"], hi: [1] },
    { label: "문장 전체", boxes: ["He was late,", "which", "annoyed me"], hi: [1] },
    { label: "전치사", boxes: ["the team,", "for which", "I work"], hi: [1] }
  ] },
  form: {
    head: ["모양", "예"],
    rows: [
      ["수량 + of + whom (사람)", "I have two brothers, both of whom are doctors."],
      ["수량 + of + which (사물)", "He has three cars, none of which he drives."],
      ["전치사 + whom / which (격식)", "the company for which I work"],
      ["…, which (= 그리고 그 사실은)", "It rained all day, which was a shame."]
    ],
    note: "앞 문장 전체를 받을 땐 what이 아니라 which: He apologized, what was nice (✗)",
    modes: {
      "긍정": ["I met ten people, **most of whom** were students.", "She passed, **which** surprised everyone.", "I bought three books, **all of which** were cheap."],
      "부정": ["He has two sisters, **neither of whom** lives nearby.", "The bus was late, **which** wasn't unusual.", "I tried five keys, **none of which** worked."],
      "의문": ["You quit your job, **which** means what exactly?", "Who are the guests, **some of whom** I don't know?", "He forgot, **which** is typical, isn't it?"]
    }
  },
  points: [
    {
      h: "수량 + of + whom / which",
      body: "all, most, some, none, both, neither, many, half, one + of whom / which로 무리 중 일부를 말해요.",
      ex: [
        ["I have a lot of friends, **most of whom** I met at university.", "친구가 많은데, 대부분 대학에서 만났어."],
        ["They showed us five apartments, **none of which** we liked.", "집을 다섯 군데 보여 줬는데 마음에 드는 게 하나도 없었어."]
      ],
      vs: [["two sons, both of them are tall", "two sons, both of whom are tall"]]
    },
    {
      h: "앞 문장 전체를 받는 which",
      body: "쉼표 + which로 '그래서 / 그건'처럼 앞 문장 내용 전체에 코멘트를 달아요.",
      ex: [
        ["Jun didn't call me back, **which** was strange.", "준이 다시 전화를 안 했는데, 이상했어."],
        ["The flight was canceled, **which** meant we had to stay another night.", "비행기가 취소돼서 하룻밤 더 묵어야 했어."]
      ],
      vs: [["She smiled, what made me happy.", "She smiled, which made me happy."]]
    }
  ],
  traps: [
    "of them으로 쓰면 새 문장이라 and가 필요해요: two sons, and both of them are tall",
    "회화에선 which 절이 자주 쓰여요: …, which is great!"
  ],
  next: [95, 97],
  exercises: [
    {
      id: "96.1",
      instr: "of whom / of which를 써서 빈칸을 채우세요.",
      items: [
        { n: 1, ex: true, q: "Fifty people applied. Most of them were students.\nFifty people applied, most ___ were students.", a: ["of whom"] },
        { n: 2, q: "I bought five lottery tickets. None of them won.\nI bought five lottery tickets, none ___ won.", a: ["of which"] },
        { n: 3, q: "She has two sons. Both of them live abroad.\nShe has two sons, both ___ live abroad.", a: ["of whom"] },
        { n: 4, q: "We tried three restaurants. All of them were full.\nWe tried three restaurants, all ___ were full.", a: ["of which"] }
      ]
    },
    {
      id: "96.2",
      instr: "문장 전체를 받는 which로 빈칸을 채우세요.",
      items: [
        { n: 1, ex: true, q: "It rained all weekend. That was a shame.\nIt rained all weekend, ___ a shame.", a: ["which was"] },
        { n: 2, q: "He apologized. That was nice of him.\nHe apologized, ___ nice of him.", a: ["which was"] },
        { n: 3, q: "My phone died. That meant I couldn't call anyone.\nMy phone died, ___ I couldn't call anyone.", a: ["which meant"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I have three sisters, all of ___ are married.", o: ["them", "whom", "who"], a: 1, why: "of 뒤 사람 관계사는 whom이에요." },
    { t: "mc", q: "She passed the exam, ___ surprised everyone.", o: ["what", "which", "that"], a: 1, why: "앞 문장 전체를 받는 건 which예요." },
    { t: "mc", q: "I read four books, none of ___ were interesting.", o: ["whom", "which", "them"], a: 1, why: "사물이니 of which예요." },
    { t: "order", ko: "친구가 많은데, 대부분 대학에서 만났어.", w: ["I", "have", "a", "lot", "of", "friends,", "most", "of", "whom", "I", "met", "at", "university."] },
    { t: "order", ko: "준이 다시 전화를 안 했는데, 이상했어.", w: ["Jun", "didn't", "call", "me", "back,", "which", "was", "strange."] },
    { t: "order", ko: "열쇠를 다섯 개 써 봤는데 하나도 안 맞았어.", w: ["I", "tried", "five", "keys,", "none", "of", "which", "worked."] },
    { t: "spot", s: "He forgot my birthday, what made me sad.", bad: [4], fix: "He forgot my birthday, which made me sad.", why: "앞 문장 전체를 받는 건 which예요." },
    { t: "spot", s: "I have two brothers, both of who are tall.", bad: [6], fix: "I have two brothers, both of whom are tall.", why: "전치사 of 뒤에는 whom이에요." },
    { t: "write", ko: "그녀가 웃었는데, 그게 날 행복하게 했어.", a: ["She smiled, which made me happy / She laughed, which made me happy"] },
    { t: "write", ko: "비행기가 취소돼서 하룻밤 더 묵어야 했어.", a: ["The flight was canceled, which meant we had to stay another night / The flight was cancelled, which meant we had to stay another night / The flight was canceled, so we had to stay another night / The flight was cancelled, so we had to stay another night"] },
    { t: "write", ko: "그는 아들이 둘 있는데 둘 다 의사야.", a: ["He has two sons, both of whom are doctors / He has two sons, and both of them are doctors / He has two sons, and they are both doctors"] }
  ]
};
