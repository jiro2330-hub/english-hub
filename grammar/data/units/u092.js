window.UNITS = window.UNITS || {};
window.UNITS[92] = {
  num: 92,
  hook: "명사 뒤에 문장을 붙여서 '어떤' 사람·사물인지 설명해요. 사람은 who, 사물은 which, 둘 다 that",
  timeline: { title: "관계사절로 명사 꾸미기", rows: [
    { label: "두 문장", boxes: ["I met a woman.", "She speaks 5 languages."] },
    { label: "하나로", boxes: ["a woman", "who", "speaks 5 languages"], hi: [1] },
    { label: "사물", boxes: ["the bus", "which / that", "goes to Gangnam"], hi: [1] }
  ] },
  form: {
    head: ["앞 명사", "관계사", "예"],
    rows: [
      ["사람", "who / that", "the man who lives next door"],
      ["사물·동물", "which / that", "the phone which / that I bought"],
      ["all, everything, nothing, the only, 최상급 뒤", "주로 that", "Everything that happened was strange."]
    ],
    note: "관계사가 주어 역할이면 뒤에 동사가 바로 와요: the man who lives (he lives ✗)",
    modes: {
      "긍정": ["I know a guy **who** fixes bikes.", "This is the app **that** I told you about.", "She's the person **who** helped me."],
      "부정": ["I don't like people **who** are rude.", "It's not the bus **that** goes downtown.", "There's nothing **that** I can do."],
      "의문": ["Who's the woman **who** just came in?", "Is this the shirt **that** you wanted?", "Do you know anyone **who** speaks French?"]
    }
  },
  points: [
    {
      h: "사람: who / that",
      body: "어떤 사람인지 설명하는 문장을 who로 붙여요. who 자리에 원래 he / she가 있었으니 다시 쓰지 않아요.",
      ex: [
        ["The woman **who** lives upstairs is a doctor.", "위층에 사는 여자는 의사야."],
        ["I need someone **who** can speak Japanese.", "일본어 할 수 있는 사람이 필요해."]
      ],
      vs: [["The man who he called you is my boss.", "The man who called you is my boss."]]
    },
    {
      h: "사물: which / that",
      body: "사물에는 which나 that을 써요. 회화에서는 that이 더 흔해요.",
      ex: [
        ["Where's the umbrella **that** was by the door?", "문 옆에 있던 우산 어디 갔어?"],
        ["It's a song **which** always makes me cry.", "늘 날 울리는 노래야."]
      ],
      vs: [["the book who I read", "the book that / which I read"]]
    },
    {
      h: "what은 명사 뒤에 못 써요",
      body: "what = the thing that. 앞에 명사가 있으면 that이에요.",
      ex: [
        ["**What** he said was true. (= The thing that he said)", "그가 한 말은 사실이었어."],
        ["Everything **that** he said was true.", "그가 한 말은 다 사실이었어."]
      ],
      vs: [["Everything what he said was true.", "Everything that he said was true."]]
    }
  ],
  traps: [
    "관계사절은 명사 바로 뒤: The man who called is my boss.",
    "Unit 93: 관계사가 목적어면 생략 가능"
  ],
  next: [93, 94],
  exercises: [
    {
      id: "92.1",
      instr: "who 또는 which를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "A dentist is a person ___ takes care of teeth.", a: ["who / that"] },
        { n: 2, q: "This is the key ___ opens the back door.", a: ["which / that"] },
        { n: 3, q: "I have a friend ___ works at Samsung.", a: ["who / that"] },
        { n: 4, q: "The bus ___ goes to the airport leaves every hour.", a: ["which / that"] },
        { n: 5, q: "People ___ live in glass houses shouldn't throw stones.", a: ["who / that"] },
        { n: 6, q: "Where's the cake ___ was in the fridge?", a: ["which / that"] }
      ]
    },
    {
      id: "92.2",
      instr: "두 문장을 who / which / that으로 연결하세요. 빈칸에 들어갈 부분만 쓰세요.",
      items: [
        { n: 1, ex: true, q: "A man called. He didn't leave his name.\nThe man ___ didn't leave his name.", a: ["who called / that called"] },
        { n: 2, q: "A building was destroyed in the fire. It's being rebuilt.\nThe building ___ is being rebuilt.", a: ["which was destroyed in the fire / that was destroyed in the fire"] },
        { n: 3, q: "A woman helped me. She was very kind.\nThe woman ___ was very kind.", a: ["who helped me / that helped me"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I have a friend ___ lives in Canada.", o: ["which", "who", "what"], a: 1, why: "사람은 who예요." },
    { t: "mc", q: "This is the phone ___ I bought yesterday.", o: ["who", "what", "that"], a: 2, why: "사물 뒤에는 that / which예요." },
    { t: "mc", q: "Everything ___ he said was a lie.", o: ["what", "that", "who"], a: 1, why: "everything 뒤에는 that이에요." },
    { t: "order", ko: "위층에 사는 여자는 의사야.", w: ["The", "woman", "who", "lives", "upstairs", "is", "a", "doctor."] },
    { t: "order", ko: "일본어 할 수 있는 사람이 필요해.", w: ["I", "need", "someone", "who", "can", "speak", "Japanese."] },
    { t: "order", ko: "문 옆에 있던 우산 어디 갔어?", w: ["Where's", "the", "umbrella", "that", "was", "by", "the", "door?"] },
    { t: "spot", s: "The girl who she won the prize is my cousin.", bad: [3], fix: "The girl who won the prize is my cousin.", why: "who가 이미 주어라 she를 또 쓰지 않아요." },
    { t: "spot", s: "I lost the watch what my dad gave me.", bad: [4], fix: "I lost the watch that my dad gave me.", why: "명사 뒤에는 what이 아니라 that / which예요." },
    { t: "write", ko: "그가 한 말은 사실이었어.", a: ["What he said was true"] },
    { t: "write", ko: "불어 할 줄 아는 사람 알아?", a: ["Do you know anyone who speaks French / Do you know anybody who speaks French / Do you know anyone who can speak French / Do you know anybody who can speak French / Do you know someone who speaks French"] },
    { t: "write", ko: "늘 날 울리는 노래야.", a: ["It's a song that always makes me cry / It's a song which always makes me cry / It is a song that always makes me cry / It is a song which always makes me cry"] }
  ]
};
