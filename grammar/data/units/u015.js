window.UNITS = window.UNITS || {};
window.UNITS[15] = {
  num: 15,
  hook: "과거보다 더 과거. 과거의 한 시점에 이미 끝나 있던 일",
  timeline: "past-perfect",
  form: {
    head: ["주어", "had", "과거분사 (p.p.)"],
    rows: [
      ["모든 주어", "had ('d)", "gone · left · finished · seen"]
    ],
    note: "부정은 hadn't + p.p. · 의문은 Had + 주어 + p.p. · 'd는 had일 수도 would일 수도 있어요",
    modes: {
      "긍정": ["When I got to the station, the train **had** already **left**.", "I **had** never **seen** snow before that trip.", "She**'d finished** dinner when I called."],
      "부정": ["When I got to the station, the train **hadn't left** yet.", "I **hadn't seen** snow before that trip.", "She **hadn't finished** dinner when I called."],
      "의문": ["**Had** the train **left** when you got there?", "**Had** you ever **seen** snow before?", "**Had** she **finished** dinner?"]
    }
  },
  points: [
    {
      h: "과거의 그때, 이미 끝나 있던 일",
      body: "과거 시점(그때)을 기준으로 '그보다 먼저' 일어난 일을 had + p.p.로 말해요.",
      ex: [
        ["When I got to the movies, the movie **had** already **started**.", "영화관에 도착했을 때 영화는 이미 시작했었어."],
        ["I couldn't log in because I**'d forgotten** my password.", "비밀번호를 잊어버려서 로그인을 못 했어."],
        ["The party was over. Everyone **had gone** home.", "파티는 끝나 있었어. 다들 집에 가고 없었어."]
      ]
    },
    {
      h: "순서가 바뀌면 뜻이 바뀌어요",
      body: "과거형만 쓰면 '그 다음에', had p.p.를 쓰면 '이미 그 전에'예요.",
      ex: [
        ["When we arrived, Mina **left**.", "우리가 도착하자 미나가 떠났어. (도착 → 떠남)"],
        ["When we arrived, Mina **had left**.", "우리가 도착했을 때 미나는 이미 떠나고 없었어. (떠남 → 도착)"]
      ]
    },
    {
      h: "그때까지의 경험",
      body: "never, before와 함께 '그때까지 한 번도 ~한 적 없었다'를 말해요.",
      ex: [
        ["I was nervous. I **had never given** a presentation in English before.", "긴장했어. 영어로 발표해 본 적이 한 번도 없었거든."],
        ["It was the best pizza I**'d ever had**.", "그때까지 먹어 본 피자 중 최고였어."]
      ],
      vs: [["I didn't eat because I already ate.", "I didn't eat because I'd already eaten."]]
    }
  ],
  traps: [
    "순서가 문맥상 분명하면(after, before) 과거형만 써도 돼요: After I finished, I went home.",
    "모든 문장에 had를 붙이지 마세요. 기준이 되는 과거 시점이 있어야 써요."
  ],
  next: [14, 16],
  exercises: [
    {
      id: "15.1",
      instr: "괄호의 동사를 과거완료(had + p.p.)로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "When I got home, my roommate ___ (go) to bed.", a: ["had gone / 'd gone"] },
        { n: 2, q: "I wasn't hungry because I ___ (just / eat).", a: ["had just eaten / 'd just eaten"] },
        { n: 3, q: "We got to the gate too late. The plane ___ (already / take off).", a: ["had already taken off / 'd already taken off"] },
        { n: 4, q: "She didn't recognize me. She ___ (not / see) me for years.", a: ["hadn't seen / had not seen"] },
        { n: 5, q: "I was excited. I ___ (never / be) to a concert before.", a: ["had never been / 'd never been"] },
        { n: 6, q: "The app crashed and I lost everything. I ___ (not / save) my work.", a: ["hadn't saved / had not saved"] },
        { n: 7, q: "___ (you / ever / drive) abroad before that trip?", a: ["Had you ever driven"] }
      ]
    },
    {
      id: "15.2",
      instr: "과거형 또는 과거완료로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "When the police arrived, the thief ___ (escape).", a: ["had escaped / 'd escaped"] },
        { n: 2, q: "When I called Jun, he ___ (answer) right away.", a: ["answered"] },
        { n: 3, q: "I ___ (go) to bed early because I ___ (have) a long day.", a: ["went", "had had / 'd had"] },
        { n: 4, q: "When I opened the fridge, someone ___ (eat) my cake.", a: ["had eaten / 'd eaten"] },
        { n: 5, q: "We ___ (meet) for the first time in 2019.", a: ["met"] },
        { n: 6, q: "By the time we arrived, the store ___ (close).", a: ["had closed / 'd closed"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "When we got to the movies, the movie ___ .", o: ["already started", "had already started", "has already started"], a: 1, why: "도착(과거) 전에 이미 시작했으니 과거완료예요." },
    { t: "mc", q: "When I arrived, Jun ___ me a coffee. (도착한 다음에 사 줌)", o: ["bought", "had bought", "has bought"], a: 0, why: "도착 → 커피 순서라 과거형이에요." },
    { t: "mc", q: "I ___ never seen the sea until I was 12.", o: ["have", "had", "was"], a: 1, why: "과거(12살)까지의 경험은 had never p.p.예요." },
    { t: "order", ko: "비밀번호를 잊어버려서 로그인을 못 했어.", w: ["I", "couldn't", "log", "in", "because", "I'd", "forgotten", "my", "password."] },
    { t: "order", ko: "다들 집에 가고 없었어.", w: ["Everyone", "had", "gone", "home."] },
    { t: "order", ko: "그때까지 먹어 본 피자 중 최고였어.", w: ["It", "was", "the", "best", "pizza", "I'd", "ever", "had."] },
    { t: "spot", s: "When I got to the station, the train already left.", bad: [8, 9], fix: "When I got to the station, the train had already left.", why: "도착 전에 이미 떠났으니 had left예요." },
    { t: "spot", s: "I wasn't hungry because I have eaten.", bad: [5], fix: "I wasn't hungry because I had eaten.", why: "과거 시점 이전이라 had eaten이에요." },
    { t: "write", ko: "내가 도착했을 때 회의는 이미 끝나 있었어.", a: ["When I arrived, the meeting had already finished / When I arrived, the meeting had already ended / The meeting had already finished when I arrived / The meeting had already ended when I arrived / When I got there, the meeting had already finished / When I got there, the meeting had already ended"] },
    { t: "write", ko: "그 전에는 해외에 가 본 적이 없었어.", a: ["I had never been abroad before / I'd never been abroad before / I hadn't been abroad before / I had never traveled abroad before / I'd never traveled abroad before"] },
    { t: "write", ko: "누가 내 케이크를 먹어 버렸었어.", a: ["Someone had eaten my cake / Somebody had eaten my cake"] }
  ]
};
