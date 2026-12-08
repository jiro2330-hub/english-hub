window.UNITS = window.UNITS || {};
window.UNITS[110] = {
  num: 110,
  hook: "always, often, also, probably 같은 부사는 일반동사 앞, be동사·조동사 뒤",
  timeline: { title: "중간 부사의 자리", rows: [
    { label: "일반동사", boxes: ["I", "always", "get up", "early"], hi: [1] },
    { label: "be동사", boxes: ["I'm", "always", "late"], hi: [1] },
    { label: "조동사", boxes: ["I can", "never", "remember"], hi: [1] },
    { label: "두 개", boxes: ["I have", "never", "been"], hi: [1] }
  ] },
  form: {
    head: ["위치", "예"],
    rows: [
      ["일반동사 앞", "I often eat out. He also plays tennis."],
      ["be동사 뒤", "She's always busy. They were probably tired."],
      ["첫 번째 조동사 뒤", "I've never been there. You'll probably like it."],
      ["부정문: probably는 not 앞", "He probably won't come. (won't probably ✗)"],
      ["all / both도 같은 자리", "We all agreed. They're both here."]
    ],
    note: "대상 부사: always, usually, often, sometimes, never, also, just, already, probably, almost, all, both",
    modes: {
      "긍정": ["I **usually** walk to work.", "She's **always** smiling.", "We've **already** eaten."],
      "부정": ["I **never** drink coffee at night.", "He **probably** won't come.", "I **don't often** go out."],
      "의문": ["Do you **often** cook?", "Are you **always** this busy?", "Have you **ever** been to Japan?"]
    }
  },
  points: [
    {
      h: "일반동사 앞",
      body: "빈도·확실성 부사는 일반동사 바로 앞에 와요.",
      ex: [
        ["I **usually** have cereal for breakfast.", "아침은 보통 시리얼을 먹어."],
        ["Mina **also** speaks Chinese.", "미나는 중국어도 해."],
        ["I **almost** missed the bus.", "버스 놓칠 뻔했어."]
      ],
      vs: [["I go always to bed late.", "I always go to bed late."]]
    },
    {
      h: "be동사·조동사 뒤",
      body: "be동사나 첫 번째 조동사(can, will, have 등) 뒤에 와요.",
      ex: [
        ["You're **always** complaining.", "넌 맨날 불평이야."],
        ["I can **never** remember his name.", "그 사람 이름이 도무지 기억이 안 나."],
        ["I've **just** finished.", "방금 끝냈어."],
        ["They'll **probably** be late.", "아마 늦을 거야."]
      ],
      vs: [["She always is late.", "She is always late."]]
    },
    {
      h: "probably + 부정",
      body: "probably는 not보다 앞에 와요.",
      ex: [
        ["I **probably won't** go to the party.", "아마 파티에 안 갈 거야."],
        ["She **probably doesn't** know.", "그녀는 아마 모를 거야."]
      ]
    }
  ],
  traps: [
    "sometimes, usually는 문장 맨 앞에도 OK: Sometimes I walk.",
    "always는 맨 앞에 잘 안 써요."
  ],
  next: [109, 111],
  exercises: [
    {
      id: "110.1",
      instr: "괄호 안의 부사를 알맞은 자리에 넣어 빈칸 부분을 쓰세요.",
      items: [
        { n: 1, ex: true, q: "I ___ to work. (walk / usually)", a: ["usually walk"] },
        { n: 2, q: "She ___ late for meetings. (is / always)", a: ["is always / 's always"] },
        { n: 3, q: "I ___ to Europe. (have been / never)", a: ["have never been / 've never been"] },
        { n: 4, q: "He ___ Japanese. (speaks / also)", a: ["also speaks"] },
        { n: 5, q: "It ___ tomorrow. (will rain / probably)", a: ["will probably rain / 'll probably rain"] },
        { n: 6, q: "I ___ his name. (can remember / never)", a: ["can never remember"] },
        { n: 7, q: "We ___ the same thing. (said / both)", a: ["both said"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Which sentence is correct?", o: ["I eat often out.", "I often eat out.", "Often I eat out always."], a: 1, why: "빈도부사는 일반동사 앞이에요." },
    { t: "mc", q: "Which sentence is correct?", o: ["She always is happy.", "She is always happy.", "Always she is happy."], a: 1, why: "be동사 뒤예요." },
    { t: "mc", q: "He ___ come.", o: ["won't probably", "probably won't", "probably not will"], a: 1, why: "probably는 not보다 앞이에요." },
    { t: "order", ko: "아침은 보통 시리얼을 먹어.", w: ["I", "usually", "have", "cereal", "for", "breakfast."] },
    { t: "order", ko: "그 사람 이름이 도무지 기억이 안 나.", w: ["I", "can", "never", "remember", "his", "name."] },
    { t: "order", ko: "아마 파티에 안 갈 거야.", w: ["I", "probably", "won't", "go", "to", "the", "party."] },
    { t: "spot", s: "I go always to the gym after work.", bad: [1, 2], fix: "I always go to the gym after work.", why: "always는 일반동사 앞이에요." },
    { t: "spot", s: "We have been never to Busan.", bad: [2, 3], fix: "We have never been to Busan.", why: "첫 조동사 have 바로 뒤에 never예요." },
    { t: "write", ko: "넌 맨날 불평이야.", a: ["You're always complaining / You are always complaining / You always complain"] },
    { t: "write", ko: "버스 놓칠 뻔했어.", a: ["I almost missed the bus / I nearly missed the bus"] },
    { t: "write", ko: "미나는 중국어도 해.", a: ["Mina also speaks Chinese / Mina speaks Chinese too / Mina speaks Chinese as well"] }
  ]
};
