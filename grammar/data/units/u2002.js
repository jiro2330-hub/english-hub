window.UNITS = window.UNITS || {};
window.UNITS[2002] = {
  "num": 2002,
  "hook": "상태동사(know, believe, own, seem)는 보통 진행형 불가. 단, 뜻이 '행동'으로 바뀌면 진행형 OK",
  "timeline": {
    "title": "같은 동사, 다른 뜻",
    "rows": [
      {
        "label": "think",
        "boxes": [
          "I think it's great. (의견)",
          "I'm thinking about it. (고민 중)"
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "have",
        "boxes": [
          "She has a car. (소유)",
          "She's having lunch. (먹는 중)"
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "see",
        "boxes": [
          "I see what you mean. (이해)",
          "I'm seeing a therapist. (만나는 중)"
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
      "동사",
      "상태 (현재형)",
      "행동 (진행형 OK)"
    ],
    "rows": [
      [
        "think",
        "의견: I think so.",
        "고민: I'm thinking of quitting."
      ],
      [
        "have",
        "소유·관계: I have two kids.",
        "경험·행동: We're having a party."
      ],
      [
        "see",
        "보다·이해하다",
        "만나다·사귀다: Is he seeing anyone?"
      ],
      [
        "be",
        "성격: He is rude.",
        "일시적 행동: He's being rude today."
      ],
      [
        "taste / smell / weigh",
        "성질: It tastes salty.",
        "행동: She's tasting the sauce."
      ],
      [
        "feel / hurt / look",
        "둘 다 비슷 (진행형 흔함)",
        "How are you feeling? / My back is hurting."
      ]
    ],
    "note": "love: I love it (상태). 광고 'I'm loving it'은 일시적 강조",
    "modes": {
      "긍정": [
        "I **think** you're right.",
        "I**'m thinking** about moving.",
        "He**'s being** really nice today."
      ],
      "부정": [
        "I **don't understand** the question.",
        "We**'re not having** a good time.",
        "This **doesn't belong** to me."
      ],
      "의문": [
        "What **do** you **think**?",
        "What **are** you **thinking** about?",
        "**Are** you **seeing** anyone?"
      ]
    }
  },
  "points": [
    {
      "h": "be + being",
      "body": "평소 성격이 아니라 지금 일부러 그렇게 행동할 때 being을 써요.",
      "ex": [
        [
          "You**'re being** ridiculous. Calm down.",
          "너 지금 말도 안 되게 굴고 있어. 진정해."
        ],
        [
          "The kids **are being** unusually quiet. What are they up to?",
          "애들이 이상하게 조용하네. 뭘 꾸미는 거지?"
        ]
      ],
      "vs": [
        [
          "I'm knowing the answer.",
          "I know the answer."
        ]
      ]
    },
    {
      "h": "think / have / see의 두 얼굴",
      "body": "상태 의미(생각하다=의견, 가지다, 이해하다)는 현재형, 행동 의미(곰곰이 생각하다, 먹다, 만나다)는 진행형이 돼요.",
      "ex": [
        [
          "I **think** it's a good idea. (의견)",
          "좋은 생각인 것 같아."
        ],
        [
          "I'**m thinking** about quitting. (고민 중)",
          "그만둘까 생각 중이야."
        ],
        [
          "I'**m seeing** a doctor tomorrow. (만나다)",
          "내일 병원 가."
        ]
      ],
      "vs": [
        [
          "I'm thinking you're right.",
          "I think you're right."
        ]
      ]
    },
    {
      "h": "감각동사 look / feel",
      "body": "look(~해 보이다), feel(기분)은 현재형·진행형 둘 다 비슷한 뜻으로 써요. 다만 taste, smell(맛·냄새가 나다)은 현재형이에요.",
      "ex": [
        [
          "You **look** / You'**re looking** great!",
          "너 좋아 보인다!"
        ],
        [
          "This soup **tastes** amazing.",
          "이 수프 정말 맛있어."
        ]
      ],
      "vs": [
        [
          "This pizza is tasting good.",
          "This pizza tastes good."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2001",
    "need, want, prefer, own, belong, consist는 거의 항상 현재형"
  ],
  "next": [
    2001,
    2006
  ],
  "exercises": [
    {
      "id": "A2.1",
      "instr": "괄호의 동사를 현재형 또는 현재진행으로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I ___ (think) this is the best pizza in Brooklyn.",
          "a": [
            "think"
          ]
        },
        {
          "n": 2,
          "q": "\"You look worried.\" \"I ___ (think) about my job interview.\"",
          "a": [
            "'m thinking / am thinking"
          ]
        },
        {
          "n": 3,
          "q": "This car ___ (belong) to my uncle.",
          "a": [
            "belongs"
          ]
        },
        {
          "n": 4,
          "q": "We ___ (have) a barbecue on Saturday. Want to come?",
          "a": [
            "'re having / are having"
          ]
        },
        {
          "n": 5,
          "q": "He's usually polite, but he ___ (be) really rude today.",
          "a": [
            "'s being / is being"
          ]
        },
        {
          "n": 6,
          "q": "This soup ___ (taste) amazing. What's in it?",
          "a": [
            "tastes"
          ]
        }
      ]
    },
    {
      "id": "A2.2",
      "instr": "괄호의 동사를 현재형 또는 현재진행으로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "\"What are you doing?\" \"I ___ (think) about my trip.\"",
          "a": [
            "'m thinking / am thinking"
          ]
        },
        {
          "n": 2,
          "q": "I ___ (think) you should call her.",
          "a": [
            "think"
          ]
        },
        {
          "n": 3,
          "q": "We ___ (have) dinner right now. Can I call you back?",
          "a": [
            "'re having / are having"
          ]
        },
        {
          "n": 4,
          "q": "She ___ (have) two brothers.",
          "a": [
            "has"
          ]
        },
        {
          "n": 5,
          "q": "This coffee ___ (smell) great.",
          "a": [
            "smells"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I ___ what you mean.",
      "o": [
        "see",
        "am seeing",
        "sees"
      ],
      "a": 0,
      "why": "이해하다의 see는 상태예요."
    },
    {
      "t": "mc",
      "q": "Look! She ___ the soup to check the salt.",
      "o": [
        "tastes",
        "is tasting",
        "taste"
      ],
      "a": 1,
      "why": "맛을 보는 행동은 진행형 OK예요."
    },
    {
      "t": "mc",
      "q": "This laptop ___ to the company.",
      "o": [
        "belongs",
        "is belonging",
        "belong"
      ],
      "a": 0,
      "why": "belong은 상태동사예요."
    },
    {
      "t": "order",
      "ko": "그만두는 걸 고민 중이야.",
      "w": [
        "I'm",
        "thinking",
        "of",
        "quitting."
      ]
    },
    {
      "t": "order",
      "ko": "너 지금 말도 안 되게 굴고 있어.",
      "w": [
        "You're",
        "being",
        "ridiculous."
      ]
    },
    {
      "t": "spot",
      "s": "I'm not understanding this email.",
      "bad": [
        1,
        2
      ],
      "fix": "I don't understand this email.",
      "why": "understand는 진행형으로 잘 안 써요."
    },
    {
      "t": "spot",
      "s": "The milk is smelling bad.",
      "bad": [
        2,
        3
      ],
      "fix": "The milk smells bad.",
      "why": "냄새가 나다(상태)는 현재형이에요."
    },
    {
      "t": "write",
      "ko": "만나는 사람 있어?",
      "a": [
        "Are you seeing anyone / Are you seeing somebody / Are you seeing someone"
      ]
    },
    {
      "t": "write",
      "ko": "어떻게 생각해?",
      "a": [
        "What do you think"
      ]
    }
  ]
};
