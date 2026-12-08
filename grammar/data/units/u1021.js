window.UNITS = window.UNITS || {};
window.UNITS[1021] = {
  "num": 1021,
  "hook": "열쇠를 잃어버렸다: 지금 없으면 I've lost, 지난주 일이면 I lost. 끝난 시간에는 현재완료를 못 써요",
  "timeline": {
    "title": "끝난 시간 vs 아직 안 끝난 시간",
    "rows": [
      {
        "label": "끝난 시간",
        "boxes": [
          "yesterday",
          "last week",
          "in 2019",
          "when I was a kid"
        ],
        "hi": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "label": "→ 과거",
        "boxes": [
          "I lost",
          "my key last week."
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "지금과 연결",
        "boxes": [
          "I've lost",
          "my key.",
          "(지금 없음)"
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "",
      "현재완료",
      "과거"
    ],
    "rows": [
      [
        "시간 표현",
        "today, this week, this year (아직 안 끝남)",
        "yesterday, last …, … ago"
      ],
      [
        "예",
        "I've had three coffees today.",
        "I had three coffees yesterday."
      ],
      [
        "죽은 사람·끝난 일",
        "✗",
        "Shakespeare wrote many plays."
      ],
      [
        "질문",
        "Have you seen Jun today?",
        "Did you see Jun yesterday?"
      ]
    ],
    "note": "this morning: 아침이 끝났으면 과거, 아직 아침이면 현재완료",
    "modes": {
      "긍정": [
        "I'**ve lost** my key. (지금 없어)",
        "I **lost** my key last week.",
        "She'**s had** a busy day."
      ],
      "부정": [
        "It **hasn't rained** this week.",
        "It **didn't rain** last week.",
        "I **haven't seen** him today."
      ],
      "의문": [
        "**Have** you **found** your key?",
        "Where **did** you **lose** it?",
        "**Did** you **look** in your bag?"
      ]
    }
  },
  "points": [
    {
      "h": "잃어버린 지갑",
      "body": "상황은 현재완료로 알리고, 자세한 이야기는 과거로 해요.",
      "ex": [
        [
          "Oh no, I'**ve lost** my wallet!",
          "어떡해, 지갑을 잃어버렸어!"
        ],
        [
          "I **had** it on the subway. Maybe I **dropped** it there.",
          "지하철에서는 있었어. 거기서 떨어뜨렸나 봐."
        ]
      ],
      "vs": [
        [
          "I've lost my key last week.",
          "I lost my key last week."
        ]
      ]
    },
    {
      "h": "시간 표현이 끝났으면 과거",
      "body": "yesterday, last week, in 2020 같은 끝난 시간과는 현재완료를 쓰지 않아요.",
      "ex": [
        [
          "I **lost** my wallet **yesterday**.",
          "어제 지갑 잃어버렸어."
        ],
        [
          "We **visited** Chicago **in 2022**.",
          "2022년에 시카고에 갔어."
        ]
      ],
      "vs": [
        [
          "I have lost my wallet yesterday.",
          "I lost my wallet yesterday."
        ]
      ]
    },
    {
      "h": "today / this week는 둘 다 OK",
      "body": "아직 끝나지 않은 시간(today, this week)엔 현재완료, 이미 끝난 시간대면 과거도 써요.",
      "ex": [
        [
          "I'**ve drunk** three coffees **today**.",
          "오늘 커피 세 잔 마셨어."
        ],
        [
          "I **drank** a coffee **this morning**. (아침이 지났음)",
          "오늘 아침에 커피 한 잔 마셨어."
        ]
      ],
      "vs": [
        [
          "I have had lunch at noon.",
          "I had lunch at noon."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 19, 20",
    "미국 회화에서는 I lost my key (지금 없음)도 자연스러워요"
  ],
  "next": [
    1019,
    1020
  ],
  "exercises": [
    {
      "id": "B21.1",
      "instr": "현재완료 또는 과거로 완성하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I ___ (lose) my phone last night. I still can't find it.",
          "a": [
            "lost"
          ]
        },
        {
          "n": 2,
          "q": "It ___ (not / rain) this week. The garden is so dry.",
          "a": [
            "hasn't rained / has not rained"
          ]
        },
        {
          "n": 3,
          "q": "It ___ (rain) a lot last week.",
          "a": [
            "rained"
          ]
        },
        {
          "n": 4,
          "q": "I ___ (drink) four cups of coffee today! I can't sleep.",
          "a": [
            "'ve had / have had / 've drunk / have drunk"
          ]
        },
        {
          "n": 5,
          "q": "My grandfather ___ (be) a teacher. He died in 2010.",
          "a": [
            "was"
          ]
        },
        {
          "n": 6,
          "q": "___ (you / see) Jake this morning? It's 10 now.",
          "a": [
            "Have you seen / Did you see"
          ]
        }
      ]
    },
    {
      "id": "B21.2",
      "instr": "현재완료 또는 과거로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "I ___ (see) Jun last night.",
          "a": [
            "saw"
          ]
        },
        {
          "n": 2,
          "q": "She ___ (call) me three times today.",
          "a": [
            "'s called / has called / called"
          ]
        },
        {
          "n": 3,
          "q": "We ___ (live) in Boston in 2019.",
          "a": [
            "lived"
          ]
        },
        {
          "n": 4,
          "q": "They ___ (not / finish) the project yet.",
          "a": [
            "haven't finished / have not finished"
          ]
        },
        {
          "n": 5,
          "q": "I ___ (buy) these shoes last week.",
          "a": [
            "bought"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I ___ my keys last week.",
      "o": [
        "have lost",
        "lost",
        "lose"
      ],
      "a": 1,
      "why": "last week = 끝난 시간 → 과거예요."
    },
    {
      "t": "mc",
      "q": "She ___ three emails today.",
      "o": [
        "has sent",
        "sends",
        "is sent"
      ],
      "a": 0,
      "why": "today는 아직 안 끝난 시간이에요."
    },
    {
      "t": "mc",
      "q": "Picasso ___ many paintings.",
      "o": [
        "has painted",
        "painted",
        "paints"
      ],
      "a": 1,
      "why": "이미 세상을 떠난 사람이라 과거예요."
    },
    {
      "t": "order",
      "ko": "지갑을 잃어버렸어!",
      "w": [
        "I've",
        "lost",
        "my",
        "wallet!"
      ]
    },
    {
      "t": "order",
      "ko": "이번 주엔 비가 안 왔어.",
      "w": [
        "It",
        "hasn't",
        "rained",
        "this",
        "week."
      ]
    },
    {
      "t": "spot",
      "s": "We have gone to Paris in 2019.",
      "bad": [
        1,
        2
      ],
      "fix": "We went to Paris in 2019.",
      "why": "in 2019 = 끝난 시간이라 과거예요."
    },
    {
      "t": "spot",
      "s": "She has graduated from college last year.",
      "bad": [
        1,
        2
      ],
      "fix": "She graduated from college last year.",
      "why": "last year는 끝난 시간이라 과거형이에요."
    },
    {
      "t": "write",
      "ko": "오늘 준 봤어?",
      "a": [
        "Have you seen Jun today / Did you see Jun today"
      ]
    },
    {
      "t": "write",
      "ko": "어제 커피 세 잔 마셨어.",
      "a": [
        "I had three coffees yesterday / I drank three cups of coffee yesterday / I had three cups of coffee yesterday / I drank three coffees yesterday"
      ]
    }
  ]
};
