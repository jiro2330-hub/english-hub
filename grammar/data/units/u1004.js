window.UNITS = window.UNITS || {};
window.UNITS[1004] = {
  "num": 1004,
  "hook": "현재진행 질문도 be동사를 앞으로. Are you doing …? / What is she doing?",
  "timeline": {
    "title": "질문 만드는 순서",
    "rows": [
      {
        "label": "평서문",
        "boxes": [
          "She",
          "is",
          "working."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "Yes/No",
        "boxes": [
          "Is",
          "she",
          "working?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "의문사",
        "boxes": [
          "Where",
          "is",
          "she",
          "working?"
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
      "Yes",
      "No"
    ],
    "rows": [
      [
        "Am I bothering you?",
        "Yes, you are.",
        "No, you're not."
      ],
      [
        "Is it raining?",
        "Yes, it is.",
        "No, it isn't."
      ],
      [
        "Are you leaving?",
        "Yes, I am.",
        "No, I'm not."
      ]
    ],
    "note": "의문사 + be + 주어 + -ing: What are you reading?",
    "modes": {
      "긍정": [
        "You'**re leaving**.",
        "He'**s studying**.",
        "They'**re coming**."
      ],
      "부정": [
        "You **aren't leaving**.",
        "He **isn't studying**.",
        "They **aren't coming**."
      ],
      "의문": [
        "**Are** you **leaving**?",
        "What **is** he **studying**?",
        "Why **are** they **coming**?"
      ]
    }
  },
  "points": [
    {
      "h": "문자로 묻기",
      "body": "친구에게 '지금 ~해?'라고 물을 때 써요.",
      "ex": [
        [
          "**Are** you **working** right now?",
          "지금 일하는 중이야?"
        ],
        [
          "What **are** you **watching**? Is it good?",
          "뭐 보고 있어? 재밌어?"
        ],
        [
          "Why **is** Jake **laughing**?",
          "제이크 왜 웃고 있어?"
        ]
      ],
      "vs": [
        [
          "What you are doing?",
          "What are you doing?"
        ]
      ]
    },
    {
      "h": "Is / Are + 주어 + -ing?",
      "body": "진행형 질문은 be를 앞으로 보내요. 의문사는 맨 앞이에요.",
      "ex": [
        [
          "**Are you coming** with us?",
          "우리랑 같이 갈 거야?"
        ],
        [
          "What **is** she **doing**?",
          "그녀는 뭐 하고 있어?"
        ]
      ],
      "vs": [
        [
          "Is coming Jun?",
          "Is Jun coming?"
        ]
      ]
    },
    {
      "h": "짧은 대답",
      "body": "Yes, I am. / No, she isn't.처럼 be동사로 짧게 답해요.",
      "ex": [
        [
          "\"Is it raining?\" \"**Yes, it is**.\"",
          "\"비 와?\" \"응.\""
        ],
        [
          "\"Are they working?\" \"**No, they aren't**.\"",
          "\"그들 일하고 있어?\" \"아니.\""
        ]
      ],
      "vs": [
        [
          "\"Are you working?\" \"Yes, I'm working.\" (짧게 답하면)",
          "\"Are you working?\" \"Yes, I am.\""
        ]
      ]
    }
  ],
  "traps": [
    "Unit 3",
    "Unit 7: Do you …? 와 구별"
  ],
  "next": [
    1003,
    1007
  ],
  "exercises": [
    {
      "id": "B4.1",
      "instr": "Emily가 Mina에게 문자로 물어봐요. 괄호의 말로 질문을 만드세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "(you / work / now?) → ___",
          "a": [
            "Are you working now"
          ]
        },
        {
          "n": 2,
          "q": "(what / you / do?) → ___",
          "a": [
            "What are you doing"
          ]
        },
        {
          "n": 3,
          "q": "(it / rain / in Seoul?) → ___",
          "a": [
            "Is it raining in Seoul"
          ]
        },
        {
          "n": 4,
          "q": "(where / you / go?) → ___",
          "a": [
            "Where are you going"
          ]
        },
        {
          "n": 5,
          "q": "(Jun / come / to the party?) → ___",
          "a": [
            "Is Jun coming to the party"
          ]
        }
      ]
    },
    {
      "id": "B4.2",
      "instr": "짧게 대답하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Are you eating? — No, ___ .",
          "a": [
            "I'm not / I am not"
          ]
        },
        {
          "n": 2,
          "q": "Is Mina studying? — Yes, ___ .",
          "a": [
            "she is"
          ]
        },
        {
          "n": 3,
          "q": "Are they waiting for us? — No, ___ .",
          "a": [
            "they aren't / they're not / they are not"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "___ you listening to me?",
      "o": [
        "Do",
        "Are",
        "Is"
      ],
      "a": 1,
      "why": "be + -ing 질문은 Are you …?예요."
    },
    {
      "t": "mc",
      "q": "What ___ she reading?",
      "o": [
        "is",
        "does",
        "are"
      ],
      "a": 0,
      "why": "she는 is예요."
    },
    {
      "t": "mc",
      "q": "\"Is it raining?\" \"No, it ___ .\"",
      "o": [
        "doesn't",
        "isn't",
        "not"
      ],
      "a": 1,
      "why": "be동사로 물었으니 isn't예요."
    },
    {
      "t": "order",
      "ko": "뭐 보고 있어?",
      "w": [
        "What",
        "are",
        "you",
        "watching?"
      ]
    },
    {
      "t": "order",
      "ko": "어디 가는 중이야?",
      "w": [
        "Where",
        "are",
        "you",
        "going?"
      ]
    },
    {
      "t": "spot",
      "s": "Why you are laughing?",
      "bad": [
        1,
        2
      ],
      "fix": "Why are you laughing?",
      "why": "의문사 뒤에 be동사, 그다음 주어예요."
    },
    {
      "t": "spot",
      "s": "What you are doing right now?",
      "bad": [
        1,
        2
      ],
      "fix": "What are you doing right now?",
      "why": "의문사 뒤에 be + 주어 순서예요."
    },
    {
      "t": "write",
      "ko": "지금 일하는 중이야?",
      "a": [
        "Are you working now / Are you working right now"
      ]
    },
    {
      "t": "write",
      "ko": "그는 뭐 하고 있어?",
      "a": [
        "What's he doing / What is he doing"
      ]
    }
  ]
};
