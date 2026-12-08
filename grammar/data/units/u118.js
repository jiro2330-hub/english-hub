window.UNITS = window.UNITS || {};
window.UNITS[118] = {
  num: 118,
  hook: "as if / as though는 '마치 ~인 것처럼'. 사실이 아니면 과거형으로 한 칸 물러나요",
  timeline: { title: "마치 ~인 것처럼", rows: [
    { label: "그래 보임", boxes: ["You look", "as if", "you're tired"], hi: [1] },
    { label: "사실 아님", boxes: ["He talks", "as if", "he knew everything"], hi: [1] },
    { label: "구어", boxes: ["It looks", "like", "it's going to rain"], hi: [1] }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["look / sound / feel + as if + 현재", "~인 것 같다 (그럴 수도 있음)", "It sounds as if they're arguing."],
      ["as if + 과거형 / were", "마치 ~인 것처럼 (사실 아님)", "He acts as if he were the boss."],
      ["as if + had p.p.", "마치 ~했던 것처럼 (과거 사실 아님)", "She looked as if she had seen a ghost."],
      ["like + 문장 (구어)", "as if와 같은 뜻", "It looks like it's going to snow."],
      ["as if + to 동사", "~하려는 듯이", "He opened his mouth as if to speak."]
    ],
    note: "as though = as if (같은 뜻)",
    modes: {
      "긍정": ["You look **as if** you need a break.", "She talks **as if** she knew me.", "It **feels like** I've known you forever."],
      "부정": ["It doesn't look **as if** it'll rain.", "He acts **as if** nothing **happened**.", "Don't talk **as if** I **weren't** here."],
      "의문": ["Why do you look **as if** you've seen a ghost?", "Does it sound **like** a good plan?", "Do I look **as though** I care?"]
    }
  },
  points: [
    {
      h: "그래 보이는 것: as if + 현재",
      body: "보이는 모습·들리는 소리로 판단할 때예요. 사실일 수도 있어요.",
      ex: [
        ["You look **as if** you haven't slept.", "잠 못 잔 사람 같아 보여."],
        ["It sounds **like** someone is at the door.", "누가 문 앞에 온 것 같은데."]
      ]
    },
    {
      h: "사실이 아닌 것: as if + 과거",
      body: "현실과 다르다는 걸 알 때 시제를 한 칸 뒤로 보내요. be동사는 were도 써요.",
      ex: [
        ["He spends money **as if** he **were** a millionaire.", "그는 백만장자인 것처럼 돈을 써."],
        ["She treats me **as if** I **was** her servant.", "그녀는 날 자기 하인처럼 대해."],
        ["He looked at me **as if** I **had said** something strange.", "그는 내가 이상한 말이라도 한 것처럼 날 봤어."]
      ],
      vs: [["He talks as if he is my father. (실제 아빠가 아니라면)", "He talks as if he were my father."]]
    }
  ],
  traps: [
    "feel like + -ing (Unit 62)는 '~하고 싶다' — 다른 뜻이에요.",
    "Unit 38: 가정법 과거와 같은 원리"
  ],
  next: [117, 39],
  exercises: [
    {
      id: "118.1",
      instr: "as if를 써서 문장을 완성하세요. 괄호의 동사를 알맞은 형태로 바꾸세요.",
      items: [
        { n: 1, ex: true, q: "You look tired. You look as if you ___ (need) some sleep.", a: ["need"] },
        { n: 2, q: "He isn't a doctor, but he talks as if he ___ (be) one.", a: ["were / was"] },
        { n: 3, q: "She looked shocked, as if she ___ (see) a ghost.", a: ["had seen"] },
        { n: 4, q: "I'm not rich, but I spend money as if I ___ (be) rich.", a: ["were / was"] },
        { n: 5, q: "It looks as if it ___ (go) to rain. Look at those clouds.", a: ["is going / 's going"] },
        { n: 6, q: "He acted as if nothing ___ (happen).", a: ["had happened / happened"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "He talks as if he ___ the president. (사실 아님)", o: ["is", "were", "will be"], a: 1, why: "사실이 아니면 과거형 were예요." },
    { t: "mc", q: "It looks ___ it's going to rain.", o: ["as", "like", "such as"], a: 1, why: "구어에서 like + 문장 = as if예요." },
    { t: "mc", q: "She looked as if she ___ . (과거에 운 것 같았음)", o: ["cries", "had cried", "will cry"], a: 1, why: "그보다 이전 일은 had p.p.예요." },
    { t: "order", ko: "잠 못 잔 사람 같아 보여.", w: ["You", "look", "as", "if", "you", "haven't", "slept."] },
    { t: "order", ko: "그는 백만장자인 것처럼 돈을 써.", w: ["He", "spends", "money", "as", "if", "he", "were", "a", "millionaire."] },
    { t: "order", ko: "누가 문 앞에 온 것 같은데.", w: ["It", "sounds", "like", "someone", "is", "at", "the", "door."] },
    { t: "spot", s: "He acts as if he is the boss, but he's just an intern.", bad: [5], fix: "He acts as if he were the boss, but he's just an intern.", why: "사실이 아니면 과거형(were)이에요." },
    { t: "spot", s: "It looks as it's going to snow.", bad: [2], fix: "It looks as if it's going to snow.", why: "as 혼자가 아니라 as if예요." },
    { t: "write", ko: "그는 아무 일도 없었던 것처럼 행동했어.", a: ["He acted as if nothing had happened / He acted as though nothing had happened / He acted like nothing had happened / He acted as if nothing happened / He acted like nothing happened"] },
    { t: "write", ko: "널 평생 알아 온 것 같아.", a: ["I feel as if I've known you forever / I feel like I've known you forever / It feels like I've known you forever / It feels as if I've known you forever / I feel as if I have known you forever"] },
    { t: "write", ko: "비 올 것 같아.", a: ["It looks like it's going to rain / It looks as if it's going to rain / It looks like it is going to rain / It looks as if it is going to rain / It looks like rain"] }
  ]
};
