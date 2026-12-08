window.UNITS = window.UNITS || {};
window.UNITS[119] = {
  num: 119,
  hook: "for는 얼마 동안(기간 길이), during은 언제(어떤 일이 벌어지는 중), while 뒤에는 문장",
  timeline: { title: "for / during / while", rows: [
    { label: "for", boxes: ["for", "three hours"], hi: [0] },
    { label: "during", boxes: ["during", "the movie"], hi: [0] },
    { label: "while", boxes: ["while", "I was watching the movie"], hi: [0] }
  ] },
  form: {
    head: ["말", "뒤에 오는 것", "질문", "예"],
    rows: [
      ["for", "기간 (숫자 + 시간)", "How long?", "I slept for 8 hours."],
      ["during", "명사 (사건·기간 이름)", "When?", "I fell asleep during the movie."],
      ["while", "주어 + 동사", "When?", "I fell asleep while I was watching the movie."]
    ],
    note: "during 뒤에 숫자 기간은 안 돼요: during three days (✗) → for three days",
    modes: {
      "긍정": ["I lived in Japan **for** two years.", "It rained **during** the night.", "**While** I was out, someone called."],
      "부정": ["I haven't seen her **for** ages.", "Don't use your phone **during** the exam.", "I didn't eat anything **while** I was there."],
      "의문": ["How long have you been here? — **For** an hour.", "What did you do **during** the holiday?", "Did anyone call **while** I was out?"]
    }
  },
  points: [
    {
      h: "for: 얼마 동안",
      body: "기간의 길이를 숫자나 a while, ages 같은 말로 말해요.",
      ex: [
        ["We waited **for** 40 minutes.", "40분 동안 기다렸어."],
        ["I've known Mina **for** ten years.", "미나를 10년 동안 알아 왔어."]
      ]
    },
    {
      h: "during: 어떤 일이 벌어지는 중",
      body: "사건이나 기간의 이름 앞에 써요. 그 사이 언제인지예요.",
      ex: [
        ["My phone rang **during** the meeting.", "회의 중에 전화가 울렸어."],
        ["We visited Jeju **during** the summer vacation.", "여름방학 동안 제주에 갔어."]
      ],
      vs: [["I stayed there during two weeks.", "I stayed there for two weeks."]]
    },
    {
      h: "while + 문장",
      body: "during과 뜻은 같지만 뒤에 주어 + 동사가 와요.",
      ex: [
        ["Someone stole my bag **while** I was sleeping.", "자는 동안 누가 가방을 훔쳐 갔어."],
        ["I like listening to podcasts **while** I cook.", "요리하면서 팟캐스트 듣는 걸 좋아해."]
      ],
      vs: [["during I was sleeping", "while I was sleeping / during my sleep"]]
    }
  ],
  traps: [
    "while 뒤에 미래 일도 현재형: while you're away (will be ✗)",
    "for는 생략되기도 해요: I waited (for) an hour."
  ],
  next: [120, 116],
  exercises: [
    {
      id: "119.1",
      instr: "for / during / while 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I lived in Canada ___ three years.", a: ["for"] },
        { n: 2, q: "Somebody's phone rang ___ the concert.", a: ["during"] },
        { n: 3, q: "I fell asleep ___ I was reading.", a: ["while"] },
        { n: 4, q: "We waited ___ ages, but the bus never came.", a: ["for"] },
        { n: 5, q: "Please don't talk ___ the exam.", a: ["during"] },
        { n: 6, q: "Can you water my plants ___ I'm away?", a: ["while"] },
        { n: 7, q: "It snowed ___ the night.", a: ["during"] },
        { n: 8, q: "I haven't seen him ___ a long time.", a: ["for"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I stayed in Busan ___ a week.", o: ["during", "for", "while"], a: 1, why: "기간 길이는 for예요." },
    { t: "mc", q: "I lost my keys ___ the trip.", o: ["for", "during", "while"], a: 1, why: "사건 이름 앞에는 during이에요." },
    { t: "mc", q: "Someone called ___ you were out.", o: ["during", "for", "while"], a: 2, why: "문장 앞에는 while이에요." },
    { t: "order", ko: "회의 중에 전화가 울렸어.", w: ["My", "phone", "rang", "during", "the", "meeting."] },
    { t: "order", ko: "40분 동안 기다렸어.", w: ["We", "waited", "for", "40", "minutes."] },
    { t: "order", ko: "요리하면서 팟캐스트 들어.", w: ["I", "listen", "to", "podcasts", "while", "I", "cook."] },
    { t: "spot", s: "I studied English during five years.", bad: [3], fix: "I studied English for five years.", why: "숫자 기간 앞에는 for예요." },
    { t: "spot", s: "I met her during I was in London.", bad: [3], fix: "I met her while I was in London.", why: "문장 앞에는 while이에요." },
    { t: "write", ko: "여름방학 동안 제주에 갔어.", a: ["We went to Jeju during the summer vacation / We went to Jeju during the summer holidays / I went to Jeju during the summer vacation / I went to Jeju during the summer holidays / We visited Jeju during the summer vacation / We visited Jeju during the summer holidays / I went to Jeju during summer vacation"] },
    { t: "write", ko: "자는 동안 누가 가방을 훔쳐 갔어.", a: ["Someone stole my bag while I was sleeping / Somebody stole my bag while I was sleeping / Someone stole my bag while I was asleep / Somebody stole my bag while I was asleep"] },
    { t: "write", ko: "그를 오랫동안 못 봤어.", a: ["I haven't seen him for a long time / I have not seen him for a long time / I haven't seen him for ages / I haven't seen him in a long time"] }
  ]
};
