window.UNITS = window.UNITS || {};
window.UNITS[50] = {
  "num": 50,
  "hook": "질문이 문장 속으로 들어가면 다시 평서문 순서로 돌아와요",
  "timeline": {
    "title": "질문 → 문장 속 질문",
    "rows": [
      {
        "label": "질문",
        "boxes": [
          "Where",
          "is",
          "she?"
        ]
      },
      {
        "label": "간접",
        "boxes": [
          "Do you know",
          "where",
          "she",
          "is?"
        ],
        "hi": [
          2,
          3
        ]
      },
      {
        "label": "예/아니오",
        "boxes": [
          "Do you know",
          "if / whether",
          "she's home?"
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "모양",
      "예"
    ],
    "rows": [
      [
        "Do you know / Can you tell me + 의문사 + 주어 + 동사",
        "Can you tell me where the station is?"
      ],
      [
        "의문사 없는 질문 → if / whether",
        "Do you know if Jun is coming?"
      ],
      [
        "He asked (me) + 의문사 + 주어 + 동사 (시제 한 칸 뒤로)",
        "He asked me where I lived."
      ],
      [
        "I wonder / I don't know + 의문사 + 주어 + 동사",
        "I wonder why she left."
      ]
    ],
    "note": "간접 질문 안에는 do/does/did가 없어요: where she lives (✗ where does she live)",
    "modes": {
      "긍정": [
        "I know **where she lives**.",
        "I wonder **what time it is**.",
        "He asked me **if I was** OK."
      ],
      "부정": [
        "I don't know **why he left**.",
        "I'm not sure **if it's** open.",
        "She didn't say **when she'd be** back."
      ],
      "의문": [
        "Do you know **where the restroom is**?",
        "Can you tell me **how much this costs**?",
        "Do you remember **what she said**?"
      ]
    }
  },
  "points": [
    {
      "h": "공손하게 묻기",
      "body": "낯선 사람에게 물을 때 Do you know / Can you tell me로 시작하면 더 공손해요. 뒤는 평서문 순서예요.",
      "ex": [
        [
          "Excuse me, **can you tell me where the station is**?",
          "실례지만 역이 어디 있는지 알려 주시겠어요?"
        ],
        [
          "**Do you know what time the store closes**?",
          "가게 몇 시에 닫는지 아세요?"
        ],
        [
          "**Do you have any idea how long** this will take?",
          "이게 얼마나 걸릴지 혹시 아세요?"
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
      "h": "예/아니오 질문은 if / whether",
      "body": "의문사가 없는 질문을 넣을 땐 if나 whether를 써요.",
      "ex": [
        [
          "**Do you know if** Mina is coming tonight?",
          "미나 오늘 밤에 오는지 알아?"
        ],
        [
          "I'm not sure **whether** the café is open.",
          "카페가 열었는지 모르겠어."
        ]
      ]
    },
    {
      "h": "asked로 전하기",
      "body": "남이 물어본 걸 전할 땐 asked + 의문사/if + 평서문 순서, 시제는 한 칸 뒤로예요.",
      "ex": [
        [
          "\"Where do you live?\" → He **asked me where I lived**.",
          "그가 나한테 어디 사냐고 물었어."
        ],
        [
          "\"Are you OK?\" → She **asked if I was** OK.",
          "그녀가 괜찮냐고 물었어."
        ],
        [
          "\"What time is it?\" → Jun **asked what time it was**.",
          "준이 몇 시냐고 물었어."
        ]
      ]
    }
  ],
  "traps": [
    "간접 질문 끝 물음표는 문장 전체가 질문일 때만: I wonder where he is. (마침표)",
    "if ~ or not / whether ~ or not 모두 가능: I don't know whether or not he's coming."
  ],
  "next": [
    49,
    47
  ],
  "exercises": [
    {
      "id": "50.1",
      "instr": "질문을 Do you know / Can you tell me 뒤에 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Where is the restroom?\nDo you know ___ ?",
          "a": [
            "where the restroom is"
          ]
        },
        {
          "n": 2,
          "q": "What time does the bus leave?\nCan you tell me ___ ?",
          "a": [
            "what time the bus leaves"
          ]
        },
        {
          "n": 3,
          "q": "How much does this cost?\nDo you know ___ ?",
          "a": [
            "how much this costs / how much it costs"
          ]
        },
        {
          "n": 4,
          "q": "Is Mina at home?\nDo you know ___ ?",
          "a": [
            "if Mina is at home / whether Mina is at home / if Mina's at home / if she is at home / if she's at home"
          ]
        },
        {
          "n": 5,
          "q": "Why did Jun leave early?\nDo you know ___ ?",
          "a": [
            "why Jun left early / why he left early"
          ]
        },
        {
          "n": 6,
          "q": "Where can I buy tickets?\nCan you tell me ___ ?",
          "a": [
            "where I can buy tickets"
          ]
        }
      ]
    },
    {
      "id": "50.2",
      "instr": "질문을 asked로 전하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Jun: \"Where do you work?\"\nJun asked me ___ .",
          "a": [
            "where I worked"
          ]
        },
        {
          "n": 2,
          "q": "Mina: \"Are you tired?\"\nMina asked me ___ .",
          "a": [
            "if I was tired / whether I was tired"
          ]
        },
        {
          "n": 3,
          "q": "My boss: \"When can you start?\"\nMy boss asked me ___ .",
          "a": [
            "when I could start"
          ]
        },
        {
          "n": 4,
          "q": "Jun: \"Did you see my keys?\"\nJun asked me ___ .",
          "a": [
            "if I had seen his keys / whether I had seen his keys / if I'd seen his keys / if I saw his keys"
          ]
        },
        {
          "n": 5,
          "q": "Mina: \"What are you doing?\"\nMina asked me ___ .",
          "a": [
            "what I was doing"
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
        "is the station",
        "the station is",
        "does the station"
      ],
      "a": 1,
      "why": "간접 질문은 주어 + 동사 순서예요."
    },
    {
      "t": "mc",
      "q": "I'm not sure ___ she's coming.",
      "o": [
        "that",
        "if",
        "what"
      ],
      "a": 1,
      "why": "예/아니오 질문은 if / whether로 넣어요."
    },
    {
      "t": "mc",
      "q": "He asked me where I ___ .",
      "o": [
        "live",
        "lived",
        "do live"
      ],
      "a": 1,
      "why": "asked로 전하면 시제를 한 칸 뒤로 보내요."
    },
    {
      "t": "order",
      "ko": "역이 어디 있는지 알려 주시겠어요?",
      "w": [
        "Can",
        "you",
        "tell",
        "me",
        "where",
        "the",
        "station",
        "is?"
      ]
    },
    {
      "t": "order",
      "ko": "그가 나한테 어디 사냐고 물었어.",
      "w": [
        "He",
        "asked",
        "me",
        "where",
        "I",
        "lived."
      ]
    },
    {
      "t": "order",
      "ko": "미나 오늘 오는지 알아?",
      "w": [
        "Do",
        "you",
        "know",
        "if",
        "Mina",
        "is",
        "coming",
        "today?"
      ]
    },
    {
      "t": "spot",
      "s": "Can you tell me what time does the store close?",
      "bad": [
        6
      ],
      "fix": "Can you tell me what time the store closes?",
      "why": "간접 질문 안에는 does가 없어요."
    },
    {
      "t": "spot",
      "s": "She asked me where was I going.",
      "bad": [
        4,
        5
      ],
      "fix": "She asked me where I was going.",
      "why": "간접 질문은 주어 + 동사 순서예요."
    },
    {
      "t": "write",
      "ko": "가게 몇 시에 닫는지 아세요?",
      "a": [
        "Do you know what time the store closes / Do you know when the store closes / Do you know what time the shop closes / Do you know when the shop closes"
      ]
    },
    {
      "t": "write",
      "ko": "그녀가 왜 떠났는지 모르겠어.",
      "a": [
        "I don't know why she left / I do not know why she left / I wonder why she left"
      ]
    },
    {
      "t": "write",
      "ko": "그녀가 나한테 괜찮냐고 물었어.",
      "a": [
        "She asked me if I was OK / She asked me if I was okay / She asked me whether I was OK / She asked me whether I was okay / She asked if I was OK / She asked if I was okay / She asked me if I was alright / She asked me if I was all right"
      ]
    }
  ]
};
