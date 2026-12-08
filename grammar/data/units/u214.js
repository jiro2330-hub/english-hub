window.UNITS = window.UNITS || {};
window.UNITS[214] = {
  "num": 214,
  "hook": "확신의 정도로 고르는 추측 조동사. must(틀림없이) > may·might·could(아마도) > can't(그럴 리 없어)",
  "timeline": {
    "title": "추측의 확신도",
    "left": "아닐 거야",
    "right": "틀림없어",
    "scale": [
      {
        "v": 8,
        "label": "can't",
        "sub": "그럴 리 없어"
      },
      {
        "v": 45,
        "label": "might / could",
        "sub": "어쩌면"
      },
      {
        "v": 62,
        "label": "may",
        "sub": "아마"
      },
      {
        "v": 94,
        "label": "must",
        "sub": "틀림없어"
      }
    ]
  },
  "form": {
    "head": [
      "지금 추측",
      "과거 추측",
      "뜻"
    ],
    "rows": [
      [
        "must be / must be doing",
        "must have done",
        "틀림없이 ~이다 / ~했다"
      ],
      [
        "can't be",
        "can't / couldn't have done",
        "~일 리 없다 / ~했을 리 없다"
      ],
      [
        "may / might / could be",
        "may / might / could have done",
        "~일지도 / ~했을지도"
      ],
      [
        "-",
        "could have done (실제론 안 함)",
        "~할 수도 있었는데"
      ]
    ],
    "note": "과거 추측은 조동사 + have + p.p.: He must have forgotten.",
    "modes": {
      "긍정": [
        "You **must** be tired after that trip.",
        "She **might** be at the gym.",
        "He **must have** missed the bus."
      ],
      "부정": [
        "That **can't** be true!",
        "She **might not** know yet.",
        "He **can't have** seen us."
      ],
      "의문": [
        "Where **could** she be?",
        "**Could** he **have** forgotten?",
        "Who **might** know?"
      ]
    }
  },
  "points": [
    {
      "h": "지금에 대한 추측",
      "body": "증거를 보고 얼마나 확신하는지에 따라 골라요.",
      "ex": [
        [
          "The lights are on. Someone **must** be home.",
          "불이 켜져 있어. 누가 집에 있는 게 틀림없어."
        ],
        [
          "He's only 15. He **can't** be a doctor.",
          "걔 열다섯 살이야. 의사일 리가 없어."
        ],
        [
          "I'm not sure where Mina is. She **might** be at work.",
          "미나 어딨는지 몰라. 회사에 있을지도."
        ]
      ],
      "vs": [
        [
          "He mustn't be at home. (추측)",
          "He can't be at home."
        ]
      ]
    },
    {
      "h": "과거에 대한 추측",
      "body": "조동사 + have + p.p.로 과거 일을 추측해요.",
      "ex": [
        [
          "The ground is wet. It **must have** rained.",
          "땅이 젖었어. 비가 온 게 틀림없어."
        ],
        [
          "I **might have** left my wallet in the taxi.",
          "택시에 지갑을 두고 내렸을지도 몰라."
        ]
      ]
    }
  ],
  "traps": [
    "'~일 리 없다'는 can't. 축약형 mustn't는 '금지'로 들려요 (미국 영어의 must not은 '~아닌가 봐' 정도의 약한 추측으로는 씀)",
    "Unit 27~30"
  ],
  "next": [
    27,
    28,
    29,
    30
  ],
  "exercises": [
    {
      "id": "R14.1",
      "instr": "must, can't, might 중 하나와 괄호의 동사를 알맞게 넣으세요. 과거 추측이면 have + p.p.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Jun has been working for 14 hours. He ___ (be) exhausted.",
          "a": [
            "must be"
          ]
        },
        {
          "n": 2,
          "q": "That ___ (be) Mina's car. She sold it last month.",
          "a": [
            "can't be / cannot be"
          ]
        },
        {
          "n": 3,
          "q": "I'm not sure, but the store ___ (be) closed on Sundays.",
          "a": [
            "might be / may be / could be"
          ]
        },
        {
          "n": 4,
          "q": "There's broken glass everywhere. Someone ___ (break) the window.",
          "a": [
            "must have broken"
          ]
        },
        {
          "n": 5,
          "q": "She walked right past me. She ___ (see) me.",
          "a": [
            "can't have seen / couldn't have seen / mustn't have seen / must not have seen"
          ]
        },
        {
          "n": 6,
          "q": "I can't find my keys. I ___ (leave) them at the office.",
          "a": [
            "might have left / may have left / could have left / must have left"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "The phone is ringing. It ___ be Mom. She always calls at this time.",
      "o": [
        "must",
        "can't",
        "mustn't"
      ],
      "a": 0,
      "why": "강한 확신은 must예요."
    },
    {
      "t": "mc",
      "q": "That ___ be true! I don't believe it.",
      "o": [
        "mustn't",
        "can't",
        "might"
      ],
      "a": 1,
      "why": "그럴 리 없다는 can't예요."
    },
    {
      "t": "mc",
      "q": "He didn't answer. He ___ have been asleep.",
      "o": [
        "might",
        "can",
        "must not to"
      ],
      "a": 0,
      "why": "과거 추측은 might have p.p.예요."
    },
    {
      "t": "order",
      "ko": "비가 온 게 틀림없어.",
      "w": [
        "It",
        "must",
        "have",
        "rained."
      ]
    },
    {
      "t": "order",
      "ko": "택시에 지갑을 두고 내렸을지도 몰라.",
      "w": [
        "I",
        "might",
        "have",
        "left",
        "my",
        "wallet",
        "in",
        "the",
        "taxi."
      ]
    },
    {
      "t": "spot",
      "s": "He's only ten. He mustn't be a teacher.",
      "bad": [
        4
      ],
      "fix": "He's only ten. He can't be a teacher.",
      "why": "추측의 부정은 can't예요."
    },
    {
      "t": "spot",
      "s": "She must forget about the meeting yesterday.",
      "bad": [
        1,
        2
      ],
      "fix": "She must have forgotten about the meeting yesterday.",
      "why": "과거 추측은 must have p.p.예요."
    },
    {
      "t": "write",
      "ko": "그 여행 후라 피곤하겠다.",
      "a": [
        "You must be tired after that trip / You must be tired after the trip"
      ]
    },
    {
      "t": "write",
      "ko": "그녀가 아직 모를 수도 있어.",
      "a": [
        "She might not know yet / She may not know yet"
      ]
    }
  ]
};
