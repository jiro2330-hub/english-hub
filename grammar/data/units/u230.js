window.UNITS = window.UNITS || {};
window.UNITS[230] = {
  num: 230,
  hook: "명사 뒤에 붙는 설명 문장. 사람 who, 사물 which, 소유 whose, 장소 where, 쉼표면 덧붙임",
  timeline: { title: "관계사 고르기", rows: [
    { label: "사람", boxes: ["who / that"], hi: [0] },
    { label: "사물", boxes: ["which / that"], hi: [0] },
    { label: "소유", boxes: ["whose + 명사"], hi: [0] },
    { label: "장소", boxes: ["where"], hi: [0] },
    { label: "생략", boxes: ["목적어면 OK", "주어면 ✗"], hi: [0, 1] }
  ] },
  form: {
    head: ["종류", "예", "주의"],
    rows: [
      ["구분하는 절 (쉼표 없음)", "The man who lives next door is a pilot.", "that 가능"],
      ["목적어 관계사 생략", "The book (that) I read was great.", "주어면 생략 불가"],
      ["whose", "a friend whose dad is a chef", "뒤에 명사"],
      ["where", "the town where I grew up", "뒤에 there 쓰지 않기"],
      ["덧붙이는 절 (쉼표)", "My sister, who lives in London, is a nurse.", "that·생략 불가"],
      ["…, which (앞 문장 전체)", "He was late, which annoyed me.", "what ✗"]
    ],
    note: "관계사가 받은 자리를 다시 채우지 않아요: the book which I read it (✗)",
    modes: {
      "긍정": ["I have a friend **who** speaks five languages.", "This is the café **where** we met.", "She passed, **which** surprised everyone."],
      "부정": ["I don't like people **who** are rude.", "The man **whose** car was stolen didn't call the police.", "Seoul, **which** I love, isn't cheap."],
      "의문": ["Who's the girl **you** were talking to?", "Is this the phone **that** you wanted?", "Do you know anyone **who** can help?"]
    }
  },
  points: [
    {
      h: "관계사 고르기 순서",
      body: "① 앞 명사가 사람/사물/장소? ② 뒤 문장에 빠진 게 주어/목적어/소유? ③ 쉼표가 있나?",
      ex: [
        ["The woman **who** called you is my boss.", "너한테 전화한 여자가 우리 상사야. (주어 빠짐)"],
        ["The woman (**who**) you met is my boss.", "네가 만난 여자가 우리 상사야. (목적어 빠짐 → 생략 OK)"],
        ["The woman **whose** son you met is my boss.", "네가 만난 아들의 엄마가 우리 상사야. (소유)"]
      ]
    }
  ],
  traps: ["Unit 92~97", "명사 뒤 -ing / p.p.로 줄이기: the girl wearing a hat"],
  next: [92, 93, 94, 95, 96, 97],
  exercises: [
    {
      id: "R30.1",
      instr: "Mina가 새 동네를 소개해요. who / which / whose / where 중 넣으세요. 생략할 수 있으면 - 또는 x도 정답이에요.",
      items: [
        { n: 1, ex: true, q: "I live in a small town ___ everyone knows each other.", a: ["where"] },
        { n: 2, q: "My neighbor is an old man ___ used to be a sailor.", a: ["who / that"] },
        { n: 3, q: "There's a bakery ___ bread is famous all over the city.", a: ["whose"] },
        { n: 4, q: "The café ___ I go to every morning opens at six.", a: ["- / that / which"] },
        { n: 5, q: "My apartment, ___ is on the fifth floor, has a great view.", a: ["which"] },
        { n: 6, q: "The bus stops right outside my door, ___ is very convenient.", a: ["which"] },
        { n: 7, q: "I've made friends with a woman ___ dog plays with mine.", a: ["whose"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I have a friend ___ mother is a famous singer.", o: ["who", "whose", "which"], a: 1, why: "소유는 whose예요." },
    { t: "mc", q: "My brother, ___ lives in Busan, is a doctor.", o: ["that", "who", "-"], a: 1, why: "쉼표 절에는 that·생략 불가, who예요." },
    { t: "mc", q: "He forgot my birthday, ___ made me sad.", o: ["what", "which", "that"], a: 1, why: "앞 문장 전체는 which로 받아요." },
    { t: "order", ko: "여기가 우리가 만난 카페야.", w: ["This", "is", "the", "café", "where", "we", "met."] },
    { t: "order", ko: "아까 얘기하던 여자 누구야?", w: ["Who's", "the", "girl", "you", "were", "talking", "to?"] },
    { t: "spot", s: "The book which I bought it was boring.", bad: [5], fix: "The book which I bought was boring.", why: "관계사가 받은 목적어를 다시 쓰지 않아요." },
    { t: "spot", s: "The man lives next door is very kind.", bad: [2], fix: "The man who lives next door is very kind.", why: "주어 관계사는 생략할 수 없어요." },
    { t: "write", ko: "불어 할 줄 아는 사람 알아?", a: ["Do you know anyone who speaks French / Do you know anybody who speaks French / Do you know anyone who can speak French / Do you know someone who speaks French"] },
    { t: "write", ko: "여기가 내가 자란 동네야.", a: ["This is the town where I grew up / This is the neighborhood where I grew up / This is the neighbourhood where I grew up / This is where I grew up"] }
  ]
};
