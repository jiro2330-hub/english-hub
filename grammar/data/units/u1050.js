window.UNITS = window.UNITS || {};
window.UNITS[1050] = {
  "num": 1050,
  "hook": "질문이 문장 안으로 들어가면 평서문 순서로 바뀌어요. Where is he? → Do you know where he is?",
  "timeline": {
    "title": "질문 → 문장 속 질문",
    "rows": [
      {
        "label": "직접",
        "boxes": [
          "Where",
          "is",
          "he?"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "간접",
        "boxes": [
          "Do you know where",
          "he",
          "is?"
        ],
        "hi": [
          1,
          2
        ]
      },
      {
        "label": "Yes/No",
        "boxes": [
          "Do you know",
          "if",
          "he's coming?"
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "직접 질문",
      "간접 질문"
    ],
    "rows": [
      [
        "Where is the station?",
        "Do you know where the station is?"
      ],
      [
        "What time does it start?",
        "Do you know what time it starts?"
      ],
      [
        "Where did she go?",
        "I don't know where she went."
      ],
      [
        "Is he home? (Yes/No)",
        "Do you know if (whether) he's home?"
      ]
    ],
    "note": "do / does / did가 사라지고 동사에 시제가 붙어요",
    "modes": {
      "긍정": [
        "I know **where she lives**.",
        "I remember **what he said**.",
        "Tell me **when you're free**."
      ],
      "부정": [
        "I don't know **what time it is**.",
        "I'm not sure **if she's coming**.",
        "I can't remember **where I parked**."
      ],
      "의문": [
        "Do you know **where the restroom is**?",
        "Can you tell me **how much this costs**?",
        "Do you know **if Jake is home**?"
      ]
    }
  },
  "points": [
    {
      "h": "공손하게 묻기",
      "body": "낯선 사람에게 물을 때 Do you know … / Can you tell me …로 시작하면 부드러워요.",
      "ex": [
        [
          "Excuse me, do you know **where the nearest subway station is**?",
          "실례지만 가장 가까운 지하철역이 어디인지 아세요?"
        ],
        [
          "Can you tell me **what time the store opens**?",
          "가게가 몇 시에 여는지 알려 주실래요?"
        ],
        [
          "I have no idea **what he's talking about**.",
          "그가 무슨 말을 하는지 전혀 모르겠어."
        ]
      ],
      "vs": [
        [
          "Do you know where is the bank?",
          "Do you know where the bank is?"
        ]
      ]
    },
    {
      "h": "간접 질문 = 평서문 순서",
      "body": "Do you know / Can you tell me 뒤에 오는 질문은 '주어 + 동사' 순서예요.",
      "ex": [
        [
          "Do you know **where she lives**?",
          "그녀가 어디 사는지 알아?"
        ],
        [
          "Can you tell me **what time it is**?",
          "지금 몇 시인지 알려 줄래요?"
        ]
      ],
      "vs": [
        [
          "Do you know where does she live?",
          "Do you know where she lives?"
        ]
      ]
    },
    {
      "h": "예/아니요 질문은 if",
      "body": "의문사가 없는 질문을 간접으로 바꿀 땐 if를 써요.",
      "ex": [
        [
          "Do you know **if** the store is open?",
          "가게 열었는지 알아?"
        ],
        [
          "I don't know **if** he's coming.",
          "그가 올지 모르겠어."
        ]
      ],
      "vs": [
        [
          "Do you know is the store open?",
          "Do you know if the store is open?"
        ]
      ]
    }
  ],
  "traps": [
    "Unit 51: 간접화법",
    "Unit 45"
  ],
  "next": [
    1051,
    1045
  ],
  "exercises": [
    {
      "id": "B50.1",
      "instr": "Mina가 길에서 공손하게 물어봐요. Do you know …로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Where is the post office? → Do you know ___ ?",
          "a": [
            "where the post office is"
          ]
        },
        {
          "n": 2,
          "q": "What time does the museum open? → Do you know ___ ?",
          "a": [
            "what time the museum opens"
          ]
        },
        {
          "n": 3,
          "q": "How much is a subway ticket? → Do you know ___ ?",
          "a": [
            "how much a subway ticket is"
          ]
        },
        {
          "n": 4,
          "q": "Is the bank open today? → Do you know ___ ?",
          "a": [
            "if the bank is open today / whether the bank is open today"
          ]
        },
        {
          "n": 5,
          "q": "Where did Jake go? → I don't know ___ .",
          "a": [
            "where Jake went"
          ]
        }
      ]
    },
    {
      "id": "B50.2",
      "instr": "괄호의 질문을 간접 질문으로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "Do you know ___ ? (Where is the bank?)",
          "a": [
            "where the bank is"
          ]
        },
        {
          "n": 2,
          "q": "Can you tell me ___ ? (What time does the store close?)",
          "a": [
            "what time the store closes"
          ]
        },
        {
          "n": 3,
          "q": "I don't know ___ . (Is she married?)",
          "a": [
            "if she's married / if she is married / whether she's married / whether she is married"
          ]
        },
        {
          "n": 4,
          "q": "Do you remember ___ ? (Where did I park?)",
          "a": [
            "where I parked / where you parked"
          ]
        },
        {
          "n": 5,
          "q": "I wonder ___ . (Why is he late?)",
          "a": [
            "why he's late / why he is late"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "Do you know where ___ ?",
      "o": [
        "is she",
        "she is",
        "does she"
      ],
      "a": 1,
      "why": "간접 질문은 주어 + 동사 순서예요."
    },
    {
      "t": "mc",
      "q": "I don't know what time ___ .",
      "o": [
        "does it start",
        "it starts",
        "it does start"
      ],
      "a": 1,
      "why": "does가 사라지고 starts가 돼요."
    },
    {
      "t": "mc",
      "q": "Do you know ___ Mina is coming?",
      "o": [
        "if",
        "what",
        "is"
      ],
      "a": 0,
      "why": "Yes/No 질문은 if / whether예요."
    },
    {
      "t": "order",
      "ko": "화장실이 어디인지 아세요?",
      "w": [
        "Do",
        "you",
        "know",
        "where",
        "the",
        "restroom",
        "is?"
      ]
    },
    {
      "t": "order",
      "ko": "그가 뭐라고 했는지 기억 안 나.",
      "w": [
        "I",
        "can't",
        "remember",
        "what",
        "he",
        "said."
      ]
    },
    {
      "t": "spot",
      "s": "Can you tell me where is the station?",
      "bad": [
        5,
        6
      ],
      "fix": "Can you tell me where the station is?",
      "why": "간접 질문은 주어 + 동사 순서예요."
    },
    {
      "t": "spot",
      "s": "Do you know what time does the bus come?",
      "bad": [
        5
      ],
      "fix": "Do you know what time the bus comes?",
      "why": "간접 질문에서는 does를 쓰지 않아요."
    },
    {
      "t": "write",
      "ko": "그녀가 어디 사는지 알아?",
      "a": [
        "Do you know where she lives"
      ]
    },
    {
      "t": "write",
      "ko": "그가 오는지 모르겠어.",
      "a": [
        "I don't know if he's coming / I don't know whether he's coming / I'm not sure if he's coming / I don't know if he is coming"
      ]
    }
  ]
};
