window.UNITS = window.UNITS || {};
window.UNITS[78] = {
  num: 78,
  hook: "거리·공항·역·대학은 the 없이, 호텔·극장·박물관·신문은 the",
  timeline: { title: "장소 이름과 the", rows: [
    { label: "the 없음", boxes: ["Gangnam Station", "Incheon Airport", "Oxford Street"] },
    { label: "the 있음", boxes: ["the Hilton", "the British Museum", "the New York Times"], hi: [0, 1, 2] },
    { label: "of가 있으면", boxes: ["the University", "of", "Seoul"], hi: [0] }
  ] },
  form: {
    head: ["the 없이", "the와 함께"],
    rows: [
      ["거리·도로·광장: Main Street, Times Square", "호텔·식당·극장·영화관: the Hilton, the Odeon"],
      ["역·공항: Seoul Station, Heathrow Airport", "박물관·미술관: the Louvre, the National Museum"],
      ["대학: Yonsei University, Harvard", "of가 들어간 이름: the University of Tokyo, the Bank of Korea"],
      ["사람·도시 이름이 앞에 붙은 가게·회사: McDonald's, Samsung", "신문: the Guardian, the Korea Herald"]
    ],
    note: "판단 기준: 앞이 사람·지명인 이름 vs of로 이어진 이름",
    modes: {
      "긍정": ["Let's meet at **Gangnam Station**.", "We stayed at **the Plaza Hotel**.", "I read it in **the Guardian**."],
      "부정": ["She didn't go to **Seoul National University**.", "I've never been to **the Louvre**.", "It isn't far from **Times Square**."],
      "의문": ["How do I get to **Incheon Airport**?", "Is **the Bank of Korea** near here?", "Have you seen **the Eiffel Tower**?"]
    }
  },
  points: [
    {
      h: "the 없이",
      body: "거리, 광장, 역, 공항, 공원, 대부분의 대학, 사람 이름이 붙은 가게는 the를 붙이지 않아요.",
      ex: [
        ["The store is on **Garosu-gil**.", "그 가게는 가로수길에 있어."],
        ["My flight leaves from **Gimpo Airport**.", "비행기는 김포공항에서 떠."],
        ["Let's grab lunch at **Kim's Kitchen**.", "김스 키친에서 점심 먹자."]
      ],
      vs: [["I'll pick you up at the Seoul Station.", "I'll pick you up at Seoul Station."]]
    },
    {
      h: "the와 함께",
      body: "호텔, 극장, 박물관, 신문, 건물, 그리고 of가 들어간 이름엔 the예요.",
      ex: [
        ["We saw a musical at **the Charlotte Theater**.", "샤롯데씨어터에서 뮤지컬을 봤어."],
        ["He works at **the Bank of Korea**.", "그는 한국은행에서 일해."],
        ["**The Empire State Building** is in New York.", "엠파이어스테이트 빌딩은 뉴욕에 있어."]
      ]
    }
  ],
  traps: [
    "the University of ~ / ~ University: 같은 학교도 이름 모양에 따라 the가 달라져요.",
    "the White House, the Kremlin — 건물 이름은 대부분 the"
  ],
  next: [77, 79],
  exercises: [
    {
      id: "78.1",
      instr: "the를 넣거나, 필요 없으면 - 또는 x를 쓰세요.",
      items: [
        { n: 1, ex: true, q: "We stayed at ___ Shilla Hotel.", a: ["the"] },
        { n: 2, q: "Let's meet in front of ___ Seoul Station.", a: ["-"] },
        { n: 3, q: "My sister studies at ___ University of Toronto.", a: ["the"] },
        { n: 4, q: "My brother studies at ___ Korea University.", a: ["-"] },
        { n: 5, q: "Have you been to ___ British Museum?", a: ["the"] },
        { n: 6, q: "I read about it in ___ Washington Post.", a: ["the"] },
        { n: 7, q: "The restaurant is on ___ Fifth Avenue.", a: ["-"] },
        { n: 8, q: "We landed at ___ Incheon Airport at 6 a.m.", a: ["-"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "We stayed at ___ .", o: ["the Plaza Hotel", "Plaza Hotel", "a Plaza Hotel"], a: 0, why: "호텔 이름에는 the를 써요." },
    { t: "mc", q: "Let's meet at ___ .", o: ["the Hongik University Station", "Hongik University Station", "a Hongik University Station"], a: 1, why: "역 이름에는 the가 없어요." },
    { t: "mc", q: "She works for ___ Bank of England.", o: ["the", "a", "-"], a: 0, why: "of가 들어간 이름에는 the예요." },
    { t: "order", ko: "비행기는 김포공항에서 떠.", w: ["My", "flight", "leaves", "from", "Gimpo", "Airport."] },
    { t: "order", ko: "그는 한국은행에서 일해.", w: ["He", "works", "at", "the", "Bank", "of", "Korea."] },
    { t: "order", ko: "루브르 박물관 가 봤어?", w: ["Have", "you", "been", "to", "the", "Louvre?"] },
    { t: "spot", s: "I'll wait for you at the Gangnam Station.", bad: [5], fix: "I'll wait for you at Gangnam Station.", why: "역 이름에는 the가 없어요." },
    { t: "spot", s: "We had dinner at Ritz Hotel.", bad: [4], fix: "We had dinner at the Ritz Hotel.", why: "호텔 이름에는 the가 필요해요." },
    { t: "write", ko: "강남역에서 만나자.", a: ["Let's meet at Gangnam Station / Let's meet at Gangnam station"] },
    { t: "write", ko: "그녀는 도쿄대학교에 다녀.", a: ["She goes to the University of Tokyo / She studies at the University of Tokyo / She attends the University of Tokyo / She goes to Tokyo University / She studies at Tokyo University"] },
    { t: "write", ko: "인천공항에 어떻게 가요?", a: ["How do I get to Incheon Airport / How can I get to Incheon Airport / How do I go to Incheon Airport"] }
  ]
};
