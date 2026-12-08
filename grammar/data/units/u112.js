window.UNITS = window.UNITS || {};
window.UNITS[112] = {
  num: 112,
  hook: "even은 '~조차, ~마저'. 예상 밖이라는 놀라움을 더해요",
  timeline: { title: "even의 쓰임", rows: [
    { label: "~조차", boxes: ["Even", "my dad", "laughed"], hi: [0] },
    { label: "비교 강조", boxes: ["even", "better"], hi: [0] },
    { label: "even if", boxes: ["even if", "it rains,", "I'll go"], hi: [0] },
    { label: "even though", boxes: ["even though", "I was tired"], hi: [0] }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["even + 명사 / 동사", "~조차, ~마저", "Even children know that. He didn't even say hi."],
      ["even + 비교급", "훨씬 더", "It's even colder today."],
      ["even though + 사실", "~인데도 (실제 상황)", "Even though it was late, she called."],
      ["even if + 가정", "설령 ~하더라도", "Even if it rains, we'll go."],
      ["even when", "~할 때조차", "He's calm even when he's angry."]
    ],
    note: "위치는 always와 같아요: 일반동사 앞, be·조동사 뒤",
    modes: {
      "긍정": ["**Even** my grandma uses Instagram.", "Today is **even** hotter than yesterday.", "I'll finish it **even if** it takes all night."],
      "부정": ["He **didn't even** say goodbye.", "I can't **even** remember her name.", "**Not even** Jun knew."],
      "의문": ["Did you **even** read it?", "Is it **even** possible?", "Why would you **even** ask that?"]
    }
  },
  points: [
    {
      h: "even: 예상 밖",
      body: "그렇게까지 할 줄 몰랐다는 놀라움이에요. 강조할 말 앞에 둬요.",
      ex: [
        ["Everyone was there, **even** my boss.", "다 왔어, 심지어 우리 사장님까지."],
        ["He **didn't even** look at me.", "그는 날 쳐다보지도 않았어."],
        ["She works **even** on weekends.", "그녀는 주말에도 일해."]
      ],
      vs: [["Even my brother doesn't know. (어순 OK)", "My brother doesn't even know. (자연스러움)"]]
    },
    {
      h: "even + 비교급",
      body: "이미 ~한데 '한층 더'예요. much와 비슷해요.",
      ex: [
        ["The sequel was **even better** than the original.", "속편이 원작보다 훨씬 더 좋았어."]
      ]
    },
    {
      h: "even though vs even if",
      body: "even though는 실제 사실, even if는 일어날지 모르는 가정이에요.",
      ex: [
        ["**Even though** I was tired, I finished the report.", "피곤했는데도 보고서를 끝냈어. (실제로 피곤했음)"],
        ["**Even if** you apologize, she won't forgive you.", "사과하더라도 그녀는 용서 안 할 거야. (가정)"]
      ],
      vs: [["Even I studied hard, I failed.", "Even though I studied hard, I failed."]]
    }
  ],
  traps: [
    "even 혼자서는 접속사가 못 돼요: Even it rains (✗) → Even if it rains",
    "Unit 113: although / though"
  ],
  next: [113, 111],
  exercises: [
    {
      id: "112.1",
      instr: "even을 넣어 빈칸 부분을 쓰세요.",
      items: [
        { n: 1, ex: true, q: "Everyone came to the party. My dad came too. (surprising)\nEveryone came, ___ .", a: ["even my dad"] },
        { n: 2, q: "He didn't say thank you. He didn't look at me.\nHe didn't ___ at me.", a: ["even look"] },
        { n: 3, q: "It was cold yesterday. Today it's colder.\nToday it's ___ .", a: ["even colder"] },
        { n: 4, q: "She works every day. She works on Sundays.\nShe works ___ Sundays.", a: ["even on"] }
      ]
    },
    {
      id: "112.2",
      instr: "even though 또는 even if를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "___ I was hungry, I didn't eat anything.", a: ["Even though"] },
        { n: 2, q: "I'll go running tomorrow ___ it rains.", a: ["even if"] },
        { n: 3, q: "He bought the car ___ he couldn't really afford it.", a: ["even though"] },
        { n: 4, q: "___ you don't like it, you should try it once.", a: ["Even if"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "He didn't ___ call me.", o: ["even", "even if", "even though"], a: 0, why: "~조차는 even이에요." },
    { t: "mc", q: "___ it's expensive, I'll buy it. (가격 모름)", o: ["Even though", "Even if", "Even"], a: 1, why: "가정은 even if예요." },
    { t: "mc", q: "This version is ___ than the last one.", o: ["even good", "even better", "better even"], a: 1, why: "even + 비교급이에요." },
    { t: "order", ko: "그는 날 쳐다보지도 않았어.", w: ["He", "didn't", "even", "look", "at", "me."] },
    { t: "order", ko: "피곤했는데도 보고서를 끝냈어.", w: ["Even", "though", "I", "was", "tired,", "I", "finished", "the", "report."] },
    { t: "order", ko: "속편이 원작보다 훨씬 더 좋았어.", w: ["The", "sequel", "was", "even", "better", "than", "the", "original."] },
    { t: "spot", s: "Even it rains, we'll play outside.", bad: [0], fix: "Even if it rains, we'll play outside.", why: "even 혼자서는 문장을 잇지 못해요. even if예요." },
    { t: "spot", s: "She even didn't say hello.", bad: [1, 2], fix: "She didn't even say hello.", why: "even은 조동사 뒤, 동사 앞이에요." },
    { t: "write", ko: "그녀는 주말에도 일해.", a: ["She works even on weekends / She even works on weekends / She works on weekends too"] },
    { t: "write", ko: "그 사람 이름조차 기억이 안 나.", a: ["I can't even remember his name / I can't even remember her name / I can not even remember his name / I cannot even remember his name / I cannot even remember her name"] },
    { t: "write", ko: "비가 와도 갈 거야.", a: ["I'll go even if it rains / I will go even if it rains / Even if it rains, I'll go / Even if it rains, I will go"] }
  ]
};
