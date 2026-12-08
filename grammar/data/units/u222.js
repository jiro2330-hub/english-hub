window.UNITS = window.UNITS || {};
window.UNITS[222] = {
  "num": 222,
  "hook": "의문문은 조동사가 앞으로. 주어를 묻는 질문, 간접의문문, 부가의문문만 예외를 챙겨요",
  "timeline": {
    "title": "의문문 네 가지 틀",
    "rows": [
      {
        "label": "기본",
        "boxes": [
          "Where",
          "do",
          "you",
          "live?"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "주어 질문",
        "boxes": [
          "Who",
          "called",
          "you?"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "간접",
        "boxes": [
          "Do you know where",
          "she lives?"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "부가",
        "boxes": [
          "You're tired,",
          "aren't you?"
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "종류",
      "모양",
      "예"
    ],
    "rows": [
      [
        "일반 의문문",
        "의문사 + 조동사 + 주어 + 동사",
        "What did you buy?"
      ],
      [
        "주어를 묻는 질문",
        "Who / What + 동사 (do 없음)",
        "Who broke the window?"
      ],
      [
        "간접의문문",
        "Do you know / Can you tell me + 의문사 + 주어 + 동사",
        "Can you tell me where the bank is?"
      ],
      [
        "부가의문문",
        "긍정 → 부정 꼬리, 부정 → 긍정 꼬리",
        "It's nice, isn't it? You don't smoke, do you?"
      ],
      [
        "짧은 대답",
        "So do I / Neither do I / I think so",
        "\"I'm hungry.\" \"So am I.\""
      ]
    ],
    "note": "Who did call you? (✗) — 주어를 물을 땐 did가 없어요",
    "modes": {
      "긍정": [
        "\"I love jazz.\" \"**So do I**.\"",
        "You've been to Japan, **haven't you**?",
        "I **think so**."
      ],
      "부정": [
        "\"I can't swim.\" \"**Neither can I**.\"",
        "You don't eat meat, **do you**?",
        "I **hope not**."
      ],
      "의문": [
        "**Who** told you?",
        "What **happened**?",
        "Do you know what time it **is**?"
      ]
    }
  },
  "points": [
    {
      "h": "주어 질문 vs 목적어 질문",
      "body": "누가 했는지(주어)를 물으면 do가 없고, 누구를 했는지(목적어)를 물으면 do가 있어요.",
      "ex": [
        [
          "**Who called** you? — Mina called me.",
          "누가 전화했어? — 미나가."
        ],
        [
          "**Who did** you **call**? — I called Mina.",
          "누구한테 전화했어? — 미나한테."
        ]
      ],
      "vs": [
        [
          "What did happen?",
          "What happened?"
        ]
      ]
    },
    {
      "h": "간접의문문: 공손한 질문",
      "body": "Do you know …? / Could you tell me …? 뒤는 평서문 어순이에요.",
      "ex": [
        [
          "Could you tell me **where the restroom is**?",
          "화장실이 어디 있는지 알려 주시겠어요?"
        ],
        [
          "Do you know **if the store is open**?",
          "가게 열었는지 아세요?"
        ]
      ],
      "vs": [
        [
          "Do you know where is the station?",
          "Do you know where the station is?"
        ]
      ]
    }
  ],
  "traps": [
    "I'm late, aren't I? (am I not ✗)",
    "Unit 49~52"
  ],
  "next": [
    49,
    50,
    51,
    52
  ],
  "exercises": [
    {
      "id": "R22.1",
      "instr": "Mina가 관광 안내소에서 물어봐요. 알맞은 질문 형태로 빈칸을 채우세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "MINA: Excuse me. Could you tell me where the museum ___ ? (be)",
          "a": [
            "is"
          ]
        },
        {
          "n": 2,
          "q": "STAFF: Sure. It's on King Street. ___ you have a map?",
          "a": [
            "Do"
          ]
        },
        {
          "n": 3,
          "q": "MINA: No. Do you know what time it ___ ? (close)",
          "a": [
            "closes"
          ]
        },
        {
          "n": 4,
          "q": "STAFF: At six. Oh, and who ___ (tell) you about it? It's not very well known.",
          "a": [
            "told"
          ]
        },
        {
          "n": 5,
          "q": "MINA: My friend Jun. He's been there, ___ he?",
          "a": [
            "hasn't"
          ]
        },
        {
          "n": 6,
          "q": "STAFF: I think ___ . A lot of Koreans come here.",
          "a": [
            "so"
          ]
        }
      ]
    },
    {
      "id": "R22.2",
      "instr": "부가의문문을 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "It's cold today, ___ ?",
          "a": [
            "isn't it"
          ]
        },
        {
          "n": 2,
          "q": "You don't like coffee, ___ ?",
          "a": [
            "do you"
          ]
        },
        {
          "n": 3,
          "q": "Jun can drive, ___ ?",
          "a": [
            "can't he"
          ]
        },
        {
          "n": 4,
          "q": "They went home early, ___ ?",
          "a": [
            "didn't they"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "Who ___ the window?",
      "o": [
        "did break",
        "broke",
        "breaks did"
      ],
      "a": 1,
      "why": "주어를 묻는 질문은 do 없이 과거형이에요."
    },
    {
      "t": "mc",
      "q": "Do you know where ___ ?",
      "o": [
        "is the bank",
        "the bank is",
        "does the bank"
      ],
      "a": 1,
      "why": "간접의문문은 평서문 어순이에요."
    },
    {
      "t": "mc",
      "q": "\"I don't like horror movies.\" \"___\"",
      "o": [
        "So do I.",
        "Neither do I.",
        "So don't I."
      ],
      "a": 1,
      "why": "부정에 동의는 Neither do I예요."
    },
    {
      "t": "order",
      "ko": "화장실이 어디 있는지 알려 주시겠어요?",
      "w": [
        "Could",
        "you",
        "tell",
        "me",
        "where",
        "the",
        "restroom",
        "is?"
      ]
    },
    {
      "t": "order",
      "ko": "누구한테 전화했어?",
      "w": [
        "Who",
        "did",
        "you",
        "call?"
      ]
    },
    {
      "t": "spot",
      "s": "What did happen at the party?",
      "bad": [
        1,
        2
      ],
      "fix": "What happened at the party?",
      "why": "주어를 묻는 질문에는 did가 없어요."
    },
    {
      "t": "spot",
      "s": "Can you tell me what time does the movie start?",
      "bad": [
        6,
        9
      ],
      "fix": "Can you tell me what time the movie starts?",
      "why": "간접의문문에는 does가 없어요."
    },
    {
      "t": "write",
      "ko": "가게 열었는지 아세요?",
      "a": [
        "Do you know if the store is open / Do you know if the shop is open / Do you know whether the store is open / Do you know whether the shop is open"
      ]
    },
    {
      "t": "write",
      "ko": "무슨 일 있었어?",
      "a": [
        "What happened"
      ]
    }
  ]
};
