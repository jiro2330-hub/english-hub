window.UNITS = window.UNITS || {};
window.UNITS[2045] = {
  "num": 2045,
  "hook": "관사 고르기 1: 처음 나오는 건 a, 둘 다 아는 건 the, 일반적인 복수·불가산은 무관사",
  "timeline": {
    "title": "관사의 세 갈래",
    "rows": [
      {
        "label": "a / an",
        "boxes": [
          "I saw",
          "a",
          "great movie."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "the",
        "boxes": [
          "The",
          "movie was about space."
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "무관사",
        "boxes": [
          "I love",
          "movies."
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "상황",
      "관사",
      "예"
    ],
    "rows": [
      [
        "처음 언급, 여럿 중 하나",
        "a / an",
        "There's a problem."
      ],
      [
        "이미 언급, 상황상 유일",
        "the",
        "The problem is serious. Can you close the window?"
      ],
      [
        "일반적인 복수·불가산",
        "무관사",
        "Dogs are loyal. Water is essential."
      ],
      [
        "특정한 복수·불가산",
        "the",
        "The dogs next door bark all night."
      ],
      [
        "유일한 것",
        "the",
        "the sun, the internet, the president"
      ],
      [
        "직업·설명",
        "a / an",
        "She's an engineer. It's a great idea."
      ]
    ],
    "note": "같은 명사도 일반 vs 특정에 따라 갈려요: Coffee is popular. / The coffee here is terrible.",
    "modes": {
      "긍정": [
        "I bought **a** car. **The** car is red.",
        "**Life** is short.",
        "**The** life of a nurse is hard."
      ],
      "부정": [
        "I don't have **a** car.",
        "**Money** doesn't buy happiness.",
        "**The** money isn't in the account."
      ],
      "의문": [
        "Is there **a** pharmacy nearby?",
        "Where's **the** remote?",
        "Do you like **jazz**?"
      ]
    }
  },
  "points": [
    {
      "h": "일반 vs 특정",
      "body": "the를 붙이면 '바로 그것'으로 범위가 좁아져요.",
      "ex": [
        [
          "**Teachers** deserve higher salaries.",
          "교사들은 더 높은 급여를 받아야 해. (일반)"
        ],
        [
          "**The teachers** at my kid's school are amazing.",
          "우리 애 학교 선생님들은 훌륭해. (특정)"
        ],
        [
          "I heard **a** strange noise. **The** noise came from the basement.",
          "이상한 소리가 났어. 지하실에서 났어."
        ]
      ],
      "vs": [
        [
          "The life is beautiful.",
          "Life is beautiful."
        ]
      ]
    },
    {
      "h": "the + 최상급 / 서수 / only / same",
      "body": "하나로 정해지는 말 앞엔 the가 붙어요.",
      "ex": [
        [
          "It's **the best** pizza in town.",
          "동네 최고의 피자야."
        ],
        [
          "We were **the first** people there.",
          "우리가 거기 처음 온 사람들이었어."
        ]
      ],
      "vs": [
        [
          "She's best student in class.",
          "She's the best student in class."
        ]
      ]
    },
    {
      "h": "상황상 아는 것 = the",
      "body": "같은 집·사무실에서 하나뿐인 것은 처음 말해도 the예요.",
      "ex": [
        [
          "Can you take out **the trash**?",
          "쓰레기 좀 버려 줄래?"
        ],
        [
          "Where's **the remote**?",
          "리모컨 어디 있어?"
        ]
      ],
      "vs": [
        [
          "Can you turn off a light?",
          "Can you turn off the light?"
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2046, 2047",
    "Unit 2044"
  ],
  "next": [
    2046,
    2047
  ],
  "exercises": [
    {
      "id": "A45.1",
      "instr": "a / an / the를 넣거나, 필요 없으면 - 를 쓰세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "___ coffee is the most popular drink in the office.",
          "a": [
            "-"
          ]
        },
        {
          "n": 2,
          "q": "___ coffee at this café is too bitter.",
          "a": [
            "The"
          ]
        },
        {
          "n": 3,
          "q": "My sister is ___ architect in Chicago.",
          "a": [
            "an"
          ]
        },
        {
          "n": 4,
          "q": "I saw ___ accident on the freeway. ___ driver was OK.",
          "a": [
            "an",
            "The"
          ]
        },
        {
          "n": 5,
          "q": "___ smartphones have changed how we communicate.",
          "a": [
            "-"
          ]
        },
        {
          "n": 6,
          "q": "Can you turn off ___ lights when you leave?",
          "a": [
            "the"
          ]
        }
      ]
    },
    {
      "id": "A45.2",
      "instr": "a / an / the / - 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "Who's ___ tallest player on the team?",
          "a": [
            "the"
          ]
        },
        {
          "n": 2,
          "q": "I need ___ new laptop for school.",
          "a": [
            "a"
          ]
        },
        {
          "n": 3,
          "q": "___ honesty is important in a relationship.",
          "a": [
            "-"
          ]
        },
        {
          "n": 4,
          "q": "Can you pass me ___ salt?",
          "a": [
            "the"
          ]
        },
        {
          "n": 5,
          "q": "He was ___ only person who called me.",
          "a": [
            "the"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "___ are man's best friend.",
      "o": [
        "The dogs",
        "Dogs",
        "A dogs"
      ],
      "a": 1,
      "why": "일반적인 복수는 무관사예요."
    },
    {
      "t": "mc",
      "q": "I have ___ idea!",
      "o": [
        "a",
        "an",
        "the"
      ],
      "a": 1,
      "why": "처음 언급 + 모음 소리 = an이에요."
    },
    {
      "t": "mc",
      "q": "___ internet has changed everything.",
      "o": [
        "An",
        "The",
        "—"
      ],
      "a": 1,
      "why": "유일한 것은 the예요."
    },
    {
      "t": "order",
      "ko": "인생은 짧아.",
      "w": [
        "Life",
        "is",
        "short."
      ]
    },
    {
      "t": "order",
      "ko": "리모컨 어디 있어?",
      "w": [
        "Where's",
        "the",
        "remote?"
      ]
    },
    {
      "t": "spot",
      "s": "The money can't buy happiness.",
      "bad": [
        0
      ],
      "fix": "Money can't buy happiness.",
      "why": "일반적인 돈은 무관사예요."
    },
    {
      "t": "spot",
      "s": "Can you feed a dog while I'm out?",
      "bad": [
        3
      ],
      "fix": "Can you feed the dog while I'm out?",
      "why": "우리 집 개처럼 서로 아는 대상은 the예요."
    },
    {
      "t": "write",
      "ko": "그녀는 엔지니어야.",
      "a": [
        "She's an engineer / She is an engineer"
      ]
    },
    {
      "t": "write",
      "ko": "이 근처에 약국 있어요?",
      "a": [
        "Is there a pharmacy near here / Is there a pharmacy nearby / Is there a pharmacy around here / Is there a drugstore nearby"
      ]
    }
  ]
};
