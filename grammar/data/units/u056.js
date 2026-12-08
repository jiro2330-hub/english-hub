window.UNITS = window.UNITS || {};
window.UNITS[56] = {
  num: 56,
  hook: "-ing는 이미 한 일을 돌아보고, to는 앞으로 할 일을 내다봐요",
  timeline: { title: "remember / forget / regret", rows: [
    { label: "-ing", boxes: ["(그때) 했다", "→", "remember doing"], hi: [2] },
    { label: "to", boxes: ["remember", "→", "to do (이제 할 일)"], hi: [2] },
    { label: "", boxes: ["-ing = 뒤돌아보기", "to = 앞을 보기"] }
  ] },
  form: {
    head: ["동사", "+ -ing (과거를 돌아봄)", "+ to (앞으로 할 일)"],
    rows: [
      ["remember", "~한 것을 기억하다", "~할 것을 기억하다 (잊지 않고 하다)"],
      ["forget", "~한 것을 잊다 (주로 I'll never forget ~ing)", "~할 것을 잊다 (깜빡하다)"],
      ["regret", "~한 것을 후회하다", "~하게 되어 유감이다 (to say / to inform)"],
      ["go on", "계속 ~하다", "(하던 걸 끝내고) 이어서 ~하다"]
    ],
    note: "같은 동사라도 뒤에 무엇이 오느냐로 시간 방향이 정반대예요",
    modes: {
      "긍정": ["I **remember meeting** her at a party.", "**Remember to lock** the door!", "I **regret telling** him my secret."],
      "부정": ["I **don't remember saying** that.", "Don't **forget to call** your mom.", "I **didn't remember to bring** my laptop."],
      "의문": ["**Do** you **remember visiting** Jeju as a kid?", "**Did** you **remember to buy** milk?", "Will you ever **forget seeing** the northern lights?"]
    }
  },
  points: [
    {
      h: "remember / forget",
      body: "-ing는 '이미 한 일'의 기억, to는 '해야 할 일'을 잊지 않고 챙기는 거예요.",
      ex: [
        ["I **remember locking** the door. (잠근 게 기억남)", "문 잠근 거 기억나."],
        ["Please **remember to lock** the door. (잊지 말고 잠가)", "문 꼭 잠가."],
        ["I**'ll never forget seeing** the ocean for the first time.", "처음 바다를 봤던 걸 절대 못 잊을 거야."],
        ["I **forgot to send** the email. Oops!", "메일 보내는 걸 깜빡했어."]
      ],
      vs: [["Don't forget buying milk.", "Don't forget to buy milk."]]
    },
    {
      h: "regret",
      body: "regret -ing는 과거 후회, regret to는 공식적으로 안 좋은 소식을 전할 때예요.",
      ex: [
        ["I **regret not studying** harder at university.", "대학 때 더 열심히 공부 안 한 게 후회돼."],
        ["We **regret to inform** you that your flight has been canceled.", "항공편이 취소되었음을 알려 드리게 되어 유감입니다."]
      ]
    },
    {
      h: "go on",
      body: "go on -ing는 하던 걸 계속, go on to는 하나를 끝내고 다음으로 넘어가는 거예요.",
      ex: [
        ["He **went on talking** for an hour.", "그는 한 시간 동안 계속 얘기했어."],
        ["After university, she **went on to become** a doctor.", "대학 졸업 후 그녀는 의사가 됐어."]
      ]
    }
  ],
  traps: [
    "stop -ing (하던 걸 멈춤) vs stop to (~하려고 멈춤)도 같은 원리예요.",
    "remember / forget + to는 '해야 할 일'이라 명령문에 자주 나와요."
  ],
  next: [57, 53],
  exercises: [
    {
      id: "56.1",
      instr: "-ing 또는 to + 원형으로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "Did you remember ___ (lock) the door when you left?", a: ["to lock"] },
        { n: 2, q: "I remember ___ (meet) Jun for the first time. It was raining.", a: ["meeting"] },
        { n: 3, q: "Don't forget ___ (water) the plants while I'm away.", a: ["to water"] },
        { n: 4, q: "I'll never forget ___ (see) the sunrise from Hallasan.", a: ["seeing"] },
        { n: 5, q: "I regret ___ (not / buy) that house ten years ago.", a: ["not buying"] },
        { n: 6, q: "We regret ___ (inform) you that the event has been canceled.", a: ["to inform"] },
        { n: 7, q: "I don't remember ___ (say) that. Are you sure?", a: ["saying"] },
        { n: 8, q: "She studied law and went on ___ (become) a judge.", a: ["to become"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Remember ___ your passport!", o: ["bringing", "to bring", "bring"], a: 1, why: "앞으로 챙길 일은 remember to예요." },
    { t: "mc", q: "I remember ___ him at the party last year.", o: ["meeting", "to meet", "meet"], a: 0, why: "이미 한 일의 기억은 remember -ing예요." },
    { t: "mc", q: "I regret ___ so much money on that phone.", o: ["to spend", "spending", "spend"], a: 1, why: "과거 일의 후회는 regret -ing예요." },
    { t: "order", ko: "메일 보내는 걸 깜빡했어.", w: ["I", "forgot", "to", "send", "the", "email."] },
    { t: "order", ko: "문 잠근 거 기억나.", w: ["I", "remember", "locking", "the", "door."] },
    { t: "order", ko: "대학 때 더 열심히 공부 안 한 게 후회돼.", w: ["I", "regret", "not", "studying", "harder", "at", "university."] },
    { t: "spot", s: "Don't forget calling your grandma tonight.", bad: [2], fix: "Don't forget to call your grandma tonight.", why: "해야 할 일을 잊지 말라는 건 forget to예요." },
    { t: "spot", s: "I remember to visit this place as a kid.", bad: [2, 3], fix: "I remember visiting this place as a kid.", why: "어릴 때 한 일의 기억은 remember -ing예요." },
    { t: "write", ko: "우유 사는 거 잊지 마.", a: ["Don't forget to buy milk / Do not forget to buy milk / Remember to buy milk"] },
    { t: "write", ko: "그 말 한 기억이 없어.", a: ["I don't remember saying that / I do not remember saying that / I don't remember saying it"] },
    { t: "write", ko: "처음 바다 봤던 걸 절대 못 잊을 거야.", a: ["I'll never forget seeing the sea for the first time / I'll never forget seeing the ocean for the first time / I will never forget seeing the sea for the first time / I will never forget seeing the ocean for the first time"] }
  ]
};
