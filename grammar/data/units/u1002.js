window.UNITS = window.UNITS || {};
window.UNITS[1002] = {
  "num": 1002,
  "hook": "be동사 질문은 순서만 뒤집으면 끝. 의문사(what, where …)는 맨 앞에",
  "timeline": {
    "title": "평서문 → 의문문",
    "rows": [
      {
        "label": "평서문",
        "boxes": [
          "You",
          "are",
          "cold."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "의문문",
        "boxes": [
          "Are",
          "you",
          "cold?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "의문사",
        "boxes": [
          "Where",
          "are",
          "you",
          "from?"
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
      "짧은 대답 (예)",
      "짧은 대답 (아니오)"
    ],
    "rows": [
      [
        "Am I late?",
        "Yes, you are.",
        "No, you're not. / No, you aren't."
      ],
      [
        "Is she home?",
        "Yes, she is.",
        "No, she's not. / No, she isn't."
      ],
      [
        "Are they ready?",
        "Yes, they are.",
        "No, they're not. / No, they aren't."
      ]
    ],
    "note": "Yes로 대답할 때는 줄이지 않아요: Yes, I'm. (✗) → Yes, I am.",
    "modes": {
      "긍정": [
        "You'**re** right.",
        "She'**s** at home.",
        "It'**s** far."
      ],
      "부정": [
        "You'**re not** right.",
        "She **isn't** at home.",
        "It **isn't** far."
      ],
      "의문": [
        "**Are** you right?",
        "Where **is** she?",
        "How far **is** it?"
      ]
    }
  },
  "points": [
    {
      "h": "자주 쓰는 질문",
      "body": "처음 만난 사람에게 묻는 질문은 거의 be동사예요.",
      "ex": [
        [
          "\"Where **are** you from?\" \"I'm from Korea.\"",
          "\"어디 출신이야?\" \"한국이야.\""
        ],
        [
          "\"How old **is** your son?\" \"He's six.\"",
          "\"아들이 몇 살이에요?\" \"여섯 살이요.\""
        ],
        [
          "\"What **are** you afraid of?\" \"Spiders!\"",
          "\"뭐가 무서워?\" \"거미!\""
        ]
      ],
      "vs": [
        [
          "Where you are from?",
          "Where are you from?"
        ]
      ]
    },
    {
      "h": "의문문: be를 앞으로",
      "body": "be동사 의문문은 주어와 be의 자리를 바꿔요. 의문사(what, where)는 맨 앞이에요.",
      "ex": [
        [
          "**Are you** OK?",
          "괜찮아?"
        ],
        [
          "**Where is** the bathroom?",
          "화장실 어디예요?"
        ]
      ],
      "vs": [
        [
          "You are from Texas?",
          "Are you from Texas? (말투로 묻는 건 회화에서 가능)"
        ]
      ]
    },
    {
      "h": "짧은 대답",
      "body": "Yes / No 뒤에는 짧게 답해요. 긍정 짧은 대답은 줄이지 않아요 (Yes, I'm ✗).",
      "ex": [
        [
          "\"Are you tired?\" \"**Yes, I am**.\"",
          "\"피곤해?\" \"응.\""
        ],
        [
          "\"Is it far?\" \"**No, it isn't**.\"",
          "\"멀어?\" \"아니.\""
        ]
      ],
      "vs": [
        [
          "\"Are you ready?\" \"Yes, I'm.\"",
          "\"Are you ready?\" \"Yes, I am.\""
        ]
      ]
    }
  ],
  "traps": [
    "What color is …? / How much is …?",
    "Unit 1"
  ],
  "next": [
    1001,
    1004
  ],
  "exercises": [
    {
      "id": "B2.1",
      "instr": "Jun이 새로 온 Jake에게 질문해요. 괄호의 말로 질문을 완성하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "___ from? (where / you) — I'm from Chicago.",
          "a": [
            "Where are you"
          ]
        },
        {
          "n": 2,
          "q": "___ ? (how old / you) — I'm 28.",
          "a": [
            "How old are you"
          ]
        },
        {
          "n": 3,
          "q": "___ a student? (you) — No, I'm a cook.",
          "a": [
            "Are you"
          ]
        },
        {
          "n": 4,
          "q": "___ ? (what / your favorite food) — Kimchi stew!",
          "a": [
            "What is your favorite food / What's your favorite food"
          ]
        },
        {
          "n": 5,
          "q": "___ married? (your sister) — Yes, she is.",
          "a": [
            "Is your sister"
          ]
        }
      ]
    },
    {
      "id": "B2.2",
      "instr": "짧게 대답하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Are you hungry? — Yes, ___ .",
          "a": [
            "I am"
          ]
        },
        {
          "n": 2,
          "q": "Is it cold outside? — No, ___ .",
          "a": [
            "it isn't / it's not / it is not"
          ]
        },
        {
          "n": 3,
          "q": "Are your parents at home? — Yes, ___ .",
          "a": [
            "they are"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "___ your brother at work?",
      "o": [
        "Are",
        "Is",
        "Am"
      ],
      "a": 1,
      "why": "your brother = he → Is예요."
    },
    {
      "t": "mc",
      "q": "\"Are you tired?\" \"Yes, ___ .\"",
      "o": [
        "I'm",
        "I am",
        "I"
      ],
      "a": 1,
      "why": "Yes 대답은 줄이지 않아요."
    },
    {
      "t": "mc",
      "q": "How much ___ these shoes?",
      "o": [
        "is",
        "are",
        "am"
      ],
      "a": 1,
      "why": "these shoes는 복수라 are예요."
    },
    {
      "t": "order",
      "ko": "어디 출신이야?",
      "w": [
        "Where",
        "are",
        "you",
        "from?"
      ]
    },
    {
      "t": "order",
      "ko": "뭐가 무서워?",
      "w": [
        "What",
        "are",
        "you",
        "afraid",
        "of?"
      ]
    },
    {
      "t": "spot",
      "s": "Where your keys are?",
      "bad": [
        1,
        3
      ],
      "fix": "Where are your keys?",
      "why": "의문사 + be동사 + 주어 순서예요."
    },
    {
      "t": "spot",
      "s": "\"Are you a student?\" \"Yes, I'm.\"",
      "bad": [
        5
      ],
      "fix": "\"Are you a student?\" \"Yes, I am.\"",
      "why": "긍정 짧은 대답은 줄이지 않아요."
    },
    {
      "t": "write",
      "ko": "너 추워?",
      "a": [
        "Are you cold"
      ]
    },
    {
      "t": "write",
      "ko": "가장 좋아하는 색이 뭐야?",
      "a": [
        "What's your favorite color / What is your favorite color"
      ]
    }
  ]
};
