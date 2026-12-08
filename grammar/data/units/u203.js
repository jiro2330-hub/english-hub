window.UNITS = window.UNITS || {};
window.UNITS[203] = {
  "num": 203,
  "hook": "현재 단순·현재진행·과거 단순·과거진행 네 가지를 한꺼번에. 때(지금/과거) × 모양(늘/진행 중)",
  "timeline": {
    "title": "네 시제의 자리",
    "rows": [
      {
        "label": "현재",
        "boxes": [
          "I work (늘)",
          "I'm working (지금)"
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "과거",
        "boxes": [
          "I worked (그때 끝)",
          "I was working (그때 진행 중)"
        ],
        "hi": [
          0,
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "",
      "단순",
      "진행"
    ],
    "rows": [
      [
        "현재",
        "습관·사실: She teaches math.",
        "지금·요즘: She's teaching today."
      ],
      [
        "과거",
        "끝난 일·차례: She taught me in 2020.",
        "그때 진행 중: She was teaching when I came in."
      ]
    ],
    "note": "먼저 '지금 이야기냐, 과거 이야기냐'를 정하고, 다음에 '진행 중이냐'를 정해요",
    "modes": {
      "긍정": [
        "I **live** in Seoul now, but I **lived** in Busan as a child.",
        "He**'s working** from home this week.",
        "We **were driving** when we **saw** the fire."
      ],
      "부정": [
        "I **don't eat** meat these days. I **didn't eat** much meat as a kid either.",
        "She **isn't sleeping**.",
        "I **wasn't paying** attention."
      ],
      "의문": [
        "**Do** you **know** him? **Did** you **meet** him at work?",
        "What **are** you **doing**?",
        "Where **were** you **going**?"
      ]
    }
  },
  "points": [
    {
      "h": "대화 속 시제 전환",
      "body": "대화는 지금 이야기를 하다가 과거 이야기로 자주 넘어가요. 시간 표현을 신호로 잡아요.",
      "ex": [
        [
          "\"You **look** tired.\" \"Yeah, I **didn't sleep** well. The neighbors **were having** a party.\"",
          "\"피곤해 보여.\" \"응, 잠을 잘 못 잤어. 이웃이 파티를 하고 있었거든.\""
        ],
        [
          "I usually **cycle** to work, but yesterday it **was raining**, so I **took** the bus.",
          "평소엔 자전거로 출근하는데 어제는 비가 와서 버스를 탔어."
        ]
      ]
    }
  ],
  "traps": [
    "yesterday, last week, ago가 보이면 과거",
    "now, these days, at the moment가 보이면 현재진행"
  ],
  "next": [
    1,
    2,
    5,
    6
  ],
  "exercises": [
    {
      "id": "R3.1",
      "instr": "Mina와 Jun의 대화예요. 현재·과거 단순 또는 진행형으로 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "MINA: Hi Jun! What ___ you ___ (do) in this part of town?",
          "a": [
            "are",
            "doing"
          ]
        },
        {
          "n": 2,
          "q": "JUN: I ___ (look) for a new apartment. My landlord ___ (sell) my place.",
          "a": [
            "'m looking / am looking",
            "is selling / 's selling"
          ]
        },
        {
          "n": 3,
          "q": "MINA: Oh no! When ___ he ___ (tell) you?",
          "a": [
            "did",
            "tell"
          ]
        },
        {
          "n": 4,
          "q": "JUN: Last week. I ___ (have) dinner when he ___ (call).",
          "a": [
            "was having",
            "called"
          ]
        },
        {
          "n": 5,
          "q": "MINA: That's terrible. ___ you ___ (need) any help?",
          "a": [
            "Do",
            "need"
          ]
        },
        {
          "n": 6,
          "q": "JUN: Actually, yes. I ___ (not / know) this area very well.",
          "a": [
            "don't know / do not know"
          ]
        },
        {
          "n": 7,
          "q": "MINA: I ___ (live) here for two years when I was a student. I'll show you around.",
          "a": [
            "lived"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "\"You're wet!\" \"Yes, it ___ when I left the office.\"",
      "o": [
        "rains",
        "was raining",
        "is raining"
      ],
      "a": 1,
      "why": "과거 그때 진행 중이던 일이에요."
    },
    {
      "t": "mc",
      "q": "I ___ to work every day, but today I'm working from home.",
      "o": [
        "go",
        "am going",
        "went"
      ],
      "a": 0,
      "why": "평소 습관은 현재 단순이에요."
    },
    {
      "t": "mc",
      "q": "\"When ___ you ___ your job?\" \"Two years ago.\"",
      "o": [
        "do / start",
        "did / start",
        "were / starting"
      ],
      "a": 1,
      "why": "과거에 끝난 일 질문은 did예요."
    },
    {
      "t": "order",
      "ko": "평소엔 자전거로 출근하는데 어제는 버스를 탔어.",
      "w": [
        "I",
        "usually",
        "cycle",
        "to",
        "work,",
        "but",
        "yesterday",
        "I",
        "took",
        "the",
        "bus."
      ]
    },
    {
      "t": "order",
      "ko": "이웃이 파티를 하고 있었어.",
      "w": [
        "The",
        "neighbors",
        "were",
        "having",
        "a",
        "party."
      ]
    },
    {
      "t": "spot",
      "s": "I'm living in Busan when I was a child.",
      "bad": [
        0,
        1
      ],
      "fix": "I lived in Busan when I was a child.",
      "why": "과거 일이라 과거형이에요."
    },
    {
      "t": "spot",
      "s": "Yesterday I am going to the dentist.",
      "bad": [
        2,
        3
      ],
      "fix": "Yesterday I went to the dentist.",
      "why": "yesterday는 과거형이에요."
    },
    {
      "t": "write",
      "ko": "피곤해 보여.",
      "a": [
        "You look tired"
      ]
    },
    {
      "t": "write",
      "ko": "어젯밤에 잠을 잘 못 잤어.",
      "a": [
        "I didn't sleep well last night / I did not sleep well last night / I slept badly last night"
      ]
    }
  ]
};
