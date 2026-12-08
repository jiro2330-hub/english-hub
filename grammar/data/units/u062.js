window.UNITS = window.UNITS || {};
window.UNITS[62] = {
  num: 62,
  hook: "동사에 붙어 다니는 전치사가 있어요. 그 뒤에 동사가 오면 -ing",
  timeline: { title: "동사 + 전치사 + -ing", rows: [
    { label: "기본", boxes: ["think", "about", "moving"], hi: [2] },
    { label: "사람 끼움", boxes: ["thank", "you", "for", "coming"], hi: [3] },
    { label: "막기", boxes: ["stop", "him", "from", "leaving"], hi: [3] }
  ] },
  form: {
    head: ["모양", "예"],
    rows: [
      ["동사 + 전치사 + -ing", "succeed in, insist on, think about, dream of, approve of, feel like, apologize for"],
      ["동사 + 사람 + 전치사 + -ing", "accuse A of, congratulate A on, thank A for, stop / prevent A from, blame A for"],
      ["수동태로 바꾸면", "He was accused of lying."]
    ],
    note: "feel like -ing = ~하고 싶다: I don't feel like cooking tonight.",
    modes: {
      "긍정": ["I'm **thinking about changing** jobs.", "**Thank** you **for helping** me.", "She **insisted on paying**."],
      "부정": ["I **don't feel like going** out.", "Nothing can **stop** me **from trying**.", "He **didn't apologize for being** late."],
      "의문": ["What are you **thinking of doing**?", "Do you **feel like having** pizza?", "Who **blamed** you **for losing** it?"]
    }
  },
  points: [
    {
      h: "동사 + 전치사 + -ing",
      body: "전치사가 동사와 한 덩어리로 다녀요. 전치사 뒤라서 -ing가 와요.",
      ex: [
        ["She finally **succeeded in getting** the job.", "그녀는 결국 그 일자리를 얻는 데 성공했어."],
        ["He **insisted on driving** me home.", "그는 날 집까지 태워다 주겠다고 고집했어."],
        ["I **don't feel like cooking** tonight. Let's order in.", "오늘 밤엔 요리하기 싫어. 시켜 먹자."]
      ],
      vs: [["She succeeded to pass the exam.", "She succeeded in passing the exam."]]
    },
    {
      h: "동사 + 사람 + 전치사 + -ing",
      body: "누군가에게 무엇에 대해 고마워하거나 탓하거나 막을 때, 사람이 중간에 들어가요.",
      ex: [
        ["**Thank** you **for inviting** me.", "초대해 줘서 고마워."],
        ["They **accused** him **of stealing** the money.", "그들은 그가 돈을 훔쳤다고 비난했어."],
        ["The rain **stopped** us **from going** to the beach.", "비 때문에 우리는 해변에 못 갔어."],
        ["I **congratulated** her **on passing** the exam.", "시험 합격한 걸 축하해 줬어."]
      ]
    }
  ],
  traps: [
    "insist on -ing. insist to do는 틀려요.",
    "apologize to 사람 for -ing: I apologized to her for being late."
  ],
  next: [60, 63],
  exercises: [
    {
      id: "62.1",
      instr: "알맞은 전치사 + -ing를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I'm thinking ___ (buy) a new laptop.", a: ["about buying / of buying"] },
        { n: 2, q: "Thank you ___ (help) me move.", a: ["for helping"] },
        { n: 3, q: "She insisted ___ (pay) for dinner.", a: ["on paying"] },
        { n: 4, q: "I don't feel ___ (go) out tonight.", a: ["like going"] },
        { n: 5, q: "The noise prevented me ___ (sleep).", a: ["from sleeping"] },
        { n: 6, q: "He apologized ___ (be) so rude.", a: ["for being"] },
        { n: 7, q: "We congratulated Jun ___ (get) the promotion.", a: ["on getting"] },
        { n: 8, q: "They accused her ___ (lie).", a: ["of lying"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "She succeeded ___ the test.", o: ["to pass", "in passing", "on passing"], a: 1, why: "succeed in + -ing예요." },
    { t: "mc", q: "I don't feel ___ anything today.", o: ["to do", "like doing", "doing"], a: 1, why: "feel like + -ing = ~하고 싶다예요." },
    { t: "mc", q: "Thank you ___ me.", o: ["to call", "for calling", "of calling"], a: 1, why: "thank A for -ing예요." },
    { t: "order", ko: "초대해 줘서 고마워.", w: ["Thank", "you", "for", "inviting", "me."] },
    { t: "order", ko: "오늘 밤엔 요리하기 싫어.", w: ["I", "don't", "feel", "like", "cooking", "tonight."] },
    { t: "order", ko: "비 때문에 해변에 못 갔어.", w: ["The", "rain", "stopped", "us", "from", "going", "to", "the", "beach."] },
    { t: "spot", s: "He insisted to pay for everything.", bad: [2, 3], fix: "He insisted on paying for everything.", why: "insist on + -ing예요." },
    { t: "spot", s: "I'm thinking about to quit my job.", bad: [3, 4], fix: "I'm thinking about quitting my job.", why: "전치사 about 뒤에는 -ing예요." },
    { t: "write", ko: "이직할까 생각 중이야.", a: ["I'm thinking about changing jobs / I am thinking about changing jobs / I'm thinking of changing jobs / I am thinking of changing jobs"] },
    { t: "write", ko: "늦어서 미안하다고 사과했어.", a: ["I apologized for being late / I apologised for being late / He apologized for being late / He apologised for being late / She apologized for being late / She apologised for being late"] },
    { t: "write", ko: "도와줘서 고마워.", a: ["Thank you for helping me / Thanks for helping me / Thank you for your help / Thanks for your help"] }
  ]
};
