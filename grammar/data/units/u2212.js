window.UNITS = window.UNITS || {};
window.UNITS[2212] = {
  "num": 2212,
  "hook": "전치사·구동사·정보 배치 총정리: between/among, through(미국), 동사·명사 + 전치사, 구동사 어순, there/it 구문, 강조, 도치",
  "timeline": {
    "title": "문장 배치",
    "rows": [
      {
        "label": "강조",
        "boxes": [
          "What I need",
          "is",
          "a break."
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "도치",
        "boxes": [
          "Never",
          "have I",
          "seen this."
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "가주어",
        "boxes": [
          "It's",
          "worth",
          "a try."
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "형태",
      "규칙",
      "예"
    ],
    "rows": [
      [
        "Monday through Friday",
        "미국식 범위 (끝 포함)",
        "Open Monday through Friday"
      ],
      [
        "depend on / apologize for / interested in",
        "동사·형용사 + 전치사 짝",
        "It depends on the weather."
      ],
      [
        "increase in / solution to / reason for",
        "명사 + 전치사 짝",
        "a rise in prices"
      ],
      [
        "turn it off / look after it",
        "분리형 / 비분리형",
        "Pick it up. Look after him."
      ],
      [
        "It was … who / What … is",
        "강조 구문",
        "It was Jake who called."
      ],
      [
        "Never / Not only / Only then + 도치",
        "부정어 앞 도치",
        "Not only did he lie, …"
      ]
    ],
    "note": "So am I / Neither do I = 동의 도치",
    "modes": {
      "긍정": [
        "**Not only is** it cheap, **but** it's **also** good.",
        "**It was** Lisa **who** planned the trip."
      ],
      "부정": [
        "**Never have I** been so embarrassed.",
        "\"I can't swim.\" \"**Neither can I**.\""
      ],
      "의문": [
        "What's the difference **between** these two?",
        "Can you **turn it down**?"
      ]
    }
  },
  "points": [
    {
      "h": "부정어 도치",
      "body": "Never, Rarely, Not only, Only then 같은 말이 앞에 오면 조동사 + 주어 순서가 돼요.",
      "ex": [
        [
          "**Rarely do** we see snow here.",
          "여기선 눈을 거의 못 봐."
        ],
        [
          "**Only then did I** realize my mistake.",
          "그제야 내 실수를 깨달았어."
        ]
      ],
      "vs": [
        [
          "Never I have seen such a mess.",
          "Never have I seen such a mess."
        ]
      ]
    },
    {
      "h": "강조 구문 두 가지",
      "body": "It is … that/who는 대조·정정, What … is는 핵심을 뒤에 둬요.",
      "ex": [
        [
          "It's **the noise** that bothers me, not the heat.",
          "거슬리는 건 더위가 아니라 소음이야."
        ],
        [
          "**What I need is** a vacation.",
          "내게 필요한 건 휴가야."
        ]
      ],
      "vs": [
        [
          "What I want it is a new job.",
          "What I want is a new job."
        ]
      ]
    }
  ],
  "traps": [
    "between A and B (or ✗) / between 9 and 5",
    "분리형 구동사 + 대명사는 가운데"
  ],
  "next": [
    2088,
    2100
  ],
  "exercises": [
    {
      "id": "AR12.1",
      "instr": "알맞은 전치사를 넣으세요. 필요 없으면 - .",
      "items": [
        {
          "n": 1,
          "q": "The store is open Monday ___ Saturday.",
          "a": [
            "through / to / thru"
          ]
        },
        {
          "n": 2,
          "q": "It all depends ___ the price.",
          "a": [
            "on / upon"
          ]
        },
        {
          "n": 3,
          "q": "There's been a big increase ___ rent.",
          "a": [
            "in"
          ]
        },
        {
          "n": 4,
          "q": "We need to discuss ___ the budget.",
          "a": [
            "-"
          ]
        },
        {
          "n": 5,
          "q": "What's the solution ___ this problem?",
          "a": [
            "to"
          ]
        },
        {
          "n": 6,
          "q": "The house is hidden ___ the trees.",
          "a": [
            "among"
          ]
        },
        {
          "n": 7,
          "q": "Please submit your form ___ Friday. (늦어도)",
          "a": [
            "by"
          ]
        },
        {
          "n": 8,
          "q": "I'm not interested ___ politics.",
          "a": [
            "in"
          ]
        }
      ]
    },
    {
      "id": "AR12.2",
      "instr": "주어진 말로 시작해 강조·도치 문장을 완성하세요.",
      "items": [
        {
          "n": 1,
          "q": "I have never seen so much snow. → Never ___ so much snow.",
          "a": [
            "have I seen"
          ]
        },
        {
          "n": 2,
          "q": "We rarely eat out. → Rarely ___ out.",
          "a": [
            "do we eat"
          ]
        },
        {
          "n": 3,
          "q": "I need a vacation. → What I need ___ .",
          "a": [
            "is a vacation"
          ]
        },
        {
          "n": 4,
          "q": "Lisa planned the trip. → It was Lisa ___ the trip.",
          "a": [
            "who planned / that planned"
          ]
        },
        {
          "n": 5,
          "q": "\"I'm tired.\" \"So ___ I.\"",
          "a": [
            "am"
          ]
        },
        {
          "n": 6,
          "q": "Your music is loud. Can you turn ___ ? (it / down)",
          "a": [
            "it down"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "Not only ___ smart, but she's also kind.",
      "o": [
        "she is",
        "is she",
        "does she"
      ],
      "a": 1,
      "why": "Not only 뒤 도치예요."
    },
    {
      "t": "mc",
      "q": "Choose ___ red and blue.",
      "o": [
        "among",
        "between",
        "from"
      ],
      "a": 1,
      "why": "둘 중엔 between이에요."
    },
    {
      "t": "mc",
      "q": "I can't figure ___ .",
      "o": [
        "out it",
        "it out",
        "it"
      ],
      "a": 1,
      "why": "대명사는 가운데예요."
    },
    {
      "t": "order",
      "ko": "그제야 내 실수를 깨달았어.",
      "w": [
        "Only",
        "then",
        "did",
        "I",
        "realize",
        "my",
        "mistake."
      ]
    },
    {
      "t": "order",
      "ko": "내게 필요한 건 휴가야.",
      "w": [
        "What",
        "I",
        "need",
        "is",
        "a",
        "vacation."
      ]
    },
    {
      "t": "spot",
      "s": "Rarely we eat fast food.",
      "bad": [
        1
      ],
      "fix": "Rarely do we eat fast food.",
      "why": "Rarely 뒤엔 do + 주어로 도치해요."
    },
    {
      "t": "spot",
      "s": "Keep this between you and I.",
      "bad": [
        5
      ],
      "fix": "Keep this between you and me.",
      "why": "전치사 뒤엔 me예요."
    },
    {
      "t": "write",
      "ko": "이렇게 창피한 적은 처음이야. (Never 도치)",
      "a": [
        "Never have I been so embarrassed / Never have I been this embarrassed / Never have I felt so embarrassed"
      ]
    },
    {
      "t": "write",
      "ko": "날씨에 달렸어.",
      "a": [
        "It depends on the weather / That depends on the weather"
      ]
    },
    {
      "t": "write",
      "ko": "\"수영 못 해.\" \"나도 못 해.\" (Neither)",
      "a": [
        "Neither can I"
      ]
    }
  ]
};
