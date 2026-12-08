window.UNITS = window.UNITS || {};
window.UNITS[81] = {
  num: 81,
  hook: "사람·동물은 -'s, 사물은 of. 시간과 조직은 둘 다 돼요",
  timeline: { title: "소유를 나타내는 두 방법", rows: [
    { label: "사람", boxes: ["my sister's", "name"], hi: [0] },
    { label: "사물", boxes: ["the name", "of", "the street"], hi: [1] },
    { label: "시간", boxes: ["today's", "news"], hi: [0] },
    { label: "복수", boxes: ["my parents'", "house"], hi: [0] }
  ] },
  form: {
    head: ["모양", "예"],
    rows: [
      ["사람·동물 + 's", "Mina's phone, the dog's tail"],
      ["-s로 끝나는 복수 + '", "my parents' car, the students' books"],
      ["-s 없는 복수 + 's", "children's toys, women's clothes"],
      ["사물: the ~ of ~", "the end of the movie, the top of the page"],
      ["시간·조직·장소: 's / of 둘 다", "last week's meeting, the company's plan, Seoul's population"]
    ],
    note: "the car's door보다 the car door / the door of the car가 자연스러워요",
    modes: {
      "긍정": ["This is **Jun's** bag.", "I read **the end of the book**.", "**Yesterday's** game was great."],
      "부정": ["That isn't **my brother's** car.", "I don't know **the name of** the song.", "I didn't see **today's** news."],
      "의문": ["Whose is this? Is it **Mina's**?", "What's **the title of** the movie?", "Where's **your parents'** house?"]
    }
  },
  points: [
    {
      h: "사람·동물: -'s",
      body: "누구의 것인지는 이름이나 명사 뒤에 's예요. -s로 끝나는 복수는 '만 붙여요.",
      ex: [
        ["Is this **your sister's** jacket?", "이거 네 언니 재킷이야?"],
        ["We're staying at **my grandparents'** house.", "조부모님 댁에 머물고 있어."],
        ["The **children's** room is upstairs.", "아이들 방은 위층이야."]
      ],
      vs: [["the name of my sister", "my sister's name"]]
    },
    {
      h: "사물: of",
      body: "사물의 부분이나 성질은 the ~ of ~로 써요.",
      ex: [
        ["Write your name at **the top of the page**.", "페이지 맨 위에 이름을 쓰세요."],
        ["I can't remember **the title of** the book.", "책 제목이 기억 안 나."]
      ],
      vs: [["the movie's end", "the end of the movie"]]
    },
    {
      h: "시간·조직: 's도 OK",
      body: "today's, next week's, the government's처럼 시간·조직·도시 이름에도 's를 써요.",
      ex: [
        ["Did you see **last night's** game?", "어젯밤 경기 봤어?"],
        ["**The company's** profits went up.", "회사 수익이 올랐어."],
        ["It's about **two hours'** drive from here.", "여기서 차로 두 시간 정도야."]
      ]
    }
  ],
  traps: [
    "가게·집은 's만으로도 장소: I'm at Mina's. (미나네 집), the dentist's (치과)",
    "Mina and Jun's house = 둘이 같이 사는 집"
  ],
  next: [80, 82],
  exercises: [
    {
      id: "81.1",
      instr: "-'s 또는 of를 써서 더 자연스럽게 바꾸세요.",
      items: [
        { n: 1, ex: true, q: "the phone of Mina → ___", a: ["Mina's phone"] },
        { n: 2, q: "the end of the street → ___", a: ["the end of the street"] },
        { n: 3, q: "the toys of the children → ___", a: ["the children's toys"] },
        { n: 4, q: "the car of my parents → ___", a: ["my parents' car"] },
        { n: 5, q: "the bottom of the box → ___", a: ["the bottom of the box"] },
        { n: 6, q: "the meeting of yesterday → ___", a: ["yesterday's meeting"] },
        { n: 7, q: "the tail of the cat → ___", a: ["the cat's tail"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "This is ___ bag.", o: ["the bag of Jun", "Jun's", "Juns'"], a: 1, why: "사람의 소유는 's예요." },
    { t: "mc", q: "I didn't like ___ .", o: ["the movie's end", "the end of the movie", "the end movie's"], a: 1, why: "사물의 부분은 the ~ of ~예요." },
    { t: "mc", q: "We're staying at my ___ house.", o: ["parent's", "parents'", "parents's"], a: 1, why: "-s로 끝나는 복수는 '만 붙여요. (부모 두 분)" },
    { t: "order", ko: "이거 네 언니 재킷이야?", w: ["Is", "this", "your", "sister's", "jacket?"] },
    { t: "order", ko: "책 제목이 기억 안 나.", w: ["I", "can't", "remember", "the", "title", "of", "the", "book."] },
    { t: "order", ko: "어젯밤 경기 봤어?", w: ["Did", "you", "see", "last", "night's", "game?"] },
    { t: "spot", s: "The womens' restrooms are on the left.", bad: [1], fix: "The women's restrooms are on the left.", why: "-s 없는 복수는 's예요." },
    { t: "spot", s: "Write it at the page's top.", bad: [4, 5], fix: "Write it at the top of the page.", why: "사물의 부분은 the top of the page예요." },
    { t: "write", ko: "미나 전화번호 알아?", a: ["Do you know Mina's phone number / Do you know Mina's number / Do you have Mina's phone number / Do you have Mina's number"] },
    { t: "write", ko: "아이들 방은 위층이야.", a: ["The children's room is upstairs / The kids' room is upstairs"] },
    { t: "write", ko: "영화 끝부분이 좋았어.", a: ["I liked the end of the movie / I liked the end of the film / I loved the end of the movie / I loved the end of the film / I liked the ending of the movie"] }
  ]
};
