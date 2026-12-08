window.UNITS = window.UNITS || {};
window.UNITS[223] = {
  num: 223,
  hook: "동사마다 짝이 정해져 있어요. -ing파, to파, 둘 다 되는데 뜻이 바뀌는 파",
  timeline: { title: "동사 뒤 -ing / to", rows: [
    { label: "-ing파", boxes: ["enjoy / mind / finish / avoid / suggest / keep / can't help"], hi: [0] },
    { label: "to파", boxes: ["want / decide / hope / plan / refuse / manage / afford / promise"], hi: [0] },
    { label: "뜻 바뀜", boxes: ["remember / forget / stop / try / regret"], hi: [0] },
    { label: "둘 다 비슷", boxes: ["like / love / hate / start / begin / continue"], hi: [0] }
  ] },
  form: {
    head: ["동사", "+ -ing", "+ to"],
    rows: [
      ["stop", "하던 걸 멈추다: I stopped smoking.", "~하려고 멈추다: I stopped to smoke."],
      ["remember", "한 일을 기억하다: I remember locking it.", "할 일을 잊지 않다: Remember to lock it."],
      ["try", "시험 삼아 해 보다: Try restarting it.", "애써 하려 하다: I tried to open it."],
      ["regret", "한 일을 후회하다", "유감스럽게도 ~하다 (to say / inform)"],
      ["would like", "-", "언제나 to: I'd like to go."]
    ],
    note: "동사 + 사람 + to: want / ask / tell / advise / expect + 사람 + to / make·let + 사람 + 원형",
    modes: {
      "긍정": ["I **enjoy cooking**.", "We **decided to stay** home.", "**Remember to call** Mom."],
      "부정": ["I **don't mind waiting**.", "He **refused to help**.", "I'll never **forget meeting** you."],
      "의문": ["**Would** you **mind closing** the door?", "Do you **want to come**?", "Have you **finished eating**?"]
    }
  },
  points: [
    {
      h: "짝을 외우는 요령",
      body: "-ing파는 '이미 하고 있는 일·경험'에, to파는 '앞으로 할 일·의지'에 가까워요.",
      ex: [
        ["I **finished writing** the report and **decided to go** home.", "보고서를 다 쓰고 집에 가기로 했어."],
        ["She **suggested having** lunch outside.", "그녀가 밖에서 점심 먹자고 제안했어."]
      ],
      vs: [["I enjoy to swim.", "I enjoy swimming."]]
    },
    {
      h: "stop -ing vs stop to",
      body: "같은 stop이라도 -ing면 그만두고, to면 '~하려고 멈춰 서요'.",
      ex: [
        ["I **stopped drinking** coffee. It kept me awake.", "커피를 끊었어. 잠이 안 와서."],
        ["On the way home, I **stopped to buy** some flowers.", "집에 오는 길에 꽃 사려고 잠깐 멈췄어."]
      ]
    }
  ],
  traps: ["look forward to -ing (to가 전치사)", "Unit 53~58"],
  next: [53, 54, 55, 56, 57, 58],
  exercises: [
    {
      id: "R23.1",
      instr: "Jun의 일기예요. -ing 또는 to + 원형으로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "Today I finally decided ___ (join) a gym.", a: ["to join"] },
        { n: 2, q: "I've been thinking about it for months, but I kept ___ (put) it off.", a: ["putting"] },
        { n: 3, q: "The trainer suggested ___ (start) with three sessions a week.", a: ["starting"] },
        { n: 4, q: "I can't afford ___ (pay) for a personal trainer, though.", a: ["to pay"] },
        { n: 5, q: "I really enjoyed ___ (swim) in the pool afterwards.", a: ["swimming"] },
        { n: 6, q: "On the way home I stopped ___ (buy) some fruit.", a: ["to buy"] },
        { n: 7, q: "I must remember ___ (bring) a towel next time!", a: ["to bring"] },
        { n: 8, q: "I regret not ___ (start) years ago.", a: ["starting"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Would you mind ___ the window?", o: ["to open", "opening", "open"], a: 1, why: "mind는 -ing예요." },
    { t: "mc", q: "I can't afford ___ a new car.", o: ["buying", "to buy", "buy"], a: 1, why: "afford는 to예요." },
    { t: "mc", q: "I stopped ___ a coffee on the way. (커피 사려고 멈춤)", o: ["getting", "to get", "get"], a: 1, why: "~하려고 멈추면 stop to예요." },
    { t: "order", ko: "보고서를 다 쓰고 집에 가기로 했어.", w: ["I", "finished", "writing", "the", "report", "and", "decided", "to", "go", "home."] },
    { t: "order", ko: "엄마한테 전화하는 거 잊지 마.", w: ["Remember", "to", "call", "Mom."] },
    { t: "spot", s: "I enjoy to travel alone.", bad: [2, 3], fix: "I enjoy traveling alone.", why: "enjoy는 -ing예요." },
    { t: "spot", s: "He promised calling me back.", bad: [2], fix: "He promised to call me back.", why: "promise는 to예요." },
    { t: "write", ko: "기다리는 건 괜찮아.", a: ["I don't mind waiting / I do not mind waiting"] },
    { t: "write", ko: "그가 도와주기를 거절했어.", a: ["He refused to help / He refused to help me"] }
  ]
};
