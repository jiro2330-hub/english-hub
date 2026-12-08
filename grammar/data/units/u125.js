window.UNITS = window.UNITS || {};
window.UNITS[125] = {
  num: 125,
  hook: "같은 건물도 at은 '거기서 일 보는 중', in은 '그 건물 안에 있음'",
  timeline: { title: "at vs in (건물)", rows: [
    { label: "at", boxes: ["at the movies", "영화 보러 거기 있음"], hi: [0] },
    { label: "in", boxes: ["in the movie theater", "건물 안 (밖이 아니라)"], hi: [0] },
    { label: "집", boxes: ["at Mina's (house)", "미나네 집에"], hi: [0] }
  ] },
  form: {
    head: ["at", "in"],
    rows: [
      ["건물에서 하는 일·목적 (at the bank: 은행 볼일)", "건물 안이라는 공간 (in the bank: 은행 안)"],
      ["at the movies / at the station / at the hospital", "It was cold in the movie theater."],
      ["at + 사람 집: at Jun's, at my parents'", "in + 집 공간: in the living room"],
      ["주소: at 25 Main Street", "거리 이름: in / on Main Street"]
    ],
    note: "도시·마을은 in: in Seoul. 여행 경로의 한 지점이면 at: The train stops at Daejeon.",
    modes: {
      "긍정": ["I was **at** the dentist this morning.", "It's warm **in** the café.", "We stayed **at** a friend's house."],
      "부정": ["I wasn't **at** school yesterday.", "You can't smoke **in** the building.", "He's not **at** the office."],
      "의문": ["Were you **at** the gym?", "Is there wifi **in** the hotel?", "Can we meet **at** your place?"]
    }
  },
  points: [
    {
      h: "at: 그곳에서 하는 일",
      body: "어디에 있는지보다 그곳에 간 목적·활동이 중요할 때예요.",
      ex: [
        ["I'm **at** the hospital. I'm visiting my aunt.", "병원이야. 이모 문병 왔어."],
        ["We had dinner **at** Jun's last night.", "어젯밤 준네 집에서 저녁 먹었어."],
        ["The train stops **at** Daejeon.", "기차가 대전에 서."]
      ]
    },
    {
      h: "in: 건물 안이라는 공간",
      body: "밖이 아니라 안이라는 점이 중요할 때예요.",
      ex: [
        ["It's really hot **in** this room.", "이 방 진짜 덥다."],
        ["There are 200 rooms **in** the hotel.", "그 호텔엔 방이 200개 있어."]
      ],
      vs: [["I live at Seoul.", "I live in Seoul."]]
    }
  ],
  traps: [
    "at sea (항해 중) / in the sea (바다 속에서 수영)",
    "at the top / bottom / end of + 명사"
  ],
  next: [124, 126],
  exercises: [
    {
      id: "125.1",
      instr: "at 또는 in을 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I saw Mina ___ the supermarket yesterday.", a: ["at"] },
        { n: 2, q: "It was very noisy ___ the restaurant.", a: ["in"] },
        { n: 3, q: "My brother lives ___ a small village.", a: ["in"] },
        { n: 4, q: "We stayed ___ my grandparents' for a week.", a: ["at"] },
        { n: 5, q: "Does this train stop ___ Suwon?", a: ["at"] },
        { n: 6, q: "There are 30 classrooms ___ the school.", a: ["in"] },
        { n: 7, q: "I was ___ the dentist all morning.", a: ["at"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "My parents live ___ Gwangju.", o: ["at", "in", "on"], a: 1, why: "도시는 in이에요." },
    { t: "mc", q: "Let's meet ___ my place.", o: ["at", "in", "on"], a: 0, why: "누구네 집에서는 at이에요." },
    { t: "mc", q: "It's freezing ___ this office!", o: ["at", "in", "on"], a: 1, why: "건물 안 공간은 in이에요." },
    { t: "order", ko: "어젯밤 준네 집에서 저녁 먹었어.", w: ["We", "had", "dinner", "at", "Jun's", "last", "night."] },
    { t: "order", ko: "이 방 진짜 덥다.", w: ["It's", "really", "hot", "in", "this", "room."] },
    { t: "order", ko: "기차가 대전에 서.", w: ["The", "train", "stops", "at", "Daejeon."] },
    { t: "spot", s: "She grew up at Busan.", bad: [3], fix: "She grew up in Busan.", why: "도시는 in이에요." },
    { t: "spot", s: "We stayed in Mina's for the weekend.", bad: [2], fix: "We stayed at Mina's for the weekend.", why: "누구네 집에서는 at이에요." },
    { t: "write", ko: "오늘 아침에 치과에 있었어.", a: ["I was at the dentist this morning / I was at the dentist's this morning"] },
    { t: "write", ko: "우리 집에서 만날래?", a: ["Do you want to meet at my place / Should we meet at my place / Shall we meet at my place / Do you want to meet at my house / Should we meet at my house / Shall we meet at my house / Can we meet at my place"] },
    { t: "write", ko: "호텔에 와이파이 있어요?", a: ["Is there wifi in the hotel / Is there Wi-Fi in the hotel / Does the hotel have wifi / Does the hotel have Wi-Fi"] }
  ]
};
