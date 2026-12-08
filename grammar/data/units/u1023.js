window.UNITS = window.UNITS || {};
window.UNITS[1023] = {
  "num": 1023,
  "hook": "지금 ~되는 중이면 is being + p.p., 이미 ~되었으면 has been + p.p.",
  "timeline": {
    "title": "수리 중 vs 수리 완료",
    "left": "진행 중",
    "right": "완료",
    "scale": [
      {
        "v": 20,
        "label": "is being repaired",
        "sub": "지금 고치는 중"
      },
      {
        "v": 85,
        "label": "has been repaired",
        "sub": "고쳐졌어 (지금 OK)"
      }
    ]
  },
  "form": {
    "head": [
      "",
      "능동",
      "수동"
    ],
    "rows": [
      [
        "진행",
        "They are painting the room.",
        "The room is being painted."
      ],
      [
        "완료",
        "They have painted the room.",
        "The room has been painted."
      ],
      [
        "과거진행",
        "They were building it.",
        "It was being built."
      ]
    ],
    "note": "being은 '진행', been은 '완료'. 철자를 헷갈리지 마세요",
    "modes": {
      "긍정": [
        "My car **is being repaired**.",
        "The road **has been closed**.",
        "Dinner **is being served** now."
      ],
      "부정": [
        "The room **hasn't been cleaned** yet.",
        "It **isn't being used**.",
        "Nobody **has been hurt**."
      ],
      "의문": [
        "**Is** the kitchen **being painted**?",
        "**Has** my order **been sent**?",
        "**Have** the tickets **been sold**?"
      ]
    }
  },
  "points": [
    {
      "h": "택배와 호텔",
      "body": "주문 상태나 공사 안내에서 자주 봐요.",
      "ex": [
        [
          "Your order **has been shipped**.",
          "주문하신 상품이 발송되었습니다."
        ],
        [
          "Sorry, your room **is** still **being cleaned**.",
          "죄송해요, 방을 아직 청소 중이에요."
        ],
        [
          "The elevator **is being repaired**. Please use the stairs.",
          "엘리베이터 수리 중입니다. 계단을 이용하세요."
        ]
      ],
      "vs": [
        [
          "The room is been cleaned.",
          "The room is being cleaned. / The room has been cleaned."
        ]
      ]
    },
    {
      "h": "is being + p.p. = 지금 되는 중",
      "body": "지금 진행 중인 수동은 is / are being + p.p.예요.",
      "ex": [
        [
          "My car **is being fixed**.",
          "내 차는 수리 중이야."
        ],
        [
          "The road **is being repaired**.",
          "도로가 보수 중이야."
        ]
      ],
      "vs": [
        [
          "The house is painting now.",
          "The house is being painted now."
        ]
      ]
    },
    {
      "h": "has been + p.p. = 이미 됐음",
      "body": "결과가 지금 중요한 수동은 has / have been + p.p.예요.",
      "ex": [
        [
          "Your order **has been shipped**.",
          "주문하신 상품이 발송되었습니다."
        ],
        [
          "The meeting **has been canceled**.",
          "회의가 취소됐어."
        ]
      ],
      "vs": [
        [
          "My phone has stolen.",
          "My phone has been stolen."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 22",
    "Unit 24"
  ],
  "next": [
    1022,
    1024
  ],
  "exercises": [
    {
      "id": "B23.1",
      "instr": "Mina의 아파트 상황이에요. is being + p.p. 또는 has been + p.p.로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "The building ___ (paint) this week. It smells!",
          "a": [
            "is being painted"
          ]
        },
        {
          "n": 2,
          "q": "The elevator ___ (fix). It works now.",
          "a": [
            "has been fixed"
          ]
        },
        {
          "n": 3,
          "q": "My package ___ (deliver). It's at the door.",
          "a": [
            "has been delivered"
          ]
        },
        {
          "n": 4,
          "q": "The parking lot ___ (clean) right now, so you can't park there.",
          "a": [
            "is being cleaned"
          ]
        },
        {
          "n": 5,
          "q": "A new store ___ (build) across the street. It opens next year.",
          "a": [
            "is being built"
          ]
        }
      ]
    },
    {
      "id": "B23.2",
      "instr": "is being / has been + 과거분사로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "Your room ___ (clean) right now. Please wait.",
          "a": [
            "is being cleaned"
          ]
        },
        {
          "n": 2,
          "q": "The package ___ (deliver). It's at your door.",
          "a": [
            "has been delivered"
          ]
        },
        {
          "n": 3,
          "q": "The new bridge ___ (build) this year.",
          "a": [
            "is being built"
          ]
        },
        {
          "n": 4,
          "q": "My bike ___ (steal)!",
          "a": [
            "has been stolen"
          ]
        },
        {
          "n": 5,
          "q": "The flight ___ (delay) two hours.",
          "a": [
            "has been delayed"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "My car is ___ repaired right now.",
      "o": [
        "been",
        "being",
        "be"
      ],
      "a": 1,
      "why": "지금 진행 중은 being이에요."
    },
    {
      "t": "mc",
      "q": "Your order has ___ shipped.",
      "o": [
        "been",
        "being",
        "be"
      ],
      "a": 0,
      "why": "완료는 has been이에요."
    },
    {
      "t": "mc",
      "q": "The room ___ cleaned yet.",
      "o": [
        "isn't being",
        "hasn't been",
        "wasn't"
      ],
      "a": 1,
      "why": "yet = 아직 완료 안 됨이에요."
    },
    {
      "t": "order",
      "ko": "엘리베이터가 수리 중이에요.",
      "w": [
        "The",
        "elevator",
        "is",
        "being",
        "repaired."
      ]
    },
    {
      "t": "order",
      "ko": "다친 사람은 없어요.",
      "w": [
        "Nobody",
        "has",
        "been",
        "hurt."
      ]
    },
    {
      "t": "spot",
      "s": "The road is been closed.",
      "bad": [
        2,
        3
      ],
      "fix": "The road has been closed.",
      "why": "완료는 has been + p.p.예요."
    },
    {
      "t": "spot",
      "s": "The kitchen is being clean now.",
      "bad": [
        4
      ],
      "fix": "The kitchen is being cleaned now.",
      "why": "수동태에는 과거분사(cleaned)가 와요."
    },
    {
      "t": "write",
      "ko": "방은 아직 청소 안 됐어.",
      "a": [
        "The room hasn't been cleaned yet / The room has not been cleaned yet"
      ]
    },
    {
      "t": "write",
      "ko": "주문하신 상품이 발송되었습니다.",
      "a": [
        "Your order has been shipped / Your order has been sent"
      ]
    }
  ]
};
