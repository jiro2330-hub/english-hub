window.UNITS = window.UNITS || {};
window.UNITS[213] = {
  num: 213,
  hook: "능력은 can·could, 다른 시제가 필요하면 be able to. 과거 한 번 해낸 일은 was able to",
  timeline: { title: "능력 표현 고르기", rows: [
    { label: "현재", boxes: ["can / am able to"], hi: [0] },
    { label: "과거 늘", boxes: ["could / was able to"], hi: [0] },
    { label: "과거 한 번", boxes: ["was able to / managed to", "(could ✗)"], hi: [0] },
    { label: "다른 시제", boxes: ["will be able to", "have been able to"], hi: [0, 1] }
  ] },
  form: {
    head: ["상황", "표현", "예"],
    rows: [
      ["지금 할 수 있다", "can", "I can swim."],
      ["예전에 (늘) 할 수 있었다", "could", "I could read when I was four."],
      ["특정 상황에서 해냈다", "was able to / managed to", "The fire spread, but we were able to escape."],
      ["못 했다 (부정)", "couldn't (어느 경우든 OK)", "I couldn't find it."],
      ["미래·완료·to 뒤", "be able to", "I'll be able to come. / I'd like to be able to ski."]
    ],
    note: "see, hear, smell, understand, remember 같은 동사는 한 번이어도 could OK",
    modes: {
      "긍정": ["She **can** speak four languages.", "After hours of trying, I **was able to** fix it.", "You**'ll be able to** drive after the test."],
      "부정": ["I **can't** come tonight.", "I **couldn't** sleep last night.", "I **haven't been able to** call him."],
      "의문": ["**Can** you swim?", "**Were** you **able to** find a parking space?", "**Will** you **be able to** help?"]
    }
  },
  points: [
    {
      h: "could vs was able to",
      body: "예전의 일반적인 능력은 could, 어떤 특정한 때에 실제로 해낸 일은 was able to예요.",
      ex: [
        ["My grandpa **could** run very fast when he was young.", "할아버지는 젊을 때 아주 빨리 달리실 수 있었어."],
        ["The exam was hard, but I **was able to** answer every question.", "시험이 어려웠지만 모든 문제를 풀어냈어."]
      ],
      vs: [["The fire was big, but everyone could escape.", "The fire was big, but everyone was able to escape."]]
    },
    {
      h: "can은 모양이 하나뿐",
      body: "will can, have could 같은 건 없어요. 그 자리엔 be able to를 써요.",
      ex: [
        ["I haven't **been able to** sleep well lately.", "요즘 잠을 잘 못 자."]
      ],
      vs: [["I will can come.", "I will be able to come."]]
    }
  ],
  traps: ["could는 '~할 수도 있다 (가능성)'로도 써요 (Unit 27)", "Unit 26"],
  next: [26, 27],
  exercises: [
    {
      id: "R13.1",
      instr: "can, could, be able to 중 알맞게 넣으세요. 필요하면 형태를 바꾸세요.",
      items: [
        { n: 1, ex: true, q: "I ___ ride a bike when I was five.", a: ["could / was able to"] },
        { n: 2, q: "The door was locked, but we ___ get in through the window.", a: ["were able to / managed to"] },
        { n: 3, q: "I'm sorry, I ___ come to your party tomorrow.", a: ["can't / cannot / won't be able to / will not be able to"] },
        { n: 4, q: "I haven't ___ reach Jun all day. His phone is off.", a: ["been able to"] },
        { n: 5, q: "When you finish this course, you'll ___ speak basic Korean.", a: ["be able to"] },
        { n: 6, q: "I ___ hear music coming from next door.", a: ["can / could"] },
        { n: 7, q: "I'd love to ___ play the piano.", a: ["be able to"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "After three tries, I ___ pass my driving test.", o: ["could", "was able to", "can"], a: 1, why: "특정 상황에서 해낸 일은 was able to예요." },
    { t: "mc", q: "I'll ___ help you tomorrow.", o: ["can", "be able to", "could"], a: 1, why: "will 뒤에는 be able to예요." },
    { t: "mc", q: "When I was young, I ___ stay up all night.", o: ["could", "can", "am able to"], a: 0, why: "예전의 일반 능력은 could예요." },
    { t: "order", ko: "요즘 잠을 잘 못 자.", w: ["I", "haven't", "been", "able", "to", "sleep", "well", "lately."] },
    { t: "order", ko: "주차 자리 찾았어?", w: ["Were", "you", "able", "to", "find", "a", "parking", "space?"] },
    { t: "spot", s: "I will can drive next year.", bad: [1, 2], fix: "I will be able to drive next year.", why: "will 뒤에 can은 못 써요." },
    { t: "spot", s: "The fire was huge, but they could escape.", bad: [6], fix: "The fire was huge, but they were able to escape.", why: "특정 상황에서 해낸 일은 was able to예요." },
    { t: "write", ko: "어젯밤에 잠을 못 잤어.", a: ["I couldn't sleep last night / I could not sleep last night / I wasn't able to sleep last night"] },
    { t: "write", ko: "그녀는 4개 국어를 할 수 있어.", a: ["She can speak four languages / She can speak 4 languages / She speaks four languages"] }
  ]
};
