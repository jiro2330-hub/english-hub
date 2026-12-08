window.UNITS = window.UNITS || {};
window.UNITS[137] = {
  num: 137,
  hook: "동사 + 짧은 부사(up, out, off…)가 붙으면 새 뜻이 생겨요. 목적어 자리가 핵심",
  timeline: { title: "구동사의 목적어 자리", rows: [
    { label: "명사", boxes: ["turn off", "the light"], hi: [0] },
    { label: "명사", boxes: ["turn", "the light", "off"], hi: [1] },
    { label: "대명사", boxes: ["turn", "it", "off"], hi: [1] },
    { label: "✗", boxes: ["turn off it"] }
  ] },
  form: {
    head: ["모양", "예", "주의"],
    rows: [
      ["동사 + 부사 (목적어 없음)", "The plane took off. Sit down.", "-"],
      ["동사 + 부사 + 명사", "Turn off the TV.", "명사는 앞뒤 둘 다 OK"],
      ["동사 + 명사 + 부사", "Turn the TV off.", "-"],
      ["동사 + 대명사 + 부사", "Turn it off.", "대명사는 반드시 가운데"],
      ["동사 + 부사 + 전치사 + 목적어", "I'm looking forward to it. Get on with your work.", "세 단어 구동사"]
    ],
    note: "부사 뜻: up 위로·완전히, down 아래로·줄여, out 밖으로·끝까지, off 떨어져·꺼, on 붙어·켜·계속, away 멀리, back 되돌아",
    modes: {
      "긍정": ["**Turn** the music **down**.", "**Pick** it **up**.", "The plane **took off** on time."],
      "부정": ["Don't **give up**!", "I didn't **throw** it **away**.", "Don't **put** it **off** any longer."],
      "의문": ["Can you **turn** it **on**?", "When did you **get back**?", "Did you **find out** why?"]
    }
  },
  points: [
    {
      h: "구동사 = 새 뜻",
      body: "동사와 부사 뜻을 더한 것보다 새로운 뜻이 되는 경우가 많아요.",
      ex: [
        ["I **gave up** smoking last year.", "작년에 담배 끊었어. (give up = 그만두다)"],
        ["Our car **broke down** on the highway.", "고속도로에서 차가 고장 났어."],
        ["How did you **find out**?", "어떻게 알아냈어?"]
      ]
    },
    {
      h: "대명사는 가운데",
      body: "it, them, me 같은 대명사는 동사와 부사 사이에 와요.",
      ex: [
        ["Your jacket's on the floor. **Pick it up**.", "재킷 바닥에 있어. 주워."],
        ["These are old. **Throw them away**.", "이거 오래됐어. 버려."]
      ],
      vs: [["Turn off it.", "Turn it off."]]
    },
    {
      h: "세 단어 구동사",
      body: "부사 + 전치사가 같이 붙으면 목적어는 맨 뒤예요.",
      ex: [
        ["I'm **looking forward to** the weekend.", "주말이 기다려져."],
        ["I can't **keep up with** him. He walks so fast.", "그를 못 따라가겠어. 너무 빨리 걸어."]
      ]
    }
  ],
  traps: [
    "look at it (전치사 동사)은 it이 뒤에, look it up (구동사)은 가운데",
    "Unit 138~145: in/out, on/off, up/down, away/back"
  ],
  next: [138, 142],
  exercises: [
    {
      id: "137.1",
      instr: "대명사(it / them)를 써서 다시 쓰세요.",
      items: [
        { n: 1, ex: true, q: "Turn off the light. → ___", a: ["Turn it off"] },
        { n: 2, q: "Pick up your toys. → ___", a: ["Pick them up"] },
        { n: 3, q: "Put on your coat. → ___", a: ["Put it on"] },
        { n: 4, q: "Throw away those old magazines. → ___", a: ["Throw them away"] },
        { n: 5, q: "Turn down the music. → ___", a: ["Turn it down"] },
        { n: 6, q: "Write down the address. → ___", a: ["Write it down"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "The TV is too loud. Turn ___ .", o: ["down it", "it down", "down"], a: 1, why: "대명사는 동사와 부사 사이예요." },
    { t: "mc", q: "The plane took ___ at 10.", o: ["off", "on", "up"], a: 0, why: "이륙하다 = take off예요." },
    { t: "mc", q: "Don't ___ ! You can do it.", o: ["give up", "give in up", "up give"], a: 0, why: "포기하다 = give up이에요." },
    { t: "order", ko: "재킷 바닥에 있어. 주워.", w: ["Your", "jacket's", "on", "the", "floor.", "Pick", "it", "up."] },
    { t: "order", ko: "고속도로에서 차가 고장 났어.", w: ["Our", "car", "broke", "down", "on", "the", "highway."] },
    { t: "order", ko: "주말이 기다려져.", w: ["I'm", "looking", "forward", "to", "the", "weekend."] },
    { t: "spot", s: "Please turn off it before you leave.", bad: [2, 3], fix: "Please turn it off before you leave.", why: "대명사는 가운데에 와요." },
    { t: "spot", s: "These shoes are old. Throw away them.", bad: [5, 6], fix: "These shoes are old. Throw them away.", why: "대명사는 동사와 부사 사이예요." },
    { t: "write", ko: "작년에 담배 끊었어.", a: ["I gave up smoking last year / I quit smoking last year / I stopped smoking last year"] },
    { t: "write", ko: "어떻게 알아냈어?", a: ["How did you find out / How did you find out about it / How did you know"] },
    { t: "write", ko: "그거 적어 둬.", a: ["Write it down / Write that down / Note it down"] }
  ]
};
