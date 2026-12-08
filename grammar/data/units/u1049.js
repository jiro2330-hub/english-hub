window.UNITS = window.UNITS || {};
window.UNITS[1049] = {
  "num": 1049,
  "hook": "It takes + 시간 + to … = ~하는 데 시간이 걸린다. How long does it take?",
  "timeline": {
    "title": "걸리는 시간",
    "rows": [
      {
        "label": "기본",
        "boxes": [
          "It takes",
          "20 minutes",
          "to get there."
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "사람 넣기",
        "boxes": [
          "It took",
          "me",
          "two hours",
          "to finish."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "질문",
        "boxes": [
          "How long",
          "does it take",
          "to …?"
        ],
        "hi": [
          0,
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "",
      "모양",
      "예"
    ],
    "rows": [
      [
        "현재",
        "It takes + 시간 + to …",
        "It takes an hour to drive to Boston."
      ],
      [
        "과거",
        "It took + 시간",
        "It took three days."
      ],
      [
        "사람",
        "It takes + 사람 + 시간 + to …",
        "It took me a week to read it."
      ],
      [
        "질문",
        "How long does / did it take (you) to …?",
        "How long did it take you to get here?"
      ]
    ],
    "note": "대답은 짧게: About 30 minutes. / Not long.",
    "modes": {
      "긍정": [
        "It **takes** 10 minutes to walk to school.",
        "It **took** me ages to find it.",
        "It'll **take** a few days."
      ],
      "부정": [
        "It **doesn't take** long.",
        "It **didn't take** me long.",
        "It **won't take** much time."
      ],
      "의문": [
        "How long **does** it **take** to get there?",
        "How long **did** it **take** you?",
        "**Does** it **take** long?"
      ]
    }
  },
  "points": [
    {
      "h": "통근 시간",
      "body": "출근 시간, 비행 시간 물을 때 써요.",
      "ex": [
        [
          "\"How long **does it take** you to get to work?\" \"About 40 minutes by subway.\"",
          "\"출근하는 데 얼마나 걸려?\" \"지하철로 40분 정도.\""
        ],
        [
          "It **takes** about 14 hours to fly from Seoul to New York.",
          "서울에서 뉴욕까지 비행기로 14시간쯤 걸려."
        ]
      ],
      "vs": [
        [
          "How long does it take you get here?",
          "How long does it take you to get here?"
        ]
      ]
    },
    {
      "h": "How long does it take (to …)?",
      "body": "걸리는 시간은 it을 주어로 take를 써요.",
      "ex": [
        [
          "**How long does it take to** get to the airport?",
          "공항까지 얼마나 걸려?"
        ],
        [
          "**It takes** about 30 minutes.",
          "30분쯤 걸려."
        ]
      ],
      "vs": [
        [
          "How long does it need to get there?",
          "How long does it take to get there?"
        ]
      ]
    },
    {
      "h": "It took me + 시간 + to …",
      "body": "누가 걸렸는지 말하려면 take 뒤에 사람을 넣어요.",
      "ex": [
        [
          "**It took me** three hours **to** finish.",
          "끝내는 데 세 시간 걸렸어."
        ],
        [
          "**It takes her** an hour **to** get ready.",
          "그녀는 준비하는 데 한 시간 걸려."
        ]
      ],
      "vs": [
        [
          "I took three hours to finish it. (회화 가능, 표준은)",
          "It took me three hours to finish it."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 40: it",
    "Unit 48: How long"
  ],
  "next": [
    1048,
    1040
  ],
  "exercises": [
    {
      "id": "B49.1",
      "instr": "Mina가 미국 생활을 이야기해요. take를 알맞은 형태로 쓰세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "It ___ me 15 minutes to walk to work every day.",
          "a": [
            "takes"
          ]
        },
        {
          "n": 2,
          "q": "Yesterday it ___ me an hour because of the snow.",
          "a": [
            "took"
          ]
        },
        {
          "n": 3,
          "q": "How long ___ it ___ to fly from LA to Seoul?",
          "a": [
            "does",
            "take"
          ]
        },
        {
          "n": 4,
          "q": "It ___ me three months to find an apartment last year.",
          "a": [
            "took"
          ]
        },
        {
          "n": 5,
          "q": "Learning to drive here ___ (not) long. It's easy.",
          "a": [
            "doesn't take / does not take / didn't take"
          ]
        }
      ]
    },
    {
      "id": "B49.2",
      "instr": "take를 알맞은 형태로 써서 완성하세요.",
      "items": [
        {
          "n": 1,
          "q": "How long ___ it ___ to fly to New York?",
          "a": [
            "does",
            "take"
          ]
        },
        {
          "n": 2,
          "q": "It ___ me two hours to clean the house yesterday.",
          "a": [
            "took"
          ]
        },
        {
          "n": 3,
          "q": "It usually ___ 20 minutes to walk to school.",
          "a": [
            "takes"
          ]
        },
        {
          "n": 4,
          "q": "How long did it ___ you to find a job?",
          "a": [
            "take"
          ]
        },
        {
          "n": 5,
          "q": "It will ___ about a week to fix your car.",
          "a": [
            "take"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "It ___ two hours to get there yesterday.",
      "o": [
        "takes",
        "took",
        "taken"
      ],
      "a": 1,
      "why": "yesterday → took예요."
    },
    {
      "t": "mc",
      "q": "How long does it take ___ to work?",
      "o": [
        "you get",
        "you to get",
        "to you get"
      ],
      "a": 1,
      "why": "take + 사람 + to + 원형이에요."
    },
    {
      "t": "mc",
      "q": "\"Will it take long?\" \"No, it ___ .\"",
      "o": [
        "won't",
        "doesn't",
        "isn't"
      ],
      "a": 0,
      "why": "Will로 물었으니 won't예요."
    },
    {
      "t": "order",
      "ko": "출근하는 데 얼마나 걸려?",
      "w": [
        "How",
        "long",
        "does",
        "it",
        "take",
        "you",
        "to",
        "get",
        "to",
        "work?"
      ]
    },
    {
      "t": "order",
      "ko": "오래 안 걸려.",
      "w": [
        "It",
        "doesn't",
        "take",
        "long."
      ]
    },
    {
      "t": "spot",
      "s": "It took me two hours finish it.",
      "bad": [
        5
      ],
      "fix": "It took me two hours to finish it.",
      "why": "시간 뒤에 to가 필요해요."
    },
    {
      "t": "spot",
      "s": "How long it takes to get downtown?",
      "bad": [
        2,
        3
      ],
      "fix": "How long does it take to get downtown?",
      "why": "질문은 does + it + take 순서예요."
    },
    {
      "t": "write",
      "ko": "그걸 찾는 데 한참 걸렸어.",
      "a": [
        "It took me a long time to find it / It took me ages to find it / It took a long time to find it"
      ]
    },
    {
      "t": "write",
      "ko": "거기 가는 데 얼마나 걸려?",
      "a": [
        "How long does it take to get there / How long does it take you to get there / How long does it take to go there"
      ]
    }
  ]
};
