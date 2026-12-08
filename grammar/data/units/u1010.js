window.UNITS = window.UNITS || {};
window.UNITS[1010] = {
  "num": 1010,
  "hook": "am/is의 과거는 was, are의 과거는 were. 한 걸음 뒤로 물러난 be동사예요",
  "timeline": {
    "title": "be동사 현재 → 과거",
    "rows": [
      {
        "label": "I / he / she / it",
        "boxes": [
          "am / is",
          "→",
          "was"
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "you / we / they",
        "boxes": [
          "are",
          "→",
          "were"
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "부정",
        "boxes": [
          "wasn't",
          "weren't"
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
      "긍정",
      "부정",
      "질문"
    ],
    "rows": [
      [
        "I / he / she / it",
        "was",
        "wasn't (was not)",
        "Was he …?"
      ],
      [
        "you / we / they",
        "were",
        "weren't (were not)",
        "Were you …?"
      ],
      [
        "짧은 대답",
        "Yes, I was.",
        "No, they weren't.",
        ""
      ]
    ],
    "note": "yesterday, last night, two years ago와 함께 써요",
    "modes": {
      "긍정": [
        "I **was** tired last night.",
        "The movie **was** great.",
        "We **were** at home."
      ],
      "부정": [
        "I **wasn't** hungry.",
        "The tickets **weren't** expensive.",
        "It **wasn't** my fault."
      ],
      "의문": [
        "**Were** you sick yesterday?",
        "Where **was** your phone?",
        "How **was** your trip?"
      ]
    }
  },
  "points": [
    {
      "h": "주말 어땠어?",
      "body": "지난 일을 묻고 답할 때 가장 먼저 쓰는 과거형이에요.",
      "ex": [
        [
          "\"How **was** your weekend?\" \"It **was** great!\"",
          "\"주말 어땠어?\" \"최고였어!\""
        ],
        [
          "\"Where **were** you last night?\" \"I **was** at Jun's place.\"",
          "\"어젯밤 어디 있었어?\" \"준 집에.\""
        ]
      ],
      "vs": [
        [
          "We was at the beach.",
          "We were at the beach."
        ]
      ]
    },
    {
      "h": "was / were 의문문",
      "body": "과거 be동사 질문도 was / were를 앞으로 보내요.",
      "ex": [
        [
          "**Were** you at home last night?",
          "어젯밤에 집에 있었어?"
        ],
        [
          "How **was** your trip?",
          "여행 어땠어?"
        ]
      ],
      "vs": [
        [
          "You were busy yesterday?",
          "Were you busy yesterday?"
        ]
      ]
    },
    {
      "h": "wasn't / weren't",
      "body": "부정은 wasn't / weren't예요. 짧은 대답은 No, I wasn't.예요.",
      "ex": [
        [
          "The movie **wasn't** very good.",
          "영화 별로였어."
        ],
        [
          "\"Were they late?\" \"**No, they weren't**.\"",
          "\"그들 늦었어?\" \"아니.\""
        ]
      ],
      "vs": [
        [
          "I weren't there.",
          "I wasn't there."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 11: 일반동사 과거",
    "Unit 39: there was / were"
  ],
  "next": [
    1011,
    1039
  ],
  "exercises": [
    {
      "id": "B10.1",
      "instr": "월요일 아침, Jake와 Mina의 대화예요. was / were / wasn't / weren't를 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "JAKE: How ___ your weekend?",
          "a": [
            "was"
          ]
        },
        {
          "n": 2,
          "q": "MINA: It ___ OK. I ___ sick on Saturday.",
          "a": [
            "was",
            "was"
          ]
        },
        {
          "n": 3,
          "q": "JAKE: Oh no! ___ you at home all weekend?",
          "a": [
            "Were"
          ]
        },
        {
          "n": 4,
          "q": "MINA: Yes. But Jun and Sora ___ there, so I ___ alone.",
          "a": [
            "were",
            "wasn't / was not"
          ]
        },
        {
          "n": 5,
          "q": "JAKE: That's good. My weekend ___ fun. It rained all day.",
          "a": [
            "wasn't / was not"
          ]
        },
        {
          "n": 6,
          "q": "MINA: The weather ___ terrible! The streets ___ all wet.",
          "a": [
            "was",
            "were"
          ]
        }
      ]
    },
    {
      "id": "B10.2",
      "instr": "was / were / wasn't / weren't 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "Where ___ you last weekend?",
          "a": [
            "were"
          ]
        },
        {
          "n": 2,
          "q": "The restaurant ___ crowded, so we got a table quickly.",
          "a": [
            "wasn't / was not"
          ]
        },
        {
          "n": 3,
          "q": "My parents ___ in Florida last month.",
          "a": [
            "were"
          ]
        },
        {
          "n": 4,
          "q": "\"Was it cold?\" \"Yes, it ___ .\"",
          "a": [
            "was"
          ]
        },
        {
          "n": 5,
          "q": "We ___ at the party. We stayed home.",
          "a": [
            "weren't / were not"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "They ___ late for class.",
      "o": [
        "was",
        "were",
        "are"
      ],
      "a": 1,
      "why": "they의 과거는 were예요."
    },
    {
      "t": "mc",
      "q": "___ the test difficult?",
      "o": [
        "Was",
        "Were",
        "Did"
      ],
      "a": 0,
      "why": "the test = it → Was예요."
    },
    {
      "t": "mc",
      "q": "I ___ at work yesterday. I was at home.",
      "o": [
        "wasn't",
        "weren't",
        "didn't"
      ],
      "a": 0,
      "why": "I의 부정은 wasn't예요."
    },
    {
      "t": "order",
      "ko": "주말 어땠어?",
      "w": [
        "How",
        "was",
        "your",
        "weekend?"
      ]
    },
    {
      "t": "order",
      "ko": "어젯밤 어디 있었어?",
      "w": [
        "Where",
        "were",
        "you",
        "last",
        "night?"
      ]
    },
    {
      "t": "spot",
      "s": "We was at the beach yesterday.",
      "bad": [
        1
      ],
      "fix": "We were at the beach yesterday.",
      "why": "we는 were예요."
    },
    {
      "t": "spot",
      "s": "The tickets was really expensive.",
      "bad": [
        2
      ],
      "fix": "The tickets were really expensive.",
      "why": "복수 주어는 were예요."
    },
    {
      "t": "write",
      "ko": "나 어젯밤에 피곤했어.",
      "a": [
        "I was tired last night"
      ]
    },
    {
      "t": "write",
      "ko": "그건 내 잘못이 아니었어.",
      "a": [
        "It wasn't my fault / It was not my fault"
      ]
    }
  ]
};
