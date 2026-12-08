window.UNITS = window.UNITS || {};
window.UNITS[67] = {
  num: 67,
  hook: "see / hear / watch + 사람 + 원형은 처음부터 끝까지, -ing는 진행 중인 장면을 본 거예요",
  timeline: { title: "지각동사 + 사람 + 동사", rows: [
    { label: "다 봄", boxes: ["I saw", "him", "cross", "the road"], hi: [2] },
    { label: "도중에 봄", boxes: ["I saw", "him", "crossing", "the road"], hi: [2] }
  ] },
  form: {
    head: ["모양", "느낌", "예"],
    rows: [
      ["see / hear / watch + 사람 + 원형", "행동 전체를 처음부터 끝까지", "I saw her get into a taxi."],
      ["see / hear / watch + 사람 + -ing", "진행 중인 일부를 봄·들음", "I heard someone singing."],
      ["smell / feel / notice / find + -ing", "주로 -ing", "I can smell something burning."]
    ],
    note: "to를 넣지 않아요: I saw him to leave (✗)",
    modes: {
      "긍정": ["I **saw** him **park** the car.", "I **heard** the baby **crying**.", "We **watched** the sun **go** down."],
      "부정": ["I **didn't hear** you **come** in.", "Nobody **saw** her **leave**.", "I **didn't notice** anyone **following** me."],
      "의문": ["**Did** you **see** him **take** the money?", "Can you **hear** someone **knocking**?", "**Did** you **feel** the building **shaking**?"]
    }
  },
  points: [
    {
      h: "원형: 전체 행동",
      body: "짧게 끝나는 일이나 처음부터 끝까지 다 본 일이에요.",
      ex: [
        ["I **saw** a man **jump** off the bus.", "한 남자가 버스에서 뛰어내리는 걸 봤어."],
        ["Did you **hear** the door **close**?", "문 닫히는 소리 들었어?"]
      ],
      vs: [["I heard him to say goodbye.", "I heard him say goodbye."]]
    },
    {
      h: "-ing: 진행 중인 장면",
      body: "어떤 일이 벌어지는 도중에 보거나 들은 거예요. 끝까지 봤는지는 상관없어요.",
      ex: [
        ["When I walked past, I **saw** him **talking** on the phone.", "지나가다 보니 그가 통화하고 있더라."],
        ["I can **smell** something **burning**!", "뭐 타는 냄새 나!"],
        ["I **felt** my phone **vibrating** in my pocket.", "주머니에서 폰이 진동하는 걸 느꼈어."]
      ]
    }
  ],
  traps: [
    "수동태가 되면 to가 살아나요: He was seen to leave.",
    "길게 이어지는 동작을 원형으로 쓰면 '다 봤다'는 뜻이 돼요."
  ],
  next: [68, 55],
  exercises: [
    {
      id: "67.1",
      instr: "원형 또는 -ing로 넣으세요. 둘 다 되면 둘 중 하나만 쓰세요.",
      items: [
        { n: 1, ex: true, q: "I saw her ___ (drop) her wallet, so I picked it up.", a: ["drop"] },
        { n: 2, q: "Can you hear someone ___ (shout)? Listen!", a: ["shouting"] },
        { n: 3, q: "I watched them ___ (build) the whole house in a week.", a: ["build"] },
        { n: 4, q: "I can smell something ___ (cook). It smells great.", a: ["cooking"] },
        { n: 5, q: "Nobody heard him ___ (leave). He was very quiet.", a: ["leave"] },
        { n: 6, q: "When I looked out, I saw kids ___ (play) in the snow.", a: ["playing"] },
        { n: 7, q: "Did you feel the ground ___ (shake) last night?", a: ["shaking / shake"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I saw him ___ the room and close the door.", o: ["to leave", "leave", "left"], a: 1, why: "전체 행동은 사람 + 원형이에요. to는 넣지 않아요." },
    { t: "mc", q: "I can hear someone ___ the piano upstairs.", o: ["playing", "to play", "played"], a: 0, why: "지금 진행 중인 소리는 -ing예요." },
    { t: "mc", q: "I didn't notice anyone ___ me.", o: ["to follow", "following", "followed"], a: 1, why: "notice + 사람 + -ing예요." },
    { t: "order", ko: "뭐 타는 냄새 나!", w: ["I", "can", "smell", "something", "burning!"] },
    { t: "order", ko: "네가 들어오는 소리 못 들었어.", w: ["I", "didn't", "hear", "you", "come", "in."] },
    { t: "order", ko: "우리는 해가 지는 걸 봤어.", w: ["We", "watched", "the", "sun", "go", "down."] },
    { t: "spot", s: "I saw her to get into a taxi.", bad: [3], fix: "I saw her get into a taxi.", why: "지각동사 + 사람 + 원형에는 to가 없어요." },
    { t: "spot", s: "Did you hear the phone rang?", bad: [5], fix: "Did you hear the phone ring?", why: "사람·사물 뒤에는 원형이나 -ing예요." },
    { t: "write", ko: "그가 돈 가져가는 거 봤어?", a: ["Did you see him take the money / Did you see him taking the money"] },
    { t: "write", ko: "아기가 우는 소리가 들렸어.", a: ["I heard the baby crying / I heard a baby crying / I heard the baby cry / I heard a baby cry"] },
    { t: "write", ko: "주머니에서 폰이 진동하는 걸 느꼈어.", a: ["I felt my phone vibrating in my pocket / I felt my phone vibrate in my pocket"] }
  ]
};
