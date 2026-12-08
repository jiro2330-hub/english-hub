window.UNITS = window.UNITS || {};
window.UNITS[95] = {
  num: 95,
  hook: "쉼표가 있으면 '덧붙이는 정보'. 그 정보를 빼도 누군지 이미 알아요",
  timeline: { title: "구분하는 절 vs 덧붙이는 절", rows: [
    { label: "구분", boxes: ["The man", "who called", "was rude"], hi: [1] },
    { label: "덧붙임", boxes: ["My dad,", "who is 70,", "still works"], hi: [1] }
  ] },
  form: {
    head: ["", "구분하는 절 (Unit 92~94)", "덧붙이는 절"],
    rows: [
      ["역할", "어느 사람·사물인지 알려 줌", "이미 아는 대상에 정보 추가"],
      ["쉼표", "없음", "있음"],
      ["that", "가능", "불가 (who / which만)"],
      ["생략", "목적어면 가능", "불가"],
      ["예", "The book that I bought is great.", "This book, which I bought in Paris, is great."]
    ],
    note: "이름·my mother·the Eiffel Tower처럼 이미 하나로 정해진 대상 뒤에는 덧붙이는 절이에요",
    modes: {
      "긍정": ["My sister, **who** lives in London, is visiting.", "Jeju, **which** is an island, is beautiful.", "Mr Park, **whom** I met yesterday, is my new boss."],
      "부정": ["My phone, **which** I bought last year, doesn't work.", "Jun, **who** never drinks coffee, ordered a latte!", "Our car, **which** is very old, isn't reliable."],
      "의문": ["Have you met Mina, **who** works with me?", "Did you go to Gyeongju, **which** was the old capital?", "Is your brother, **who** lives in Busan, coming?"]
    }
  },
  points: [
    {
      h: "덧붙이는 절: 쉼표 + who / which",
      body: "누군지 이미 분명한 대상에 정보를 한 줄 추가해요. 빼도 문장이 성립해요.",
      ex: [
        ["My grandmother, **who** is 90, still walks every day.", "할머니는 90세신데 아직 매일 걸으셔."],
        ["We visited Gyeongbokgung, **which** was built in 1395.", "경복궁에 갔는데, 1395년에 지어진 곳이야."]
      ]
    },
    {
      h: "that 불가, 생략 불가",
      body: "덧붙이는 절에서는 that을 쓸 수 없고 관계사를 뺄 수도 없어요.",
      ex: [
        ["Seoul, **which** I love, is very crowded.", "서울은, 내가 정말 좋아하는 곳인데, 사람이 정말 많아."]
      ],
      vs: [["My brother, that is a doctor, lives in Daegu.", "My brother, who is a doctor, lives in Daegu."]]
    },
    {
      h: "쉼표 유무로 뜻이 바뀐다",
      body: "쉼표가 없으면 '여럿 중 그 사람', 있으면 '그 사람 하나뿐'이에요.",
      ex: [
        ["My sister **who** lives in London is a nurse.", "(언니가 여럿) 런던 사는 언니는 간호사야."],
        ["My sister, **who** lives in London, is a nurse.", "(언니가 하나) 우리 언니는 런던에 사는데 간호사야."]
      ]
    }
  ],
  traps: [
    "말할 때는 쉼표 자리에서 잠깐 쉬어요.",
    "Unit 96: 문장 전체를 받는 which"
  ],
  next: [96, 92],
  exercises: [
    {
      id: "95.1",
      instr: "두 문장을 who 또는 which로 연결해 빈칸 부분을 쓰세요. (쉼표는 이미 있어요)",
      items: [
        { n: 1, ex: true, q: "My uncle is a chef. He has his own restaurant.\nMy uncle, ___ , has his own restaurant.", a: ["who is a chef"] },
        { n: 2, q: "Busan is my hometown. It's famous for its beaches.\nBusan, ___ , is famous for its beaches.", a: ["which is my hometown"] },
        { n: 3, q: "Mina works with me. She is getting married.\nMina, ___ , is getting married.", a: ["who works with me"] },
        { n: 4, q: "My laptop is five years old. It's very slow.\nMy laptop, ___ , is very slow.", a: ["which is five years old / which is 5 years old"] },
        { n: 5, q: "I bought this jacket in Italy. It was expensive.\nThis jacket, ___ , was expensive.", a: ["which I bought in Italy"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "My father, ___ is a teacher, loves books.", o: ["that", "who", "-"], a: 1, why: "덧붙이는 절에는 that을 쓸 수 없어요." },
    { t: "mc", q: "Jeju, ___ I visited last year, was beautiful.", o: ["which", "that", "-"], a: 0, why: "덧붙이는 절은 생략도 that도 불가, which예요." },
    { t: "mc", q: "Which sentence means you have only one sister?", o: ["My sister who lives in Seoul is a teacher.", "My sister, who lives in Seoul, is a teacher."], a: 1, why: "쉼표가 있으면 '하나뿐인 그 사람'에 정보를 덧붙이는 거예요." },
    { t: "order", ko: "할머니는 90세신데 아직 매일 걸으셔.", w: ["My", "grandmother,", "who", "is", "90,", "still", "walks", "every", "day."] },
    { t: "order", ko: "경복궁에 갔는데, 1395년에 지어진 곳이야.", w: ["We", "visited", "Gyeongbokgung,", "which", "was", "built", "in", "1395."] },
    { t: "order", ko: "준은 커피를 안 마시는데 라테를 시켰어!", w: ["Jun,", "who", "never", "drinks", "coffee,", "ordered", "a", "latte!"] },
    { t: "spot", s: "My best friend, that lives in Paris, is coming to visit.", bad: [3], fix: "My best friend, who lives in Paris, is coming to visit.", why: "덧붙이는 절에는 that 대신 who예요." },
    { t: "spot", s: "Seoul, I love, is very busy.", bad: [1], fix: "Seoul, which I love, is very busy.", why: "덧붙이는 절에서는 관계사를 생략할 수 없어요." },
    { t: "write", ko: "우리 형은 의사인데 대구에 살아.", a: ["My brother, who is a doctor, lives in Daegu / My brother, who's a doctor, lives in Daegu"] },
    { t: "write", ko: "내 폰은 작년에 산 건데 고장 났어.", a: ["My phone, which I bought last year, is broken / My phone, which I bought last year, doesn't work / My phone, which I bought last year, has broken"] },
    { t: "write", ko: "나랑 같이 일하는 미나 만나 봤어?", a: ["Have you met Mina, who works with me / Did you meet Mina, who works with me"] }
  ]
};
