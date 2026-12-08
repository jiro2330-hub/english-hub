window.UNITS = window.UNITS || {};
window.UNITS[209] = {
  num: 209,
  hook: "Unit 1~18 총정리. 시제 고르는 질문 세 개: 때는? 진행 중? 지금과 연결?",
  timeline: { title: "시제 고르는 세 질문", rows: [
    { label: "1. 때", boxes: ["현재", "과거", "과거보다 더 전"], hi: [0, 1, 2] },
    { label: "2. 진행", boxes: ["늘·끝남 → 단순", "그때 하는 중 → 진행"], hi: [0, 1] },
    { label: "3. 연결", boxes: ["지금까지 / 결과 → 현재완료"], hi: [0] }
  ] },
  form: {
    head: ["시제", "한 줄 요약", "예"],
    rows: [
      ["현재 단순", "늘, 사실", "She works in a bank."],
      ["현재진행", "지금, 요즘", "She's working from home today."],
      ["현재완료", "과거 → 지금 연결", "She's worked there since 2020."],
      ["현재완료진행", "지금까지 계속된 활동", "She's been working all day."],
      ["과거 단순", "끝난 시점의 일", "She worked late yesterday."],
      ["과거진행", "과거 그때 진행 중", "She was working when I called."],
      ["과거완료", "과거보다 먼저", "She had worked there before she moved."],
      ["used to", "예전 습관, 지금은 아님", "She used to work in Busan."]
    ],
    note: "시간 표현이 정답을 거의 알려 줘요: since/for, ago, yesterday, now, already, by the time …",
    modes: {
      "긍정": ["I **work** in Seoul. I**'ve worked** here for 3 years. Before that I **worked** in Daegu.", "I **was living** in Daegu when I **met** my wife.", "I **had** never **lived** in a big city before."],
      "부정": ["I **don't** often **cook**.", "I **haven't cooked** this week.", "I **didn't cook** yesterday."],
      "의문": ["What **do** you **do**?", "How long **have** you **been doing** it?", "What **did** you **do** before that?"]
    }
  },
  points: [
    {
      h: "자기소개 한 단락",
      body: "자기소개만 해도 시제 4~5개가 섞여요. 이 흐름에 익숙해지면 대부분의 시제 문제가 풀려요.",
      ex: [
        ["I**'m** an engineer. I**'ve been working** at a design firm for two years.", "저는 엔지니어예요. 설계 회사에서 2년째 일하고 있어요."],
        ["Before that, I **worked** in Busan, where I **had grown up**.", "그 전에는 제가 자란 부산에서 일했어요."],
        ["At the moment I**'m learning** Spanish because I **want** to travel.", "요즘은 여행하고 싶어서 스페인어를 배우고 있어요."]
      ]
    }
  ],
  traps: ["한 문장 안에서 시간 표현과 시제가 맞는지 다시 보세요.", "복습 1~8 참고"],
  next: [201, 203, 204, 206, 207, 208],
  exercises: [
    {
      id: "R9.1",
      instr: "Jun의 자기소개예요. 괄호의 동사를 알맞은 시제로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "Hi, I'm Jun. I ___ (come) from Gwangju.", a: ["come"] },
        { n: 2, q: "I ___ (live) in Seoul since 2021.", a: ["'ve lived / have lived / 've been living / have been living"] },
        { n: 3, q: "Before I moved here, I ___ (never / live) away from my family.", a: ["had never lived / 'd never lived"] },
        { n: 4, q: "I ___ (work) as a web designer. I really ___ (enjoy) it.", a: ["work / 'm working / am working", "enjoy"] },
        { n: 5, q: "I ___ (play) the drums in a band when I was at university.", a: ["played / used to play"] },
        { n: 6, q: "Right now I ___ (learn) to cook, because I ___ (eat) too much fast food lately.", a: ["'m learning / am learning", "'ve been eating / have been eating"] },
        { n: 7, q: "Yesterday I ___ (make) kimchi stew for the first time. While I ___ (cook) it, my neighbor knocked to ask about the smell!", a: ["made", "was cooking"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ here since 2020.", o: ["work", "worked", "have worked"], a: 2, why: "since가 있으면 현재완료예요." },
    { t: "mc", q: "By the time we arrived, the store ___ .", o: ["closed", "had closed", "has closed"], a: 1, why: "도착 전에 닫혔으니 과거완료예요." },
    { t: "mc", q: "Look! The kids ___ in the snow.", o: ["play", "are playing", "have played"], a: 1, why: "지금 보이는 일은 현재진행이에요." },
    { t: "order", ko: "설계 회사에서 2년째 일하고 있어요.", w: ["I've", "been", "working", "at", "a", "design", "firm", "for", "two", "years."] },
    { t: "order", ko: "요리하고 있는데 이웃이 문을 두드렸어.", w: ["While", "I", "was", "cooking,", "my", "neighbor", "knocked."] },
    { t: "spot", s: "I have met my wife in 2015.", bad: [1, 2], fix: "I met my wife in 2015.", why: "in 2015 (끝난 시점)는 과거 단순이에요." },
    { t: "spot", s: "I'm knowing Mina for ten years.", bad: [0, 1], fix: "I've known Mina for ten years.", why: "지금까지의 기간은 현재완료예요." },
    { t: "write", ko: "무슨 일 하세요? 얼마나 하셨어요?", a: ["What do you do? How long have you been doing it / What do you do? How long have you done it"] },
    { t: "write", ko: "요즘 스페인어 배우고 있어.", a: ["I'm learning Spanish these days / I am learning Spanish these days / These days I'm learning Spanish / I'm learning Spanish at the moment"] }
  ]
};
