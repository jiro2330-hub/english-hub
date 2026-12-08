window.UNITS = window.UNITS || {};
window.UNITS[54] = {
  num: 54,
  hook: "뒤에 to + 원형이 오는 동사들. 대부분 '앞으로 할 일'을 향해요",
  timeline: { title: "이 동사들 뒤에는 to + 원형", rows: [
    { boxes: ["decide", "plan", "hope", "want", "promise"] },
    { boxes: ["agree", "refuse", "offer", "learn", "manage"] },
    { boxes: ["동사", "+", "to", "원형"], hi: [2, 3] }
  ] },
  form: {
    head: ["동사", "예"],
    rows: [
      ["decide · plan · hope · expect · want", "We've decided to move."],
      ["promise · agree · refuse · offer · threaten", "He refused to apologize."],
      ["learn · manage · fail · afford · seem", "I can't afford to buy a car."],
      ["의문사 + to", "I don't know what to do. · Can you show me how to use this?"]
    ],
    note: "부정은 not to: I decided not to go.",
    modes: {
      "긍정": ["I**'ve decided to** learn Spanish.", "She **promised to** call me.", "We **managed to** catch the last train."],
      "부정": ["I **decided not to** go.", "He **refused to** listen.", "I **can't afford to** travel this year."],
      "의문": ["What **do** you **plan to** do?", "**Did** you **manage to** fix it?", "Do you know **how to** cook this?"]
    }
  },
  points: [
    {
      h: "앞으로를 향하는 동사 + to",
      body: "decide, plan, hope, promise처럼 미래의 행동을 향하는 동사는 to부정사를 받아요.",
      ex: [
        ["We**'ve decided to sell** our car.", "우리 차를 팔기로 했어."],
        ["Mina **promised to help** me move.", "미나가 이사 도와주기로 약속했어."],
        ["I **hope to see** you again soon.", "곧 다시 만났으면 좋겠어요."]
      ],
      vs: [["I decided going home.", "I decided to go home."]]
    },
    {
      h: "해내다 · 못 하다 · 거절하다",
      body: "manage(해내다), fail(못 하다), refuse(거절하다), afford(여유가 되다)도 to예요.",
      ex: [
        ["We **managed to find** a parking space.", "우리 겨우 주차 자리 찾았어."],
        ["He **refused to answer** my question.", "그는 내 질문에 대답하길 거부했어."],
        ["I **can't afford to take** a long vacation.", "긴 휴가를 갈 형편이 안 돼."]
      ]
    },
    {
      h: "의문사 + to",
      body: "what to do, how to use, where to go처럼 '무엇을 ~할지'를 짧게 말해요.",
      ex: [
        ["I don't know **what to say**.", "뭐라고 해야 할지 모르겠어."],
        ["Can you show me **how to use** this app?", "이 앱 쓰는 법 좀 알려 줄래?"],
        ["We couldn't decide **where to go** for dinner.", "저녁 어디서 먹을지 못 정했어."]
      ]
    }
  ],
  traps: [
    "seem / appear + to: She seems to be busy. · He appears to have left.",
    "want 뒤에 that절 금지: I want you to come (✗ I want that you come) (Unit 55)."
  ],
  next: [53, 55],
  exercises: [
    {
      id: "54.1",
      instr: "괄호의 동사를 to + 원형으로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "We've decided ___ (move) to Jeju.", a: ["to move"] },
        { n: 2, q: "Jun promised ___ (not / tell) anyone.", a: ["not to tell"] },
        { n: 3, q: "I can't afford ___ (buy) a new laptop right now.", a: ["to buy"] },
        { n: 4, q: "The traffic was terrible, but we managed ___ (arrive) on time.", a: ["to arrive"] },
        { n: 5, q: "She refused ___ (answer) any questions.", a: ["to answer"] },
        { n: 6, q: "My neighbor offered ___ (water) my plants while I'm away.", a: ["to water"] },
        { n: 7, q: "He seems ___ (be) in a bad mood today.", a: ["to be"] }
      ]
    },
    {
      id: "54.2",
      instr: "의문사 + to로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "I don't know ___ (what / say).", a: ["what to say"] },
        { n: 2, q: "Can you show me ___ (how / use) this machine?", a: ["how to use"] },
        { n: 3, q: "We couldn't decide ___ (where / go) on vacation.", a: ["where to go"] },
        { n: 4, q: "I'm not sure ___ (which / choose).", a: ["which to choose / which one to choose"] },
        { n: 5, q: "Do you know ___ (who / ask) about this?", a: ["who to ask / whom to ask"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "We've decided ___ a new car.", o: ["buying", "to buy", "buy"], a: 1, why: "decide 뒤에는 to + 원형이에요." },
    { t: "mc", q: "I don't know ___ .", o: ["what to do", "what do", "what doing"], a: 0, why: "의문사 + to + 원형이에요." },
    { t: "mc", q: "She promised ___ late again.", o: ["not being", "to not", "not to be"], a: 2, why: "부정은 not to + 원형이에요." },
    { t: "order", ko: "우리 차를 팔기로 했어.", w: ["We've", "decided", "to", "sell", "our", "car."] },
    { t: "order", ko: "뭐라고 해야 할지 모르겠어.", w: ["I", "don't", "know", "what", "to", "say."] },
    { t: "order", ko: "우리 겨우 주차 자리 찾았어.", w: ["We", "managed", "to", "find", "a", "parking", "space."] },
    { t: "spot", s: "I hope seeing you soon.", bad: [2], fix: "I hope to see you soon.", why: "hope 뒤에는 to + 원형이에요." },
    { t: "spot", s: "He refused answering the question.", bad: [2], fix: "He refused to answer the question.", why: "refuse 뒤에는 to + 원형이에요." },
    { t: "write", ko: "이 앱 쓰는 법 좀 알려 줄래?", a: ["Can you show me how to use this app / Could you show me how to use this app / Can you tell me how to use this app / Could you tell me how to use this app"] },
    { t: "write", ko: "긴 휴가를 갈 형편이 안 돼.", a: ["I can't afford to take a long vacation / I can't afford to take a long holiday / I can't afford to go on a long vacation / I can't afford to go on a long holiday / I can't afford a long vacation / I can't afford a long holiday"] },
    { t: "write", ko: "안 가기로 했어.", a: ["I decided not to go / I've decided not to go / I have decided not to go / We decided not to go / We've decided not to go"] }
  ]
};
