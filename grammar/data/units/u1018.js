window.UNITS = window.UNITS || {};
window.UNITS[1018] = {
  "num": 1018,
  "hook": "for + 기간, since + 시작점, 기간 + ago = 지금부터 거슬러 올라간 과거",
  "timeline": {
    "title": "for / since / ago",
    "rows": [
      {
        "label": "for",
        "boxes": [
          "for",
          "three days",
          "two years",
          "a long time"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "since",
        "boxes": [
          "since",
          "Monday",
          "2020",
          "I was a kid"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "ago",
        "boxes": [
          "two days",
          "a year",
          "ago"
        ],
        "hi": [
          2
        ]
      }
    ]
  },
  "form": {
    "head": [
      "말",
      "뒤에 오는 것",
      "같이 쓰는 시제",
      "예"
    ],
    "rows": [
      [
        "for",
        "기간 (얼마 동안)",
        "현재완료, 과거, 미래",
        "I've been here for a week."
      ],
      [
        "since",
        "시작점 (언제부터)",
        "현재완료",
        "I've been here since Monday."
      ],
      [
        "ago",
        "기간 + ago",
        "과거",
        "I came here a week ago."
      ]
    ],
    "note": "since a week (✗) → for a week / since last week",
    "modes": {
      "긍정": [
        "I've had this car **for** ten years.",
        "She's worked here **since** 2021.",
        "I met him three years **ago**."
      ],
      "부정": [
        "I haven't seen her **for** ages.",
        "He hasn't called **since** Friday.",
        "We didn't know each other two years **ago**."
      ],
      "의문": [
        "Have you been here **for** long?",
        "What have you done **since** then?",
        "How long **ago** did you leave?"
      ]
    }
  },
  "points": [
    {
      "h": "같은 사실, 세 가지 표현",
      "body": "오늘이 금요일이고 수요일에 왔다면:",
      "ex": [
        [
          "I arrived two days **ago**.",
          "이틀 전에 도착했어."
        ],
        [
          "I've been here **for** two days.",
          "여기 온 지 이틀 됐어."
        ],
        [
          "I've been here **since** Wednesday.",
          "수요일부터 여기 있었어."
        ]
      ],
      "vs": [
        [
          "I've lived here since three years.",
          "I've lived here for three years."
        ]
      ]
    },
    {
      "h": "for + 기간, since + 시작점",
      "body": "for 뒤에는 기간(two years), since 뒤에는 시작 시점(2020, Monday)이 와요.",
      "ex": [
        [
          "I've lived here **for** ten years.",
          "여기 산 지 10년 됐어."
        ],
        [
          "I've lived here **since** 2016.",
          "2016년부터 여기 살았어."
        ]
      ],
      "vs": [
        [
          "I've been here for Monday.",
          "I've been here since Monday."
        ]
      ]
    },
    {
      "h": "ago = 과거형과 함께",
      "body": "ago는 '~ 전에'로 과거형과 함께 써요. 현재완료와는 쓰지 않아요.",
      "ex": [
        [
          "I moved here two years **ago**.",
          "2년 전에 이사 왔어."
        ],
        [
          "She called **an hour ago**.",
          "그녀가 한 시간 전에 전화했어."
        ]
      ],
      "vs": [
        [
          "I have met him two days ago.",
          "I met him two days ago."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 17",
    "Unit 99: from … to, until"
  ],
  "next": [
    1017,
    1099
  ],
  "exercises": [
    {
      "id": "B18.1",
      "instr": "for / since / ago 중 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Mina has lived in New York ___ March.",
          "a": [
            "since"
          ]
        },
        {
          "n": 2,
          "q": "She moved here six months ___ .",
          "a": [
            "ago"
          ]
        },
        {
          "n": 3,
          "q": "She's been working at a café ___ four months.",
          "a": [
            "for"
          ]
        },
        {
          "n": 4,
          "q": "She hasn't eaten Korean food ___ last week.",
          "a": [
            "since"
          ]
        },
        {
          "n": 5,
          "q": "Her parents visited her two weeks ___ .",
          "a": [
            "ago"
          ]
        },
        {
          "n": 6,
          "q": "Jake and Mina have been friends ___ a long time.",
          "a": [
            "for"
          ]
        }
      ]
    },
    {
      "id": "B18.2",
      "instr": "for / since / ago 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "I've known her ___ 2015.",
          "a": [
            "since"
          ]
        },
        {
          "n": 2,
          "q": "We got married five years ___ .",
          "a": [
            "ago"
          ]
        },
        {
          "n": 3,
          "q": "He's been sick ___ three days.",
          "a": [
            "for"
          ]
        },
        {
          "n": 4,
          "q": "I haven't eaten ___ this morning.",
          "a": [
            "since"
          ]
        },
        {
          "n": 5,
          "q": "The movie started ten minutes ___ .",
          "a": [
            "ago"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I've known him ___ 2015.",
      "o": [
        "for",
        "since",
        "ago"
      ],
      "a": 1,
      "why": "시작점은 since예요."
    },
    {
      "t": "mc",
      "q": "We met five years ___ .",
      "o": [
        "for",
        "since",
        "ago"
      ],
      "a": 2,
      "why": "기간 + ago = ~전에예요."
    },
    {
      "t": "mc",
      "q": "She's been sick ___ three days.",
      "o": [
        "for",
        "since",
        "ago"
      ],
      "a": 0,
      "why": "기간은 for예요."
    },
    {
      "t": "order",
      "ko": "이틀 전에 도착했어.",
      "w": [
        "I",
        "arrived",
        "two",
        "days",
        "ago."
      ]
    },
    {
      "t": "order",
      "ko": "그는 금요일 이후로 전화를 안 했어.",
      "w": [
        "He",
        "hasn't",
        "called",
        "since",
        "Friday."
      ]
    },
    {
      "t": "spot",
      "s": "I've worked here since two years.",
      "bad": [
        3
      ],
      "fix": "I've worked here for two years.",
      "why": "기간 앞은 for예요."
    },
    {
      "t": "spot",
      "s": "I have bought this phone two weeks ago.",
      "bad": [
        1,
        2
      ],
      "fix": "I bought this phone two weeks ago.",
      "why": "ago는 과거형과 써요."
    },
    {
      "t": "write",
      "ko": "그녀를 못 본 지 오래됐어.",
      "a": [
        "I haven't seen her for a long time / I haven't seen her in a long time / I haven't seen her for ages"
      ]
    },
    {
      "t": "write",
      "ko": "나는 3년 전에 그를 만났어.",
      "a": [
        "I met him three years ago / I met him 3 years ago"
      ]
    }
  ]
};
