window.UNITS = window.UNITS || {};
window.UNITS[1031] = {
  "num": 1031,
  "hook": "can = 할 수 있다(능력·가능), 해도 된다(허락). could = can의 과거, 또는 더 공손한 부탁",
  "timeline": {
    "title": "can의 쓰임",
    "rows": [
      {
        "label": "능력",
        "boxes": [
          "I",
          "can",
          "swim."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "과거 능력",
        "boxes": [
          "I",
          "couldn't",
          "sleep last night."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "부탁",
        "boxes": [
          "Can / Could",
          "you",
          "help me?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "허락",
        "boxes": [
          "Can I",
          "use",
          "your phone?"
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "",
      "현재",
      "과거"
    ],
    "rows": [
      [
        "긍정",
        "can + 원형",
        "could + 원형"
      ],
      [
        "부정",
        "can't (cannot)",
        "couldn't (could not)"
      ],
      [
        "질문",
        "Can you …?",
        "Could you …? (과거 또는 공손한 부탁)"
      ],
      [
        "발음",
        "can [kən] 약하게 / can't [kænt] 강하게",
        ""
      ]
    ],
    "note": "Could you …? 가 Can you …? 보다 더 공손해요",
    "modes": {
      "긍정": [
        "I **can** speak three languages.",
        "You **can** park here.",
        "I **could** run fast when I was young."
      ],
      "부정": [
        "I **can't** find my keys.",
        "We **couldn't** get tickets.",
        "You **can't** smoke here."
      ],
      "의문": [
        "**Can** you drive?",
        "**Could** you open the door, please?",
        "**Can** I sit here?"
      ]
    }
  },
  "points": [
    {
      "h": "부탁과 허락",
      "body": "Can I …? 는 허락, Can / Could you …? 는 부탁이에요.",
      "ex": [
        [
          "**Can I** try this on?",
          "이거 입어 봐도 돼요?"
        ],
        [
          "**Could you** say that again, please?",
          "다시 한번 말씀해 주시겠어요?"
        ],
        [
          "I'm sorry, I **couldn't** come yesterday.",
          "어제 못 와서 미안해."
        ]
      ],
      "vs": [
        [
          "I can to swim.",
          "I can swim."
        ]
      ]
    },
    {
      "h": "could = 과거 능력",
      "body": "과거에 할 수 있었던 일은 could, 못 했던 일은 couldn't예요.",
      "ex": [
        [
          "I **could** swim when I was five.",
          "다섯 살 때 수영할 수 있었어."
        ],
        [
          "I **couldn't** sleep last night.",
          "어젯밤에 잠을 못 잤어."
        ]
      ],
      "vs": [
        [
          "I can't sleep last night.",
          "I couldn't sleep last night."
        ]
      ]
    },
    {
      "h": "Can / Could you …? = 부탁",
      "body": "부탁할 땐 Can you …?, 더 공손하게는 Could you …?예요.",
      "ex": [
        [
          "**Can you** help me?",
          "도와줄 수 있어?"
        ],
        [
          "**Could you** say that again, please?",
          "다시 한번 말씀해 주시겠어요?"
        ]
      ],
      "vs": [
        [
          "Could you to open the door?",
          "Could you open the door?"
        ]
      ]
    }
  ],
  "traps": [
    "Unit 30: 조동사 규칙",
    "be able to는 Intermediate에서"
  ],
  "next": [
    1032,
    1030
  ],
  "exercises": [
    {
      "id": "B31.1",
      "instr": "can / can't / could / couldn't 중 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Jake ___ speak Korean very well. He lived in Seoul for 5 years.",
          "a": [
            "can"
          ]
        },
        {
          "n": 2,
          "q": "I ___ sleep last night. It was too hot.",
          "a": [
            "couldn't / could not"
          ]
        },
        {
          "n": 3,
          "q": "___ I use your bathroom?",
          "a": [
            "Can / Could"
          ]
        },
        {
          "n": 4,
          "q": "Sorry, I ___ hear you. The music is too loud.",
          "a": [
            "can't / cannot / can not"
          ]
        },
        {
          "n": 5,
          "q": "When I was five, I ___ already read.",
          "a": [
            "could"
          ]
        },
        {
          "n": 6,
          "q": "___ you help me with this box, please?",
          "a": [
            "Could / Can"
          ]
        }
      ]
    },
    {
      "id": "B31.2",
      "instr": "can / can't / could / couldn't 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "___ you pass me the salt, please?",
          "a": [
            "Can / Could"
          ]
        },
        {
          "n": 2,
          "q": "I ___ find my keys this morning. I was late.",
          "a": [
            "couldn't / could not"
          ]
        },
        {
          "n": 3,
          "q": "My grandma ___ speak three languages.",
          "a": [
            "can / could"
          ]
        },
        {
          "n": 4,
          "q": "Sorry, I ___ come tonight. I have to work.",
          "a": [
            "can't / cannot"
          ]
        },
        {
          "n": 5,
          "q": "When I was young, I ___ run really fast.",
          "a": [
            "could"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I can ___ the guitar.",
      "o": [
        "play",
        "plays",
        "to play"
      ],
      "a": 0,
      "why": "can + 원형이에요."
    },
    {
      "t": "mc",
      "q": "가장 공손한 부탁은?",
      "o": [
        "Help me.",
        "Can you help me?",
        "Could you help me, please?"
      ],
      "a": 2,
      "why": "Could you … please?가 가장 공손해요."
    },
    {
      "t": "mc",
      "q": "We ___ get tickets. They were sold out.",
      "o": [
        "can't",
        "couldn't",
        "don't"
      ],
      "a": 1,
      "why": "과거라 couldn't예요."
    },
    {
      "t": "order",
      "ko": "이거 입어 봐도 돼요?",
      "w": [
        "Can",
        "I",
        "try",
        "this",
        "on?"
      ]
    },
    {
      "t": "order",
      "ko": "다시 말씀해 주시겠어요?",
      "w": [
        "Could",
        "you",
        "say",
        "that",
        "again,",
        "please?"
      ]
    },
    {
      "t": "spot",
      "s": "She can speaks Spanish.",
      "bad": [
        2
      ],
      "fix": "She can speak Spanish.",
      "why": "can 뒤에는 원형이에요."
    },
    {
      "t": "spot",
      "s": "Could you to help me with this box?",
      "bad": [
        2
      ],
      "fix": "Could you help me with this box?",
      "why": "could 뒤에는 바로 동사원형이에요."
    },
    {
      "t": "write",
      "ko": "열쇠를 못 찾겠어.",
      "a": [
        "I can't find my keys / I cannot find my keys / I can't find my key"
      ]
    },
    {
      "t": "write",
      "ko": "여기 앉아도 돼요?",
      "a": [
        "Can I sit here / Could I sit here / May I sit here"
      ]
    }
  ]
};
