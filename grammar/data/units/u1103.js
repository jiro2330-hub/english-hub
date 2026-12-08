window.UNITS = window.UNITS || {};
window.UNITS[1103] = {
  "num": 1103,
  "hook": "가는 방향은 to, 도착해서 있는 곳은 in / at. arrive in(도시) / arrive at(건물·지점)",
  "timeline": {
    "title": "이동 → 도착",
    "rows": [
      {
        "label": "이동",
        "boxes": [
          "I'm going",
          "to",
          "Chicago."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "있음",
        "boxes": [
          "I'm",
          "in",
          "Chicago."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "도착",
        "boxes": [
          "arrive",
          "in Chicago / at the airport"
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "",
      "모양",
      "예"
    ],
    "rows": [
      [
        "이동",
        "go / come / walk / fly + to",
        "go to the bank, fly to Miami"
      ],
      [
        "있음",
        "be + in / at",
        "be in Miami, be at the bank"
      ],
      [
        "home",
        "go home / be (at) home (to ✗)",
        "I went home early."
      ],
      [
        "arrive",
        "arrive in + 도시·나라 / arrive at + 건물·공항",
        "We arrived in LA at 3."
      ],
      [
        "get",
        "get to + 장소 / get home",
        "How do I get to the station?"
      ]
    ],
    "note": "arrive to (✗) → arrive in / at",
    "modes": {
      "긍정": [
        "We flew **to** Denver.",
        "I'm **in** Denver now.",
        "We arrived **at** the hotel late."
      ],
      "부정": [
        "I didn't go **to** work.",
        "She isn't **at** school today.",
        "We didn't arrive **in** Boston until 10."
      ],
      "의문": [
        "Have you been **to** Mexico?",
        "When did you arrive **in** New York?",
        "What time do we get **to** the airport?"
      ]
    }
  },
  "points": [
    {
      "h": "여행 일정",
      "body": "출발·도착 문장에서 전치사가 계속 바뀌어요.",
      "ex": [
        [
          "We left Seoul on Monday and arrived **in** San Francisco the same day.",
          "월요일에 서울을 떠나 같은 날 샌프란시스코에 도착했어."
        ],
        [
          "Then we drove **to** Los Angeles.",
          "그다음 LA까지 운전해 갔어."
        ],
        [
          "I'm going **home** now.",
          "나 이제 집에 가."
        ]
      ],
      "vs": [
        [
          "We arrived to the airport at 5.",
          "We arrived at the airport at 5."
        ]
      ]
    },
    {
      "h": "go to / arrive in·at",
      "body": "이동은 go to, 도착은 arrive in(도시·나라) / arrive at(건물·공항)이에요.",
      "ex": [
        [
          "We **arrived in** Chicago at noon.",
          "정오에 시카고에 도착했어."
        ],
        [
          "We **arrived at** the hotel at 3.",
          "3시에 호텔에 도착했어."
        ]
      ],
      "vs": [
        [
          "We arrived to the airport.",
          "We arrived at the airport."
        ]
      ]
    },
    {
      "h": "get to / home",
      "body": "get to는 '도착하다'예요. home 앞에는 to를 쓰지 않아요.",
      "ex": [
        [
          "How do I **get to** the station?",
          "역에 어떻게 가요?"
        ],
        [
          "What time did you **get home**?",
          "몇 시에 집에 왔어?"
        ]
      ],
      "vs": [
        [
          "I got to home late.",
          "I got home late."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 102",
    "Unit 72: go home"
  ],
  "next": [
    1102,
    1105
  ],
  "exercises": [
    {
      "id": "B103.1",
      "instr": "to / in / at 중 넣거나, 필요 없으면 - 를 쓰세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Mina is flying ___ New York tomorrow.",
          "a": [
            "to"
          ]
        },
        {
          "n": 2,
          "q": "She will arrive ___ JFK Airport at 6.",
          "a": [
            "at"
          ]
        },
        {
          "n": 3,
          "q": "Her brother lives ___ Brooklyn.",
          "a": [
            "in"
          ]
        },
        {
          "n": 4,
          "q": "After the party, we walked ___ home.",
          "a": [
            "-"
          ]
        },
        {
          "n": 5,
          "q": "What time did you arrive ___ Boston?",
          "a": [
            "in"
          ]
        },
        {
          "n": 6,
          "q": "I'm going ___ the gym after work.",
          "a": [
            "to"
          ]
        }
      ]
    },
    {
      "id": "B103.2",
      "instr": "to / in / at / - 중 알맞게 넣으세요. (필요 없으면 -)",
      "items": [
        {
          "n": 1,
          "q": "We arrived ___ Miami last night.",
          "a": [
            "in"
          ]
        },
        {
          "n": 2,
          "q": "I'm going ___ the bank.",
          "a": [
            "to"
          ]
        },
        {
          "n": 3,
          "q": "What time did you get ___ home?",
          "a": [
            "-"
          ]
        },
        {
          "n": 4,
          "q": "The plane arrived ___ JFK on time.",
          "a": [
            "at"
          ]
        },
        {
          "n": 5,
          "q": "How do we get ___ the stadium?",
          "a": [
            "to"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "We arrived ___ Tokyo at midnight.",
      "o": [
        "to",
        "in",
        "at"
      ],
      "a": 1,
      "why": "도시 도착은 arrive in이에요."
    },
    {
      "t": "mc",
      "q": "Let's go ___ .",
      "o": [
        "to home",
        "home",
        "at home"
      ],
      "a": 1,
      "why": "go home이에요."
    },
    {
      "t": "mc",
      "q": "She's ___ the bank right now.",
      "o": [
        "to",
        "at",
        "in to"
      ],
      "a": 1,
      "why": "있는 곳은 at이에요."
    },
    {
      "t": "order",
      "ko": "공항에 몇 시에 도착해?",
      "w": [
        "What",
        "time",
        "do",
        "we",
        "get",
        "to",
        "the",
        "airport?"
      ]
    },
    {
      "t": "order",
      "ko": "우리는 덴버로 날아갔어.",
      "w": [
        "We",
        "flew",
        "to",
        "Denver."
      ]
    },
    {
      "t": "spot",
      "s": "We arrived to the hotel very late.",
      "bad": [
        2
      ],
      "fix": "We arrived at the hotel very late.",
      "why": "arrive at + 건물이에요."
    },
    {
      "t": "spot",
      "s": "We arrived to Boston late at night.",
      "bad": [
        2
      ],
      "fix": "We arrived in Boston late at night.",
      "why": "도시에 도착은 arrive in이에요."
    },
    {
      "t": "write",
      "ko": "나 이제 집에 가.",
      "a": [
        "I'm going home now / I am going home now"
      ]
    },
    {
      "t": "write",
      "ko": "멕시코 가 봤어?",
      "a": [
        "Have you been to Mexico / Have you ever been to Mexico"
      ]
    }
  ]
};
