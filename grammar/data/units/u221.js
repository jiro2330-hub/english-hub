window.UNITS = window.UNITS || {};
window.UNITS[221] = {
  "num": 221,
  "hook": "남의 말을 옮길 땐 시제를 한 칸 뒤로, 사람·때·장소 표현도 지금 기준으로 바꿔요",
  "timeline": {
    "title": "직접화법 → 간접화법",
    "rows": [
      {
        "label": "시제",
        "boxes": [
          "am / is",
          "→",
          "was"
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "",
        "boxes": [
          "will",
          "→",
          "would"
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "",
        "boxes": [
          "did / have done",
          "→",
          "had done"
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "질문",
        "boxes": [
          "\"Where do you live?\"",
          "→",
          "asked where I lived"
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "명령",
        "boxes": [
          "\"Don't be late.\"",
          "→",
          "told me not to be late"
        ],
        "hi": [
          2
        ]
      }
    ]
  },
  "form": {
    "head": [
      "직접",
      "간접",
      "주의"
    ],
    "rows": [
      [
        "\"I'm tired.\"",
        "She said (that) she was tired.",
        "say (that) …"
      ],
      [
        "\"I'll call you.\"",
        "He told me he would call me.",
        "tell + 사람"
      ],
      [
        "\"Do you like it?\"",
        "She asked if / whether I liked it.",
        "yes/no 질문 → if"
      ],
      [
        "\"Where is the station?\"",
        "He asked where the station was.",
        "평서문 어순"
      ],
      [
        "\"Please help me.\"",
        "She asked me to help her.",
        "ask / tell + 사람 + to"
      ],
      [
        "tomorrow / here / this",
        "the next day / there / that",
        "때·장소 바꾸기"
      ]
    ],
    "note": "지금도 사실이면 시제를 안 바꿔도 돼요: He said he lives in Busan.",
    "modes": {
      "긍정": [
        "She **said** she **was** busy.",
        "He **told** me to wait.",
        "They **asked** where I **was** from."
      ],
      "부정": [
        "He **told** me **not to** worry.",
        "She **said** she **didn't** know.",
        "I **didn't say** I **would** come."
      ],
      "의문": [
        "What **did** she **say**?",
        "**Did** he **tell** you why he **was** late?",
        "Did you **ask** her if she **was** coming?"
      ]
    }
  },
  "points": [
    {
      "h": "say vs tell",
      "body": "say는 사람 없이(또는 to 사람), tell은 바로 사람이 와요.",
      "ex": [
        [
          "Mina **said** (that) she was hungry.",
          "미나가 배고프다고 했어."
        ],
        [
          "Mina **told me** (that) she was hungry.",
          "미나가 나한테 배고프다고 했어."
        ]
      ],
      "vs": [
        [
          "She said me that she was tired.",
          "She told me that she was tired."
        ]
      ]
    },
    {
      "h": "질문 옮기기: 평서문 어순",
      "body": "간접 질문에는 do/did가 없고, 주어 + 동사 순서예요.",
      "ex": [
        [
          "\"Where **do you** work?\" → He asked me where **I worked**.",
          "어디서 일하냐고 물었어."
        ],
        [
          "\"**Are** you OK?\" → She asked **if I was** OK.",
          "괜찮냐고 물었어."
        ]
      ],
      "vs": [
        [
          "He asked me where did I live.",
          "He asked me where I lived."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 47, 48, 50",
    "tell + 사람 + to / not to"
  ],
  "next": [
    47,
    48,
    50
  ],
  "exercises": [
    {
      "id": "R21.1",
      "instr": "Jun이 어제 미나와 나눈 대화를 다른 친구에게 전해요. 간접화법으로 빈칸을 채우세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "MINA: \"I'm moving to Canada.\"\nMina told me that she ___ to Canada.",
          "a": [
            "was moving"
          ]
        },
        {
          "n": 2,
          "q": "MINA: \"I've found a job in Toronto.\"\nShe said she ___ a job in Toronto.",
          "a": [
            "had found"
          ]
        },
        {
          "n": 3,
          "q": "MINA: \"I'll miss you.\"\nShe said she ___ me.",
          "a": [
            "would miss"
          ]
        },
        {
          "n": 4,
          "q": "MINA: \"Can you help me pack?\"\nShe asked me ___ her pack.",
          "a": [
            "if I could help / whether I could help / to help"
          ]
        },
        {
          "n": 5,
          "q": "JUN: \"When are you leaving?\"\nI asked her when ___ .",
          "a": [
            "she was leaving"
          ]
        },
        {
          "n": 6,
          "q": "MINA: \"Don't tell anyone yet.\"\nShe told me ___ anyone yet.",
          "a": [
            "not to tell"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "He ___ me he was tired.",
      "o": [
        "said",
        "told",
        "asked"
      ],
      "a": 1,
      "why": "바로 사람이 오면 told예요."
    },
    {
      "t": "mc",
      "q": "She asked me where ___ .",
      "o": [
        "did I live",
        "I lived",
        "do I live"
      ],
      "a": 1,
      "why": "간접 질문은 평서문 어순이에요."
    },
    {
      "t": "mc",
      "q": "My boss told me ___ late again.",
      "o": [
        "don't be",
        "not to be",
        "to not being"
      ],
      "a": 1,
      "why": "명령의 부정은 told + 사람 + not to예요."
    },
    {
      "t": "order",
      "ko": "미나가 나한테 배고프다고 했어.",
      "w": [
        "Mina",
        "told",
        "me",
        "that",
        "she",
        "was",
        "hungry."
      ]
    },
    {
      "t": "order",
      "ko": "괜찮냐고 물었어.",
      "w": [
        "She",
        "asked",
        "if",
        "I",
        "was",
        "OK."
      ]
    },
    {
      "t": "spot",
      "s": "She said me that she was busy.",
      "bad": [
        1,
        2
      ],
      "fix": "She told me that she was busy.",
      "why": "사람이 바로 오면 told예요."
    },
    {
      "t": "spot",
      "s": "He asked me what time did the store open.",
      "bad": [
        5
      ],
      "fix": "He asked me what time the store opened.",
      "why": "간접 질문에는 did가 없어요."
    },
    {
      "t": "write",
      "ko": "그가 나한테 걱정하지 말라고 했어.",
      "a": [
        "He told me not to worry"
      ]
    },
    {
      "t": "write",
      "ko": "그녀가 바쁘다고 했어.",
      "a": [
        "She said she was busy / She said that she was busy / She told me she was busy / She told me that she was busy"
      ]
    }
  ]
};
