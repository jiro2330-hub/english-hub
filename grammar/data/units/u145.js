window.UNITS = window.UNITS || {};
window.UNITS[145] = {
  "num": 145,
  "hook": "away는 멀어짐·사라짐, back은 원래 자리로 되돌아옴",
  "timeline": {
    "title": "away ← ● → back",
    "rows": [
      {
        "label": "away",
        "boxes": [
          "go / run / throw / put",
          "away"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "back",
        "boxes": [
          "come / go / give / call",
          "back"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "짝",
        "boxes": [
          "go away",
          "↔",
          "come back"
        ],
        "hi": [
          0,
          2
        ]
      }
    ]
  },
  "form": {
    "head": [
      "구동사",
      "뜻",
      "예"
    ],
    "rows": [
      [
        "go away",
        "가 버리다, 떠나다 (휴가)",
        "Go away! / We're going away for the weekend."
      ],
      [
        "run away / get away",
        "도망치다",
        "The thief got away."
      ],
      [
        "throw away",
        "버리다",
        "Don't throw it away."
      ],
      [
        "put away",
        "치우다, 제자리에 두다",
        "Put your toys away."
      ],
      [
        "give away",
        "거저 주다 / (비밀을) 누설하다",
        "I gave away my old clothes."
      ],
      [
        "come back / go back / get back",
        "돌아오다 / 돌아가다",
        "When did you get back?"
      ],
      [
        "call back / text back",
        "다시 전화하다 / 답장하다",
        "I'll call you back."
      ],
      [
        "give back / pay back",
        "돌려주다 / 갚다",
        "I'll pay you back tomorrow."
      ],
      [
        "look back (on)",
        "되돌아보다",
        "Looking back, I was happy."
      ]
    ],
    "note": "대명사 자리: throw it away, give it back, call you back",
    "modes": {
      "긍정": [
        "**Put** your phone **away**.",
        "I'll **call** you **back**.",
        "We **got back** late last night."
      ],
      "부정": [
        "Don't **throw** that **away**!",
        "He never **paid** me **back**.",
        "I don't want to **go back**."
      ],
      "의문": [
        "When are you **coming back**?",
        "Can you **give** it **back**?",
        "Are you **going away** this summer?"
      ]
    }
  },
  "points": [
    {
      "h": "away: 멀어지고 사라지기",
      "body": "어딘가로 떠나거나, 눈앞에서 치워 없애는 거예요.",
      "ex": [
        [
          "We're **going away** for a few days.",
          "우리 며칠 어디 좀 다녀올 거야."
        ],
        [
          "Please **put** your books **away**. The test is starting.",
          "책 치우세요. 시험 시작합니다."
        ],
        [
          "I **gave away** all my old books.",
          "옛날 책을 다 나눠 줬어."
        ]
      ]
    },
    {
      "h": "back: 원래 자리로",
      "body": "돌아오고, 돌려주고, 다시 연락하는 거예요.",
      "ex": [
        [
          "I'm busy now. Can I **call** you **back**?",
          "지금 바빠. 다시 전화해도 될까?"
        ],
        [
          "Can you **give** me **back** my charger?",
          "내 충전기 돌려줄래?"
        ],
        [
          "When I **look back**, I don't regret anything.",
          "돌이켜 보면 후회하는 건 없어."
        ]
      ],
      "vs": [
        [
          "I'll call back you.",
          "I'll call you back."
        ]
      ]
    }
  ],
  "traps": [
    "back home: We got back home at midnight.",
    "145개 유닛 끝! 복습노트와 분석 화면으로 약점을 다시 보세요."
  ],
  "next": [
    144,
    137
  ],
  "exercises": [
    {
      "id": "145.1",
      "instr": "away 또는 back을 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I'm in a meeting. I'll call you ___ later.",
          "a": [
            "back"
          ]
        },
        {
          "n": 2,
          "q": "These clothes are too small. I'll give them ___ to charity.",
          "a": [
            "away"
          ]
        },
        {
          "n": 3,
          "q": "When are you coming ___ from your trip?",
          "a": [
            "back"
          ]
        },
        {
          "n": 4,
          "q": "Don't throw that ___ . I still need it.",
          "a": [
            "away"
          ]
        },
        {
          "n": 5,
          "q": "Can I borrow ₩10,000? I'll pay you ___ tomorrow.",
          "a": [
            "back"
          ]
        },
        {
          "n": 6,
          "q": "The thief ran ___ before the police arrived.",
          "a": [
            "away"
          ]
        },
        {
          "n": 7,
          "q": "Put your phone ___ and listen to me.",
          "a": [
            "away"
          ]
        },
        {
          "n": 8,
          "q": "Can you give me ___ the book I lent you?",
          "a": [
            "back"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I'm busy. Can I call you ___ ?",
      "o": [
        "away",
        "back",
        "up"
      ],
      "a": 1,
      "why": "다시 전화하다 = call back이에요."
    },
    {
      "t": "mc",
      "q": "Please put your things ___ .",
      "o": [
        "back",
        "away",
        "off"
      ],
      "a": 1,
      "why": "치우다 = put away예요."
    },
    {
      "t": "mc",
      "q": "He borrowed money and never paid me ___ .",
      "o": [
        "back",
        "away",
        "out"
      ],
      "a": 0,
      "why": "갚다 = pay back이에요."
    },
    {
      "t": "order",
      "ko": "지금 바빠. 다시 전화해도 될까?",
      "w": [
        "I'm",
        "busy",
        "now.",
        "Can",
        "I",
        "call",
        "you",
        "back?"
      ]
    },
    {
      "t": "order",
      "ko": "옛날 책을 다 나눠 줬어.",
      "w": [
        "I",
        "gave",
        "away",
        "all",
        "my",
        "old",
        "books."
      ]
    },
    {
      "t": "order",
      "ko": "우리 며칠 어디 좀 다녀올 거야.",
      "w": [
        "We're",
        "going",
        "away",
        "for",
        "a",
        "few",
        "days."
      ]
    },
    {
      "t": "spot",
      "s": "I'll text back you in five minutes.",
      "bad": [
        2,
        3
      ],
      "fix": "I'll text you back in five minutes.",
      "why": "대명사는 가운데예요."
    },
    {
      "t": "spot",
      "s": "Don't throw back that box. I need it.",
      "bad": [
        2
      ],
      "fix": "Don't throw away that box. I need it.",
      "why": "버리다 = throw away예요."
    },
    {
      "t": "write",
      "ko": "내 충전기 돌려줄래?",
      "a": [
        "Can you give me back my charger / Can you give my charger back / Could you give me back my charger / Could you give my charger back / Can I have my charger back"
      ]
    },
    {
      "t": "write",
      "ko": "언제 돌아와?",
      "a": [
        "When are you coming back / When will you come back / When are you getting back / When will you be back / When are you back"
      ]
    },
    {
      "t": "write",
      "ko": "휴대폰 치워.",
      "a": [
        "Put your phone away / Put away your phone"
      ]
    }
  ]
};
