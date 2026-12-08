window.UNITS = window.UNITS || {};
window.UNITS[219] = {
  num: 219,
  hook: "누가 했는지보다 무엇이 당했는지가 중요하면 수동태. 시제는 be동사로 표현해요",
  timeline: { title: "수동태 = be + p.p.", rows: [
    { label: "현재", boxes: ["is / are", "made"], hi: [0] },
    { label: "과거", boxes: ["was / were", "made"], hi: [0] },
    { label: "완료", boxes: ["has been", "made"], hi: [0] },
    { label: "진행", boxes: ["is being", "made"], hi: [0] },
    { label: "조동사", boxes: ["will / must be", "made"], hi: [0] }
  ] },
  form: {
    head: ["시제", "능동", "수동"],
    rows: [
      ["현재", "They clean the room every day.", "The room is cleaned every day."],
      ["과거", "Someone stole my bike.", "My bike was stolen."],
      ["현재완료", "They have canceled the flight.", "The flight has been canceled."],
      ["진행", "They are repairing the road.", "The road is being repaired."],
      ["조동사", "You must sign the form.", "The form must be signed."]
    ],
    note: "누가 했는지 중요하면 by: The movie was directed by Bong Joon-ho.",
    modes: {
      "긍정": ["Kimchi **is made** from cabbage.", "The bridge **was built** in 1990.", "Your order **has been sent**."],
      "부정": ["The letter **wasn't delivered**.", "Smoking **isn't allowed** here.", "The problem **hasn't been fixed** yet."],
      "의문": ["When **was** this house **built**?", "**Has** the parcel **been delivered**?", "Where **are** these phones **made**?"]
    }
  },
  points: [
    {
      h: "뉴스·공지 문체",
      body: "기사·공지·설명문에는 수동태가 많아요. 행위자가 뻔하거나 모를 때예요.",
      ex: [
        ["Three people **were injured** in the accident.", "그 사고로 세 명이 다쳤습니다."],
        ["The museum **is being renovated** and **will be reopened** in May.", "박물관은 리모델링 중이며 5월에 다시 문을 엽니다."]
      ],
      vs: [["The window was broke.", "The window was broken."]]
    },
    {
      h: "자동사는 수동태 불가",
      body: "happen, arrive, die, disappear처럼 목적어가 없는 동사는 수동태가 안 돼요.",
      ex: [
        ["The accident **happened** at 3 a.m.", "사고는 새벽 3시에 일어났어."]
      ],
      vs: [["The accident was happened last night.", "The accident happened last night."]]
    }
  ],
  traps: ["be born: I was born in 1990.", "Unit 42~44"],
  next: [42, 43, 44],
  exercises: [
    {
      id: "R19.1",
      instr: "동네 소식 기사예요. 괄호의 동사를 수동태로 알맞은 시제에 맞게 넣으세요.",
      items: [
        { n: 1, ex: true, q: "The old library on Main Street ___ (build) in 1925.", a: ["was built"] },
        { n: 2, q: "Last year it ___ (close) because the roof was unsafe.", a: ["was closed"] },
        { n: 3, q: "At the moment, the building ___ (repair).", a: ["is being repaired"] },
        { n: 4, q: "So far, more than 50 million won ___ (raise) by local people.", a: ["has been raised"] },
        { n: 5, q: "The new library ___ (open) next spring.", a: ["will be opened / is going to be opened"] },
        { n: 6, q: "Books ___ (can / borrow) for free by all residents.", a: ["can be borrowed"] }
      ]
    },
    {
      id: "R19.2",
      instr: "능동태 또는 수동태 중 맞는 것을 골라 쓰세요.",
      items: [
        { n: 1, ex: true, q: "The accident ___ (happened / was happened) at night.", a: ["happened"] },
        { n: 2, q: "My wallet ___ (stole / was stolen) on the subway.", a: ["was stolen"] },
        { n: 3, q: "The package ___ (arrived / was arrived) this morning.", a: ["arrived"] },
        { n: 4, q: "English ___ (speaks / is spoken) all over the world.", a: ["is spoken"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "This song ___ by IU.", o: ["wrote", "was written", "has written"], a: 1, why: "노래가 '쓰인' 거라 수동태예요." },
    { t: "mc", q: "The road ___ at the moment.", o: ["is repairing", "is being repaired", "repairs"], a: 1, why: "지금 진행 중인 수동은 is being p.p.예요." },
    { t: "mc", q: "What ___ last night?", o: ["was happened", "happened", "was happen"], a: 1, why: "happen은 수동태가 안 돼요." },
    { t: "order", ko: "그 사고로 세 명이 다쳤습니다.", w: ["Three", "people", "were", "injured", "in", "the", "accident."] },
    { t: "order", ko: "주문하신 물건이 발송되었습니다.", w: ["Your", "order", "has", "been", "sent."] },
    { t: "spot", s: "My car was stole last night.", bad: [3], fix: "My car was stolen last night.", why: "수동태는 be + 과거분사예요." },
    { t: "spot", s: "The form must signed by your parents.", bad: [3], fix: "The form must be signed by your parents.", why: "조동사 + be + p.p.예요." },
    { t: "write", ko: "이 집은 언제 지어졌어요?", a: ["When was this house built"] },
    { t: "write", ko: "여기서는 담배 피우면 안 됩니다.", a: ["Smoking isn't allowed here / Smoking is not allowed here / Smoking is prohibited here / You can't smoke here"] }
  ]
};
