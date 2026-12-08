window.UNITS = window.UNITS || {};
window.UNITS[140] = {
  num: 140,
  hook: "on은 켜짐·붙음·몸에 걸침, off는 꺼짐·떨어짐·벗음",
  timeline: { title: "on / off 1", rows: [
    { label: "전원", boxes: ["turn on", "↔", "turn off"], hi: [0, 2] },
    { label: "옷", boxes: ["put on / try on", "↔", "take off"], hi: [0, 2] },
    { label: "탈것", boxes: ["get on", "↔", "get off"], hi: [0, 2] },
    { label: "일정", boxes: ["go on (계속)", "↔", "call off (취소)"], hi: [0, 2] }
  ] },
  form: {
    head: ["구동사", "뜻", "예"],
    rows: [
      ["turn / switch on ↔ off", "켜다 ↔ 끄다", "Turn off your phone."],
      ["put on / try on ↔ take off", "입다 / 입어 보다 ↔ 벗다", "Can I try this on?"],
      ["get on ↔ get off", "(버스·기차에) 타다 ↔ 내리다", "Get off at the next stop."],
      ["go on / be on", "계속되다 / 상영·방송 중", "What's on TV?"],
      ["call off", "취소하다", "The game was called off."],
      ["put off", "미루다", "Don't put it off."],
      ["take off", "이륙하다 / (옷을) 벗다", "The plane took off late."]
    ],
    note: "put on (입는 동작) vs wear (입고 있는 상태)",
    modes: {
      "긍정": ["**Put on** your coat. It's cold.", "**Get off** at the next stop.", "The meeting **was called off**."],
      "부정": ["Don't **turn off** the light yet.", "I didn't **take off** my shoes.", "Don't **put off** your homework."],
      "의문": ["Can I **try** this **on**?", "What's **on** at the movies?", "Did you **turn off** the oven?"]
    }
  },
  points: [
    {
      h: "전원·옷",
      body: "켜고 끄기, 입고 벗기예요.",
      ex: [
        ["Can you **turn on** the air conditioner?", "에어컨 좀 켜 줄래?"],
        ["**Take off** your shoes before you come in.", "들어오기 전에 신발 벗어."],
        ["Can I **try** these jeans **on**?", "이 청바지 입어 봐도 돼요?"]
      ]
    },
    {
      h: "탈것: get on / off",
      body: "버스·기차·비행기·자전거에 타고 내리는 거예요.",
      ex: [
        ["We **got on** the train at Seoul Station.", "서울역에서 기차를 탔어."],
        ["**Get off** at City Hall and walk five minutes.", "시청에서 내려서 5분 걸어."]
      ],
      vs: [["I got out the bus.", "I got off the bus."]]
    },
    {
      h: "일정: call off / put off",
      body: "call off는 아예 취소, put off는 나중으로 미루기예요.",
      ex: [
        ["The concert was **called off** because of the storm.", "폭풍 때문에 콘서트가 취소됐어."],
        ["I keep **putting off** going to the dentist.", "치과 가는 걸 계속 미루고 있어."]
      ]
    }
  ],
  traps: [
    "put on weight = 살이 찌다",
    "Unit 141: go on, carry on, show off, see off"
  ],
  next: [141, 137],
  exercises: [
    {
      id: "140.1",
      instr: "on 또는 off를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "It's dark. Can you turn the light ___ ?", a: ["on"] },
        { n: 2, q: "Take your shoes ___ before you come in.", a: ["off"] },
        { n: 3, q: "We need to get ___ at the next stop.", a: ["off"] },
        { n: 4, q: "Can I try this jacket ___ ?", a: ["on"] },
        { n: 5, q: "The soccer game was called ___ because of the rain.", a: ["off"] },
        { n: 6, q: "Hurry up! Get ___ the bus before it leaves.", a: ["on"] },
        { n: 7, q: "Don't put ___ until tomorrow what you can do today.", a: ["off"] },
        { n: 8, q: "Put ___ your sunglasses. It's really bright.", a: ["on"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Can I ___ these shoes?", o: ["try on", "try out", "put off"], a: 0, why: "입어·신어 보다 = try on이에요." },
    { t: "mc", q: "The plane ___ at 10:20.", o: ["took off", "put off", "called off"], a: 0, why: "이륙하다 = take off예요." },
    { t: "mc", q: "The meeting was ___ . It's not happening.", o: ["put off", "called off", "turned off"], a: 1, why: "아예 취소 = call off예요." },
    { t: "order", ko: "들어오기 전에 신발 벗어.", w: ["Take", "off", "your", "shoes", "before", "you", "come", "in."] },
    { t: "order", ko: "시청에서 내려.", w: ["Get", "off", "at", "City", "Hall."] },
    { t: "order", ko: "치과 가는 걸 계속 미루고 있어.", w: ["I", "keep", "putting", "off", "going", "to", "the", "dentist."] },
    { t: "spot", s: "I got out the bus at the wrong stop.", bad: [2], fix: "I got off the bus at the wrong stop.", why: "버스에서 내리다 = get off예요." },
    { t: "spot", s: "Can I try on it?", bad: [3, 4], fix: "Can I try it on?", why: "대명사는 가운데예요." },
    { t: "write", ko: "에어컨 좀 켜 줄래?", a: ["Can you turn on the air conditioner / Could you turn on the air conditioner / Can you turn the air conditioner on / Can you turn on the AC / Could you turn on the AC"] },
    { t: "write", ko: "오븐 껐어?", a: ["Did you turn off the oven / Did you turn the oven off / Did you switch off the oven / Have you turned off the oven"] },
    { t: "write", ko: "폭풍 때문에 콘서트가 취소됐어.", a: ["The concert was called off because of the storm / The concert was canceled because of the storm / The concert was cancelled because of the storm"] }
  ]
};
