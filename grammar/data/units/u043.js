window.UNITS = window.UNITS || {};
window.UNITS[43] = {
  num: 43,
  hook: "수동태도 모든 시제와 조동사에 붙어요. 원래 모양 뒤에 be + p.p.만 얹으면 돼요",
  timeline: { title: "be를 원래 자리에 맞춰 바꾸기", rows: [
    { label: "조동사", boxes: ["can / will / must", "+", "be", "done"], hi: [2] },
    { label: "완료", boxes: ["has / have / had", "+", "been", "done"], hi: [2] },
    { label: "진행", boxes: ["is / was", "+", "being", "done"], hi: [2] }
  ] },
  form: {
    head: ["원래 모양", "수동태", "예"],
    rows: [
      ["will / can / must + 원형", "+ be + p.p.", "The package will be delivered tomorrow."],
      ["have / has / had + p.p.", "+ been + p.p.", "My flight has been canceled."],
      ["am / is / are / was + -ing", "+ being + p.p.", "The road is being repaired."],
      ["to / -ing", "to be + p.p. / being + p.p.", "I don't like being told what to do."]
    ],
    note: "being + p.p. = 지금 ~되는 중 · been + p.p. = ~된 상태가 지금까지",
    modes: {
      "긍정": ["The results **will be announced** next week.", "My car **has been fixed**.", "The kitchen **is being painted**."],
      "부정": ["This **can't be done** today.", "The email **hasn't been sent** yet.", "We **weren't being followed**."],
      "의문": ["**Can** it **be repaired**?", "**Has** the room **been cleaned**?", "**Is** the problem **being solved**?"]
    }
  },
  points: [
    {
      h: "조동사 + be + p.p.",
      body: "will, can, must, should 같은 조동사 뒤에는 be + 과거분사예요.",
      ex: [
        ["Your order **will be shipped** within 24 hours.", "주문하신 상품은 24시간 안에 발송됩니다."],
        ["This problem **can't be solved** easily.", "이 문제는 쉽게 해결될 수 없어."],
        ["Seat belts **must be worn** at all times.", "안전벨트는 항상 착용해야 합니다."]
      ]
    },
    {
      h: "have been + p.p. / being + p.p.",
      body: "완료형은 been, 진행형은 being을 넣어요.",
      ex: [
        ["My flight **has been delayed** by two hours.", "비행기가 두 시간 지연됐어."],
        ["The road **is being repaired**, so take another route.", "도로가 보수 중이니까 다른 길로 가."],
        ["When I got there, the car **had** already **been towed**.", "내가 갔을 때 차는 이미 견인돼 있었어."]
      ],
      vs: [["The bridge is building now.", "The bridge is being built now."]]
    },
    {
      h: "to be + p.p. / being + p.p.",
      body: "to부정사나 -ing 자리에서도 수동이 가능해요.",
      ex: [
        ["I don't want **to be disturbed**.", "방해받고 싶지 않아."],
        ["Nobody likes **being lied** to.", "거짓말 당하는 거 좋아하는 사람 없어."]
      ]
    }
  ],
  traps: [
    "being과 been 헷갈리지 마세요: is being cleaned (지금 청소 중), has been cleaned (청소 다 됨).",
    "조동사 뒤에 be를 빼면 안 돼요: will be sent (✗ will sent)."
  ],
  next: [42, 44],
  exercises: [
    {
      id: "43.1",
      instr: "조동사 + be + p.p.로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "The results ___ (will / announce) on Friday.", a: ["will be announced"] },
        { n: 2, q: "This form ___ (must / sign) by a parent.", a: ["must be signed"] },
        { n: 3, q: "My laptop is broken. ___ (it / can / repair)?", a: ["Can it be repaired"] },
        { n: 4, q: "The meeting ___ (should / not / hold) on a Friday afternoon.", a: ["shouldn't be held / should not be held"] },
        { n: 5, q: "Your password ___ (will / reset) automatically.", a: ["will be reset"] }
      ]
    },
    {
      id: "43.2",
      instr: "been 또는 being을 써서 완성하세요.",
      items: [
        { n: 1, ex: true, q: "My flight has ___ (cancel). I need a new ticket.", a: ["been canceled / been cancelled"] },
        { n: 2, q: "Don't use the elevator. It's ___ (repair).", a: ["being repaired"] },
        { n: 3, q: "Has the report ___ (send) yet?", a: ["been sent"] },
        { n: 4, q: "I felt like I was ___ (watch), so I turned around.", a: ["being watched"] },
        { n: 5, q: "The room had ___ (clean) before we arrived.", a: ["been cleaned"] },
        { n: 6, q: "A new stadium is ___ (build) near my house.", a: ["being built"] },
        { n: 7, q: "I hate ___ (tell) what to do.", a: ["being told"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Your package will ___ tomorrow.", o: ["deliver", "be delivered", "being delivered"], a: 1, why: "will 뒤 수동은 be + p.p.예요." },
    { t: "mc", q: "The kitchen is ___ right now. Don't go in.", o: ["painted", "been painted", "being painted"], a: 2, why: "지금 칠해지는 중이라 being + p.p.예요." },
    { t: "mc", q: "My car has ___ . It works perfectly now.", o: ["being fixed", "been fixed", "fixed been"], a: 1, why: "완료 수동은 been + p.p.예요." },
    { t: "order", ko: "비행기가 두 시간 지연됐어.", w: ["My", "flight", "has", "been", "delayed", "by", "two", "hours."] },
    { t: "order", ko: "도로가 보수 중이야.", w: ["The", "road", "is", "being", "repaired."] },
    { t: "order", ko: "방해받고 싶지 않아.", w: ["I", "don't", "want", "to", "be", "disturbed."] },
    { t: "spot", s: "The new bridge is building at the moment.", bad: [3, 4], fix: "The new bridge is being built at the moment.", why: "다리가 '지어지는' 거라 is being built예요." },
    { t: "spot", s: "The email has been send to everyone.", bad: [4], fix: "The email has been sent to everyone.", why: "been 뒤에는 과거분사예요." },
    { t: "write", ko: "결과는 금요일에 발표될 거야.", a: ["The results will be announced on Friday / The result will be announced on Friday"] },
    { t: "write", ko: "그 방 청소됐어?", a: ["Has the room been cleaned / Was the room cleaned"] },
    { t: "write", ko: "새 경기장이 지어지고 있어.", a: ["A new stadium is being built / A new stadium's being built"] }
  ]
};
