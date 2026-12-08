window.UNITS = window.UNITS || {};
window.UNITS[2205] = {
  "num": 2205,
  "hook": "동사 뒤 구조 총정리: 전치사 필요/불필요, 목적어 2개, -ing vs to (뜻 변화), 지각·사역동사 + 원형",
  "timeline": {
    "title": "동사 뒤 모양",
    "rows": [
      {
        "label": "-ing",
        "boxes": [
          "I stopped",
          "smoking."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "to",
        "boxes": [
          "I stopped",
          "to smoke."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "원형",
        "boxes": [
          "She made me",
          "wait."
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "동사",
      "구조",
      "예"
    ],
    "rows": [
      [
        "discuss, marry, enter, contact",
        "전치사 ✗",
        "Let's discuss it."
      ],
      [
        "explain, describe, suggest",
        "to + 사람 (두 목적어 ✗)",
        "Explain it to me."
      ],
      [
        "remember / forget / stop / try / regret",
        "-ing(이미 한 일) vs to(할 일)",
        "Remember to lock the door."
      ],
      [
        "let / make / have + 목적어",
        "원형",
        "Let me know."
      ],
      [
        "see / hear + 목적어",
        "원형(전체) / -ing(일부)",
        "I heard someone knocking."
      ],
      [
        "enjoy / avoid / mind / consider",
        "-ing",
        "Would you mind waiting?"
      ]
    ],
    "note": "help + (to) 원형 둘 다 OK",
    "modes": {
      "긍정": [
        "I **remember meeting** her in 2019.",
        "**Remember to** call your mom."
      ],
      "부정": [
        "I **forgot to** lock the door.",
        "My parents **didn't let me go**."
      ],
      "의문": [
        "Have you **tried restarting** it?",
        "Can you **explain** this **to** me?"
      ]
    }
  },
  "points": [
    {
      "h": "remember / forget + -ing vs to",
      "body": "-ing는 이미 한 일, to는 앞으로 할 일이에요.",
      "ex": [
        [
          "I'll never **forget meeting** you.",
          "널 만난 걸 절대 못 잊을 거야."
        ],
        [
          "Don't **forget to** buy milk.",
          "우유 사는 거 잊지 마."
        ]
      ],
      "vs": [
        [
          "I remember to see him at the party. (본 기억)",
          "I remember seeing him at the party."
        ]
      ]
    },
    {
      "h": "try -ing vs try to",
      "body": "try -ing는 시험 삼아 해 보다, try to는 애써 노력하다예요.",
      "ex": [
        [
          "Have you **tried turning** it off and on?",
          "껐다 켜 봤어?"
        ],
        [
          "I **tried to** call, but the line was busy.",
          "전화하려고 했는데 통화 중이었어."
        ]
      ],
      "vs": [
        [
          "Try to restart it. (시험 삼아면)",
          "Try restarting it."
        ]
      ]
    }
  ],
  "traps": [
    "explain / suggest + 사람 + 목적어 ✗",
    "make + 사람 + to ✗ (수동태에선 be made to)"
  ],
  "next": [
    2028,
    2031
  ],
  "exercises": [
    {
      "id": "AR5.1",
      "instr": "괄호의 동사를 -ing / to + 원형 / 원형 중 알맞게 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "Did you remember ___ (turn off) the oven?",
          "a": [
            "to turn off"
          ]
        },
        {
          "n": 2,
          "q": "I'll never forget ___ (see) the Grand Canyon.",
          "a": [
            "seeing"
          ]
        },
        {
          "n": 3,
          "q": "We stopped ___ (get) gas on the way.",
          "a": [
            "to get"
          ]
        },
        {
          "n": 4,
          "q": "You should stop ___ (eat) so late at night.",
          "a": [
            "eating"
          ]
        },
        {
          "n": 5,
          "q": "My boss made me ___ (redo) the report.",
          "a": [
            "redo"
          ]
        },
        {
          "n": 6,
          "q": "I heard someone ___ (sing) in the shower.",
          "a": [
            "singing / sing"
          ]
        },
        {
          "n": 7,
          "q": "Would you mind ___ (close) the door?",
          "a": [
            "closing"
          ]
        },
        {
          "n": 8,
          "q": "I regret ___ (not / study) harder in college.",
          "a": [
            "not studying / not having studied"
          ]
        }
      ]
    },
    {
      "id": "AR5.2",
      "instr": "필요한 전치사를 넣고, 필요 없으면 - .",
      "items": [
        {
          "n": 1,
          "q": "Can you explain this ___ me?",
          "a": [
            "to"
          ]
        },
        {
          "n": 2,
          "q": "She married ___ a lawyer.",
          "a": [
            "-"
          ]
        },
        {
          "n": 3,
          "q": "Let's discuss ___ the plan tomorrow.",
          "a": [
            "-"
          ]
        },
        {
          "n": 4,
          "q": "Please reply ___ this email.",
          "a": [
            "to"
          ]
        },
        {
          "n": 5,
          "q": "I'll contact ___ you next week.",
          "a": [
            "-"
          ]
        },
        {
          "n": 6,
          "q": "He described the man ___ the police.",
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
      "q": "I stopped ___ a coffee.",
      "o": [
        "to grab",
        "grabbing",
        "grab"
      ],
      "a": 0,
      "why": "멈춘 목적 = to예요."
    },
    {
      "t": "mc",
      "q": "Let me ___ you with that.",
      "o": [
        "help",
        "to help",
        "helping"
      ],
      "a": 0,
      "why": "let + 원형이에요."
    },
    {
      "t": "mc",
      "q": "Can you suggest ___ ?",
      "o": [
        "me a hotel",
        "a hotel to me",
        "to me a hotel"
      ],
      "a": 1,
      "why": "suggest + 물건 + to 사람이에요."
    },
    {
      "t": "order",
      "ko": "우유 사는 거 잊지 마.",
      "w": [
        "Don't",
        "forget",
        "to",
        "buy",
        "milk."
      ]
    },
    {
      "t": "order",
      "ko": "껐다 켜 봤어?",
      "w": [
        "Have",
        "you",
        "tried",
        "turning",
        "it",
        "off",
        "and",
        "on?"
      ]
    },
    {
      "t": "spot",
      "s": "Can you explain me how this works?",
      "bad": [
        3
      ],
      "fix": "Can you explain to me how this works?",
      "why": "explain은 to + 사람이에요."
    },
    {
      "t": "spot",
      "s": "My mom made me to clean my room.",
      "bad": [4],
      "fix": "My mom made me clean my room.",
      "why": "make + 목적어 + 원형이에요."
    },
    {
      "t": "write",
      "ko": "문 잠그는 거 기억해.",
      "a": [
        "Remember to lock the door / Don't forget to lock the door"
      ]
    },
    {
      "t": "write",
      "ko": "그녀를 2019년에 만난 기억이 나.",
      "a": [
        "I remember meeting her in 2019 / I remember meeting her in two thousand nineteen"
      ]
    },
    {
      "t": "write",
      "ko": "기다려 주실 수 있나요?",
      "a": [
        "Would you mind waiting / Do you mind waiting / Could you wait / Can you wait"
      ]
    }
  ]
};
