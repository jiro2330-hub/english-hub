window.UNITS = window.UNITS || {};
window.UNITS[93] = {
  num: 93,
  hook: "관계사가 목적어면 빼도 돼요. the book (that) I read. 주어면 못 빼요",
  timeline: { title: "생략할 수 있을까?", rows: [
    { label: "주어", boxes: ["the man", "who", "called"], hi: [1] },
    { label: "목적어", boxes: ["the man", "(who)", "I called"], hi: [1] },
    { label: "전치사", boxes: ["the girl", "(who)", "I talked to"], hi: [1] }
  ] },
  form: {
    head: ["관계사의 역할", "생략", "예"],
    rows: [
      ["주어 (뒤에 동사가 바로)", "불가", "the man who lives here"],
      ["목적어 (뒤에 주어 + 동사)", "가능", "the man (who) I met"],
      ["전치사의 목적어", "가능 (전치사는 끝으로)", "the music (that) I listen to"]
    ],
    note: "목적어 자리를 다시 채우지 않아요: the book I read it (✗)",
    modes: {
      "긍정": ["The coffee **I bought** was cold.", "Is this the job **you applied for**?", "She's the girl **I told you about**."],
      "부정": ["I didn't like the movie **we watched**.", "That's not the person **I meant**.", "There's nothing **I can do**."],
      "의문": ["What's the name of the café **we went to**?", "Who's the guy **you were talking to**?", "Did you find the keys **you lost**?"]
    }
  },
  points: [
    {
      h: "목적어 관계사는 생략",
      body: "뒤에 '주어 + 동사'가 이어지면 관계사를 빼도 돼요. 회화에선 대부분 빼요.",
      ex: [
        ["The restaurant **(that) we went to** was amazing.", "우리가 간 식당 진짜 좋았어."],
        ["Did you get the message **(that) I sent** you?", "내가 보낸 메시지 받았어?"],
        ["Everything **(that) she cooks** is delicious.", "그녀가 만드는 건 다 맛있어."]
      ],
      vs: [["This is the bag I bought it yesterday.", "This is the bag I bought yesterday."]]
    },
    {
      h: "전치사는 끝으로",
      body: "회화에서는 관계사를 빼고 전치사를 맨 뒤에 남겨요.",
      ex: [
        ["Who's the person **you were talking to**?", "아까 얘기하던 사람 누구야?"],
        ["This is the apartment **I'm interested in**.", "이게 내가 관심 있는 집이야."]
      ]
    },
    {
      h: "주어 관계사는 생략 불가",
      body: "관계사 바로 뒤에 동사가 오면 관계사가 주어라 뺄 수 없어요.",
      ex: [
        ["The woman **who lives** next door is a pilot.", "옆집 사는 여자는 조종사야."]
      ],
      vs: [["The man lives next door is friendly.", "The man who lives next door is friendly."]]
    }
  ],
  traps: [
    "격식체: the person to whom I spoke (Unit 94)",
    "the reason (why / that) …, the day (when / that) … 도 생략 가능"
  ],
  next: [92, 94],
  exercises: [
    {
      id: "93.1",
      instr: "관계사를 생략할 수 있으면 - 또는 x, 생략할 수 없으면 who / which / that 중 하나를 쓰세요.",
      items: [
        { n: 1, ex: true, q: "The book ___ I'm reading is really good.", a: ["- / that / which"] },
        { n: 2, q: "The man ___ fixed my car was very honest.", a: ["who / that"] },
        { n: 3, q: "Did you like the cake ___ I made?", a: ["- / that / which"] },
        { n: 4, q: "The train ___ goes to Busan leaves from platform 3.", a: ["which / that"] },
        { n: 5, q: "Who's the girl ___ you were dancing with?", a: ["- / who / that"] },
        { n: 6, q: "I have a friend ___ can help you.", a: ["who / that"] }
      ]
    },
    {
      id: "93.2",
      instr: "관계사 없이 한 문장으로 만드세요. 빈칸 부분만 쓰세요.",
      items: [
        { n: 1, ex: true, q: "I lent you a book. Have you finished it?\nHave you finished the book ___ ?", a: ["I lent you"] },
        { n: 2, q: "We stayed at a hotel. It was near the beach.\nThe hotel ___ was near the beach.", a: ["we stayed at"] },
        { n: 3, q: "You were looking for some keys. Here they are.\nHere are the keys ___ .", a: ["you were looking for"] },
        { n: 4, q: "I spoke to a man. He was very helpful.\nThe man ___ was very helpful.", a: ["I spoke to"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "The movie ___ was boring.", o: ["we watched it", "we watched", "we watched that"], a: 1, why: "목적어 관계사는 생략하고, 목적어(it)를 다시 쓰지 않아요." },
    { t: "mc", q: "The woman ___ next door is a teacher.", o: ["lives", "who lives", "she lives"], a: 1, why: "주어 관계사는 생략할 수 없어요." },
    { t: "mc", q: "That's the guy ___ .", o: ["I told you", "I told you about", "about I told you"], a: 1, why: "전치사는 끝으로 가요." },
    { t: "order", ko: "우리가 간 식당 진짜 좋았어.", w: ["The", "restaurant", "we", "went", "to", "was", "amazing."] },
    { t: "order", ko: "내가 보낸 메시지 받았어?", w: ["Did", "you", "get", "the", "message", "I", "sent", "you?"] },
    { t: "order", ko: "아까 얘기하던 사람 누구야?", w: ["Who's", "the", "person", "you", "were", "talking", "to?"] },
    { t: "spot", s: "This is the jacket I bought it last week.", bad: [6], fix: "This is the jacket I bought last week.", why: "목적어 자리를 it으로 다시 채우지 않아요." },
    { t: "spot", s: "The girl sits next to me is from Japan.", bad: [2], fix: "The girl who sits next to me is from Japan.", why: "주어 관계사는 생략할 수 없어요." },
    { t: "write", ko: "그녀가 만드는 건 다 맛있어.", a: ["Everything she makes is delicious / Everything she cooks is delicious / Everything that she makes is delicious / Everything that she cooks is delicious"] },
    { t: "write", ko: "이게 내가 관심 있는 집이야.", a: ["This is the apartment I'm interested in / This is the house I'm interested in / This is the apartment I am interested in / This is the house I am interested in / This is the apartment that I'm interested in"] },
    { t: "write", ko: "잃어버린 열쇠 찾았어?", a: ["Did you find the keys you lost / Did you find the key you lost / Have you found the keys you lost / Have you found the key you lost"] }
  ]
};
