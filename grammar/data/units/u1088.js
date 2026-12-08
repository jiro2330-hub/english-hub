window.UNITS = window.UNITS || {};
window.UNITS[1088] = {
  "num": 1088,
  "hook": "비교급 만들기: 짧은 말은 -er, 긴 말은 more. good → better, bad → worse",
  "timeline": {
    "title": "음절 수로 결정",
    "rows": [
      {
        "label": "1음절",
        "boxes": [
          "old → older",
          "big → bigger"
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "-y",
        "boxes": [
          "easy → easier",
          "busy → busier"
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "2음절 이상",
        "boxes": [
          "expensive → more expensive"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "불규칙",
        "boxes": [
          "good → better",
          "bad → worse",
          "far → farther"
        ],
        "hi": [
          0,
          1,
          2
        ]
      }
    ]
  },
  "form": {
    "head": [
      "형태",
      "규칙",
      "예"
    ],
    "rows": [
      [
        "짧은 말 (1음절)",
        "+ er",
        "cheap → cheaper, fast → faster"
      ],
      [
        "-e로 끝남",
        "+ r",
        "nice → nicer, large → larger"
      ],
      [
        "단모음 + 자음",
        "자음 한 번 더 + er",
        "hot → hotter, thin → thinner"
      ],
      [
        "-y로 끝남",
        "y → ier",
        "happy → happier, early → earlier"
      ],
      [
        "긴 말 (2음절 이상)",
        "more + 원형",
        "more beautiful, more interesting, more slowly"
      ],
      [
        "불규칙",
        "외우기",
        "good/well → better, bad → worse, far → farther (미국)"
      ]
    ],
    "note": "more older (✗) / 미국은 거리에 farther를 주로 써요",
    "modes": {
      "긍정": [
        "It's **colder** today.",
        "This is **more expensive**.",
        "I feel **better** now."
      ],
      "부정": [
        "It isn't **cheaper**.",
        "He doesn't look **older**.",
        "It's not **worse** than before."
      ],
      "의문": [
        "Is it **bigger**?",
        "Which is **more comfortable**?",
        "Are you feeling **better**?"
      ]
    }
  },
  "points": [
    {
      "h": "몸이 나아졌어?",
      "body": "better는 회화에서 정말 자주 써요.",
      "ex": [
        [
          "\"How are you feeling?\" \"Much **better**, thanks.\"",
          "\"몸은 좀 어때?\" \"훨씬 나아졌어, 고마워.\""
        ],
        [
          "The traffic is getting **worse**.",
          "교통이 점점 나빠지고 있어."
        ],
        [
          "Can you speak a little **louder**?",
          "조금 더 크게 말해 줄래?"
        ]
      ],
      "vs": [
        [
          "This one is more cheap.",
          "This one is cheaper."
        ]
      ]
    },
    {
      "h": "-er vs more",
      "body": "짧은 형용사(1음절)는 -er, 긴 형용사(2음절 이상, -y 제외)는 more예요.",
      "ex": [
        [
          "cheap → **cheaper**, big → **bigger**",
          "더 싼, 더 큰"
        ],
        [
          "expensive → **more expensive**",
          "더 비싼"
        ]
      ],
      "vs": [
        [
          "more cheap",
          "cheaper"
        ]
      ]
    },
    {
      "h": "불규칙 비교급",
      "body": "good → better, bad → worse, far → farther는 따로 외워요.",
      "ex": [
        [
          "I feel **better** today.",
          "오늘은 몸이 좀 나아."
        ],
        [
          "The traffic is **worse** than yesterday.",
          "교통이 어제보다 더 나빠."
        ]
      ],
      "vs": [
        [
          "I feel more good now.",
          "I feel better now."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 89: than",
    "Unit 91: 최상급"
  ],
  "next": [
    1089,
    1091
  ],
  "exercises": [
    {
      "id": "B88.1",
      "instr": "비교급으로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "cheap → ___",
          "a": [
            "cheaper"
          ]
        },
        {
          "n": 2,
          "q": "big → ___",
          "a": [
            "bigger"
          ]
        },
        {
          "n": 3,
          "q": "easy → ___",
          "a": [
            "easier"
          ]
        },
        {
          "n": 4,
          "q": "expensive → ___",
          "a": [
            "more expensive"
          ]
        },
        {
          "n": 5,
          "q": "good → ___",
          "a": [
            "better"
          ]
        },
        {
          "n": 6,
          "q": "bad → ___",
          "a": [
            "worse"
          ]
        },
        {
          "n": 7,
          "q": "far → ___",
          "a": [
            "farther / further"
          ]
        }
      ]
    },
    {
      "id": "B88.2",
      "instr": "괄호의 형용사를 비교급으로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "This bag is ___ (heavy) than that one.",
          "a": [
            "heavier"
          ]
        },
        {
          "n": 2,
          "q": "My new job is ___ (interesting).",
          "a": [
            "more interesting"
          ]
        },
        {
          "n": 3,
          "q": "Your English is ___ (good) than mine.",
          "a": [
            "better"
          ]
        },
        {
          "n": 4,
          "q": "It's ___ (hot) today than yesterday.",
          "a": [
            "hotter"
          ]
        },
        {
          "n": 5,
          "q": "The weather is ___ (bad) this week.",
          "a": [
            "worse"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "hot의 비교급은?",
      "o": [
        "hoter",
        "hotter",
        "more hot"
      ],
      "a": 1,
      "why": "단모음 + 자음 → 자음 한 번 더예요."
    },
    {
      "t": "mc",
      "q": "beautiful의 비교급은?",
      "o": [
        "beautifuler",
        "more beautiful",
        "beautifuller"
      ],
      "a": 1,
      "why": "긴 말은 more예요."
    },
    {
      "t": "mc",
      "q": "I feel ___ today than yesterday.",
      "o": [
        "gooder",
        "better",
        "more good"
      ],
      "a": 1,
      "why": "good → better예요."
    },
    {
      "t": "order",
      "ko": "훨씬 나아졌어.",
      "w": [
        "Much",
        "better,",
        "thanks."
      ]
    },
    {
      "t": "order",
      "ko": "교통이 점점 나빠지고 있어.",
      "w": [
        "The",
        "traffic",
        "is",
        "getting",
        "worse."
      ]
    },
    {
      "t": "spot",
      "s": "This phone is more cheap.",
      "bad": [
        3,
        4
      ],
      "fix": "This phone is cheaper.",
      "why": "짧은 말은 -er이에요."
    },
    {
      "t": "spot",
      "s": "My new apartment is more big than my old one.",
      "bad": [
        4,
        5
      ],
      "fix": "My new apartment is bigger than my old one.",
      "why": "짧은 형용사는 -er을 붙여요."
    },
    {
      "t": "write",
      "ko": "오늘 더 추워.",
      "a": [
        "It's colder today / It is colder today"
      ]
    },
    {
      "t": "write",
      "ko": "이게 더 비싸.",
      "a": [
        "This is more expensive / This one is more expensive / It's more expensive"
      ]
    }
  ]
};
