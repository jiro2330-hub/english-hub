window.UNITS = window.UNITS || {};
window.UNITS[1115] = {
  "num": 1115,
  "hook": "명사 뒤에 설명 붙이기: 사람은 who, 사물은 that / which. 미국은 사물에 that을 더 많이 써요",
  "timeline": {
    "title": "명사 + 설명",
    "rows": [
      {
        "label": "사람",
        "boxes": [
          "a woman",
          "who",
          "lives next door"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "사물",
        "boxes": [
          "the bus",
          "that",
          "goes downtown"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "두 문장 → 한 문장",
        "boxes": [
          "I met a man.",
          "He speaks Korean.",
          "→ I met a man who speaks Korean."
        ],
        "hi": [
          2
        ]
      }
    ]
  },
  "form": {
    "head": [
      "",
      "who",
      "that",
      "which"
    ],
    "rows": [
      [
        "사람",
        "✓",
        "✓ (회화)",
        "✗"
      ],
      [
        "사물",
        "✗",
        "✓ (미국에서 가장 흔함)",
        "✓"
      ],
      [
        "주의",
        "설명 안에 대명사 반복 ✗",
        "the man who he lives …(✗)",
        ""
      ]
    ],
    "note": "이 단원은 who / that이 '주어' 역할(who lives, that goes). 생략 불가",
    "modes": {
      "긍정": [
        "I have a friend **who** speaks French.",
        "It's a movie **that** makes you cry.",
        "The woman **who** called you is my boss."
      ],
      "부정": [
        "I don't like people **who** are rude.",
        "The bus **that** goes to the airport didn't come.",
        "He isn't the guy **who** helped me."
      ],
      "의문": [
        "Who's the man **who** is talking to Jake?",
        "Is there a train **that** goes to Boston?",
        "Do you know anyone **who** can fix computers?"
      ]
    }
  },
  "points": [
    {
      "h": "사람 찾기",
      "body": "어떤 사람인지 설명하면서 찾을 때 써요.",
      "ex": [
        [
          "Do you know anyone **who** speaks Japanese?",
          "일본어 하는 사람 알아?"
        ],
        [
          "I'm looking for a phone case **that** fits this model.",
          "이 모델에 맞는 케이스 찾고 있어요."
        ],
        [
          "The guy **who** fixed my car was really nice.",
          "내 차 고쳐 준 사람 정말 친절했어."
        ]
      ],
      "vs": [
        [
          "The man which helped me was kind.",
          "The man who helped me was kind."
        ]
      ]
    },
    {
      "h": "who = 사람, which / that = 사물",
      "body": "사람을 설명할 땐 who, 사물을 설명할 땐 which나 that이에요. 미국에선 that을 많이 써요.",
      "ex": [
        [
          "I have a friend **who** lives in LA.",
          "LA에 사는 친구가 있어."
        ],
        [
          "This is the bus **that** goes downtown.",
          "이게 시내 가는 버스야."
        ]
      ],
      "vs": [
        [
          "The man which called you is here.",
          "The man who called you is here."
        ]
      ]
    },
    {
      "h": "who / that 다음 동사는 앞 명사에 맞춤",
      "body": "who / that 뒤 동사는 앞 명사의 수에 맞춰요.",
      "ex": [
        [
          "a girl who **lives** next door",
          "옆집에 사는 여자아이"
        ],
        [
          "people who **live** in cities",
          "도시에 사는 사람들"
        ]
      ],
      "vs": [
        [
          "I know a man who speak five languages.",
          "I know a man who speaks five languages."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 116: the people we met",
    "Unit 60"
  ],
  "next": [
    1116
  ],
  "exercises": [
    {
      "id": "B115.1",
      "instr": "두 문장을 who 또는 that으로 연결하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I have a brother. He lives in Canada. → I have a brother ___ .",
          "a": [
            "who lives in Canada / that lives in Canada"
          ]
        },
        {
          "n": 2,
          "q": "This is the bus. It goes downtown. → This is the bus ___ .",
          "a": [
            "that goes downtown / which goes downtown"
          ]
        },
        {
          "n": 3,
          "q": "A woman called. She wanted to talk to you. → A woman ___ called.",
          "a": [
            "who wanted to talk to you / that wanted to talk to you"
          ]
        },
        {
          "n": 4,
          "q": "I bought a lamp. It turns on by voice. → I bought a lamp ___ .",
          "a": [
            "that turns on by voice / which turns on by voice"
          ]
        },
        {
          "n": 5,
          "q": "A dentist is a person ___ takes care of your teeth.",
          "a": [
            "who / that"
          ]
        }
      ]
    },
    {
      "id": "B115.2",
      "instr": "who 또는 which / that을 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "She's the woman ___ teaches my son.",
          "a": [
            "who / that"
          ]
        },
        {
          "n": 2,
          "q": "I lost the ring ___ my mom gave me.",
          "a": [
            "that / which"
          ]
        },
        {
          "n": 3,
          "q": "Do you know anyone ___ can fix a car?",
          "a": [
            "who / that"
          ]
        },
        {
          "n": 4,
          "q": "This is the restaurant ___ has the best tacos.",
          "a": [
            "that / which"
          ]
        },
        {
          "n": 5,
          "q": "The people ___ live upstairs are very loud.",
          "a": [
            "who / that"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "The girl ___ lives next door is a nurse.",
      "o": [
        "who",
        "which",
        "what"
      ],
      "a": 0,
      "why": "사람은 who예요."
    },
    {
      "t": "mc",
      "q": "Is there a store ___ sells batteries?",
      "o": [
        "who",
        "that",
        "what"
      ],
      "a": 1,
      "why": "사물은 that이에요."
    },
    {
      "t": "mc",
      "q": "I know a man ___ speaks five languages.",
      "o": [
        "who he",
        "who",
        "which"
      ],
      "a": 1,
      "why": "대명사를 또 넣지 않아요."
    },
    {
      "t": "order",
      "ko": "일본어 하는 사람 알아?",
      "w": [
        "Do",
        "you",
        "know",
        "anyone",
        "who",
        "speaks",
        "Japanese?"
      ]
    },
    {
      "t": "order",
      "ko": "울게 만드는 영화야.",
      "w": [
        "It's",
        "a",
        "movie",
        "that",
        "makes",
        "you",
        "cry."
      ]
    },
    {
      "t": "spot",
      "s": "The man who he called you is my uncle.",
      "bad": [
        3
      ],
      "fix": "The man who called you is my uncle.",
      "why": "who 뒤에 he를 또 쓰지 않아요."
    },
    {
      "t": "spot",
      "s": "I have a friend which lives in Texas.",
      "bad": [4],
      "fix": "I have a friend who lives in Texas.",
      "why": "사람에게는 who (또는 that)를 써요."
    },
    {
      "t": "write",
      "ko": "내 차 고쳐 준 사람 친절했어.",
      "a": [
        "The guy who fixed my car was nice / The man who fixed my car was nice / The guy who fixed my car was really nice / The man who fixed my car was kind / The guy that fixed my car was nice"
      ]
    },
    {
      "t": "write",
      "ko": "나는 무례한 사람이 싫어.",
      "a": [
        "I don't like people who are rude / I don't like rude people / I hate people who are rude / I don't like people that are rude"
      ]
    }
  ]
};
