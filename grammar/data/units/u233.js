window.UNITS = window.UNITS || {};
window.UNITS[233] = {
  num: 233,
  hook: "어순(부사 자리)과 연결어(although, despite, unless, in case …)를 한 번에",
  timeline: { title: "연결어 고르기", rows: [
    { label: "양보", boxes: ["although + 문장", "despite + 명사/-ing"], hi: [0, 1] },
    { label: "조건", boxes: ["unless = if not", "as long as"], hi: [0, 1] },
    { label: "대비", boxes: ["in case (미리)", "if (그때)"], hi: [0, 1] },
    { label: "때", boxes: ["while + 문장", "during + 명사"], hi: [0, 1] }
  ] },
  form: {
    head: ["말", "뒤에 오는 것", "예"],
    rows: [
      ["although / even though", "주어 + 동사", "Although it rained, we went out."],
      ["despite / in spite of", "명사 / -ing", "Despite the rain, we went out."],
      ["unless / as long as", "주어 + 현재형", "I'll go unless it rains."],
      ["in case", "주어 + 현재형 (미리 대비)", "Take a coat in case it gets cold."],
      ["while / during / for", "문장 / 명사 / 기간", "while I was out / during the movie / for 2 hours"],
      ["by / until", "마감 / 계속", "Finish it by 5. Wait until 5."]
    ],
    note: "부사 자리: always·never·also·just는 일반동사 앞, be·조동사 뒤",
    modes: {
      "긍정": ["I **always** walk to work **although** it takes an hour.", "Take an umbrella **in case** it rains.", "I'll wait **until** you come."],
      "부정": ["**Despite** being tired, she **didn't** stop.", "I won't go **unless** you come.", "I **never** eat **during** work."],
      "의문": ["Can I stay **as long as** I'm quiet?", "What did you do **while** I was away?", "Can you finish it **by** Friday?"]
    }
  },
  points: [
    {
      h: "뒤에 무엇이 오는지 먼저",
      body: "문장이 오면 접속사(although, while), 명사가 오면 전치사(despite, during)예요.",
      ex: [
        ["**Although** the traffic was bad, we arrived on time.", "길이 막혔는데도 제시간에 도착했어."],
        ["**Despite** the bad traffic, we arrived on time.", "교통 체증에도 불구하고 제시간에 도착했어."]
      ],
      vs: [["During I was asleep, someone called.", "While I was asleep, someone called."]]
    }
  ],
  traps: ["Unit 109~120", "although와 but을 같이 쓰지 않기"],
  next: [110, 111, 113, 114, 115, 119, 120],
  exercises: [
    {
      id: "R33.1",
      instr: "Jun이 친구에게 여행 조언을 해요. 괄호 안에서 맞는 것을 골라 쓰세요.",
      items: [
        { n: 1, ex: true, q: "Take some cash ___ (in case / if) your card doesn't work.", a: ["in case"] },
        { n: 2, q: "___ (Although / Despite) the weather is cold, the city is beautiful in winter.", a: ["Although"] },
        { n: 3, q: "Don't go out alone at night ___ (unless / as long as) you know the area well.", a: ["unless"] },
        { n: 4, q: "Many stores close ___ (during / while) the lunch break.", a: ["during"] },
        { n: 5, q: "You need to check out ___ (by / until) 11 a.m.", a: ["by"] },
        { n: 6, q: "I ___ (always stay / stay always) in small guesthouses. They're cheaper.", a: ["always stay"] },
        { n: 7, q: "___ (In spite of / Although) being expensive, the food tour is worth it.", a: ["In spite of"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "___ the rain, we went hiking.", o: ["Although", "Despite", "Unless"], a: 1, why: "명사 앞은 despite예요." },
    { t: "mc", q: "I'll be there at 8 ___ the bus is late.", o: ["unless", "in case", "despite"], a: 0, why: "버스가 늦지 않으면 → unless예요." },
    { t: "mc", q: "Please reply ___ Monday.", o: ["until", "by", "during"], a: 1, why: "마감은 by예요." },
    { t: "order", ko: "길이 막혔는데도 제시간에 도착했어.", w: ["Although", "the", "traffic", "was", "bad,", "we", "arrived", "on", "time."] },
    { t: "order", ko: "혹시 모르니 우산 챙겨.", w: ["Take", "an", "umbrella", "in", "case", "it", "rains."] },
    { t: "spot", s: "During I was cooking, the phone rang.", bad: [0], fix: "While I was cooking, the phone rang.", why: "문장 앞은 while이에요." },
    { t: "spot", s: "I go always to bed at eleven.", bad: [1, 2], fix: "I always go to bed at eleven.", why: "always는 일반동사 앞이에요." },
    { t: "write", ko: "너도 안 가면 나도 안 가.", a: ["I won't go unless you go / I won't go unless you come / I will not go unless you go / I won't go unless you go too"] },
    { t: "write", ko: "비 그칠 때까지 기다리자.", a: ["Let's wait until the rain stops / Let's wait till the rain stops / Let's wait until it stops raining"] }
  ]
};
