window.UNITS = window.UNITS || {};
window.UNITS[25] = {
  num: 25,
  hook: "when, if, before, after, until, as soon as 뒤에서는 미래도 현재형으로 말해요",
  timeline: "time-clause",
  form: {
    head: ["시간·조건 접속사 + 현재형", "주절: will / 명령문 등"],
    rows: [
      ["When I get home,", "I'll call you."],
      ["If it rains tomorrow,", "we'll stay in."],
      ["As soon as I've finished,", "I'll send it to you."]
    ],
    note: "접속사 뒤 절은 현재형 또는 현재완료 · 주절에만 will",
    modes: {
      "긍정": ["I'll text you when I **get** there.", "If it **snows**, we'll go skiing.", "I'll start dinner after I**'ve showered**."],
      "부정": ["If you **don't hurry**, we'll miss the bus.", "I won't go until you **arrive**.", "Unless it **rains**, we'll go."],
      "의문": ["What will you do if you **don't get** the job?", "Will you call me when you **land**?", "What happens if I **press** this button?"]
    }
  },
  points: [
    {
      h: "시간 접속사 뒤는 현재형",
      body: "when, before, after, until, as soon as, by the time 뒤에서는 미래 일이라도 현재형이에요.",
      ex: [
        ["I'll call you when I **get** to the airport.", "공항 도착하면 전화할게."],
        ["Let's wait until the rain **stops**.", "비 그칠 때까지 기다리자."],
        ["As soon as I **hear** anything, I'll let you know.", "뭐라도 들으면 바로 알려 줄게."]
      ],
      vs: [["I'll call you when I will get home.", "I'll call you when I get home."]]
    },
    {
      h: "끝나야 하는 일은 현재완료",
      body: "'다 끝내고 나서'가 중요하면 접속사 뒤에 현재완료를 써요.",
      ex: [
        ["I'll lend you the book when I**'ve read** it.", "다 읽고 나면 책 빌려줄게."],
        ["You can go out after you**'ve done** your homework.", "숙제 다 하고 나면 나가도 돼."]
      ]
    },
    {
      h: "when vs if",
      body: "when은 '분명히 일어날 일', if는 '일어날지 모르는 일'이에요.",
      ex: [
        ["I'll call you **when** I get home. (집에는 분명히 감)", "집에 가면 전화할게."],
        ["I'll call you **if** I have time. (시간이 있을지 모름)", "시간 되면 전화할게."],
        ["**If** you don't hurry, you'll miss the train.", "서두르지 않으면 기차 놓칠 거야."]
      ]
    }
  ],
  traps: [
    "주절은 will, 종속절(when/if 쪽)은 현재형. 순서가 바뀌어도 마찬가지예요.",
    "unless = if ~ not: Unless you hurry = If you don't hurry."
  ],
  next: [24, 38],
  exercises: [
    {
      id: "25.1",
      instr: "괄호의 동사를 알맞은 형태로 넣으세요. (현재형 또는 will)",
      items: [
        { n: 1, ex: true, q: "I ___ (call) you when I ___ (get) home.", a: ["'ll call / will call", "get"] },
        { n: 2, q: "Let's wait here until the bus ___ (come).", a: ["comes"] },
        { n: 3, q: "If it ___ (rain) tomorrow, we ___ (stay) at home.", a: ["rains", "'ll stay / will stay"] },
        { n: 4, q: "I ___ (let) you know as soon as I ___ (hear) from Mina.", a: ["'ll let / will let", "hear"] },
        { n: 5, q: "Before you ___ (leave), please turn off the lights.", a: ["leave"] },
        { n: 6, q: "What ___ (you / do) if you ___ (not / pass) the test?", a: ["will you do", "don't pass / do not pass"] },
        { n: 7, q: "I ___ (not / sleep) until I ___ (finish) this episode.", a: ["won't sleep / will not sleep", "finish / 've finished / have finished"] }
      ]
    },
    {
      id: "25.2",
      instr: "when 또는 if를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I'm going shopping. ___ I see any good shoes, I'll buy them.", a: ["If"] },
        { n: 2, q: "I'll text you ___ I land. The flight arrives at 6.", a: ["when"] },
        { n: 3, q: "___ you don't hurry, you'll be late.", a: ["If"] },
        { n: 4, q: "I'm going to bed now. Wake me up ___ you leave.", a: ["when / before"] },
        { n: 5, q: "___ I don't feel better tomorrow, I'll see a doctor.", a: ["If"] },
        { n: 6, q: "We'll have lunch ___ we get to the hotel.", a: ["when / after / as soon as"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I'll send you the photos when I ___ home.", o: ["will get", "get", "got"], a: 1, why: "when 뒤에서는 미래도 현재형이에요." },
    { t: "mc", q: "___ it rains, we'll cancel the picnic. (비가 올지 모름)", o: ["When", "If", "Until"], a: 1, why: "일어날지 모르는 일은 if예요." },
    { t: "mc", q: "You can play games after you ___ your homework.", o: ["'ll finish", "'ve finished", "finished"], a: 1, why: "'다 끝내고 나서'는 현재완료가 자연스러워요." },
    { t: "order", ko: "공항 도착하면 전화할게.", w: ["I'll", "call", "you", "when", "I", "get", "to", "the", "airport."] },
    { t: "order", ko: "비 그칠 때까지 기다리자.", w: ["Let's", "wait", "until", "the", "rain", "stops."] },
    { t: "order", ko: "서두르지 않으면 기차 놓칠 거야.", w: ["If", "you", "don't", "hurry,", "you'll", "miss", "the", "train."] },
    { t: "spot", s: "I'll tell you as soon as I will know.", bad: [7], fix: "I'll tell you as soon as I know.", why: "as soon as 뒤에는 will을 쓰지 않아요." },
    { t: "spot", s: "If it will snow tomorrow, we'll go skiing.", bad: [2], fix: "If it snows tomorrow, we'll go skiing.", why: "if 뒤에는 현재형이에요." },
    { t: "write", ko: "집에 가면 문자할게.", a: ["I'll text you when I get home / I will text you when I get home / When I get home, I'll text you / When I get home I'll text you"] },
    { t: "write", ko: "시간 되면 들를게.", a: ["I'll drop by if I have time / I will drop by if I have time / If I have time, I'll drop by / I'll stop by if I have time / If I have time, I'll stop by / I'll come by if I have time / If I have time I'll drop by"] },
    { t: "write", ko: "다 읽고 나면 빌려줄게.", a: ["I'll lend it to you when I've read it / I'll lend it to you when I've finished it / I'll lend it to you after I've read it / I'll lend you it when I've read it / When I've read it, I'll lend it to you / I'll lend it to you when I finish it / I'll lend it to you when I've finished reading it"] }
  ]
};
