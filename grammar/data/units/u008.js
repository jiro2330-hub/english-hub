window.UNITS = window.UNITS || {};
window.UNITS[8] = {
  num: 8,
  hook: "태어나서 지금까지, 오늘 하루 지금까지. 아직 안 끝난 시간 안의 경험",
  timeline: "perfect",
  form: {
    head: ["쓰임", "모양"],
    rows: [
      ["경험", "Have you ever tried ~? · I've never been to ~"],
      ["안 끝난 기간", "today · this week · this year + have p.p."],
      ["처음", "It's the first time I've + p.p."]
    ],
    note: "ever는 의문문에서 '한 번이라도', never는 '한 번도 ~ 않은'",
    modes: {
      "긍정": ["I**'ve tried** surfing twice.", "I**'ve drunk** four coffees today.", "It's the first time I**'ve seen** snow."],
      "부정": ["I**'ve never tried** surfing.", "I **haven't drunk** any coffee today.", "I **haven't seen** snow this year."],
      "의문": ["**Have** you **ever tried** surfing?", "How many coffees **have** you **drunk** today?", "**Have** you **ever seen** snow?"]
    }
  },
  points: [
    {
      h: "지금까지의 경험",
      body: "인생 전체를 '지금까지'로 보고 말해요. 언제였는지는 안 물어요.",
      ex: [
        ["**Have** you **ever been** to Japan?", "일본 가 본 적 있어?"],
        ["I**'ve never tried** bungee jumping. Have you?", "번지점프 한 번도 안 해 봤어. 너는?"],
        ["This is the best ramen I**'ve ever had**.", "내가 먹어 본 라멘 중에 최고야."]
      ]
    },
    {
      h: "아직 안 끝난 기간",
      body: "today, this week, this year처럼 지금도 진행 중인 기간과 함께 써요.",
      ex: [
        ["I**'ve had** three meetings today, and it's only 11 a.m.", "오늘 벌써 회의를 세 번 했어. 아직 11시인데."],
        ["We **haven't seen** each other much this year.", "올해는 우리 서로 많이 못 봤네."]
      ],
      vs: [["I didn't see him today. (아직 오늘이 남아 있을 때)", "I haven't seen him today."]]
    },
    {
      h: "It's the first time ...",
      body: "'처음'이라는 말 뒤에는 현재완료가 와요.",
      ex: [
        ["It's the first time I**'ve driven** on the highway.", "고속도로 운전은 이번이 처음이야."],
        ["Is this the first time you**'ve been** here?", "여기 처음 와 봐?"]
      ],
      vs: [["It's the first time I drive here.", "It's the first time I've driven here."]]
    }
  ],
  traps: [
    "경험을 말한 다음 '언제, 어땠는지'로 넘어가면 과거형으로 바꿔요: I've been to Paris. I went there in 2022.",
    "been to는 '가 본 적 있다', gone to는 '가서 아직 거기 있다'예요."
  ],
  next: [7, 13],
  exercises: [
    {
      id: "8.1",
      instr: "괄호의 단어로 경험을 묻거나 답하세요.",
      items: [
        { n: 1, ex: true, q: "___ (you / ever / eat) durian?", a: ["Have you ever eaten"] },
        { n: 2, q: "___ (you / ever / be) to a K-pop concert?", a: ["Have you ever been"] },
        { n: 3, q: "I ___ (never / ride) a horse.", a: ["'ve never ridden / have never ridden"] },
        { n: 4, q: "She ___ (never / lose) a game of chess.", a: ["'s never lost / has never lost"] },
        { n: 5, q: "This is the most beautiful place I ___ (ever / see).", a: ["'ve ever seen / have ever seen"] },
        { n: 6, q: "___ (Jun / ever / try) skiing?", a: ["Has Jun ever tried"] },
        { n: 7, q: "It's the first time I ___ (cook) for so many people.", a: ["'ve cooked / have cooked"] }
      ]
    },
    {
      id: "8.2",
      instr: "안 끝난 기간과 함께 현재완료로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "I ___ (drink) three coffees today.", a: ["'ve drunk / have drunk / 've had / have had"] },
        { n: 2, q: "We ___ (not / have) any rain this month.", a: ["haven't had / have not had"] },
        { n: 3, q: "How many emails ___ (you / send) this morning?", a: ["have you sent"] },
        { n: 4, q: "My team ___ (win) every game this season.", a: ["has won / 's won"] },
        { n: 5, q: "I ___ (not / see) Mina today. Is she sick?", a: ["haven't seen / have not seen"] },
        { n: 6, q: "Prices ___ (rise) a lot this year.", a: ["have risen / 've risen"] },
        { n: 7, q: "Is this the first time you ___ (be) to Seoul?", a: ["'ve been / have been"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "___ you ever been to Bali?", o: ["Did", "Have", "Are"], a: 1, why: "경험은 Have you ever + p.p.예요." },
    { t: "mc", q: "It's the first time I ___ sushi.", o: ["eat", "ate", "have eaten"], a: 2, why: "It's the first time 뒤에는 현재완료예요." },
    { t: "mc", q: "I've been to Paris. I ___ there in 2022.", o: ["have gone", "went", "have been"], a: 1, why: "in 2022처럼 끝난 시점이 나오면 과거형이에요." },
    { t: "order", ko: "번지점프 한 번도 안 해 봤어.", w: ["I've", "never", "tried", "bungee", "jumping."] },
    { t: "order", ko: "여기 처음 와 봐?", w: ["Is", "this", "the", "first", "time", "you've", "been", "here?"] },
    { t: "order", ko: "오늘 벌써 회의를 세 번 했어.", w: ["I've", "had", "three", "meetings", "today."] },
    { t: "spot", s: "Did you ever try Korean fried chicken?", bad: [0, 3], fix: "Have you ever tried Korean fried chicken?", why: "지금까지의 경험은 Have you ever tried ~?가 자연스러워요." },
    { t: "spot", s: "This is the best movie I ever saw.", bad: [7], fix: "This is the best movie I've ever seen.", why: "최상급 + I've ever p.p. 형태가 자연스러워요." },
    { t: "write", ko: "제주도 가 본 적 있어?", a: ["Have you ever been to Jeju / Have you been to Jeju / Have you ever been to Jeju Island / Have you been to Jeju Island"] },
    { t: "write", ko: "나 한 번도 스키 타 본 적 없어.", a: ["I've never skied / I have never skied / I've never been skiing / I have never been skiing / I've never tried skiing / I have never tried skiing"] },
    { t: "write", ko: "오늘 그 사람 못 봤어.", a: ["I haven't seen him today / I have not seen him today / I haven't seen her today / I have not seen her today"] }
  ]
};
