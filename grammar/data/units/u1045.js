window.UNITS = window.UNITS || {};
window.UNITS[1045] = {
  "num": 1045,
  "hook": "질문은 조동사를 주어 앞으로. 조동사가 없으면 Do / Does / Did를 앞에",
  "timeline": {
    "title": "뒤집어서 질문",
    "rows": [
      {
        "label": "be",
        "boxes": [
          "You are tired.",
          "→",
          "Are you tired?"
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "조동사",
        "boxes": [
          "She can drive.",
          "→",
          "Can she drive?"
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "일반동사",
        "boxes": [
          "They work.",
          "→",
          "Do they work?"
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "의문사",
        "boxes": [
          "Where",
          "do",
          "they work?"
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
      "평서문",
      "질문"
    ],
    "rows": [
      [
        "It is ready.",
        "Is it ready?"
      ],
      [
        "You have finished.",
        "Have you finished?"
      ],
      [
        "He will come.",
        "Will he come?"
      ],
      [
        "She likes it.",
        "Does she like it?"
      ],
      [
        "They left.",
        "Did they leave?"
      ],
      [
        "부정 질문",
        "Don't you know? (몰라? 놀람)"
      ]
    ],
    "note": "Why don't you …? = ~하는 게 어때? (제안)",
    "modes": {
      "긍정": [
        "You're ready.",
        "She's been here before.",
        "They know each other."
      ],
      "부정": [
        "You aren't ready.",
        "She hasn't been here.",
        "They don't know each other."
      ],
      "의문": [
        "**Are** you ready?",
        "**Has** she been here before?",
        "**Do** they know each other?"
      ]
    }
  },
  "points": [
    {
      "h": "인터뷰",
      "body": "면접이나 인터뷰는 질문의 연속이에요.",
      "ex": [
        [
          "**Have** you **worked** in a restaurant before?",
          "식당에서 일해 본 적 있어요?"
        ],
        [
          "**Can** you **work** weekends?",
          "주말에 일할 수 있어요?"
        ],
        [
          "When **can** you **start**?",
          "언제부터 일할 수 있어요?"
        ]
      ],
      "vs": [
        [
          "You can start Monday?",
          "Can you start Monday? (억양으로 묻는 건 놀람·확인)"
        ]
      ]
    },
    {
      "h": "질문 만들기: 도우미를 주어 앞으로",
      "body": "be / can / have / will은 주어 앞으로, 일반동사는 do / does / did를 주어 앞에 둬요.",
      "ex": [
        [
          "**Can** you help me? / **Is** she here?",
          "도와줄 수 있어? / 그녀 여기 있어?"
        ],
        [
          "**Do** they live here? / **Did** you see it?",
          "그들 여기 살아? / 봤어?"
        ]
      ],
      "vs": [
        [
          "You can help me?",
          "Can you help me?"
        ]
      ]
    },
    {
      "h": "의문사 + 도우미 + 주어",
      "body": "의문사는 맨 앞, 그다음 질문 순서예요.",
      "ex": [
        [
          "**What are you** doing?",
          "뭐 해?"
        ],
        [
          "**When did she** leave?",
          "그녀 언제 떠났어?"
        ]
      ],
      "vs": [
        [
          "What you are doing?",
          "What are you doing?"
        ]
      ]
    }
  ],
  "traps": [
    "Unit 46: Who saw you?",
    "Unit 47~49"
  ],
  "next": [
    1046,
    1047,
    1044
  ],
  "exercises": [
    {
      "id": "B45.1",
      "instr": "카페 매니저가 Mina를 면접해요. 괄호의 말로 질문을 만드세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "(you / be / a student?) → ___",
          "a": [
            "Are you a student"
          ]
        },
        {
          "n": 2,
          "q": "(you / work / in a café before?) → Have ___",
          "a": [
            "you worked in a café before"
          ]
        },
        {
          "n": 3,
          "q": "(you / speak / Spanish?) → ___",
          "a": [
            "Do you speak Spanish"
          ]
        },
        {
          "n": 4,
          "q": "(you / can / work / on Sundays?) → ___",
          "a": [
            "Can you work on Sundays"
          ]
        },
        {
          "n": 5,
          "q": "(why / you / leave / your last job?) → ___",
          "a": [
            "Why did you leave your last job"
          ]
        },
        {
          "n": 6,
          "q": "(when / you / can / start?) → ___",
          "a": [
            "When can you start"
          ]
        }
      ]
    },
    {
      "id": "B45.2",
      "instr": "괄호의 말로 질문을 완성하세요.",
      "items": [
        {
          "n": 1,
          "q": "(you / can / drive) → ___ ?",
          "a": [
            "Can you drive"
          ]
        },
        {
          "n": 2,
          "q": "(where / she / work) → ___ ?",
          "a": [
            "Where does she work"
          ]
        },
        {
          "n": 3,
          "q": "(what time / you / get up / yesterday) → ___ ?",
          "a": [
            "What time did you get up yesterday"
          ]
        },
        {
          "n": 4,
          "q": "(have / you / be / to Canada) → ___ ?",
          "a": [
            "Have you been to Canada"
          ]
        },
        {
          "n": 5,
          "q": "(why / they / be / late) → ___ ?",
          "a": [
            "Why are they late / Why were they late"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "___ she like her new job?",
      "o": [
        "Is",
        "Does",
        "Has"
      ],
      "a": 1,
      "why": "like는 일반동사라 Does예요."
    },
    {
      "t": "mc",
      "q": "___ they arrived yet?",
      "o": [
        "Did",
        "Have",
        "Are"
      ],
      "a": 1,
      "why": "arrived(p.p.) + yet → Have예요."
    },
    {
      "t": "mc",
      "q": "Where ___ you go last weekend?",
      "o": [
        "do",
        "did",
        "were"
      ],
      "a": 1,
      "why": "과거 일반동사는 did예요."
    },
    {
      "t": "order",
      "ko": "언제부터 일할 수 있어요?",
      "w": [
        "When",
        "can",
        "you",
        "start?"
      ]
    },
    {
      "t": "order",
      "ko": "식당에서 일해 본 적 있어요?",
      "w": [
        "Have",
        "you",
        "worked",
        "in",
        "a",
        "restaurant",
        "before?"
      ]
    },
    {
      "t": "spot",
      "s": "Where you did go last night?",
      "bad": [
        1,
        2
      ],
      "fix": "Where did you go last night?",
      "why": "의문사 + did + 주어 순서예요."
    },
    {
      "t": "spot",
      "s": "What time the movie starts?",
      "bad": [
        2,
        3,
        4
      ],
      "fix": "What time does the movie start?",
      "why": "일반동사 질문은 does + 주어 + 원형이에요."
    },
    {
      "t": "write",
      "ko": "그들은 서로 알아?",
      "a": [
        "Do they know each other"
      ]
    },
    {
      "t": "write",
      "ko": "준비됐어?",
      "a": [
        "Are you ready"
      ]
    }
  ]
};
