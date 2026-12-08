window.UNITS = window.UNITS || {};
window.UNITS[1100] = {
  "num": 1100,
  "hook": "before / after는 명사·문장 둘 다, during은 명사만, while은 문장만",
  "timeline": {
    "title": "뒤에 오는 것",
    "rows": [
      {
        "label": "before / after",
        "boxes": [
          "before",
          "lunch / I leave"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "during",
        "boxes": [
          "during",
          "the movie"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "while",
        "boxes": [
          "while",
          "I was watching the movie"
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "말",
      "+ 명사",
      "+ 주어 + 동사",
      "+ -ing"
    ],
    "rows": [
      [
        "before",
        "before dinner",
        "before you go",
        "before going"
      ],
      [
        "after",
        "after work",
        "after I got home",
        "after eating"
      ],
      [
        "during",
        "during the game",
        "✗",
        "✗"
      ],
      [
        "while",
        "✗",
        "while I was sleeping",
        "while driving"
      ]
    ],
    "note": "before / after / while 뒤 미래도 현재형: Call me after you finish. (will finish ✗)",
    "modes": {
      "긍정": [
        "Wash your hands **before** eating.",
        "I fell asleep **during** the movie.",
        "Someone called **while** you were out."
      ],
      "부정": [
        "Don't text **while** driving.",
        "I didn't eat **after** 8.",
        "Don't talk **during** the test."
      ],
      "의문": [
        "What do you do **after** work?",
        "Did anything happen **while** I was gone?",
        "Can I call you **before** I leave?"
      ]
    }
  },
  "points": [
    {
      "h": "하루 순서",
      "body": "일과의 앞뒤를 말할 때 써요.",
      "ex": [
        [
          "I always check my email **before** breakfast.",
          "아침 먹기 전에 항상 이메일을 확인해."
        ],
        [
          "Let's get a drink **after** work.",
          "퇴근하고 한잔하자."
        ],
        [
          "My phone rang **during** the meeting. So embarrassing!",
          "회의 중에 폰이 울렸어. 너무 민망해!"
        ]
      ],
      "vs": [
        [
          "I fell asleep during I was watching TV.",
          "I fell asleep while I was watching TV."
        ]
      ]
    },
    {
      "h": "during + 명사, while + 문장",
      "body": "during 뒤에는 명사(the movie), while 뒤에는 주어 + 동사가 와요.",
      "ex": [
        [
          "I fell asleep **during the movie**.",
          "영화 보다가 잠들었어."
        ],
        [
          "I fell asleep **while I was watching** the movie.",
          "영화를 보는 동안 잠들었어."
        ]
      ],
      "vs": [
        [
          "Don't talk while the movie.",
          "Don't talk during the movie."
        ]
      ]
    },
    {
      "h": "before / after + -ing",
      "body": "before, after 뒤에 동사가 오면 -ing로 쓸 수 있어요.",
      "ex": [
        [
          "Wash your hands **before eating**.",
          "먹기 전에 손 씻어."
        ],
        [
          "**After finishing** work, I went home.",
          "일을 끝내고 집에 갔어."
        ]
      ],
      "vs": [
        [
          "Before eat, wash your hands.",
          "Before eating, wash your hands."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 14: while I was doing",
    "Unit 112: when"
  ],
  "next": [
    1099,
    1112
  ],
  "exercises": [
    {
      "id": "B100.1",
      "instr": "before / after / during / while 중 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I fell asleep ___ the movie.",
          "a": [
            "during"
          ]
        },
        {
          "n": 2,
          "q": "Someone stole my bag ___ I was at the gym.",
          "a": [
            "while"
          ]
        },
        {
          "n": 3,
          "q": "Always brush your teeth ___ going to bed.",
          "a": [
            "before"
          ]
        },
        {
          "n": 4,
          "q": "Let's go for a walk ___ dinner. I'm so full.",
          "a": [
            "after"
          ]
        },
        {
          "n": 5,
          "q": "Please turn off your phone ___ the show.",
          "a": [
            "during / before"
          ]
        },
        {
          "n": 6,
          "q": "Don't use your phone ___ driving.",
          "a": [
            "while"
          ]
        }
      ]
    },
    {
      "id": "B100.2",
      "instr": "before / after / during / while 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "I read a book ___ the flight.",
          "a": [
            "during / on"
          ]
        },
        {
          "n": 2,
          "q": "Someone called ___ you were out.",
          "a": [
            "while"
          ]
        },
        {
          "n": 3,
          "q": "Brush your teeth ___ going to bed.",
          "a": [
            "before"
          ]
        },
        {
          "n": 4,
          "q": "___ dinner, we watched a movie. (식사 후)",
          "a": [
            "After"
          ]
        },
        {
          "n": 5,
          "q": "Please turn off your phone ___ the meeting.",
          "a": [
            "during / before"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I'll call you ___ I get home.",
      "o": [
        "during",
        "after",
        "while"
      ],
      "a": 1,
      "why": "~한 후에 = after예요."
    },
    {
      "t": "mc",
      "q": "It rained ___ the night.",
      "o": [
        "while",
        "during",
        "before"
      ],
      "a": 1,
      "why": "명사 앞의 ~동안 = during이에요."
    },
    {
      "t": "mc",
      "q": "Call me before you ___ .",
      "o": [
        "leave",
        "will leave",
        "left"
      ],
      "a": 0,
      "why": "before 뒤 미래는 현재형이에요."
    },
    {
      "t": "order",
      "ko": "퇴근하고 한잔하자.",
      "w": [
        "Let's",
        "get",
        "a",
        "drink",
        "after",
        "work."
      ]
    },
    {
      "t": "order",
      "ko": "운전 중에 문자하지 마.",
      "w": [
        "Don't",
        "text",
        "while",
        "driving."
      ]
    },
    {
      "t": "spot",
      "s": "My phone rang while the meeting.",
      "bad": [
        3
      ],
      "fix": "My phone rang during the meeting.",
      "why": "명사 앞은 during이에요."
    },
    {
      "t": "spot",
      "s": "I hurt my knee while the game.",
      "bad": [
        4
      ],
      "fix": "I hurt my knee during the game.",
      "why": "명사 앞에는 during이에요."
    },
    {
      "t": "write",
      "ko": "먹기 전에 손 씻어.",
      "a": [
        "Wash your hands before eating / Wash your hands before you eat"
      ]
    },
    {
      "t": "write",
      "ko": "너 없는 동안 누가 전화했어.",
      "a": [
        "Someone called while you were out / Somebody called while you were out / Someone called while you were gone / Somebody called while you were gone"
      ]
    }
  ]
};
