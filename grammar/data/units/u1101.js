window.UNITS = window.UNITS || {};
window.UNITS[1101] = {
  "num": 1101,
  "hook": "in = 경계 안, on = 표면에 붙어서, at = 한 지점. 그림을 떠올리면 쉬워요",
  "timeline": {
    "title": "공간 전치사",
    "rows": [
      {
        "label": "in",
        "boxes": [
          "in the box",
          "in the kitchen",
          "in Chicago"
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "on",
        "boxes": [
          "on the table",
          "on the wall",
          "on the floor"
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "at",
        "boxes": [
          "at the door",
          "at the bus stop",
          "at the light"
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
      "말",
      "느낌",
      "예"
    ],
    "rows": [
      [
        "in",
        "안쪽, 경계가 있는 공간",
        "in a room, in the car, in the park, in the water, in a line"
      ],
      [
        "on",
        "면 위·벽·선 위",
        "on the desk, on the ceiling, on the menu, on page 5"
      ],
      [
        "at",
        "한 점, 위치",
        "at the corner, at the front desk, at the top of the page"
      ],
      [
        "in the corner vs at the corner",
        "방 구석 / 길모퉁이",
        "There's a chair in the corner. The café is at the corner."
      ]
    ],
    "note": "in a picture, in the sky, in bed / on a list, on the left",
    "modes": {
      "긍정": [
        "Your keys are **on** the table.",
        "She's waiting **at** the door.",
        "There's milk **in** the fridge."
      ],
      "부정": [
        "It's not **in** my bag.",
        "Don't sit **on** the floor.",
        "Nobody's **at** the front desk."
      ],
      "의문": [
        "What's **on** the menu?",
        "Who's **in** the picture?",
        "Turn left **at** the light?"
      ]
    }
  },
  "points": [
    {
      "h": "물건 찾기",
      "body": "어디에 뒀는지 말할 때 세 전치사가 다 나와요.",
      "ex": [
        [
          "\"Where's my phone?\" \"It's **on** the couch.\"",
          "\"내 폰 어디 있어?\" \"소파 위에.\""
        ],
        [
          "The kids are playing **in** the backyard.",
          "애들이 뒷마당에서 놀고 있어."
        ],
        [
          "Turn right **at** the next light.",
          "다음 신호등에서 우회전하세요."
        ]
      ],
      "vs": [
        [
          "The picture is in the wall.",
          "The picture is on the wall."
        ]
      ]
    },
    {
      "h": "in = 안, on = 위·표면, at = 지점",
      "body": "공간 안은 in, 표면에 붙어 있으면 on, 특정 지점은 at이에요.",
      "ex": [
        [
          "The keys are **in** my bag.",
          "열쇠는 가방 안에 있어."
        ],
        [
          "There's a picture **on** the wall.",
          "벽에 그림이 걸려 있어."
        ]
      ],
      "vs": [
        [
          "The cup is in the table.",
          "The cup is on the table."
        ]
      ]
    },
    {
      "h": "at the door / at the bus stop",
      "body": "문, 정류장, 신호등처럼 한 지점은 at이에요.",
      "ex": [
        [
          "Someone is **at** the door.",
          "누가 문 앞에 왔어."
        ],
        [
          "Turn left **at** the light.",
          "신호등에서 좌회전해."
        ]
      ],
      "vs": [
        [
          "Wait for me in the bus stop.",
          "Wait for me at the bus stop."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 102: at work, in the hospital",
    "Unit 104: next to, between"
  ],
  "next": [
    1102,
    1104
  ],
  "exercises": [
    {
      "id": "B101.1",
      "instr": "in / on / at 중 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "There's a beautiful picture ___ the wall.",
          "a": [
            "on"
          ]
        },
        {
          "n": 2,
          "q": "I left my umbrella ___ the car.",
          "a": [
            "in"
          ]
        },
        {
          "n": 3,
          "q": "Someone is ___ the door. Can you get it?",
          "a": [
            "at"
          ]
        },
        {
          "n": 4,
          "q": "Your glasses are ___ the kitchen table.",
          "a": [
            "on"
          ]
        },
        {
          "n": 5,
          "q": "Turn left ___ the corner of 5th and Main.",
          "a": [
            "at"
          ]
        },
        {
          "n": 6,
          "q": "What's that bird ___ the sky?",
          "a": [
            "in"
          ]
        }
      ]
    },
    {
      "id": "B101.2",
      "instr": "in / on / at 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "Your phone is ___ the kitchen table.",
          "a": [
            "on"
          ]
        },
        {
          "n": 2,
          "q": "There's some milk ___ the fridge.",
          "a": [
            "in"
          ]
        },
        {
          "n": 3,
          "q": "I'll meet you ___ the entrance.",
          "a": [
            "at"
          ]
        },
        {
          "n": 4,
          "q": "There's a stain ___ your shirt.",
          "a": [
            "on"
          ]
        },
        {
          "n": 5,
          "q": "The kids are playing ___ the yard.",
          "a": [
            "in"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "The clock is ___ the wall.",
      "o": [
        "in",
        "on",
        "at"
      ],
      "a": 1,
      "why": "벽에 붙어 있으면 on이에요."
    },
    {
      "t": "mc",
      "q": "We waited ___ the bus stop.",
      "o": [
        "in",
        "on",
        "at"
      ],
      "a": 2,
      "why": "한 지점은 at이에요."
    },
    {
      "t": "mc",
      "q": "The kids are swimming ___ the pool.",
      "o": [
        "in",
        "on",
        "at"
      ],
      "a": 0,
      "why": "물 안은 in이에요."
    },
    {
      "t": "order",
      "ko": "소파 위에 있어.",
      "w": [
        "It's",
        "on",
        "the",
        "couch."
      ]
    },
    {
      "t": "order",
      "ko": "다음 신호등에서 우회전하세요.",
      "w": [
        "Turn",
        "right",
        "at",
        "the",
        "next",
        "light."
      ]
    },
    {
      "t": "spot",
      "s": "There's a spider in the ceiling.",
      "bad": [
        3
      ],
      "fix": "There's a spider on the ceiling.",
      "why": "천장 면에 붙어 있으면 on이에요."
    },
    {
      "t": "spot",
      "s": "There's a fly at the ceiling.",
      "bad": [
        3
      ],
      "fix": "There's a fly on the ceiling.",
      "why": "천장 표면에 붙어 있으면 on이에요."
    },
    {
      "t": "write",
      "ko": "냉장고에 우유 있어.",
      "a": [
        "There's milk in the fridge / There is milk in the fridge / There's some milk in the fridge"
      ]
    },
    {
      "t": "write",
      "ko": "메뉴에 뭐 있어?",
      "a": [
        "What's on the menu / What is on the menu"
      ]
    }
  ]
};
