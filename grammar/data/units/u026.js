window.UNITS = window.UNITS || {};
window.UNITS[26] = {
  num: 26,
  hook: "할 수 있다. 지금은 can, 과거는 could, 다른 시제가 필요하면 be able to",
  timeline: { title: "언제의 능력인가", left: "과거", right: "미래", scale: [
    { v: 15, label: "could / was able to", sub: "과거의 능력" },
    { v: 50, label: "can", sub: "지금 할 수 있음" },
    { v: 85, label: "will be able to", sub: "미래의 능력" }
  ] },
  form: {
    head: ["때", "모양", "예"],
    rows: [
      ["지금", "can / can't", "I can swim. · I can't drive."],
      ["과거 (일반 능력)", "could / couldn't", "I could read when I was four."],
      ["과거 (그때 한 번 해냄)", "was able to · managed to", "The fire spread fast, but everyone was able to escape."],
      ["다른 시제", "be able to", "I'll be able to · I've been able to · I'd like to be able to"]
    ],
    note: "couldn't는 일반 능력과 한 번의 상황 모두에 쓸 수 있어요",
    modes: {
      "긍정": ["I **can speak** three languages.", "I **could ride** a bike when I was five.", "I**'ll be able to** help you tomorrow."],
      "부정": ["I **can't swim**.", "I **couldn't sleep** last night.", "I **haven't been able to** reach him."],
      "의문": ["**Can** you **drive**?", "**Could** you **read** when you were four?", "**Will** you **be able to** come?"]
    }
  },
  points: [
    {
      h: "can: 지금 할 수 있다",
      body: "능력이나 가능성을 말해요. see, hear, smell 같은 감각에도 can을 자주 붙여요.",
      ex: [
        ["Mina **can play** the guitar really well.", "미나는 기타를 정말 잘 쳐."],
        ["I **can't hear** you. The music is too loud.", "네 말이 안 들려. 음악이 너무 커."],
        ["You **can see** the sea from my window.", "내 창문에서 바다가 보여."]
      ]
    },
    {
      h: "could vs was able to",
      body: "과거의 '평소 능력'은 could. 특정 상황에서 '실제로 해냈다'는 was able to나 managed to예요.",
      ex: [
        ["My grandpa **could speak** Japanese.", "할아버지는 일본어를 하실 줄 알았어. (평소 능력)"],
        ["The exam was hard, but I **was able to finish** it.", "시험이 어려웠지만 끝까지 풀어냈어. (그때 해냄)"],
        ["I looked everywhere, but I **couldn't find** my keys.", "다 찾아봤는데 열쇠를 못 찾았어."]
      ],
      vs: [["The traffic was bad, but we could get there on time.", "The traffic was bad, but we were able to get there on time."]]
    },
    {
      h: "can이 못 가는 자리엔 be able to",
      body: "can은 will, have, to 뒤에 올 수 없어요. 그 자리는 be able to가 대신해요.",
      ex: [
        ["I**'ll be able to** call you after 6.", "6시 이후에는 전화할 수 있어."],
        ["I **haven't been able to** sleep well lately.", "요즘 잠을 제대로 못 자고 있어."],
        ["I'd love **to be able to** speak French.", "프랑스어를 할 수 있으면 좋겠어."]
      ]
    }
  ],
  traps: [
    "will can, have can은 없어요: will be able to, have been able to.",
    "부정은 could와 was able to 둘 다 OK: I couldn't / wasn't able to find it."
  ],
  next: [27, 37],
  exercises: [
    {
      id: "26.1",
      instr: "can / can't / could / couldn't 중 알맞은 것을 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I ___ swim when I was three. My dad taught me early.", a: ["could"] },
        { n: 2, q: "I ___ hear you. Can you speak up?", a: ["can't / cannot"] },
        { n: 3, q: "My little brother ___ read yet. He's only three.", a: ["can't / cannot"] },
        { n: 4, q: "I was so tired that I ___ keep my eyes open.", a: ["couldn't / could not"] },
        { n: 5, q: "___ you speak any other languages?", a: ["Can"] },
        { n: 6, q: "When she was young, she ___ run really fast.", a: ["could"] }
      ]
    },
    {
      id: "26.2",
      instr: "be able to의 알맞은 형태로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "I'm busy now, but I ___ (be able to) help you tomorrow.", a: ["'ll be able to / will be able to"] },
        { n: 2, q: "I ___ (not / be able to) sleep well recently. I'm so tired.", a: ["haven't been able to / have not been able to"] },
        { n: 3, q: "The fire spread quickly, but everyone ___ (be able to) escape.", a: ["was able to / managed to"] },
        { n: 4, q: "I'd like ___ (be able to) play the piano.", a: ["to be able to"] },
        { n: 5, q: "Sorry, I ___ (not / be able to) come to your party next week.", a: ["won't be able to / will not be able to"] },
        { n: 6, q: "The game was hard, but we ___ (be able to) win in the end.", a: ["were able to / managed to"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I'm sorry, I ___ come tomorrow.", o: ["won't can", "won't be able to", "don't able to"], a: 1, why: "will 뒤에는 can 대신 be able to예요." },
    { t: "mc", q: "The road was icy, but we ___ get home safely.", o: ["could", "were able to", "can"], a: 1, why: "특정 상황에서 실제로 해낸 일은 was/were able to예요." },
    { t: "mc", q: "When I was a kid, I ___ do a handstand.", o: ["could", "can", "was able"], a: 0, why: "과거의 평소 능력은 could예요." },
    { t: "order", ko: "6시 이후에는 전화할 수 있어.", w: ["I'll", "be", "able", "to", "call", "you", "after", "6."] },
    { t: "order", ko: "요즘 잠을 제대로 못 자고 있어.", w: ["I", "haven't", "been", "able", "to", "sleep", "well", "lately."] },
    { t: "order", ko: "네 말이 안 들려.", w: ["I", "can't", "hear", "you."] },
    { t: "spot", s: "I will can help you next week.", bad: [1, 2], fix: "I will be able to help you next week.", why: "will 뒤에는 can을 못 써요." },
    { t: "spot", s: "I have could finish the report.", bad: [1, 2], fix: "I have been able to finish the report.", why: "have 뒤에는 been able to예요." },
    { t: "write", ko: "너 운전할 줄 알아?", a: ["Can you drive / Do you know how to drive"] },
    { t: "write", ko: "어젯밤에 잠을 못 잤어.", a: ["I couldn't sleep last night / I could not sleep last night / I wasn't able to sleep last night / I didn't sleep last night"] },
    { t: "write", ko: "다음 주에는 못 갈 것 같아.", a: ["I won't be able to come next week / I won't be able to go next week / I don't think I'll be able to come next week / I don't think I'll be able to go next week / I don't think I can come next week / I don't think I can go next week"] }
  ]
};
