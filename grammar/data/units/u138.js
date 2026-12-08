window.UNITS = window.UNITS || {};
window.UNITS[138] = {
  num: 138,
  hook: "in은 안으로 들어감, out은 밖으로 나감. 장소·참여·포함까지 뜻이 넓어져요",
  timeline: { title: "in / out", rows: [
    { label: "in", boxes: ["come / get / move / check", "in"], hi: [1] },
    { label: "out", boxes: ["go / get / move / check", "out"], hi: [1] },
    { label: "into", boxes: ["get in", "=", "get into the car"], hi: [2] },
    { label: "out of", boxes: ["get out", "=", "get out of the car"], hi: [2] }
  ] },
  form: {
    head: ["구동사", "뜻", "예"],
    rows: [
      ["come in / go in", "들어오다 / 들어가다", "Come in! The door's open."],
      ["get in / get out (of)", "(차에) 타다 / 내리다", "Get in the car."],
      ["move in / move out", "이사 들어오다 / 나가다", "We moved in last month."],
      ["check in / check out", "체크인 / 체크아웃", "We checked out at 11."],
      ["drop in", "잠깐 들르다", "Drop in any time."],
      ["fill in / fill out", "(서류를) 작성하다", "Please fill in this form."],
      ["eat out", "외식하다", "Let's eat out tonight."],
      ["drop out (of)", "중퇴하다, 그만두다", "He dropped out of college."]
    ],
    note: "명사 앞: in → into, out → out of: She went out of the room.",
    modes: {
      "긍정": ["**Come in** and sit down.", "We **checked in** at 3.", "Let's **eat out** tonight."],
      "부정": ["Don't **go out** without a coat.", "We haven't **moved in** yet.", "I can't **get out** of the car."],
      "의문": ["What time do we **check out**?", "Can you **fill in** this form?", "When did they **move out**?"]
    }
  },
  points: [
    {
      h: "공간 안팎",
      body: "건물·차·방 안으로 들어가고 나오는 움직임이에요.",
      ex: [
        ["The door's open. **Come in**!", "문 열려 있어. 들어와!"],
        ["**Get out of** the car slowly.", "차에서 천천히 내려."],
        ["We **checked into** the hotel at 3 p.m.", "오후 3시에 호텔에 체크인했어."]
      ]
    },
    {
      h: "생활 표현",
      body: "이사, 외식, 서류 작성 같은 일상 표현이 많아요.",
      ex: [
        ["Our new neighbors **moved in** yesterday.", "새 이웃이 어제 이사 왔어."],
        ["I'm too tired to cook. Let's **eat out**.", "요리하기 너무 피곤해. 외식하자."],
        ["Please **fill in** this form and sign it.", "이 서류 작성하고 서명해 주세요."]
      ]
    },
    {
      h: "참여 / 이탈",
      body: "join in은 함께하다, drop out은 그만두다예요.",
      ex: [
        ["Everyone was singing, so I **joined in**.", "다들 노래하길래 나도 같이 불렀어."],
        ["She **dropped out of** university to start a company.", "그녀는 회사를 차리려고 대학을 중퇴했어."]
      ],
      vs: [["She went out the room.", "She went out of the room."]]
    }
  ],
  traps: [
    "get in / out of: 차·택시 / get on / off: 버스·기차·비행기",
    "break in (침입하다): Someone broke in last night."
  ],
  next: [139, 137],
  exercises: [
    {
      id: "138.1",
      instr: "보기에서 알맞은 말을 골라 넣으세요. (in / out / out of / into)",
      items: [
        { n: 1, ex: true, q: "Don't stand outside. Come ___ !", a: ["in"] },
        { n: 2, q: "We're moving ___ of this apartment next month.", a: ["out"] },
        { n: 3, q: "Let's eat ___ tonight. I don't want to cook.", a: ["out"] },
        { n: 4, q: "She got ___ the taxi and waved goodbye.", a: ["out of / into"] },
        { n: 5, q: "Please fill ___ the application form.", a: ["in / out"] },
        { n: 6, q: "What time do we need to check ___ of the hotel?", a: ["out"] },
        { n: 7, q: "He dropped ___ school when he was 16.", a: ["out of"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "We ___ the hotel at noon.", o: ["checked out of", "checked out", "out checked"], a: 0, why: "명사 앞은 check out of예요." },
    { t: "mc", q: "I'm too tired to cook. Let's ___ .", o: ["eat in", "eat out", "eat off"], a: 1, why: "외식하다 = eat out이에요." },
    { t: "mc", q: "Please ___ this form.", o: ["fill in", "fill up", "fill on"], a: 0, why: "서류 작성 = fill in / fill out이에요." },
    { t: "order", ko: "문 열려 있어. 들어와!", w: ["The", "door's", "open.", "Come", "in!"] },
    { t: "order", ko: "새 이웃이 어제 이사 왔어.", w: ["Our", "new", "neighbors", "moved", "in", "yesterday."] },
    { t: "order", ko: "차에서 천천히 내려.", w: ["Get", "out", "of", "the", "car", "slowly."] },
    { t: "spot", s: "He walked out the office without saying goodbye.", bad: [2], fix: "He walked out of the office without saying goodbye.", why: "명사 앞은 out of예요." },
    { t: "spot", s: "Let's eat outside tonight at a restaurant.", bad: [2], fix: "Let's eat out tonight at a restaurant.", why: "외식은 eat out이에요." },
    { t: "write", ko: "언제든 들러.", a: ["Drop in any time / Drop by any time / Come by any time / Drop in anytime / Drop by anytime"] },
    { t: "write", ko: "11시에 체크아웃했어.", a: ["We checked out at 11 / I checked out at 11 / We checked out at eleven / I checked out at eleven"] },
    { t: "write", ko: "이 서류 작성해 주세요.", a: ["Please fill in this form / Please fill out this form / Fill in this form, please / Fill out this form, please"] }
  ]
};
