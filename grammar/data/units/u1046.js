window.UNITS = window.UNITS || {};
window.UNITS[1046] = {
  "num": 1046,
  "hook": "Who가 주어면 do 없이 그대로(Who saw you?), Who가 목적어면 did가 필요해요(Who did you see?)",
  "timeline": {
    "title": "누가 했어 vs 누구를",
    "rows": [
      {
        "label": "Who = 주어",
        "boxes": [
          "Who",
          "saw",
          "you?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "→ 대답",
        "boxes": [
          "Jake",
          "saw me."
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "Who = 목적어",
        "boxes": [
          "Who",
          "did you",
          "see?"
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "→ 대답",
        "boxes": [
          "I saw",
          "Jake."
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
      "질문",
      "대답"
    ],
    "rows": [
      [
        "주어를 물을 때",
        "Who called? / What happened?",
        "Mina called. / An accident happened."
      ],
      [
        "목적어를 물을 때",
        "Who did you call? / What did you buy?",
        "I called Mina. / I bought shoes."
      ],
      [
        "주의",
        "Who did call? (✗) / What did happen? (✗)",
        ""
      ]
    ],
    "note": "주어 질문은 3인칭 단수: Who lives here? (Who live ✗)",
    "modes": {
      "긍정": [
        "**Who** knows the answer?",
        "**What** happened?",
        "**Who** wants pizza?"
      ],
      "부정": [
        "**Who** didn't come?",
        "**What** doesn't work?",
        "**Who** hasn't paid?"
      ],
      "의문": [
        "**Who did** you **meet**?",
        "**What did** she **say**?",
        "**Who are** you **waiting** for?"
      ]
    }
  },
  "points": [
    {
      "h": "사무실에서",
      "body": "누가 했는지(주어)와 누구를/무엇을(목적어)을 구별해요.",
      "ex": [
        [
          "**Who ate** my sandwich?",
          "누가 내 샌드위치 먹었어?"
        ],
        [
          "**What happened** to your phone?",
          "폰 어떻게 된 거야?"
        ],
        [
          "**Who did** you **talk** to?",
          "누구랑 얘기했어?"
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
      "h": "Who가 주어면 do ✗",
      "body": "'누가 ~했어?'처럼 who가 주어일 땐 do / did 없이 동사를 바로 써요.",
      "ex": [
        [
          "**Who called** you?",
          "누가 너한테 전화했어?"
        ],
        [
          "**What happened**?",
          "무슨 일 있었어?"
        ]
      ],
      "vs": [
        [
          "Who did call you?",
          "Who called you?"
        ]
      ]
    },
    {
      "h": "Who가 목적어면 do 필요",
      "body": "'누구를 ~했어?'처럼 who가 목적어면 did / do를 써요.",
      "ex": [
        [
          "**Who did** you **call**?",
          "너 누구한테 전화했어?"
        ],
        [
          "**What do** you **want**?",
          "뭘 원해?"
        ]
      ],
      "vs": [
        [
          "Who you saw?",
          "Who did you see?"
        ]
      ]
    }
  ],
  "traps": [
    "Unit 47: 전치사로 끝나는 질문",
    "Unit 12"
  ],
  "next": [
    1047,
    1045
  ],
  "exercises": [
    {
      "id": "B46.1",
      "instr": "질문을 만드세요. Who / What이 주어인지 목적어인지 보세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Somebody called you. → Who ___ ?",
          "a": [
            "called you"
          ]
        },
        {
          "n": 2,
          "q": "You called somebody. → Who ___ ?",
          "a": [
            "did you call"
          ]
        },
        {
          "n": 3,
          "q": "Something happened. → What ___ ?",
          "a": [
            "happened"
          ]
        },
        {
          "n": 4,
          "q": "Mina said something. → What ___ ?",
          "a": [
            "did Mina say"
          ]
        },
        {
          "n": 5,
          "q": "Somebody lives in that house. → Who ___ ?",
          "a": [
            "lives in that house"
          ]
        },
        {
          "n": 6,
          "q": "Jake wants something. → What ___ ?",
          "a": [
            "does Jake want"
          ]
        }
      ]
    },
    {
      "id": "B46.2",
      "instr": "괄호의 말로 질문을 완성하세요.",
      "items": [
        {
          "n": 1,
          "q": "Somebody broke the window. → Who ___ the window?",
          "a": [
            "broke"
          ]
        },
        {
          "n": 2,
          "q": "I met someone at the party. → Who ___ you ___ at the party?",
          "a": [
            "did",
            "meet"
          ]
        },
        {
          "n": 3,
          "q": "Something fell. → What ___ ?",
          "a": [
            "fell"
          ]
        },
        {
          "n": 4,
          "q": "She wants something. → What ___ she ___ ?",
          "a": [
            "does",
            "want"
          ]
        },
        {
          "n": 5,
          "q": "Someone knows the answer. → Who ___ the answer?",
          "a": [
            "knows"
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
        "did broke"
      ],
      "a": 1,
      "why": "Who가 주어면 did 없이 과거형이에요."
    },
    {
      "t": "mc",
      "q": "What ___ you buy?",
      "o": [
        "did",
        "—",
        "was"
      ],
      "a": 0,
      "why": "What이 목적어면 did가 필요해요."
    },
    {
      "t": "mc",
      "q": "Who ___ in this apartment?",
      "o": [
        "live",
        "lives",
        "does live"
      ],
      "a": 1,
      "why": "Who 주어 → 3인칭 단수예요."
    },
    {
      "t": "order",
      "ko": "누가 내 샌드위치 먹었어?",
      "w": [
        "Who",
        "ate",
        "my",
        "sandwich?"
      ]
    },
    {
      "t": "order",
      "ko": "그녀가 뭐라고 했어?",
      "w": [
        "What",
        "did",
        "she",
        "say?"
      ]
    },
    {
      "t": "spot",
      "s": "What did happen last night?",
      "bad": [
        1
      ],
      "fix": "What happened last night?",
      "why": "What이 주어라 did를 쓰지 않아요."
    },
    {
      "t": "spot",
      "s": "Who did eat my sandwich?",
      "bad": [
        1,
        2
      ],
      "fix": "Who ate my sandwich?",
      "why": "who가 주어면 did 없이 과거형이에요."
    },
    {
      "t": "write",
      "ko": "누가 답 알아?",
      "a": [
        "Who knows the answer"
      ]
    },
    {
      "t": "write",
      "ko": "누구 만났어?",
      "a": [
        "Who did you meet / Who did you see"
      ]
    }
  ]
};
