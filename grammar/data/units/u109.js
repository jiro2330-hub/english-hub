window.UNITS = window.UNITS || {};
window.UNITS[109] = {
  num: 109,
  hook: "동사와 목적어 사이에는 아무것도 끼우지 않아요. 문장 끝은 장소 → 시간 순서",
  timeline: { title: "기본 어순", rows: [
    { label: "동사+목적어", boxes: ["I like", "coffee", "very much"], hi: [1] },
    { label: "장소→시간", boxes: ["I go", "to work", "every day"], hi: [1, 2] },
    { label: "✗", boxes: ["I like very much coffee"] }
  ] },
  form: {
    head: ["원칙", "○", "✗"],
    rows: [
      ["동사 + 목적어는 붙어 다님", "I speak English well.", "I speak well English."],
      ["부사는 목적어 뒤", "She ate the cake quickly.", "She ate quickly the cake."],
      ["장소 → 시간", "I went to Busan last week.", "I went last week to Busan."],
      ["어떻게 → 어디 → 언제", "She sang beautifully at the concert last night.", "-"]
    ],
    note: "시간은 문장 맨 앞에도 둘 수 있어요: Last week, I went to Busan.",
    modes: {
      "긍정": ["I like jazz **very much**.", "We arrived **at the hotel at 9**.", "She speaks Spanish **fluently**."],
      "부정": ["I didn't sleep **well last night**.", "He doesn't eat meat **at all**.", "I didn't go **to school yesterday**."],
      "의문": ["Do you speak English **well**?", "Did you go **to the gym this morning**?", "Are you going **to Jeju next week**?"]
    }
  },
  points: [
    {
      h: "동사 + 목적어 사이를 끊지 않기",
      body: "한국어는 '나는 커피를 매우 좋아해'처럼 부사가 중간에 오지만 영어는 목적어 뒤로 보내요.",
      ex: [
        ["I like this song **a lot**.", "이 노래 정말 좋아해."],
        ["Did you clean **the kitchen** carefully?", "부엌 꼼꼼히 청소했어?"],
        ["Jun plays **the guitar** very well.", "준은 기타를 정말 잘 쳐."]
      ],
      vs: [["I like very much coffee.", "I like coffee very much."]]
    },
    {
      h: "장소 → 시간",
      body: "문장 끝에 장소와 시간이 모두 오면 장소를 먼저 써요.",
      ex: [
        ["I've lived **in Seoul since 2015**.", "2015년부터 서울에 살아."],
        ["Let's meet **at the café at 3**.", "3시에 카페에서 만나자."],
        ["She goes **to the gym every morning**.", "그녀는 매일 아침 헬스장에 가."]
      ],
      vs: [["I'm going tomorrow to the dentist.", "I'm going to the dentist tomorrow."]]
    }
  ],
  traps: [
    "긴 목적어는 뒤로 갈 수도 있어요: I explained to her what had happened.",
    "Unit 110: always, often 같은 빈도부사는 동사 앞"
  ],
  next: [110, 111],
  exercises: [
    {
      id: "109.1",
      instr: "괄호의 말을 바른 순서로 넣어 문장을 완성하세요.",
      items: [
        { n: 1, ex: true, q: "I ___ (very much / like / this city).", a: ["like this city very much"] },
        { n: 2, q: "She ___ (well / speaks / Japanese).", a: ["speaks Japanese well"] },
        { n: 3, q: "We ___ (last night / to a concert / went).", a: ["went to a concert last night"] },
        { n: 4, q: "I ___ (every day / to work / walk).", a: ["walk to work every day"] },
        { n: 5, q: "He ___ (quickly / his breakfast / ate).", a: ["ate his breakfast quickly"] },
        { n: 6, q: "Let's ___ (at 7 / at the station / meet).", a: ["meet at the station at 7 / meet at the station at seven"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Which sentence is correct?", o: ["I like very much pizza.", "I like pizza very much.", "I very much pizza like."], a: 1, why: "동사 + 목적어 다음에 부사가 와요." },
    { t: "mc", q: "Which sentence is correct?", o: ["I went last year to Japan.", "I went to Japan last year.", "I to Japan went last year."], a: 1, why: "장소 → 시간 순서예요." },
    { t: "mc", q: "She ___ .", o: ["speaks well English", "speaks English well", "well speaks English"], a: 1, why: "목적어 English 뒤에 well이에요." },
    { t: "order", ko: "3시에 카페에서 만나자.", w: ["Let's", "meet", "at", "the", "café", "at", "3."] },
    { t: "order", ko: "준은 기타를 정말 잘 쳐.", w: ["Jun", "plays", "the", "guitar", "very", "well."] },
    { t: "order", ko: "2015년부터 서울에 살아.", w: ["I've", "lived", "in", "Seoul", "since", "2015."] },
    { t: "spot", s: "I drink every morning coffee.", bad: [2, 3], fix: "I drink coffee every morning.", why: "목적어가 동사 바로 뒤에 와요." },
    { t: "spot", s: "We arrived at 9 at the airport.", bad: [2, 3], fix: "We arrived at the airport at 9.", why: "장소 → 시간 순서예요." },
    { t: "write", ko: "이 노래 정말 좋아해.", a: ["I like this song very much / I really like this song / I love this song / I like this song a lot"] },
    { t: "write", ko: "그녀는 매일 아침 헬스장에 가.", a: ["She goes to the gym every morning"] },
    { t: "write", ko: "어젯밤에 잠을 잘 못 잤어.", a: ["I didn't sleep well last night / I did not sleep well last night / I slept badly last night"] }
  ]
};
