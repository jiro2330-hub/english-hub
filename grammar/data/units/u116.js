window.UNITS = window.UNITS || {};
window.UNITS[116] = {
  num: 116,
  hook: "접속사 as는 두 가지. '~하는 동안 / ~하면서'와 '~이니까(이유)'",
  timeline: { title: "as의 두 얼굴", rows: [
    { label: "때", boxes: ["As I was leaving,", "the phone rang"], hi: [0] },
    { label: "동시", boxes: ["As I walked,", "I listened to music"], hi: [0] },
    { label: "이유", boxes: ["As it was late,", "we took a taxi"], hi: [0] }
  ] },
  form: {
    head: ["뜻", "모양", "예"],
    rows: [
      ["~하는 순간 (짧은 일과 겹침)", "as + 과거진행 / 과거", "As I was getting off the bus, I fell."],
      ["~하면서 (동시 진행)", "as + 현재 / 과거", "She sang as she cooked."],
      ["~할수록 (점점)", "as + 변화 동사", "As I got older, I got wiser."],
      ["~이니까 (이유, 상대도 아는 사실)", "as + 문장", "As it's your birthday, I'll pay."]
    ],
    note: "이유의 as는 because보다 가벼워요. 새로운 이유를 강조할 땐 because",
    modes: {
      "긍정": ["**As** I was walking home, it started to rain.", "**As** you're here, can you help me?", "**As** time went by, we became close."],
      "부정": ["**As** I didn't have any cash, I paid by card.", "**As** she wasn't feeling well, she stayed home.", "**As** it isn't far, let's walk."],
      "의문": ["**As** you're going out, could you buy milk?", "**As** we have time, shall we get coffee?", "What did you see **as** you were driving?"]
    }
  },
  points: [
    {
      h: "as: ~하는 동안 / ~하는 순간",
      body: "두 일이 겹칠 때예요. 긴 일은 as + 과거진행, 짧은 일은 과거형이에요.",
      ex: [
        ["**As** I was leaving the house, my phone rang.", "집을 나서는데 전화가 울렸어."],
        ["We waved **as** the train pulled away.", "기차가 떠날 때 손을 흔들었어."]
      ]
    },
    {
      h: "as: ~할수록",
      body: "변화하는 일이 함께 진행될 때예요.",
      ex: [
        ["**As** the day went on, it got hotter.", "시간이 지날수록 더 더워졌어."]
      ]
    },
    {
      h: "as: ~이니까",
      body: "이유를 가볍게 말해요. 보통 문장 앞에 와요.",
      ex: [
        ["**As** I'm free tomorrow, I can help you move.", "내일 시간 되니까 이사 도와줄 수 있어."],
        ["**As** it was a holiday, all the stores were closed.", "공휴일이라 가게가 다 닫았어."]
      ],
      vs: [["As was late, we left.", "As it was late, we left."]]
    }
  ],
  traps: [
    "Unit 117: 전치사 as (as a teacher)와 like",
    "since도 이유: Since you're here, …"
  ],
  next: [117, 113],
  exercises: [
    {
      id: "116.1",
      instr: "as로 두 문장을 연결하세요. 빈칸 부분만 쓰세요.",
      items: [
        { n: 1, ex: true, q: "I was leaving the office. My boss called me.\n___ , my boss called me.", a: ["As I was leaving the office"] },
        { n: 2, q: "It was raining. We stayed at home.\n___ , we stayed at home.", a: ["As it was raining"] },
        { n: 3, q: "You're going to the store. Can you buy some bread?\n___ , can you buy some bread?", a: ["As you're going to the store / As you're going to the shop / As you are going to the store / As you are going to the shop"] },
        { n: 4, q: "We were walking in the park. We saw a deer.\n___ , we saw a deer.", a: ["As we were walking in the park"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "___ I was cooking, I cut my finger.", o: ["As", "Like", "Despite"], a: 0, why: "~하는 동안은 접속사 as예요." },
    { t: "mc", q: "As it ___ late, we took a taxi.", o: ["was", "being", "is being"], a: 0, why: "as 뒤에는 주어 + 동사가 와요." },
    { t: "mc", q: "In 'As you're here, help me', as means ___ .", o: ["~하는 동안", "~이니까", "~처럼"], a: 1, why: "이유의 as예요." },
    { t: "order", ko: "집을 나서는데 전화가 울렸어.", w: ["As", "I", "was", "leaving", "the", "house,", "my", "phone", "rang."] },
    { t: "order", ko: "공휴일이라 가게가 다 닫았어.", w: ["As", "it", "was", "a", "holiday,", "all", "the", "stores", "were", "closed."] },
    { t: "order", ko: "시간이 지날수록 더 더워졌어.", w: ["As", "the", "day", "went", "on,", "it", "got", "hotter."] },
    { t: "spot", s: "As I walking home, I saw an accident.", bad: [2], fix: "As I was walking home, I saw an accident.", why: "진행형에는 be동사가 필요해요." },
    { t: "spot", s: "As was cold, I wore a coat.", bad: [1], fix: "As it was cold, I wore a coat.", why: "as 뒤 문장에도 주어가 필요해요." },
    { t: "write", ko: "내일 시간 되니까 도와줄 수 있어.", a: ["As I'm free tomorrow, I can help you / As I am free tomorrow, I can help you / As I'm free tomorrow, I can help / Since I'm free tomorrow, I can help you"] },
    { t: "write", ko: "현금이 없어서 카드로 냈어.", a: ["As I didn't have any cash, I paid by card / As I didn't have cash, I paid by card / Since I didn't have any cash, I paid by card / Because I didn't have any cash, I paid by card"] },
    { t: "write", ko: "나가는 김에 우유 좀 사다 줄래?", a: ["As you're going out, could you buy some milk / As you're going out, can you buy some milk / As you are going out, could you buy some milk / Since you're going out, could you buy some milk / As you're going out, could you get some milk"] }
  ]
};
