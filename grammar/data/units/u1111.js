window.UNITS = window.UNITS || {};
window.UNITS[1111] = {
  "num": 1111,
  "hook": "문장 잇기: and 그리고, but 그런데, or 또는, so 그래서(결과), because 왜냐하면(이유)",
  "timeline": {
    "title": "두 문장 연결",
    "rows": [
      {
        "label": "결과",
        "boxes": [
          "I was tired,",
          "so",
          "I went to bed."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "이유",
        "boxes": [
          "I went to bed",
          "because",
          "I was tired."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "반대",
        "boxes": [
          "It's small,",
          "but",
          "it's cozy."
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "말",
      "뜻",
      "예"
    ],
    "rows": [
      [
        "and",
        "그리고",
        "I had pasta, and Mina had pizza."
      ],
      [
        "but",
        "그런데, 하지만",
        "It's expensive, but it's worth it."
      ],
      [
        "or",
        "또는",
        "Do you want tea or coffee?"
      ],
      [
        "so",
        "그래서 (결과)",
        "It was raining, so we stayed home."
      ],
      [
        "because",
        "왜냐하면 (이유)",
        "We stayed home because it was raining."
      ],
      [
        "쉼표",
        "두 문장을 이을 때 and / but / so 앞에",
        "I called, but nobody answered."
      ]
    ],
    "note": "because와 so를 한 문장에 같이 쓰지 않아요",
    "modes": {
      "긍정": [
        "I was hungry, **so** I ordered pizza.",
        "I ordered pizza **because** I was hungry.",
        "Jun **and** Mina are coming."
      ],
      "부정": [
        "I called her, **but** she didn't answer.",
        "I didn't go **because** I was sick.",
        "Don't eat **or** drink in the library."
      ],
      "의문": [
        "Why are you late? — **Because** the bus was late.",
        "Rice **or** noodles?",
        "Do you want to stay **or** go?"
      ]
    }
  },
  "points": [
    {
      "h": "지각 변명",
      "body": "이유는 because, 결과는 so.",
      "ex": [
        [
          "Sorry I'm late. I missed the bus, **so** I took a taxi.",
          "늦어서 미안. 버스를 놓쳐서 택시 탔어."
        ],
        [
          "I'm late **because** there was a lot of traffic.",
          "차가 많이 막혀서 늦었어."
        ],
        [
          "It's small, **but** it's a great apartment.",
          "작지만 정말 좋은 아파트야."
        ]
      ],
      "vs": [
        [
          "Because I was tired, so I slept.",
          "I was tired, so I slept. / Because I was tired, I slept."
        ]
      ]
    },
    {
      "h": "so = 그래서 (결과), because = 왜냐하면 (이유)",
      "body": "so 뒤에는 결과, because 뒤에는 이유가 와요.",
      "ex": [
        [
          "It was raining, **so** we stayed home.",
          "비가 와서 집에 있었어."
        ],
        [
          "We stayed home **because** it was raining.",
          "비가 왔기 때문에 집에 있었어."
        ]
      ],
      "vs": [
        [
          "I was tired, because I went to bed.",
          "I was tired, so I went to bed."
        ]
      ]
    },
    {
      "h": "but = 하지만, or = 또는",
      "body": "but은 반대 내용, or는 선택이에요.",
      "ex": [
        [
          "I like tea, **but** I don't like coffee.",
          "차는 좋아하지만 커피는 안 좋아해."
        ],
        [
          "Do you want pizza **or** pasta?",
          "피자 먹을래, 파스타 먹을래?"
        ]
      ],
      "vs": [
        [
          "Do you want tea and coffee? (선택이면)",
          "Do you want tea or coffee?"
        ]
      ]
    }
  ],
  "traps": [
    "Unit 112: when",
    "Unit 113: if"
  ],
  "next": [
    1112,
    1113
  ],
  "exercises": [
    {
      "id": "B111.1",
      "instr": "Jake의 하루예요. and / but / or / so / because 중 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I woke up late, ___ I missed the bus.",
          "a": [
            "so"
          ]
        },
        {
          "n": 2,
          "q": "I took a taxi ___ I didn't want to be late.",
          "a": [
            "because"
          ]
        },
        {
          "n": 3,
          "q": "The taxi was fast, ___ it was really expensive.",
          "a": [
            "but"
          ]
        },
        {
          "n": 4,
          "q": "At lunch, I had a sandwich ___ a salad.",
          "a": [
            "and"
          ]
        },
        {
          "n": 5,
          "q": "Tomorrow I'll take the bus ___ the subway. No more taxis!",
          "a": [
            "or"
          ]
        }
      ]
    },
    {
      "id": "B111.2",
      "instr": "and / but / or / so / because 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "I was hungry, ___ I made a sandwich.",
          "a": [
            "so"
          ]
        },
        {
          "n": 2,
          "q": "She's not here ___ she's sick.",
          "a": [
            "because"
          ]
        },
        {
          "n": 3,
          "q": "I called him, ___ he didn't answer.",
          "a": [
            "but"
          ]
        },
        {
          "n": 4,
          "q": "Do you want to walk ___ take the bus?",
          "a": [
            "or"
          ]
        },
        {
          "n": 5,
          "q": "I went to the store ___ bought some milk.",
          "a": [
            "and"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I was thirsty, ___ I drank some water.",
      "o": [
        "because",
        "so",
        "but"
      ],
      "a": 1,
      "why": "결과는 so예요."
    },
    {
      "t": "mc",
      "q": "I'm happy ___ it's Friday.",
      "o": [
        "so",
        "because",
        "or"
      ],
      "a": 1,
      "why": "이유는 because예요."
    },
    {
      "t": "mc",
      "q": "It's old, ___ it still works.",
      "o": [
        "but",
        "so",
        "or"
      ],
      "a": 0,
      "why": "반대 내용은 but이에요."
    },
    {
      "t": "order",
      "ko": "버스를 놓쳐서 택시 탔어.",
      "w": [
        "I",
        "missed",
        "the",
        "bus,",
        "so",
        "I",
        "took",
        "a",
        "taxi."
      ]
    },
    {
      "t": "order",
      "ko": "차가 막혀서 늦었어.",
      "w": [
        "I'm",
        "late",
        "because",
        "there",
        "was",
        "a",
        "lot",
        "of",
        "traffic."
      ]
    },
    {
      "t": "spot",
      "s": "Because it was late, so I went home.",
      "bad": [
        4
      ],
      "fix": "Because it was late, I went home.",
      "why": "because와 so를 같이 쓰지 않아요."
    },
    {
      "t": "spot",
      "s": "I missed the bus, because I was late for work.",
      "bad": [
        4
      ],
      "fix": "I missed the bus, so I was late for work.",
      "why": "결과를 말할 땐 so예요."
    },
    {
      "t": "write",
      "ko": "피곤해서 일찍 잤어.",
      "a": [
        "I was tired, so I went to bed early / I went to bed early because I was tired / I was tired so I went to bed early"
      ]
    },
    {
      "t": "write",
      "ko": "차 아니면 커피?",
      "a": [
        "Tea or coffee"
      ]
    }
  ]
};
