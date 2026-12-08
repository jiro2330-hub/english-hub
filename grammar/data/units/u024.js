window.UNITS = window.UNITS || {};
window.UNITS[24] = {
  num: 24,
  hook: "미래의 한 시점에 하고 있을 일, 그리고 그때까지 끝나 있을 일",
  timeline: "future-span",
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["will be + -ing", "미래의 그때 하는 중", "At 9 tomorrow, I'll be flying to Tokyo."],
      ["will have + p.p.", "미래의 그때까지 이미 끝남", "By Friday, I'll have finished the report."]
    ],
    note: "by + 시점 = '그때까지는' · will have done과 아주 잘 어울려요",
    modes: {
      "긍정": ["This time tomorrow, I**'ll be lying** on a beach.", "By 2030, I**'ll have paid** off my loan.", "Don't call at 8. We**'ll be having** dinner."],
      "부정": ["I **won't be working** next Friday.", "We **won't have finished** by noon.", "She **won't be using** the car tonight."],
      "의문": ["**Will** you **be using** your laptop this afternoon?", "**Will** you **have finished** by 6?", "What **will** you **be doing** at midnight?"]
    }
  },
  points: [
    {
      h: "그때 한창 하고 있을 일",
      body: "미래의 특정 시각에 '진행 중'일 일이에요. 과거진행형을 미래로 옮긴 느낌이에요.",
      ex: [
        ["This time next week, I**'ll be sitting** on a beach in Bali.", "다음 주 이맘때면 발리 해변에 앉아 있을 거야."],
        ["Don't call me at 3. I**'ll be driving**.", "3시엔 전화하지 마. 운전 중일 거야."],
        ["At midnight we**'ll be watching** the fireworks.", "자정에는 우리 불꽃놀이 보고 있을 거야."]
      ]
    },
    {
      h: "그때까지 이미 끝나 있을 일",
      body: "미래의 어느 시점 '전에' 완료될 일이에요. by와 자주 같이 와요.",
      ex: [
        ["By the time you get here, we**'ll have eaten** everything.", "네가 여기 올 때쯤이면 우리가 다 먹었을 거야."],
        ["I**'ll have finished** the project by Friday.", "금요일까지는 프로젝트를 끝내 놓을게."],
        ["Next month, we**'ll have been** married for ten years.", "다음 달이면 결혼한 지 10년이 돼."]
      ],
      vs: [["By Friday, I'll finish the report.", "By Friday, I'll have finished the report."]]
    },
    {
      h: "공손하게 계획 묻기",
      body: "Will you be -ing ~?는 상대의 계획을 부드럽게 물을 때 써요. 부탁하기 전에 미리 확인하는 느낌이에요.",
      ex: [
        ["**Will** you **be using** your car tonight? I need to borrow it.", "오늘 밤에 차 쓸 거야? 좀 빌려야 해서."],
        ["**Will** you **be going** to the supermarket later?", "이따 마트 갈 거야?"]
      ]
    }
  ],
  traps: [
    "by Friday는 '금요일까지는(그 전에)', until Friday는 '금요일까지 계속'이에요 (Unit 120).",
    "when, by the time 뒤에는 현재형: By the time you get here (✗ will get)."
  ],
  next: [22, 25],
  exercises: [
    {
      id: "24.1",
      instr: "will be + -ing 또는 will have + p.p.로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "Don't call me between 2 and 4. I ___ (have) a meeting.", a: ["'ll be having / will be having"] },
        { n: 2, q: "By the end of this year, I ___ (save) enough money for a new laptop.", a: ["'ll have saved / will have saved"] },
        { n: 3, q: "This time tomorrow, we ___ (fly) over the Pacific.", a: ["'ll be flying / will be flying"] },
        { n: 4, q: "The movie starts at 7 and ends at 9. At 8:30, we ___ (still / watch) it.", a: ["'ll still be watching / will still be watching"] },
        { n: 5, q: "Hurry up! By the time we get there, the concert ___ (start).", a: ["'ll have started / will have started"] },
        { n: 6, q: "Next year Jun ___ (work) here for ten years.", a: ["'ll have worked / will have worked / 'll have been working / will have been working"] },
        { n: 7, q: "___ (you / use) your bike this weekend? Can I borrow it?", a: ["Will you be using"] },
        { n: 8, q: "I ___ (not / finish) the book by Sunday. It's really long.", a: ["won't have finished / will not have finished"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Don't call at 9. I ___ my kids to school.", o: ["'ll drive", "'ll be driving", "'ll have driven"], a: 1, why: "그 시각에 한창 하는 중이라 will be -ing예요." },
    { t: "mc", q: "By 2030, they ___ the new airport.", o: ["will build", "will be building", "will have built"], a: 2, why: "그때까지 이미 끝나 있을 일이라 will have p.p.예요." },
    { t: "mc", q: "By the time you ___ , we'll have left.", o: ["arrive", "will arrive", "arrived"], a: 0, why: "by the time 뒤는 현재형이에요." },
    { t: "order", ko: "다음 주 이맘때면 해변에 누워 있을 거야.", w: ["This", "time", "next", "week,", "I'll", "be", "lying", "on", "a", "beach."] },
    { t: "order", ko: "금요일까지는 보고서를 끝내 놓을게.", w: ["I'll", "have", "finished", "the", "report", "by", "Friday."] },
    { t: "order", ko: "오늘 밤에 차 쓸 거야?", w: ["Will", "you", "be", "using", "the", "car", "tonight?"] },
    { t: "spot", s: "By next June, I will finish my degree.", bad: [4, 5], fix: "By next June, I will have finished my degree.", why: "by + 미래 시점에는 will have p.p.가 자연스러워요." },
    { t: "spot", s: "By the time you will arrive, we'll have eaten.", bad: [4], fix: "By the time you arrive, we'll have eaten.", why: "by the time 뒤에는 will을 쓰지 않아요." },
    { t: "write", ko: "3시엔 운전 중일 거야.", a: ["I'll be driving at 3 / I will be driving at 3 / At 3 I'll be driving / At 3, I'll be driving / I'll be driving at three / I'll be driving at 3 o'clock"] },
    { t: "write", ko: "다음 달이면 결혼한 지 10년이야.", a: ["Next month we'll have been married for ten years / Next month, we'll have been married for ten years / Next month we will have been married for ten years / Next month we'll have been married for 10 years / Next month, we'll have been married for 10 years"] },
    { t: "write", ko: "자정에 뭐 하고 있을 거야?", a: ["What will you be doing at midnight / What'll you be doing at midnight"] }
  ]
};
