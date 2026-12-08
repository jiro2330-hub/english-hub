window.UNITS = window.UNITS || {};
window.UNITS[12] = {
  num: 12,
  hook: "for는 기간의 길이, since는 시작한 시점. ago는 지금에서 거슬러 올라간 거리",
  timeline: "since",
  form: {
    head: ["표현", "뒤에 오는 것", "예"],
    rows: [
      ["for", "기간의 길이", "for three days · for ages · for a long time"],
      ["since", "시작한 시점", "since Monday · since 2020 · since I was 10"],
      ["ago", "지금부터 거꾸로 (과거형)", "two years ago · a moment ago"]
    ],
    note: "It's + 기간 + since + 과거형: It's been two years since we met.",
    modes: {
      "긍정": ["I've lived here **for** five years.", "I've lived here **since** 2021.", "I moved here five years **ago**."],
      "부정": ["I haven't eaten **for** six hours.", "I haven't eaten **since** breakfast.", "It's been ages **since** I last ate."],
      "의문": ["How long have you lived here?", "When did you move here?", "How long ago did you move here?"]
    }
  },
  points: [
    {
      h: "for + 길이, since + 시작점",
      body: "같은 내용을 두 가지로 말할 수 있어요. 기간을 재면 for, 출발점을 찍으면 since예요.",
      ex: [
        ["She's been at the gym **for** two hours.", "그녀는 두 시간째 헬스장에 있어."],
        ["She's been at the gym **since** 7 o'clock.", "그녀는 7시부터 헬스장에 있어."],
        ["I haven't had coffee **since** Friday.", "금요일 이후로 커피 안 마셨어."]
      ],
      vs: [["I've been here since two hours.", "I've been here for two hours."]]
    },
    {
      h: "When ...? vs How long ...?",
      body: "언제 시작했는지는 과거형, 얼마나 됐는지는 현재완료예요.",
      ex: [
        ["**When did** you **start** your new job? — Last month.", "새 일은 언제 시작했어? — 지난달."],
        ["**How long have** you **had** your new job? — For a month.", "새 일 한 지 얼마나 됐어? — 한 달."]
      ]
    },
    {
      h: "It's been ... since",
      body: "'~한 지 (기간)이 됐다'를 덩어리로 기억하세요.",
      ex: [
        ["It**'s been** three years **since** we graduated.", "우리 졸업한 지 3년 됐어."],
        ["How long **has it been since** you last went on vacation?", "마지막으로 휴가 간 지 얼마나 됐어?"]
      ]
    }
  ],
  traps: [
    "ago는 현재완료와 같이 쓰지 않아요: I met her two years ago (✗ I've met her two years ago).",
    "since 뒤에 문장이 오면 보통 과거형: since I was a kid, since we moved here."
  ],
  next: [11, 13],
  exercises: [
    {
      id: "12.1",
      instr: "for, since, ago 중 알맞은 말을 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I've been waiting ___ 20 minutes.", a: ["for"] },
        { n: 2, q: "Mina has worked here ___ 2022.", a: ["since"] },
        { n: 3, q: "We moved to Gwangju three years ___ .", a: ["ago"] },
        { n: 4, q: "I haven't seen him ___ ages.", a: ["for"] },
        { n: 5, q: "It's been raining ___ this morning.", a: ["since"] },
        { n: 6, q: "Jun left a few minutes ___ .", a: ["ago"] },
        { n: 7, q: "They've been friends ___ they were kids.", a: ["since"] },
        { n: 8, q: "The app has been down ___ an hour.", a: ["for"] }
      ]
    },
    {
      id: "12.2",
      instr: "같은 뜻이 되게 완성하세요.",
      items: [
        { n: 1, ex: true, q: "I started living here five years ago.\nI ___ here for five years.", a: ["'ve lived / have lived / 've been living / have been living"] },
        { n: 2, q: "Our last vacation was two years ago.\nWe ___ a vacation for two years.", a: ["haven't had / have not had"] },
        { n: 3, q: "We met three years ago.\nIt's been three years ___ we met.", a: ["since"] },
        { n: 4, q: "She started her job in March.\nShe ___ her job since March.", a: ["'s had / has had"] },
        { n: 5, q: "When did you start learning Spanish?\nHow long ___ Spanish?", a: ["have you been learning / have you learned / have you learnt"] },
        { n: 6, q: "I last ate sushi a year ago.\nI ___ sushi for a year.", a: ["haven't eaten / have not eaten / haven't had / have not had"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I've known her ___ high school.", o: ["for", "since", "ago"], a: 1, why: "high school은 시작 시점이라 since예요." },
    { t: "mc", q: "We moved here two years ___ .", o: ["for", "since", "ago"], a: 2, why: "과거형 + 기간 + ago예요." },
    { t: "mc", q: "___ did you buy that jacket?", o: ["How long", "When", "Since"], a: 1, why: "산 시점을 물으니 When + 과거형이에요." },
    { t: "order", ko: "우리 졸업한 지 3년 됐어.", w: ["It's", "been", "three", "years", "since", "we", "graduated."] },
    { t: "order", ko: "금요일 이후로 커피 안 마셨어.", w: ["I", "haven't", "had", "coffee", "since", "Friday."] },
    { t: "order", ko: "그녀는 두 시간째 헬스장에 있어.", w: ["She's", "been", "at", "the", "gym", "for", "two", "hours."] },
    { t: "spot", s: "I've been here since three hours.", bad: [3], fix: "I've been here for three hours.", why: "기간의 길이는 for예요." },
    { t: "spot", s: "I have met him two years ago.", bad: [1, 2], fix: "I met him two years ago.", why: "ago는 과거형과 써요." },
    { t: "write", ko: "그 사람 떠난 지 한 시간 됐어.", a: ["He left an hour ago / She left an hour ago / It's been an hour since he left / It's been an hour since she left / He left one hour ago / She left one hour ago"] },
    { t: "write", ko: "나 아침 이후로 아무것도 안 먹었어.", a: ["I haven't eaten anything since breakfast / I have not eaten anything since breakfast / I haven't had anything since breakfast / I have not had anything since breakfast"] },
    { t: "write", ko: "이 휴대폰 언제 샀어?", a: ["When did you buy this phone / When did you get this phone"] }
  ]
};
