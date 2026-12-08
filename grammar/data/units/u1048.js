window.UNITS = window.UNITS || {};
window.UNITS[1048] = {
  "num": 1048,
  "hook": "What = 정해지지 않은 것 중에서, Which = 정해진 몇 개 중에서. How + 형용사로 정도를 물어요",
  "timeline": {
    "title": "고를 범위",
    "rows": [
      {
        "label": "What",
        "boxes": [
          "What",
          "color",
          "do you like?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "Which",
        "boxes": [
          "Which",
          "one",
          "do you want, red or blue?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "How + 형용사",
        "boxes": [
          "How",
          "tall / old / far",
          "…?"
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
      "질문",
      "쓰임",
      "예"
    ],
    "rows": [
      [
        "What + 명사",
        "범위가 열려 있음",
        "What kind of music do you like?"
      ],
      [
        "Which + 명사 / Which one",
        "몇 개 중 고르기",
        "Which bus goes downtown?"
      ],
      [
        "How tall / old / big / long",
        "정도·크기",
        "How tall are you?"
      ],
      [
        "How far / often / much / many",
        "거리·빈도·양",
        "How often do you work out?"
      ]
    ],
    "note": "사람을 고를 땐 Which (of them)? / 열린 질문은 Who?",
    "modes": {
      "긍정": [
        "I like jazz.",
        "I'll take the blue one.",
        "I'm 5 feet 6."
      ],
      "부정": [
        "I don't know which one to choose.",
        "I'm not sure how old he is.",
        "I don't care what color it is."
      ],
      "의문": [
        "**What time** is it?",
        "**Which way** is the station?",
        "**How long** is the movie?"
      ]
    }
  },
  "points": [
    {
      "h": "가게에서 고르기",
      "body": "눈앞에 몇 개를 두고 고를 땐 Which예요.",
      "ex": [
        [
          "\"**Which** one do you like better?\" \"The black one.\"",
          "\"어느 게 더 좋아?\" \"검은 거.\""
        ],
        [
          "\"**What** size are you?\" \"Medium.\"",
          "\"사이즈가 뭐예요?\" \"M이요.\""
        ],
        [
          "**How much** is this jacket?",
          "이 재킷 얼마예요?"
        ]
      ],
      "vs": [
        [
          "How tall height are you?",
          "How tall are you?"
        ]
      ]
    },
    {
      "h": "How + 형용사·부사",
      "body": "how 뒤에 형용사·부사를 붙여 정도를 물어요.",
      "ex": [
        [
          "**How old** is your son?",
          "아들 몇 살이야?"
        ],
        [
          "**How often** do you go to the gym?",
          "헬스장 얼마나 자주 가?"
        ]
      ],
      "vs": [
        [
          "How much often do you exercise?",
          "How often do you exercise?"
        ]
      ]
    },
    {
      "h": "How much vs How many",
      "body": "셀 수 없는 것(money, time)은 how much, 셀 수 있는 복수(people, days)는 how many예요.",
      "ex": [
        [
          "**How much** time do we have?",
          "시간 얼마나 있어?"
        ],
        [
          "**How many** kids do you have?",
          "아이가 몇 명이야?"
        ]
      ],
      "vs": [
        [
          "How many money do you need?",
          "How much money do you need?"
        ]
      ]
    }
  ],
  "traps": [
    "미국: 키는 feet / inches, 몸무게는 pounds",
    "Unit 49"
  ],
  "next": [
    1049,
    1047
  ],
  "exercises": [
    {
      "id": "B48.1",
      "instr": "What / Which / How 중 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "___ kind of movies do you like?",
          "a": [
            "What"
          ]
        },
        {
          "n": 2,
          "q": "There are two buses. ___ one goes to the airport?",
          "a": [
            "Which"
          ]
        },
        {
          "n": 3,
          "q": "___ old is your daughter?",
          "a": [
            "How"
          ]
        },
        {
          "n": 4,
          "q": "___ often do you go to the gym?",
          "a": [
            "How"
          ]
        },
        {
          "n": 5,
          "q": "Coffee or tea? ___ do you prefer?",
          "a": [
            "Which"
          ]
        },
        {
          "n": 6,
          "q": "___ time does the store close?",
          "a": [
            "What"
          ]
        }
      ]
    },
    {
      "id": "B48.2",
      "instr": "What / Which / How / How much / How many 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "___ tall is your brother?",
          "a": [
            "How"
          ]
        },
        {
          "n": 2,
          "q": "___ cups of coffee do you drink a day?",
          "a": [
            "How many"
          ]
        },
        {
          "n": 3,
          "q": "___ does this jacket cost?",
          "a": [
            "How much"
          ]
        },
        {
          "n": 4,
          "q": "___ one do you want, the red or the blue?",
          "a": [
            "Which"
          ]
        },
        {
          "n": 5,
          "q": "___ kind of music do you like?",
          "a": [
            "What"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "\"___ way is the station?\" \"Left.\"",
      "o": [
        "What",
        "Which",
        "How"
      ],
      "a": 1,
      "why": "왼쪽/오른쪽 중 고르니 Which예요."
    },
    {
      "t": "mc",
      "q": "___ far is it to the beach?",
      "o": [
        "What",
        "Which",
        "How"
      ],
      "a": 2,
      "why": "거리는 How far예요."
    },
    {
      "t": "mc",
      "q": "___ is your favorite food?",
      "o": [
        "What",
        "Which",
        "How"
      ],
      "a": 0,
      "why": "열린 질문은 What이에요."
    },
    {
      "t": "order",
      "ko": "이 재킷 얼마예요?",
      "w": [
        "How",
        "much",
        "is",
        "this",
        "jacket?"
      ]
    },
    {
      "t": "order",
      "ko": "어느 게 더 좋아?",
      "w": [
        "Which",
        "one",
        "do",
        "you",
        "like",
        "better?"
      ]
    },
    {
      "t": "spot",
      "s": "How much people came?",
      "bad": [
        1
      ],
      "fix": "How many people came?",
      "why": "people은 셀 수 있어서 many예요."
    },
    {
      "t": "spot",
      "s": "How many money did you spend?",
      "bad": [
        1
      ],
      "fix": "How much money did you spend?",
      "why": "money는 셀 수 없어서 how much예요."
    },
    {
      "t": "write",
      "ko": "키가 얼마나 돼?",
      "a": [
        "How tall are you"
      ]
    },
    {
      "t": "write",
      "ko": "어떤 음악 좋아해?",
      "a": [
        "What kind of music do you like / What music do you like"
      ]
    }
  ]
};
