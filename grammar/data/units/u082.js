window.UNITS = window.UNITS || {};
window.UNITS[82] = {
  num: 82,
  hook: "주어와 목적어가 같은 사람이면 -self. 서로에게는 each other",
  timeline: { title: "재귀대명사", rows: [
    { label: "같은 사람", boxes: ["I", "cut", "myself"], hi: [2] },
    { label: "서로", boxes: ["They", "looked at", "each other"], hi: [2] },
    { label: "직접", boxes: ["I made it", "myself"], hi: [1] }
  ] },
  form: {
    head: ["주어", "-self"],
    rows: [
      ["I", "myself"],
      ["you (한 명)", "yourself"],
      ["he / she / it", "himself / herself / itself"],
      ["we", "ourselves"],
      ["you (여러 명)", "yourselves"],
      ["they", "themselves"]
    ],
    note: "feel, relax, concentrate, meet, wash, shave, dress는 보통 -self 없이 써요",
    modes: {
      "긍정": ["I hurt **myself**.", "Help **yourself** to some cake.", "They built the house **themselves**."],
      "부정": ["Don't blame **yourself**.", "She doesn't talk about **herself** much.", "I didn't do it **myself**."],
      "의문": ["Did you enjoy **yourselves**?", "Did he cut **himself**?", "Do you know **each other**?"]
    }
  },
  points: [
    {
      h: "주어 = 목적어: -self",
      body: "내가 나를, 그가 그를 할 때는 me, him이 아니라 myself, himself예요.",
      ex: [
        ["Be careful! Don't burn **yourself**.", "조심해! 데지 마."],
        ["She taught **herself** to code.", "그녀는 코딩을 독학했어."],
        ["We really enjoyed **ourselves** at the party.", "파티에서 정말 즐거웠어."]
      ],
      vs: [["I looked at me in the mirror.", "I looked at myself in the mirror."]]
    },
    {
      h: "-self 없이 쓰는 동사",
      body: "feel, relax, concentrate, meet, wash, dress, shave는 -self를 잘 붙이지 않아요.",
      ex: [
        ["I **feel** great today.", "오늘 컨디션 최고야. (✗ feel myself)"],
        ["Just **relax**.", "그냥 편하게 있어."],
        ["What time should we **meet**?", "몇 시에 만날까?"]
      ]
    },
    {
      h: "-selves vs each other",
      body: "themselves는 각자 자기 자신, each other는 서로서로예요.",
      ex: [
        ["They looked at **themselves** in the mirror.", "그들은 각자 거울로 자기를 봤어."],
        ["They looked at **each other**.", "그들은 서로를 쳐다봤어."]
      ]
    },
    {
      h: "직접 / 혼자서: by myself",
      body: "강조하는 -self는 '남이 아니라 내가 직접', by myself는 '혼자서'예요.",
      ex: [
        ["I painted the room **myself**.", "방은 내가 직접 칠했어."],
        ["She lives **by herself**.", "그녀는 혼자 살아."]
      ]
    }
  ],
  traps: [
    "Help yourself = 마음껏 드세요",
    "one another = each other"
  ],
  next: [83, 81],
  exercises: [
    {
      id: "82.1",
      instr: "알맞은 -self를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I cut ___ while I was cooking.", a: ["myself"] },
        { n: 2, q: "Did you enjoy ___ at the concert, Mina?", a: ["yourself"] },
        { n: 3, q: "He taught ___ to play the guitar.", a: ["himself"] },
        { n: 4, q: "We cooked everything ___ .", a: ["ourselves"] },
        { n: 5, q: "The kids made the cake by ___ .", a: ["themselves"] },
        { n: 6, q: "Please help ___ to drinks, everyone!", a: ["yourselves"] }
      ]
    },
    {
      id: "82.2",
      instr: "-self, each other 중 넣거나, 아무것도 필요 없으면 - 또는 x를 쓰세요.",
      items: [
        { n: 1, ex: true, q: "I feel ___ tired today.", a: ["-"] },
        { n: 2, q: "Mina and Jun have known ___ for ten years.", a: ["each other"] },
        { n: 3, q: "I can't concentrate ___ . It's too noisy.", a: ["-"] },
        { n: 4, q: "She looked at ___ in the mirror.", a: ["herself"] },
        { n: 5, q: "They send ___ messages every day.", a: ["each other"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Be careful. Don't hurt ___ .", o: ["you", "yourself", "yours"], a: 1, why: "주어 you와 같은 사람이라 yourself예요." },
    { t: "mc", q: "I feel ___ much better today.", o: ["myself", "-", "me"], a: 1, why: "feel에는 -self를 붙이지 않아요." },
    { t: "mc", q: "They hugged ___ and said goodbye.", o: ["themselves", "each other", "them"], a: 1, why: "서로 안은 거라 each other예요." },
    { t: "order", ko: "그녀는 코딩을 독학했어.", w: ["She", "taught", "herself", "to", "code."] },
    { t: "order", ko: "파티에서 정말 즐거웠어.", w: ["We", "really", "enjoyed", "ourselves", "at", "the", "party."] },
    { t: "order", ko: "방은 내가 직접 칠했어.", w: ["I", "painted", "the", "room", "myself."] },
    { t: "spot", s: "He looked at him in the mirror.", bad: [3], fix: "He looked at himself in the mirror.", why: "주어 He와 같은 사람이라 himself예요." },
    { t: "spot", s: "Try to relax yourself and breathe.", bad: [3], fix: "Try to relax and breathe.", why: "relax에는 -self를 보통 붙이지 않아요." },
    { t: "write", ko: "마음껏 드세요.", a: ["Help yourself / Help yourselves / Please help yourself / Please help yourselves"] },
    { t: "write", ko: "그녀는 혼자 살아.", a: ["She lives by herself / She lives alone / She lives on her own"] },
    { t: "write", ko: "우리 서로 안 지 오래됐어.", a: ["We've known each other for a long time / We have known each other for a long time / We've known each other a long time / We have known each other a long time"] }
  ]
};
