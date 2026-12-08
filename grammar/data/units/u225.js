window.UNITS = window.UNITS || {};
window.UNITS[225] = {
  "num": 225,
  "hook": "시제·수동태·-ing/to를 한 지문에서 한꺼번에 고르는 종합 문제",
  "timeline": {
    "title": "동사 자리에서 하는 판단",
    "rows": [
      {
        "label": "1",
        "boxes": [
          "시제는?",
          "현재 / 과거 / 완료 / 미래"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "2",
        "boxes": [
          "능동? 수동?",
          "be + p.p."
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "3",
        "boxes": [
          "동사 뒤 동사?",
          "-ing / to / 원형"
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "확인할 것",
      "질문",
      "예"
    ],
    "rows": [
      [
        "시간 표현",
        "since? ago? now? by the time?",
        "since → 현재완료"
      ],
      [
        "주어가 하는가, 당하는가",
        "The bridge built? → was built",
        "수동태"
      ],
      [
        "앞 동사",
        "enjoy / want / make",
        "-ing / to / 원형"
      ],
      [
        "전치사 뒤",
        "before / without / interested in",
        "-ing"
      ],
      [
        "if / when 절",
        "미래인가?",
        "안에서는 현재형"
      ]
    ],
    "note": "모르는 빈칸은 이 순서로 하나씩 확인해요",
    "modes": {
      "긍정": [
        "The house **was built** in 1900 and **has been** empty since 2010.",
        "I **enjoy reading** before **going** to bed.",
        "When I **get** home, I**'ll call** you."
      ],
      "부정": [
        "The problem **hasn't been solved** yet.",
        "I **didn't want to go**.",
        "He **can't help laughing**."
      ],
      "의문": [
        "When **was** it **built**?",
        "**Have** you **finished packing**?",
        "Why **did** you **decide to leave**?"
      ]
    }
  },
  "points": [
    {
      "h": "한 문장에 판단 세 번",
      "body": "긴 문장은 동사 자리마다 따로 판단해요.",
      "ex": [
        [
          "Since the café **opened** last year, it **has become** famous for **serving** the best coffee in town.",
          "작년에 그 카페가 문을 연 이후로 동네에서 제일 맛있는 커피로 유명해졌어."
        ]
      ]
    }
  ],
  "traps": [
    "복습 9, 19, 23, 24 함께 보기"
  ],
  "next": [
    209,
    219,
    223,
    224
  ],
  "exercises": [
    {
      "id": "R25.1",
      "instr": "블로그 글이에요. 괄호의 동사를 알맞은 형태로 넣으세요. (시제, 수동태, -ing/to 모두 고려)",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "My grandmother's house ___ (build) in 1950.",
          "a": [
            "was built"
          ]
        },
        {
          "n": 2,
          "q": "Nobody ___ (live) there since she died in 2015.",
          "a": [
            "has lived / 's lived / has been living"
          ]
        },
        {
          "n": 3,
          "q": "Last year my parents decided ___ (sell) it.",
          "a": [
            "to sell"
          ]
        },
        {
          "n": 4,
          "q": "But before ___ (sell) it, they wanted it ___ (repair).",
          "a": [
            "selling",
            "repaired"
          ]
        },
        {
          "n": 5,
          "q": "While the workers ___ (fix) the roof, they ___ (find) an old box.",
          "a": [
            "were fixing",
            "found"
          ]
        },
        {
          "n": 6,
          "q": "Inside were letters which my grandfather ___ (write) during the war.",
          "a": [
            "had written / wrote"
          ]
        },
        {
          "n": 7,
          "q": "We ___ (not / sell) the house now. We ___ (turn) it into a small museum next year.",
          "a": [
            "aren't selling / are not selling / won't sell / will not sell / 're not selling",
            "'re going to turn / are going to turn / 're turning / are turning / will turn / 'll turn"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "This bridge ___ in 1990.",
      "o": [
        "built",
        "was built",
        "has built"
      ],
      "a": 1,
      "why": "다리가 지어진 거라 수동태, in 1990이라 과거예요."
    },
    {
      "t": "mc",
      "q": "I'll call you when I ___ home.",
      "o": [
        "will get",
        "get",
        "got"
      ],
      "a": 1,
      "why": "when 절 안은 현재형이에요."
    },
    {
      "t": "mc",
      "q": "She made me ___ the dishes.",
      "o": [
        "to wash",
        "wash",
        "washing"
      ],
      "a": 1,
      "why": "make + 사람 + 원형이에요."
    },
    {
      "t": "order",
      "ko": "그 카페는 작년에 문을 연 이후로 유명해졌어.",
      "w": [
        "Since",
        "the",
        "café",
        "opened",
        "last",
        "year,",
        "it",
        "has",
        "become",
        "famous."
      ]
    },
    {
      "t": "order",
      "ko": "자기 전에 책 읽는 걸 좋아해.",
      "w": [
        "I",
        "enjoy",
        "reading",
        "before",
        "going",
        "to",
        "bed."
      ]
    },
    {
      "t": "spot",
      "s": "The letter was wrote by my grandfather.",
      "bad": [
        3
      ],
      "fix": "The letter was written by my grandfather.",
      "why": "수동태는 be + p.p.예요."
    },
    {
      "t": "spot",
      "s": "I decided selling my old car.",
      "bad": [
        2
      ],
      "fix": "I decided to sell my old car.",
      "why": "decide는 to예요."
    },
    {
      "t": "write",
      "ko": "그 문제는 아직 해결되지 않았어.",
      "a": [
        "The problem hasn't been solved yet / The problem has not been solved yet / The problem hasn't been fixed yet"
      ]
    },
    {
      "t": "write",
      "ko": "짐 다 쌌어?",
      "a": [
        "Have you finished packing / Did you finish packing"
      ]
    }
  ]
};
