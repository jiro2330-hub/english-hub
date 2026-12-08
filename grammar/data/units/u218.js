window.UNITS = window.UNITS || {};
window.UNITS[218] = {
  num: 218,
  hook: "지금과 반대는 if + 과거, 과거와 반대는 if + had done. wish도 같은 원리예요",
  timeline: "unreal-past",
  form: {
    head: ["", "지금 사실과 반대", "과거 사실과 반대"],
    rows: [
      ["if 절", "If I knew …", "If I had known …"],
      ["주절", "… I would tell you.", "… I would have told you."],
      ["wish", "I wish I knew. (지금 몰라서 아쉬움)", "I wish I had known. (그때 몰라서 후회)"],
      ["섞어 쓰기", "If I had taken the job, I'd be rich now.", "(과거 조건 → 지금 결과)"]
    ],
    note: "wish + would는 남이 바뀌었으면 할 때: I wish you would stop.",
    modes: {
      "긍정": ["If I **had known**, I **would have helped**.", "I **wish** I **lived** closer.", "I **wish** I **had studied** harder."],
      "부정": ["If you **hadn't called**, I **would have missed** it.", "I **wish** I **didn't have** to work.", "I **wish** I **hadn't said** that."],
      "의문": ["What **would** you **have done** if you **had been** there?", "Do you **wish** you **had gone**?", "**Would** you **have come** if I'd asked?"]
    }
  },
  points: [
    {
      h: "과거와 반대: had done + would have done",
      body: "이미 끝난 일을 다르게 상상해요. 대부분 후회나 안도예요.",
      ex: [
        ["If I **had left** earlier, I **wouldn't have missed** the train.", "더 일찍 나왔다면 기차를 놓치지 않았을 텐데."],
        ["If you **hadn't reminded** me, I **would have forgotten**.", "네가 알려 주지 않았으면 잊어버렸을 거야."]
      ],
      vs: [["If I would have known, I would have come.", "If I had known, I would have come."]]
    },
    {
      h: "wish: 지금 vs 과거",
      body: "지금 아쉬우면 wish + 과거, 과거를 후회하면 wish + had done이에요.",
      ex: [
        ["I **wish** I **spoke** French. (지금 못 함)", "불어를 할 줄 알면 좋을 텐데."],
        ["I **wish** I **had learned** French at school. (그때 안 배움)", "학교 다닐 때 불어를 배웠으면 좋았을 텐데."]
      ]
    }
  ],
  traps: ["if 절 안에 would를 쓰지 않아요", "Unit 38~41"],
  next: [38, 39, 40, 41],
  exercises: [
    {
      id: "R18.1",
      instr: "Jun이 지난주 일을 후회해요. 괄호의 동사를 알맞게 넣으세요.",
      items: [
        { n: 1, ex: true, q: "If I ___ (check) the weather, I ___ (bring) an umbrella.", a: ["had checked", "would have brought / 'd have brought"] },
        { n: 2, q: "I got soaked. I wish I ___ (not / leave) my umbrella at home.", a: ["hadn't left / had not left"] },
        { n: 3, q: "If I ___ (not / get) wet, I ___ (not / catch) a cold.", a: ["hadn't got / had not got / hadn't gotten / had not gotten", "wouldn't have caught / would not have caught"] },
        { n: 4, q: "Now I'm sick. I wish I ___ (be) at home in bed right now.", a: ["were / was"] },
        { n: 5, q: "If I ___ (feel) better, I ___ (go) to the party tonight.", a: ["felt", "would go / 'd go"] },
        { n: 6, q: "I wish my boss ___ (let) me work from home.", a: ["would let / let"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "If I ___ about the party, I would have come.", o: ["knew", "had known", "would know"], a: 1, why: "과거와 반대는 if + had done이에요." },
    { t: "mc", q: "I wish I ___ a car. Taking the bus is so slow.", o: ["have", "had", "would have"], a: 1, why: "지금 아쉬움은 wish + 과거형이에요." },
    { t: "mc", q: "I wish I ___ to her. Now she's angry.", o: ["didn't lie", "hadn't lied", "wouldn't lie"], a: 1, why: "과거 후회는 wish + had done이에요." },
    { t: "order", ko: "더 일찍 나왔다면 기차를 안 놓쳤을 텐데.", w: ["If", "I", "had", "left", "earlier,", "I", "wouldn't", "have", "missed", "the", "train."] },
    { t: "order", ko: "그 말 하지 말 걸.", w: ["I", "wish", "I", "hadn't", "said", "that."] },
    { t: "spot", s: "If you would have told me, I would have helped.", bad: [2, 3, 4], fix: "If you had told me, I would have helped.", why: "if 절 안에는 had done이에요." },
    { t: "spot", s: "I wish I can speak Japanese.", bad: [3], fix: "I wish I could speak Japanese.", why: "wish 뒤 지금 아쉬움은 과거형 could예요." },
    { t: "write", ko: "알았으면 도와줬을 텐데.", a: ["If I had known, I would have helped / If I'd known, I would have helped / If I had known, I'd have helped / I would have helped if I had known"] },
    { t: "write", ko: "좀 더 가까이 살면 좋을 텐데.", a: ["I wish I lived closer / I wish I lived nearer / I wish we lived closer"] }
  ]
};
