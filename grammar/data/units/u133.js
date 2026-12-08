window.UNITS = window.UNITS || {};
window.UNITS[133] = {
  num: 133,
  hook: "ask for(요청), look for(찾기), look after(돌보기), wait for(기다리기). 전치사가 뜻을 정해요",
  timeline: { title: "동사 + about / for / of / after", rows: [
    { label: "for", boxes: ["ask / look / wait / apply", "for"], hi: [1] },
    { label: "after", boxes: ["look", "after", "(돌보다)"], hi: [1] },
    { label: "about", boxes: ["talk / read / know / care", "about"], hi: [1] },
    { label: "of", boxes: ["consist / think", "of"], hi: [1] }
  ] },
  form: {
    head: ["동사", "뜻", "예"],
    rows: [
      ["ask (사람) for", "~을 요청하다", "I asked for the check."],
      ["look for", "~을 찾다", "I'm looking for my keys."],
      ["wait for", "~을 기다리다", "Wait for me!"],
      ["apply for", "~에 지원하다", "She applied for the job."],
      ["look after", "~을 돌보다", "Can you look after my cat?"],
      ["care about / care for", "신경 쓰다 / 좋아하다·돌보다", "I don't care about money."],
      ["take care of", "~을 돌보다·처리하다", "I'll take care of it."]
    ],
    note: "ask + 사람 (전치사 없음): Ask Jun. / ask + 질문: Can I ask a question?",
    modes: {
      "긍정": ["I'm **looking for** a new job.", "Can you **look after** the kids tonight?", "I **asked for** a window seat."],
      "부정": ["Don't **wait for** me.", "I don't **care about** what they think.", "He didn't **apply for** the position."],
      "의문": ["What are you **looking for**?", "Who's **taking care of** your dog?", "Did you **ask for** help?"]
    }
  },
  points: [
    {
      h: "for: 원하는 것",
      body: "요청하고 찾고 기다리고 지원하는 대상은 for예요.",
      ex: [
        ["Excuse me, I'm **looking for** the subway station.", "실례지만 지하철역을 찾고 있어요."],
        ["Let's **ask for** the bill.", "계산서 달라고 하자."],
        ["I've been **waiting for** you for an hour!", "한 시간이나 기다렸어!"]
      ],
      vs: [["I'm waiting the bus.", "I'm waiting for the bus."]]
    },
    {
      h: "look after / take care of",
      body: "사람·동물·물건을 돌보는 거예요.",
      ex: [
        ["My mom **looks after** my kids when I work.", "내가 일할 때 엄마가 애들을 봐 주셔."],
        ["Don't worry. I'll **take care of** everything.", "걱정 마. 내가 다 처리할게."]
      ]
    },
    {
      h: "care about vs care for",
      body: "care about은 중요하게 여기다, care for는 좋아하다·보살피다예요.",
      ex: [
        ["I really **care about** the environment.", "나는 환경 문제를 정말 중요하게 생각해."],
        ["Nurses **care for** patients.", "간호사는 환자를 보살펴."]
      ]
    }
  ],
  traps: [
    "look for (찾는 중) ≠ find (찾아냄)",
    "search 장소 for 물건: I searched my bag for my phone."
  ],
  next: [132, 134],
  exercises: [
    {
      id: "133.1",
      instr: "알맞은 전치사를 넣으세요. 필요 없으면 - 또는 x.",
      items: [
        { n: 1, ex: true, q: "I'm looking ___ my glasses. Have you seen them?", a: ["for"] },
        { n: 2, q: "Can you look ___ my plants while I'm away?", a: ["after"] },
        { n: 3, q: "We waited ___ the bus for 30 minutes.", a: ["for"] },
        { n: 4, q: "She applied ___ a job at Samsung.", a: ["for"] },
        { n: 5, q: "If you need anything, just ask ___ me.", a: ["-"] },
        { n: 6, q: "I don't care ___ what people say.", a: ["about"] },
        { n: 7, q: "I asked ___ a glass of water.", a: ["for"] },
        { n: 8, q: "Who's going to take care ___ the dog?", a: ["of"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I'm waiting ___ my friend.", o: ["to", "for", "-"], a: 1, why: "wait for예요." },
    { t: "mc", q: "Can you look ___ my cat this weekend?", o: ["for", "after", "at"], a: 1, why: "돌보다는 look after예요." },
    { t: "mc", q: "Let's ask ___ the menu.", o: ["for", "about", "-"], a: 0, why: "요청하는 물건은 ask for예요." },
    { t: "order", ko: "실례지만 지하철역을 찾고 있어요.", w: ["Excuse", "me,", "I'm", "looking", "for", "the", "subway", "station."] },
    { t: "order", ko: "한 시간이나 기다렸어!", w: ["I've", "been", "waiting", "for", "you", "for", "an", "hour!"] },
    { t: "order", ko: "걱정 마. 내가 다 처리할게.", w: ["Don't", "worry.", "I'll", "take", "care", "of", "everything."] },
    { t: "spot", s: "Please wait me here.", bad: [1, 2], fix: "Please wait for me here.", why: "wait for예요." },
    { t: "spot", s: "I asked to the waiter for some water.", bad: [2], fix: "I asked the waiter for some water.", why: "ask + 사람 + for + 물건이에요." },
    { t: "write", ko: "새 일자리 찾고 있어.", a: ["I'm looking for a new job / I am looking for a new job"] },
    { t: "write", ko: "오늘 밤 애들 좀 봐 줄 수 있어?", a: ["Can you look after the kids tonight / Could you look after the kids tonight / Can you take care of the kids tonight / Could you take care of the kids tonight / Can you babysit tonight"] },
    { t: "write", ko: "계산서 달라고 하자.", a: ["Let's ask for the check / Let's ask for the bill"] }
  ]
};
