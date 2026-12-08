window.UNITS = window.UNITS || {};
window.UNITS[31] = {
  num: 31,
  hook: "해야 한다. 규칙·상황 때문이면 have to, 내 판단이면 must",
  timeline: { title: "누가 정한 의무인가", left: "바깥 사정 · 규칙", right: "내 판단 · 강한 생각", scale: [
    { v: 15, label: "have to", sub: "규칙·상황 때문에" },
    { v: 50, label: "have got to", sub: "구어 · have to와 비슷" },
    { v: 88, label: "must", sub: "내가 꼭 그래야 한다고 느낌" }
  ] },
  form: {
    head: ["", "have to", "must"],
    rows: [
      ["현재", "I have to / She has to", "I must"],
      ["과거", "I had to", "(없음 → had to)"],
      ["미래", "I'll have to", "I must (미래도 가능)"],
      ["의문 · 부정", "Do I have to? · I don't have to", "Must I? · I mustn't (뜻이 다름, Unit 32)"]
    ],
    note: "must는 과거형이 없어요. 과거의 의무는 언제나 had to",
    modes: {
      "긍정": ["I **have to wear** a uniform at work.", "I **must call** my mom tonight.", "We **had to wait** for two hours."],
      "부정": ["You **don't have to come** if you're busy.", "She **didn't have to pay**.", "I **won't have to work** this weekend."],
      "의문": ["**Do** I **have to sign** here?", "What time **do** you **have to get** up?", "**Did** you **have to wait in line**?"]
    }
  },
  points: [
    {
      h: "have to: 규칙이나 상황이 시켜서",
      body: "회사 규정, 법, 일정처럼 바깥 사정 때문에 해야 할 때예요.",
      ex: [
        ["In Korea, you **have to be** 18 to vote.", "한국에서는 18세가 되어야 투표할 수 있어."],
        ["I **have to work** this Saturday. We have a deadline.", "이번 토요일에 일해야 해. 마감이 있어."],
        ["Does Mina **have to wear** glasses?", "미나는 안경 써야 해?"]
      ]
    },
    {
      h: "must: 내가 꼭 그래야 한다고 느껴서",
      body: "말하는 사람이 스스로 중요하다고 판단할 때예요. 강한 권유에도 써요.",
      ex: [
        ["I **must remember** to water the plants.", "화분에 물 주는 거 꼭 기억해야지."],
        ["You **must try** this cheesecake. It's amazing!", "이 치즈케이크 꼭 먹어 봐. 대박이야!"],
        ["Passengers **must fasten** their seat belts. (공지)", "승객 여러분은 안전벨트를 매야 합니다."]
      ]
    },
    {
      h: "과거와 미래는 have to로",
      body: "must는 과거형이 없어서 had to를 쓰고, 미래 시제가 필요하면 will have to를 써요.",
      ex: [
        ["The flight was canceled, so we **had to stay** at a hotel.", "비행기가 결항돼서 호텔에서 묵어야 했어."],
        ["You**'ll have to show** your ID at the door.", "입구에서 신분증을 보여 줘야 할 거야."]
      ],
      vs: [["Yesterday I must work late.", "Yesterday I had to work late."]]
    }
  ],
  traps: [
    "have to의 의문·부정은 do를 써요: Do you have to ~? · I don't have to ~.",
    "공지·규칙 문서에는 must가 자주 나와요. 말할 때는 have to가 훨씬 흔해요."
  ],
  next: [32, 33],
  exercises: [
    {
      id: "31.1",
      instr: "have to의 알맞은 형태로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "I can't go out tonight. I ___ (study) for an exam.", a: ["have to study / 've got to study / have got to study"] },
        { n: 2, q: "Jun ___ (wear) a suit at work. It's company policy.", a: ["has to wear / 's got to wear / has got to wear"] },
        { n: 3, q: "We missed the last bus, so we ___ (take) a taxi.", a: ["had to take"] },
        { n: 4, q: "What time ___ (you / start) work tomorrow?", a: ["do you have to start"] },
        { n: 5, q: "You ___ (not / pay). It's free.", a: ["don't have to pay / do not have to pay"] },
        { n: 6, q: "___ (you / wait) long at the doctor's yesterday?", a: ["Did you have to wait"] },
        { n: 7, q: "If you lose your card, you ___ (pay) for a new one.", a: ["'ll have to pay / will have to pay"] }
      ]
    },
    {
      id: "31.2",
      instr: "must 또는 have to의 알맞은 형태를 넣으세요. 둘 다 되는 곳도 있어요.",
      items: [
        { n: 1, ex: true, q: "It's a great book. You ___ read it!", a: ["must / have to"] },
        { n: 2, q: "Last night I ___ work until midnight.", a: ["had to"] },
        { n: 3, q: "I ___ remember to buy Mina a birthday present.", a: ["must / have to"] },
        { n: 4, q: "Mina ___ get up at 5 every morning for her job.", a: ["has to"] },
        { n: 5, q: "We ___ cancel the trip because of the typhoon.", a: ["had to"] },
        { n: 6, q: "Do you ___ wear a uniform at your school?", a: ["have to"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Yesterday I ___ go to the hospital.", o: ["must", "had to", "have to"], a: 1, why: "과거의 의무는 had to예요." },
    { t: "mc", q: "___ you have to work this weekend?", o: ["Must", "Do", "Have"], a: 1, why: "have to의 의문문은 Do ~ have to예요." },
    { t: "mc", q: "This movie is amazing. You ___ see it!", o: ["must", "had to", "don't have to"], a: 0, why: "내 판단으로 강하게 권할 땐 must예요." },
    { t: "order", ko: "이번 토요일에 일해야 해.", w: ["I", "have", "to", "work", "this", "Saturday."] },
    { t: "order", ko: "호텔에서 묵어야 했어.", w: ["We", "had", "to", "stay", "at", "a", "hotel."] },
    { t: "order", ko: "몇 시에 일어나야 해?", w: ["What", "time", "do", "you", "have", "to", "get", "up?"] },
    { t: "spot", s: "Yesterday I must leave work early.", bad: [2], fix: "Yesterday I had to leave work early.", why: "must에는 과거형이 없어요." },
    { t: "spot", s: "She have to wear glasses.", bad: [1], fix: "She has to wear glasses.", why: "she 뒤에는 has to예요." },
    { t: "write", ko: "나 내일 일찍 일어나야 해.", a: ["I have to get up early tomorrow / I've got to get up early tomorrow / I have to wake up early tomorrow / I need to get up early tomorrow"] },
    { t: "write", ko: "두 시간 기다려야 했어.", a: ["I had to wait for two hours / We had to wait for two hours / I had to wait two hours / We had to wait two hours / I had to wait for 2 hours / We had to wait for 2 hours"] },
    { t: "write", ko: "여기 서명해야 하나요?", a: ["Do I have to sign here / Do I need to sign here / Should I sign here"] }
  ]
};
