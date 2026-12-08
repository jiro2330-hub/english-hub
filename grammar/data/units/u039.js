window.UNITS = window.UNITS || {};
window.UNITS[39] = {
  num: 39,
  hook: "지금 현실과 반대로 상상하기. 모양은 과거, 뜻은 지금",
  timeline: "unreal-now",
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["If I + 과거형, I would ~", "지금 ~라면 ~할 텐데", "If I knew her number, I'd call her."],
      ["If I were ~", "내가 ~라면 (be는 주로 were)", "If I were you, I'd take the job."],
      ["I wish I + 과거형", "지금 ~라면 좋을 텐데", "I wish I knew the answer."],
      ["I wish I could ~", "~할 수 있으면 좋을 텐데", "I wish I could speak French."]
    ],
    note: "If I were you는 조언할 때 아주 자주 쓰는 덩어리 표현이에요",
    modes: {
      "긍정": ["If I **knew** the answer, I**'d tell** you.", "I wish I **lived** closer to the sea.", "If I **were** taller, I**'d play** basketball."],
      "부정": ["If I **didn't have** to work, I**'d sleep** all day.", "I wish it **wasn't** so cold.", "I **wouldn't** worry if I **were** you."],
      "의문": ["What **would** you **do** if you **were** me?", "**Wouldn't** it **be** nice if we **had** a dog?", "Do you ever wish you **could fly**?"]
    }
  },
  points: [
    {
      h: "지금 현실과 반대",
      body: "현실은 그렇지 않은데 '만약 그렇다면' 하고 상상해요.",
      ex: [
        ["If I **knew** her number, I**'d call** her. (= I don't know her number.)", "그녀 번호를 알면 전화할 텐데. (모름)"],
        ["If it **weren't** so expensive, I**'d buy** it.", "그렇게 비싸지만 않으면 살 텐데."],
        ["If I **were** you, I**'d say** sorry first.", "내가 너라면 먼저 사과하겠어."]
      ]
    },
    {
      h: "I wish + 과거형: 지금 ~라면 좋을 텐데",
      body: "현재의 아쉬움을 말할 때 wish 뒤에 과거형을 써요.",
      ex: [
        ["I wish I **had** more time to read.", "책 읽을 시간이 더 있으면 좋겠다."],
        ["I wish I **didn't have** to go to work today.", "오늘 출근 안 해도 되면 좋겠다."],
        ["I wish I **could** speak English fluently.", "영어를 유창하게 할 수 있으면 좋겠다."]
      ],
      vs: [["I wish I know the answer.", "I wish I knew the answer."]]
    },
    {
      h: "were: 모든 주어에 쓸 수 있어요",
      body: "상상하는 if절과 wish 뒤에서는 I, he, she, it에도 were를 쓸 수 있어요. 말할 때는 was도 써요.",
      ex: [
        ["I wish it **were** Friday.", "금요일이면 좋겠다."],
        ["If Mina **were** here, she'd know what to do.", "미나가 여기 있다면 어떻게 할지 알 텐데."]
      ]
    }
  ],
  traps: [
    "if절에 would 금지: If I knew (✗ If I would know).",
    "wish 뒤 미래 바람은 would: I wish it would stop raining. (Unit 41)"
  ],
  next: [38, 40],
  exercises: [
    {
      id: "39.1",
      instr: "현실과 반대로 상상해서 완성하세요.",
      items: [
        { n: 1, ex: true, q: "I don't know his address, so I can't visit him.\nIf I ___ (know) his address, I ___ (visit) him.", a: ["knew", "'d visit / would visit / could visit"] },
        { n: 2, q: "I don't have a car, so I take the bus.\nIf I ___ (have) a car, I ___ (not / take) the bus.", a: ["had", "wouldn't take / would not take"] },
        { n: 3, q: "It's raining, so we can't go out.\nIf it ___ (not / rain), we ___ (go) out.", a: ["weren't raining / wasn't raining / didn't rain", "'d go / would go / could go"] },
        { n: 4, q: "My advice: take the job.\nIf I ___ (be) you, I ___ (take) the job.", a: ["were / was", "'d take / would take"] },
        { n: 5, q: "Jun is too busy, so he can't help us.\nIf Jun ___ (not / be) so busy, he ___ (help) us.", a: ["weren't / wasn't / were not / was not", "'d help / would help / could help"] }
      ]
    },
    {
      id: "39.2",
      instr: "I wish + 과거형 / could로 바꾸세요.",
      items: [
        { n: 1, ex: true, q: "I don't have enough money. → I wish I ___ more money.", a: ["had"] },
        { n: 2, q: "I can't swim. → I wish I ___ swim.", a: ["could"] },
        { n: 3, q: "I live so far from work. → I wish I ___ closer to work.", a: ["lived"] },
        { n: 4, q: "It's so cold today. → I wish it ___ so cold.", a: ["weren't / wasn't / were not / was not"] },
        { n: 5, q: "I have to work this weekend. → I wish I ___ to work this weekend.", a: ["didn't have / did not have"] },
        { n: 6, q: "I don't know the answer. → I wish I ___ the answer.", a: ["knew"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "If I ___ you, I'd talk to her.", o: ["am", "were", "would be"], a: 1, why: "현실과 반대 상상은 if + 과거형, be는 were예요." },
    { t: "mc", q: "I wish I ___ speak Japanese.", o: ["can", "could", "would"], a: 1, why: "능력에 대한 아쉬움은 wish + could예요." },
    { t: "mc", q: "I wish I ___ to work tomorrow.", o: ["don't have", "didn't have", "won't have"], a: 1, why: "wish 뒤 현재의 아쉬움은 과거형이에요." },
    { t: "order", ko: "내가 너라면 그 일을 하겠어.", w: ["If", "I", "were", "you,", "I'd", "take", "the", "job."] },
    { t: "order", ko: "책 읽을 시간이 더 있으면 좋겠다.", w: ["I", "wish", "I", "had", "more", "time", "to", "read."] },
    { t: "order", ko: "그렇게 비싸지만 않으면 살 텐데.", w: ["If", "it", "weren't", "so", "expensive,", "I'd", "buy", "it."] },
    { t: "spot", s: "I wish I know her phone number.", bad: [3], fix: "I wish I knew her phone number.", why: "wish 뒤에는 과거형이에요." },
    { t: "spot", s: "If I would know the answer, I'd tell you.", bad: [2, 3], fix: "If I knew the answer, I'd tell you.", why: "if절에는 would를 안 써요." },
    { t: "write", ko: "내가 너라면 걱정 안 할 거야.", a: ["If I were you, I wouldn't worry / If I were you I wouldn't worry / I wouldn't worry if I were you / If I was you, I wouldn't worry / I wouldn't worry if I was you"] },
    { t: "write", ko: "금요일이면 좋겠다.", a: ["I wish it were Friday / I wish it was Friday / I wish today were Friday / I wish today was Friday"] },
    { t: "write", ko: "영어를 잘하면 좋을 텐데.", a: ["I wish I could speak English well / I wish I spoke English well / I wish I were good at English / I wish I was good at English / I wish my English were better / I wish my English was better / I wish I could speak English fluently"] }
  ]
};
