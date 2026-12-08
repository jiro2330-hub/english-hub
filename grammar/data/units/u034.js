window.UNITS = window.UNITS || {};
window.UNITS[34] = {
  "num": 34,
  "hook": "should가 숨어 있는 자리. 제안·주장 동사 뒤, 감정 표현 뒤, 그리고 '혹시'의 should",
  "timeline": {
    "title": "should가 나오는 자리",
    "left": "요구·제안",
    "right": "혹시 모를 일",
    "scale": [
      {
        "v": 10,
        "label": "suggest (that) ~ should",
        "sub": "제안·주장·요구 동사 뒤"
      },
      {
        "v": 45,
        "label": "It's important that ~ should",
        "sub": "중요·필수 형용사 뒤"
      },
      {
        "v": 70,
        "label": "It's strange that ~ should",
        "sub": "감정·놀람 뒤"
      },
      {
        "v": 95,
        "label": "If ~ should / in case ~ should",
        "sub": "혹시 ~하면"
      }
    ]
  },
  "form": {
    "head": [
      "자리",
      "모양",
      "예"
    ],
    "rows": [
      [
        "suggest · insist · recommend · demand",
        "that + 주어 + (should) + 원형",
        "I suggest that he (should) apologize."
      ],
      [
        "important · essential · vital",
        "that + 주어 + (should) + 원형",
        "It's important that everyone (should) be on time."
      ],
      [
        "혹시 ~하면",
        "If ~ should + 원형",
        "If you should see Jun, tell him to call me."
      ]
    ],
    "note": "should를 빼면 동사원형만 남아요: I suggest he apologize (he apologizes 아님)",
    "modes": {
      "긍정": [
        "I suggest that we **leave** early.",
        "She insisted that I **should stay** for dinner.",
        "It's essential that you **be** on time."
      ],
      "부정": [
        "I suggest that you **not tell** anyone.",
        "They recommended that we **shouldn't drive**.",
        "It's important that you **not miss** the deadline."
      ],
      "의문": [
        "What do you suggest we **do**?",
        "Why should I **apologize**? I did nothing wrong!",
        "Who should I **ask**?"
      ]
    }
  },
  "points": [
    {
      "h": "제안·요구 동사 뒤",
      "body": "suggest, insist, recommend, demand 뒤 that절에는 should + 원형이나 동사원형만 써요. 주어가 he여도 -s가 안 붙어요.",
      "ex": [
        [
          "The doctor suggested that I **should rest** for a week.",
          "의사가 일주일 쉬라고 했어."
        ],
        [
          "I insisted that he **take** a taxi home.",
          "나는 그에게 택시 타고 가라고 우겼어."
        ],
        [
          "What do you suggest I **do**?",
          "내가 뭘 하면 좋겠어?"
        ]
      ],
      "vs": [
        [
          "I suggest that he goes home.",
          "I suggest that he go home. / I suggest that he should go home."
        ]
      ]
    },
    {
      "h": "suggest의 다른 모양",
      "body": "suggest 뒤에 to 부정사는 못 와요. -ing나 that절을 써요.",
      "ex": [
        [
          "Jun suggested **going** for a walk.",
          "준이 산책 가자고 했어."
        ],
        [
          "I suggest **that we order** pizza.",
          "피자 시키는 거 어때."
        ]
      ],
      "vs": [
        [
          "She suggested me to rest.",
          "She suggested that I (should) rest."
        ]
      ]
    },
    {
      "h": "혹시 ~하면 (If ... should)",
      "body": "일어날 가능성이 낮다고 볼 때 if 뒤에 should를 넣어요. 공손한 안내문에 자주 나와요.",
      "ex": [
        [
          "If you **should need** anything, just call me.",
          "혹시 필요한 거 있으면 그냥 전화해."
        ],
        [
          "Take an umbrella in case it **should rain**.",
          "혹시 비 올지 모르니 우산 챙겨."
        ]
      ]
    }
  ],
  "traps": [
    "suggest 뒤 that절의 원형은 미국 영어에서 특히 흔해요. 시험에서도 자주 나와요.",
    "Why should I ~?는 '내가 왜 ~해야 해?'라는 반발 표현이에요."
  ],
  "next": [
    33,
    35
  ],
  "exercises": [
    {
      "id": "34.1",
      "instr": "괄호의 동사를 should + 원형 또는 동사원형으로 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "The teacher suggested that Jun ___ (practice) more.",
          "a": [
            "practise / should practise / practice / should practice"
          ]
        },
        {
          "n": 2,
          "q": "My doctor recommended that I ___ (drink) more water.",
          "a": [
            "drink / should drink"
          ]
        },
        {
          "n": 3,
          "q": "She insisted that he ___ (stay) for dinner.",
          "a": [
            "stay / should stay"
          ]
        },
        {
          "n": 4,
          "q": "It's important that everyone ___ (be) on time tomorrow.",
          "a": [
            "be / should be"
          ]
        },
        {
          "n": 5,
          "q": "They demanded that the company ___ (refund) their money.",
          "a": [
            "refund / should refund"
          ]
        },
        {
          "n": 6,
          "q": "What do you suggest we ___ (do) this weekend?",
          "a": [
            "do / should do"
          ]
        }
      ]
    },
    {
      "id": "34.2",
      "instr": "suggest 문장을 완성하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "'Let's eat out tonight,' Mina said.\nMina suggested ___ out.",
          "a": [
            "eating"
          ]
        },
        {
          "n": 2,
          "q": "'Why don't you take a break?' I said to Jun.\nI suggested that Jun ___ a break.",
          "a": [
            "take / should take"
          ]
        },
        {
          "n": 3,
          "q": "'Let's leave early,' he said.\nHe suggested ___ early.",
          "a": [
            "leaving"
          ]
        },
        {
          "n": 4,
          "q": "'You should see a lawyer,' she told me.\nShe suggested that I ___ a lawyer.",
          "a": [
            "see / should see"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I suggest that he ___ more careful.",
      "o": [
        "is",
        "be",
        "to be"
      ],
      "a": 1,
      "why": "suggest that절에는 동사원형(또는 should + 원형)이에요."
    },
    {
      "t": "mc",
      "q": "She suggested ___ to the beach.",
      "o": [
        "to go",
        "going",
        "go"
      ],
      "a": 1,
      "why": "suggest 뒤에는 -ing나 that절이 와요."
    },
    {
      "t": "mc",
      "q": "If you ___ see Jun, tell him I said hi.",
      "o": [
        "should",
        "would",
        "must"
      ],
      "a": 0,
      "why": "'혹시 ~하면'은 If ~ should예요."
    },
    {
      "t": "order",
      "ko": "의사가 일주일 쉬라고 했어.",
      "w": [
        "The",
        "doctor",
        "suggested",
        "that",
        "I",
        "should",
        "rest",
        "for",
        "a",
        "week."
      ]
    },
    {
      "t": "order",
      "ko": "내가 뭘 하면 좋겠어?",
      "w": [
        "What",
        "do",
        "you",
        "suggest",
        "I",
        "do?"
      ]
    },
    {
      "t": "order",
      "ko": "혹시 필요한 거 있으면 전화해.",
      "w": [
        "If",
        "you",
        "should",
        "need",
        "anything,",
        "call",
        "me."
      ]
    },
    {
      "t": "spot",
      "s": "She suggested me to take a break.",
      "bad": [
        2,
        3
      ],
      "fix": "She suggested that I take a break.",
      "why": "suggest 뒤에 '사람 + to부정사'는 못 써요."
    },
    {
      "t": "spot",
      "s": "I insisted that he pays for dinner.",
      "bad": [
        4
      ],
      "fix": "I insisted that he pay for dinner.",
      "why": "insist that절에는 동사원형이에요."
    },
    {
      "t": "write",
      "ko": "준이 산책 가자고 했어.",
      "a": [
        "Jun suggested going for a walk / Jun suggested that we go for a walk / Jun suggested that we should go for a walk / Jun suggested taking a walk"
      ]
    },
    {
      "t": "write",
      "ko": "모두가 제시간에 오는 게 중요해.",
      "a": [
        "It's important that everyone be on time / It is important that everyone be on time / It's important that everyone should be on time / It's important that everyone is on time / It's important for everyone to be on time / It is important for everyone to be on time"
      ]
    },
    {
      "t": "write",
      "ko": "내가 왜 사과해야 해?",
      "a": [
        "Why should I apologize / Why should I apologise / Why should I say sorry / Why do I have to apologize / Why do I have to apologise"
      ]
    }
  ]
};
