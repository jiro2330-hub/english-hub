window.UNITS = window.UNITS || {};
window.UNITS[1077] = {
  "num": 1077,
  "hook": "긍정문은 some, 부정문·질문은 any. 단, 권유·부탁 질문은 some",
  "timeline": {
    "title": "some / any",
    "rows": [
      {
        "label": "긍정",
        "boxes": [
          "I have",
          "some",
          "money."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "부정",
        "boxes": [
          "I don't have",
          "any",
          "money."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "질문",
        "boxes": [
          "Do you have",
          "any",
          "money?"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "권유",
        "boxes": [
          "Would you like",
          "some",
          "cake?"
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "",
      "some",
      "any"
    ],
    "rows": [
      [
        "문장",
        "긍정문",
        "부정문, 일반 질문"
      ],
      [
        "질문 예외",
        "Would you like some …? / Can I have some …?",
        ""
      ],
      [
        "혼자 쓰기",
        "I'm making coffee. Do you want some?",
        "\"Any milk?\" \"No, there isn't any.\""
      ],
      [
        "뒤에 오는 명사",
        "복수 / 셀 수 없는",
        "복수 / 셀 수 없는"
      ]
    ],
    "note": "권유는 '예'를 기대하니까 some",
    "modes": {
      "긍정": [
        "There are **some** eggs.",
        "I bought **some** bread.",
        "**Some** people are rude."
      ],
      "부정": [
        "There aren't **any** eggs.",
        "I didn't buy **any** bread.",
        "We don't have **any** plans."
      ],
      "의문": [
        "Are there **any** eggs?",
        "Can I have **some** water? (부탁)",
        "Would you like **some** more?"
      ]
    }
  },
  "points": [
    {
      "h": "파티 준비",
      "body": "있는 것과 없는 것을 확인하는 대화예요.",
      "ex": [
        [
          "We have **some** chips, but we don't have **any** drinks.",
          "과자는 좀 있는데 음료가 없어."
        ],
        [
          "Do we need **any** ice?",
          "얼음 필요해?"
        ],
        [
          "Would you like **some** help?",
          "좀 도와줄까?"
        ]
      ],
      "vs": [
        [
          "I don't have some money.",
          "I don't have any money."
        ]
      ]
    },
    {
      "h": "권유·부탁 질문엔 some",
      "body": "질문이라도 무언가를 권하거나 부탁할 땐 some을 써요.",
      "ex": [
        [
          "Would you like **some** coffee?",
          "커피 좀 드실래요?"
        ],
        [
          "Can I have **some** water?",
          "물 좀 주실래요?"
        ]
      ],
      "vs": [
        [
          "Would you like any cake? (권유할 때)",
          "Would you like some cake?"
        ]
      ]
    },
    {
      "h": "if 문장엔 any",
      "body": "if 조건문에서는 보통 any를 써요.",
      "ex": [
        [
          "**If** you have **any** questions, call me.",
          "궁금한 거 있으면 전화해."
        ],
        [
          "Let me know **if** you need **any** help.",
          "도움 필요하면 말해."
        ]
      ],
      "vs": [
        [
          "If you need some help, ask me. (OK) / 기본형",
          "If you need any help, ask me."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 78: no / none",
    "Unit 80: somebody / anything"
  ],
  "next": [
    1078,
    1080,
    1069
  ],
  "exercises": [
    {
      "id": "B77.1",
      "instr": "Jun과 룸메이트가 파티를 준비해요. some / any를 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "We have ___ chips, but we don't have ___ salsa.",
          "a": [
            "some",
            "any"
          ]
        },
        {
          "n": 2,
          "q": "Are there ___ clean glasses?",
          "a": [
            "any"
          ]
        },
        {
          "n": 3,
          "q": "I bought ___ soda and ___ ice this morning.",
          "a": [
            "some",
            "some"
          ]
        },
        {
          "n": 4,
          "q": "We don't need ___ more chairs.",
          "a": [
            "any"
          ]
        },
        {
          "n": 5,
          "q": "Would you like ___ pizza before the guests come?",
          "a": [
            "some"
          ]
        }
      ]
    },
    {
      "id": "B77.2",
      "instr": "some 또는 any를 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "Do you have ___ brothers or sisters?",
          "a": [
            "any"
          ]
        },
        {
          "n": 2,
          "q": "Could I have ___ more rice, please?",
          "a": [
            "some"
          ]
        },
        {
          "n": 3,
          "q": "I didn't buy ___ bread.",
          "a": [
            "any"
          ]
        },
        {
          "n": 4,
          "q": "There are ___ cookies on the table. Help yourself!",
          "a": [
            "some"
          ]
        },
        {
          "n": 5,
          "q": "If you see ___ problems, tell me.",
          "a": [
            "any"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I didn't buy ___ milk.",
      "o": [
        "some",
        "any",
        "a"
      ],
      "a": 1,
      "why": "부정문은 any예요."
    },
    {
      "t": "mc",
      "q": "Can I have ___ water, please?",
      "o": [
        "some",
        "any",
        "a"
      ],
      "a": 0,
      "why": "부탁은 some이에요."
    },
    {
      "t": "mc",
      "q": "Do you have ___ questions?",
      "o": [
        "some",
        "any",
        "an"
      ],
      "a": 1,
      "why": "일반 질문은 any예요."
    },
    {
      "t": "order",
      "ko": "좀 도와줄까?",
      "w": [
        "Would",
        "you",
        "like",
        "some",
        "help?"
      ]
    },
    {
      "t": "order",
      "ko": "우리 계획 없어.",
      "w": [
        "We",
        "don't",
        "have",
        "any",
        "plans."
      ]
    },
    {
      "t": "spot",
      "s": "There aren't some eggs in the fridge.",
      "bad": [
        2
      ],
      "fix": "There aren't any eggs in the fridge.",
      "why": "부정문은 any예요."
    },
    {
      "t": "spot",
      "s": "I don't have some money today.",
      "bad": [
        3
      ],
      "fix": "I don't have any money today.",
      "why": "부정문에서는 any예요."
    },
    {
      "t": "write",
      "ko": "질문 있어요?",
      "a": [
        "Do you have any questions / Are there any questions / Any questions"
      ]
    },
    {
      "t": "write",
      "ko": "빵 좀 샀어.",
      "a": [
        "I bought some bread / I got some bread"
      ]
    }
  ]
};
