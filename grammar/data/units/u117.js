window.UNITS = window.UNITS || {};
window.UNITS[117] = {
  num: 117,
  hook: "like는 '~처럼 (비슷함)', as는 '~로서 (실제 그 자격)'",
  timeline: { title: "like vs as", rows: [
    { label: "like", boxes: ["He talks", "like", "a teacher"], hi: [1] },
    { label: "", boxes: ["(선생님은 아니지만 비슷)"] },
    { label: "as", boxes: ["He works", "as", "a teacher"], hi: [1] },
    { label: "", boxes: ["(실제로 선생님)"] }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["like + 명사 / 대명사", "~처럼, ~와 비슷하게", "She sings like an angel."],
      ["like + 명사 (예시)", "~같은 (예를 들어)", "sports like tennis and golf"],
      ["as + 명사", "~로서 (실제 역할·용도)", "I worked as a waiter."],
      ["as + 주어 + 동사", "~하는 대로", "Do as I say."],
      ["as usual / as always / as I said", "평소처럼 / 말했듯이", "He was late, as usual."]
    ],
    note: "회화에서는 like + 문장도 흔해요: like I said (격식 글에서는 as I said)",
    modes: {
      "긍정": ["She looks **like** her mom.", "I used my phone **as** a flashlight.", "**As** I said, it's free."],
      "부정": ["It doesn't taste **like** chicken.", "Don't treat me **like** a child.", "He isn't working **as** a chef anymore."],
      "의문": ["What's it **like**?", "Do you work **as** a nurse?", "Who do you look **like**, your mom or dad?"]
    }
  },
  points: [
    {
      h: "like: 비슷함",
      body: "실제로 그건 아니지만 그것처럼이에요. 예시를 들 때도 like예요.",
      ex: [
        ["It's so hot. This room is **like** a sauna.", "너무 더워. 이 방 사우나 같아."],
        ["I love fruits **like** mangoes and peaches.", "망고나 복숭아 같은 과일 좋아해."],
        ["\"What's your new boss **like**?\" \"Strict, but fair.\"", "\"새 상사 어때?\" \"엄격한데 공정해.\""]
      ]
    },
    {
      h: "as: 실제 역할·용도",
      body: "정말 그 자격으로, 그 용도로 쓰일 때예요.",
      ex: [
        ["She works **as** a nurse at Seoul Hospital.", "그녀는 서울병원에서 간호사로 일해."],
        ["We used the box **as** a table.", "그 상자를 탁자로 썼어."],
        ["**As** a parent, I worry about screen time.", "부모로서 화면 보는 시간이 걱정돼."]
      ],
      vs: [["I worked like a tour guide last summer. (실제 가이드였다면)", "I worked as a tour guide last summer."]]
    },
    {
      h: "as + 문장: ~하는 대로",
      body: "as usual, as I said, as you know처럼 굳어진 표현이 많아요.",
      ex: [
        ["**As** you know, the meeting is at 3.", "아시다시피 회의는 3시예요."],
        ["Jun was late again, **as usual**.", "준은 평소처럼 또 늦었어."]
      ]
    }
  ],
  traps: [
    "look like + 명사 / look + 형용사: You look like your dad. You look tired.",
    "Unit 118: as if / as though"
  ],
  next: [118, 116],
  exercises: [
    {
      id: "117.1",
      instr: "like 또는 as를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "My sister works ___ a lawyer.", a: ["as"] },
        { n: 2, q: "You look ___ your father.", a: ["like"] },
        { n: 3, q: "He was late again, ___ usual.", a: ["as"] },
        { n: 4, q: "I like warm countries, ___ Thailand and Vietnam.", a: ["like"] },
        { n: 5, q: "We used the sofa ___ a bed for a week.", a: ["as"] },
        { n: 6, q: "Stop acting ___ a baby!", a: ["like"] },
        { n: 7, q: "___ I told you, the store is closed on Mondays.", a: ["As / Like"] },
        { n: 8, q: "___ a teacher, I see this problem every day.", a: ["As"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "She works ___ a designer.", o: ["like", "as", "such as"], a: 1, why: "실제 직업은 as예요." },
    { t: "mc", q: "He swims ___ a fish.", o: ["as", "like", "as if"], a: 1, why: "물고기는 아니지만 비슷하게 → like예요." },
    { t: "mc", q: "What's the weather ___ in Jeju?", o: ["as", "like", "how"], a: 1, why: "What's ~ like? = ~는 어때?예요." },
    { t: "order", ko: "그녀는 간호사로 일해.", w: ["She", "works", "as", "a", "nurse."] },
    { t: "order", ko: "이 방 사우나 같아.", w: ["This", "room", "is", "like", "a", "sauna."] },
    { t: "order", ko: "준은 평소처럼 또 늦었어.", w: ["Jun", "was", "late", "again,", "as", "usual."] },
    { t: "spot", s: "He works like a chef in a hotel.", bad: [2], fix: "He works as a chef in a hotel.", why: "실제 직업은 as예요." },
    { t: "spot", s: "Don't talk to me as a child.", bad: [4], fix: "Don't talk to me like a child.", why: "아이는 아니지만 아이처럼 → like예요." },
    { t: "write", ko: "새 상사 어때?", a: ["What's your new boss like / What is your new boss like / How's your new boss / How is your new boss"] },
    { t: "write", ko: "그 상자를 탁자로 썼어.", a: ["We used the box as a table / I used the box as a table"] },
    { t: "write", ko: "너 아빠 닮았다.", a: ["You look like your dad / You look like your father"] }
  ]
};
