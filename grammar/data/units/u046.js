window.UNITS = window.UNITS || {};
window.UNITS[46] = {
  num: 46,
  hook: "내가 직접 한 게 아니라 남에게 맡겨서 한 일. 머리 자르기, 차 수리, 배달",
  timeline: { title: "직접 했나, 맡겼나", rows: [
    { label: "직접", boxes: ["I", "cut", "my hair"] },
    { label: "맡김", boxes: ["I", "had", "my hair", "cut"], hi: [1, 3] },
    { label: "당함", boxes: ["I", "had", "my phone", "stolen"], hi: [1, 3] }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["have + 목적어 + p.p.", "(돈 주고) ~하게 하다", "I had my car washed."],
      ["get + 목적어 + p.p.", "같은 뜻 · 구어", "You should get your eyes checked."],
      ["have + 목적어 + p.p.", "(원치 않게) ~당하다", "He had his wallet stolen."]
    ],
    note: "순서가 중요해요: I had my hair cut (맡김) ≠ I had cut my hair (내가 잘랐었다)",
    modes: {
      "긍정": ["I **had** my phone screen **replaced**.", "We**'re having** the kitchen **painted**.", "You should **get** that tooth **checked**."],
      "부정": ["I **didn't have** my hair **cut**. I did it myself!", "We **haven't had** the heating **fixed** yet.", "Don't **get** your nails **done** there."],
      "의문": ["Where **do** you **have** your hair **cut**?", "**Have** you **had** your eyes **tested** recently?", "How often **do** you **get** your car **serviced**?"]
    }
  },
  points: [
    {
      h: "전문가에게 맡긴 일",
      body: "미용실, 정비소, 수리점처럼 다른 사람이 해 준 일을 말해요.",
      ex: [
        ["I **had** my hair **cut** yesterday. Do you like it?", "어제 머리 잘랐어. 괜찮아? (미용실에서)"],
        ["We're **having** a new air conditioner **installed** next week.", "다음 주에 에어컨 새로 설치해."],
        ["Where did you **get** your nails **done**?", "네일 어디서 했어?"]
      ],
      vs: [["I cut my hair at the salon.", "I had my hair cut at the salon."]]
    },
    {
      h: "get으로도 말해요",
      body: "말할 때는 get을 더 많이 써요. 특히 '~ 좀 받아 봐'라고 권할 때요.",
      ex: [
        ["You should **get** your eyes **tested**.", "시력 검사 좀 받아 봐."],
        ["I need to **get** my laptop **repaired**.", "노트북 수리 맡겨야 해."]
      ]
    },
    {
      h: "원치 않게 당한 일",
      body: "도난, 파손처럼 나에게 안 좋은 일이 일어났을 때도 같은 모양을 써요.",
      ex: [
        ["Jun **had** his bike **stolen** outside the gym.", "준은 헬스장 앞에서 자전거를 도둑맞았어."],
        ["She **had** her flight **canceled** twice.", "그녀는 비행기가 두 번이나 취소됐어."]
      ]
    }
  ],
  traps: [
    "목적어 뒤는 언제나 과거분사: have my car washed (✗ wash).",
    "시제는 have에서 바꿔요: I'm having / I had / I'll have / I've had my car washed."
  ],
  next: [42, 55],
  exercises: [
    {
      id: "46.1",
      instr: "have + 목적어 + p.p.로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "My hair is too long. I need to ___ (my hair / cut).", a: ["have my hair cut / get my hair cut"] },
        { n: 2, q: "Mina's car looks so clean. She ___ (her car / wash) yesterday.", a: ["had her car washed / got her car washed"] },
        { n: 3, q: "We're ___ (our house / paint) next week.", a: ["having our house painted / getting our house painted"] },
        { n: 4, q: "I broke my phone screen, so I ___ (it / replace).", a: ["had it replaced / got it replaced"] },
        { n: 5, q: "How often do you ___ (your teeth / check)?", a: ["have your teeth checked / get your teeth checked"] },
        { n: 6, q: "I haven't ___ (my jacket / clean) yet.", a: ["had my jacket cleaned / got my jacket cleaned / gotten my jacket cleaned"] }
      ]
    },
    {
      id: "46.2",
      instr: "나쁜 일이 일어난 상황을 have + 목적어 + p.p.로 말하세요.",
      items: [
        { n: 1, ex: true, q: "Someone stole Jun's wallet on the bus.\nJun ___ on the bus.", a: ["had his wallet stolen"] },
        { n: 2, q: "Somebody broke into our car last night.\nWe ___ (our car / break into) last night.", a: ["had our car broken into"] },
        { n: 3, q: "The airline canceled Mina's flight.\nMina ___ (her flight / cancel).", a: ["had her flight canceled / had her flight cancelled"] },
        { n: 4, q: "Someone hacked my account.\nI ___ (my account / hack).", a: ["had my account hacked"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ my hair cut yesterday.", o: ["cut", "had", "did"], a: 1, why: "맡겨서 한 일은 have + 목적어 + p.p.예요." },
    { t: "mc", q: "You should get your eyes ___ .", o: ["test", "tested", "testing"], a: 1, why: "목적어 뒤는 과거분사예요." },
    { t: "mc", q: "He had his phone ___ on the subway.", o: ["steal", "stolen", "stole"], a: 1, why: "당한 일도 have + 목적어 + p.p.예요." },
    { t: "order", ko: "어제 머리 잘랐어. (미용실에서)", w: ["I", "had", "my", "hair", "cut", "yesterday."] },
    { t: "order", ko: "노트북 수리 맡겨야 해.", w: ["I", "need", "to", "get", "my", "laptop", "repaired."] },
    { t: "order", ko: "다음 주에 에어컨 새로 설치해.", w: ["We're", "having", "a", "new", "air", "conditioner", "installed", "next", "week."] },
    { t: "spot", s: "I had my car wash yesterday.", bad: [4], fix: "I had my car washed yesterday.", why: "목적어 뒤는 과거분사예요." },
    { t: "spot", s: "I had cut my hair at the salon.", bad: [2, 4], fix: "I had my hair cut at the salon.", why: "맡긴 일은 have + 목적어 + p.p. 순서예요." },
    { t: "write", ko: "네일 어디서 했어?", a: ["Where did you get your nails done / Where did you have your nails done"] },
    { t: "write", ko: "시력 검사 좀 받아 봐.", a: ["You should get your eyes tested / You should get your eyes checked / You should have your eyes tested / You should have your eyes checked"] },
    { t: "write", ko: "자전거를 도둑맞았어.", a: ["I had my bike stolen / I had my bicycle stolen / My bike was stolen / My bike got stolen"] }
  ]
};
