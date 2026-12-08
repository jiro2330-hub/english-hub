window.UNITS = window.UNITS || {};
window.UNITS[206] = {
  "num": 206,
  "hook": "언제인지 말하면 과거, 언제인지 상관없이 '지금까지'면 현재완료",
  "timeline": "pp-vs-past",
  "form": {
    "head": [
      "",
      "현재완료 have done",
      "과거 단순 did"
    ],
    "rows": [
      [
        "시간",
        "끝나지 않은 기간·불특정: today, this week, ever, yet, so far",
        "끝난 시점: yesterday, last year, in 2019, ago, when …?"
      ],
      [
        "질문",
        "Have you ever …?",
        "When did you …?"
      ],
      [
        "관심",
        "지금과의 연결 (결과·경험)",
        "그때 있었던 일 자체"
      ],
      [
        "예",
        "I've lost my keys. (지금 없음)",
        "I lost my keys yesterday."
      ]
    ],
    "note": "대화는 현재완료로 시작해서 자세한 얘기는 과거로 넘어가는 경우가 많아요",
    "modes": {
      "긍정": [
        "I**'ve been** to Japan. I **went** there in 2022.",
        "She**'s just left**.",
        "We **met** ten years ago."
      ],
      "부정": [
        "I **haven't seen** him today.",
        "I **didn't see** him yesterday.",
        "He **hasn't finished** yet."
      ],
      "의문": [
        "**Have** you **ever eaten** sannakji?",
        "When **did** you **eat** it?",
        "**Has** the parcel **arrived**?"
      ]
    }
  },
  "points": [
    {
      "h": "경험 → 자세한 이야기",
      "body": "Have you ever …? 로 묻고, 답에서 구체적인 때가 나오면 과거로 바꿔요.",
      "ex": [
        [
          "\"**Have** you ever **been** to Jeju?\" \"Yes, I **went** there last summer.\"",
          "\"제주 가 봤어?\" \"응, 작년 여름에 갔어.\""
        ],
        [
          "\"**Did** you **like** it?\" \"I **loved** it.\"",
          "\"좋았어?\" \"정말 좋았어.\""
        ]
      ],
      "vs": [
        [
          "I've seen her yesterday.",
          "I saw her yesterday."
        ]
      ]
    },
    {
      "h": "지금과 연결된 결과",
      "body": "과거 일이라도 지금 결과가 남아 있으면 현재완료가 자연스러워요.",
      "ex": [
        [
          "I**'ve broken** my glasses. I can't see a thing!",
          "안경이 깨졌어. 아무것도 안 보여!"
        ],
        [
          "I **broke** my glasses last week, but I've got new ones now.",
          "지난주에 안경을 깨뜨렸는데 지금은 새 거 있어."
        ]
      ]
    }
  ],
  "traps": [
    "When have you …? (✗) → When did you …?",
    "today / this morning: 아직 그 시간 안이면 현재완료, 지났으면 과거"
  ],
  "next": [
    13,
    14,
    7,
    8
  ],
  "exercises": [
    {
      "id": "R6.1",
      "instr": "Jun이 친구에게 메시지를 보내요. 현재완료 또는 과거 단순으로 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Guess what! I ___ (just / get) a new job!",
          "a": [
            "'ve just got / have just got / 've just gotten / have just gotten / just got"
          ]
        },
        {
          "n": 2,
          "q": "I ___ (have) the interview last Tuesday.",
          "a": [
            "had"
          ]
        },
        {
          "n": 3,
          "q": "They ___ (call) me this morning to say yes.",
          "a": [
            "called / 've called / have called"
          ]
        },
        {
          "n": 4,
          "q": "I ___ (never / work) in a big company before, so I'm a bit nervous.",
          "a": [
            "'ve never worked / have never worked"
          ]
        },
        {
          "n": 5,
          "q": "___ you ___ (finish) your thesis yet?",
          "a": [
            "Have",
            "finished"
          ]
        },
        {
          "n": 6,
          "q": "When ___ you ___ (start) it? Two years ago?",
          "a": [
            "did",
            "start"
          ]
        },
        {
          "n": 7,
          "q": "Let's celebrate! I ___ (not / see) you since your birthday.",
          "a": [
            "haven't seen / have not seen"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I ___ Mina yesterday.",
      "o": [
        "have seen",
        "saw",
        "have saw"
      ],
      "a": 1,
      "why": "yesterday는 과거 단순이에요."
    },
    {
      "t": "mc",
      "q": "___ you ever tried skydiving?",
      "o": [
        "Did",
        "Have",
        "Were"
      ],
      "a": 1,
      "why": "경험 질문은 Have you ever예요."
    },
    {
      "t": "mc",
      "q": "When ___ to Korea?",
      "o": [
        "have you come",
        "did you come",
        "you came"
      ],
      "a": 1,
      "why": "when 질문은 과거 단순이에요."
    },
    {
      "t": "order",
      "ko": "제주 가 봤어?",
      "w": [
        "Have",
        "you",
        "ever",
        "been",
        "to",
        "Jeju?"
      ]
    },
    {
      "t": "order",
      "ko": "작년 여름에 갔어.",
      "w": [
        "I",
        "went",
        "there",
        "last",
        "summer."
      ]
    },
    {
      "t": "spot",
      "s": "I have finished the report two hours ago.",
      "bad": [
        1,
        2
      ],
      "fix": "I finished the report two hours ago.",
      "why": "ago는 과거 단순이에요."
    },
    {
      "t": "spot",
      "s": "When have you moved to Seoul?",
      "bad": [
        1,
        3
      ],
      "fix": "When did you move to Seoul?",
      "why": "when 질문은 과거 단순이에요."
    },
    {
      "t": "write",
      "ko": "안경이 깨졌어. 아무것도 안 보여!",
      "a": [
        "I've broken my glasses. I can't see anything / I have broken my glasses. I can't see anything / I've broken my glasses. I can't see a thing"
      ]
    },
    {
      "t": "write",
      "ko": "오늘 그를 못 봤어.",
      "a": [
        "I haven't seen him today / I have not seen him today"
      ]
    }
  ]
};
