window.UNITS = window.UNITS || {};
window.UNITS[48] = {
  "num": 48,
  "hook": "say와 tell의 차이, 그리고 '~하라고 했다'를 전하는 법",
  "timeline": {
    "title": "say · tell · ask",
    "rows": [
      {
        "label": "say",
        "boxes": [
          "She said",
          "(to me)",
          "(that) …"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "tell",
        "boxes": [
          "She told",
          "me",
          "(that) …"
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "명령",
        "boxes": [
          "She told / asked",
          "me",
          "to wait"
        ],
        "hi": [
          2
        ]
      }
    ]
  },
  "form": {
    "head": [
      "모양",
      "예"
    ],
    "rows": [
      [
        "say (that) ~ · say something to someone",
        "He said (that) he was tired. · She said hi to me."
      ],
      [
        "tell + 사람 + (that) ~",
        "He told me (that) he was tired."
      ],
      [
        "tell / ask + 사람 + to 원형",
        "She told me to wait. · He asked me to help."
      ],
      [
        "tell / ask + 사람 + not to 원형",
        "The doctor told me not to drink coffee."
      ]
    ],
    "note": "tell 뒤에는 거의 항상 사람이 와요. tell the truth, tell a lie, tell a story는 예외 덩어리",
    "modes": {
      "긍정": [
        "Jun **told me** he was moving.",
        "My boss **asked me to** stay late.",
        "She **said** goodbye **to** everyone."
      ],
      "부정": [
        "The doctor **told me not to** run for a week.",
        "Mina **asked us not to** be late.",
        "He **didn't tell** anyone."
      ],
      "의문": [
        "What did he **tell you**?",
        "Who **told you to** do that?",
        "Did she **say** anything **to** you?"
      ]
    }
  },
  "points": [
    {
      "h": "say vs tell",
      "body": "say는 '말한 내용'에 초점, tell은 '누구에게' 말했는지가 꼭 들어가요.",
      "ex": [
        [
          "Mina **said** she was leaving early.",
          "미나가 일찍 간다고 했어."
        ],
        [
          "Mina **told me** she was leaving early.",
          "미나가 나한테 일찍 간다고 했어."
        ],
        [
          "What did he **say to you**? / What did he **tell you**?",
          "걔가 너한테 뭐라고 했어?"
        ]
      ],
      "vs": [
        [
          "She told that she was busy.",
          "She said that she was busy. / She told me that she was busy."
        ]
      ]
    },
    {
      "h": "~하라고 했다: tell / ask + 사람 + to",
      "body": "명령이나 부탁을 전할 때는 to부정사를 써요. tell은 지시, ask는 부탁이에요.",
      "ex": [
        [
          "\"Please wait here.\" → She **asked me to wait** there.",
          "그녀가 거기서 기다려 달라고 했어."
        ],
        [
          "\"Turn off your phone.\" → He **told us to turn off** our phones.",
          "그가 휴대폰 끄라고 했어."
        ],
        [
          "\"Don't be late.\" → Mina **told me not to be** late.",
          "미나가 늦지 말라고 했어."
        ]
      ]
    },
    {
      "h": "tell과 붙어 다니는 말",
      "body": "사람 없이 tell을 쓰는 덩어리 표현도 있어요.",
      "ex": [
        [
          "Kids, always **tell the truth**.",
          "얘들아, 늘 진실을 말해야 해."
        ],
        [
          "Can you **tell the difference** between them?",
          "둘 차이 구별할 수 있어?"
        ],
        [
          "My dad loves **telling jokes**.",
          "우리 아빠는 농담하는 걸 좋아해."
        ]
      ]
    }
  ],
  "traps": [
    "부정 명령은 not to: told me not to go (told me to not go도 쓰지만 not to가 기본).",
    "say hello / say sorry / say goodbye + to 사람."
  ],
  "next": [
    47,
    55
  ],
  "exercises": [
    {
      "id": "48.1",
      "instr": "say 또는 tell의 알맞은 형태를 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Jun ___ me that he was moving to Busan.",
          "a": [
            "told"
          ]
        },
        {
          "n": 2,
          "q": "Mina ___ that she was tired.",
          "a": [
            "said"
          ]
        },
        {
          "n": 3,
          "q": "Did you ___ anything to Jun about the party?",
          "a": [
            "say"
          ]
        },
        {
          "n": 4,
          "q": "Can you ___ me the way to the station?",
          "a": [
            "tell"
          ]
        },
        {
          "n": 5,
          "q": "He ___ goodbye and left.",
          "a": [
            "said"
          ]
        },
        {
          "n": 6,
          "q": "Don't ___ lies. Just ___ the truth.",
          "a": [
            "tell",
            "tell"
          ]
        }
      ]
    },
    {
      "id": "48.2",
      "instr": "tell / ask + 사람 + (not) to로 전하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Mina: \"Can you help me, Jun?\"\nMina asked Jun ___ her.",
          "a": [
            "to help"
          ]
        },
        {
          "n": 2,
          "q": "Teacher: \"Open your books, everyone.\"\nThe teacher told everyone ___ their books.",
          "a": [
            "to open"
          ]
        },
        {
          "n": 3,
          "q": "Doctor: \"Don't eat spicy food.\"\nThe doctor told me ___ spicy food.",
          "a": [
            "not to eat"
          ]
        },
        {
          "n": 4,
          "q": "Jun: \"Please call me back, Mina.\"\nJun asked Mina ___ him back.",
          "a": [
            "to call"
          ]
        },
        {
          "n": 5,
          "q": "Mom: \"Don't stay up too late.\"\nMy mom told me ___ up too late.",
          "a": [
            "not to stay"
          ]
        },
        {
          "n": 6,
          "q": "Boss: \"Send me the file by noon.\"\nMy boss ___ me to send the file by noon.",
          "a": [
            "told / asked"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "She ___ me that she was busy.",
      "o": [
        "said",
        "told",
        "spoke"
      ],
      "a": 1,
      "why": "사람(me)이 바로 오면 tell이에요."
    },
    {
      "t": "mc",
      "q": "The doctor told me ___ coffee.",
      "o": [
        "don't drink",
        "not to drink",
        "to not drinking"
      ],
      "a": 1,
      "why": "부정 명령 전하기는 told + 사람 + not to예요."
    },
    {
      "t": "mc",
      "q": "He ___ hello to everyone.",
      "o": [
        "told",
        "said",
        "talked"
      ],
      "a": 1,
      "why": "say hello (to 사람)이에요."
    },
    {
      "t": "order",
      "ko": "미나가 늦지 말라고 했어.",
      "w": [
        "Mina",
        "told",
        "me",
        "not",
        "to",
        "be",
        "late."
      ]
    },
    {
      "t": "order",
      "ko": "그녀가 거기서 기다려 달라고 했어.",
      "w": [
        "She",
        "asked",
        "me",
        "to",
        "wait",
        "there."
      ]
    },
    {
      "t": "order",
      "ko": "걔가 너한테 뭐라고 했어?",
      "w": [
        "What",
        "did",
        "he",
        "tell",
        "you?"
      ]
    },
    {
      "t": "spot",
      "s": "She told that she would be late.",
      "bad": [
        1
      ],
      "fix": "She said that she would be late.",
      "why": "tell 뒤에는 사람이 와야 해요. 없으면 say예요."
    },
    {
      "t": "spot",
      "s": "My boss told me don't be late.",
      "bad": [
        4
      ],
      "fix": "My boss told me not to be late.",
      "why": "told me 뒤에는 not to + 원형이에요."
    },
    {
      "t": "write",
      "ko": "그가 휴대폰 끄라고 했어.",
      "a": [
        "He told us to turn off our phones / He told me to turn off my phone / He told us to switch off our phones / He told me to switch off my phone / He told us to turn our phones off / He told me to turn my phone off"
      ]
    },
    {
      "t": "write",
      "ko": "누가 그렇게 하라고 했어?",
      "a": [
        "Who told you to do that / Who told you to do it"
      ]
    },
    {
      "t": "write",
      "ko": "진실을 말해 줘.",
      "a": [
        "Tell me the truth / Please tell me the truth / Just tell me the truth"
      ]
    }
  ]
};
