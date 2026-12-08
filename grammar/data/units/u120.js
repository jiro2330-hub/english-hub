window.UNITS = window.UNITS || {};
window.UNITS[120] = {
  num: 120,
  hook: "by는 '늦어도 그때까지 (한 번)', until은 '그때까지 쭉 (계속)'",
  timeline: { title: "by vs until", left: "지금", right: "금요일", scale: [
    { v: 30, label: "by Friday", sub: "그 전 어느 때든 한 번 끝내면 OK" },
    { v: 92, label: "until Friday", sub: "금요일까지 계속 이어짐" }
  ] },
  form: {
    head: ["말", "뜻", "어울리는 동사", "예"],
    rows: [
      ["by + 시점", "늦어도 ~까지 (마감)", "finish, send, arrive, leave", "Send it by 5."],
      ["until / till + 시점", "~까지 쭉 (계속)", "stay, wait, work, sleep", "Wait until 5."],
      ["by the time + 문장", "~할 때쯤엔 (이미)", "과거완료·미래완료와 자주", "By the time I arrived, they had left."],
      ["not … until", "~가 되어서야 비로소", "-", "I didn't get home until midnight."]
    ],
    note: "by the time 뒤에는 미래라도 현재형: by the time you get here",
    modes: {
      "긍정": ["Please reply **by** Monday.", "I'll wait **until** you come.", "**By the time** we got there, it was dark."],
      "부정": ["I **won't** know **until** tomorrow.", "He **didn't** call **until** 10.", "If it doesn't arrive **by** Friday, call me."],
      "의문": ["Can you finish it **by** tomorrow?", "How long will you stay? — **Until** Sunday.", "Will you be ready **by** 7?"]
    }
  },
  points: [
    {
      h: "by: 마감",
      body: "그 시점까지 한 번 일어나면 돼요. 늦어도 그때까지예요.",
      ex: [
        ["Please hand in your report **by** Friday.", "금요일까지 보고서 제출해 주세요."],
        ["I'll be home **by** 7.", "7시까지는 집에 갈게."]
      ]
    },
    {
      h: "until: 계속",
      body: "그 시점까지 상태나 동작이 이어져요.",
      ex: [
        ["The store is open **until** 10 p.m.", "가게는 밤 10시까지 열어."],
        ["Let's wait **until** the rain stops.", "비 그칠 때까지 기다리자."],
        ["I **didn't** start working **until** I was 30.", "서른이 되어서야 일을 시작했어."]
      ],
      vs: [["I'll stay here by Sunday.", "I'll stay here until Sunday."]]
    },
    {
      h: "by the time: ~할 때쯤엔 이미",
      body: "그 시점엔 다른 일이 이미 끝나 있었다는 뜻이에요.",
      ex: [
        ["**By the time** I got to the station, the train **had left**.", "역에 도착했을 땐 기차가 이미 떠났어."],
        ["**By the time** you get home, I'll **have finished** dinner.", "네가 집에 올 때쯤엔 저녁을 다 먹었을 거야."]
      ]
    }
  ],
  traps: [
    "by then = 그때까지는 (이미)",
    "till = until (구어)"
  ],
  next: [119, 121],
  exercises: [
    {
      id: "120.1",
      instr: "by 또는 until을 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I have to finish this report ___ Friday.", a: ["by"] },
        { n: 2, q: "Let's stay here ___ the rain stops.", a: ["until / till"] },
        { n: 3, q: "The library is open ___ 9 p.m.", a: ["until / till"] },
        { n: 4, q: "Please pay the bill ___ the end of the month.", a: ["by"] },
        { n: 5, q: "I'll be back ___ 6. Don't worry.", a: ["by"] },
        { n: 6, q: "I didn't go to bed ___ 2 a.m.", a: ["until / till"] },
        { n: 7, q: "If you leave now, you'll get there ___ noon.", a: ["by"] }
      ]
    },
    {
      id: "120.2",
      instr: "By the time으로 문장을 완성하세요. 괄호의 동사를 알맞게 바꾸세요.",
      items: [
        { n: 1, ex: true, q: "By the time I arrived, the movie ___ (start).", a: ["had started / had already started"] },
        { n: 2, q: "By the time we got to the restaurant, it ___ (close).", a: ["had closed / had already closed"] },
        { n: 3, q: "By the time you ___ (get) here, I'll have finished.", a: ["get"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Please send the file ___ 5 p.m.", o: ["until", "by", "during"], a: 1, why: "마감은 by예요." },
    { t: "mc", q: "I'll wait here ___ you come back.", o: ["by", "until", "by the time"], a: 1, why: "계속 기다리는 건 until이에요." },
    { t: "mc", q: "By the time I got there, everyone ___ .", o: ["left", "had left", "has left"], a: 1, why: "그때 이미 끝난 일은 had p.p.예요." },
    { t: "order", ko: "금요일까지 보고서 제출해 주세요.", w: ["Please", "hand", "in", "your", "report", "by", "Friday."] },
    { t: "order", ko: "비 그칠 때까지 기다리자.", w: ["Let's", "wait", "until", "the", "rain", "stops."] },
    { t: "order", ko: "역에 도착했을 땐 기차가 이미 떠났어.", w: ["By", "the", "time", "I", "got", "to", "the", "station,", "the", "train", "had", "left."] },
    { t: "spot", s: "I'll stay at my parents' house by Sunday.", bad: [6], fix: "I'll stay at my parents' house until Sunday.", why: "계속 머무는 건 until이에요." },
    { t: "spot", s: "You must finish the project until Monday.", bad: [5], fix: "You must finish the project by Monday.", why: "마감은 by예요." },
    { t: "write", ko: "7시까지는 집에 갈게.", a: ["I'll be home by 7 / I will be home by 7 / I'll be home by seven / I will be home by seven / I'll get home by 7"] },
    { t: "write", ko: "가게는 밤 10시까지 열어.", a: ["The store is open until 10 p.m / The shop is open until 10 p.m / The store is open until 10 / The shop is open until 10 / The store is open till 10 p.m / The shop is open till 10 p.m / The store is open until 10 pm / The shop is open until 10 pm"] },
    { t: "write", ko: "자정이 되어서야 집에 왔어.", a: ["I didn't get home until midnight / I did not get home until midnight / I didn't come home until midnight / I didn't get home till midnight"] }
  ]
};
