window.UNITS = window.UNITS || {};
window.UNITS[2033] = {
  "num": 2033,
  "hook": "that절 전달: 회화에선 that을 자주 생략. 단, 일부 격식 동사(reply, shout, complain)는 that을 남겨요",
  "timeline": {
    "title": "that 생략",
    "rows": [
      {
        "label": "생략 OK",
        "boxes": [
          "She said",
          "(that)",
          "she'd be late."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "남기는 편",
        "boxes": [
          "He replied",
          "that",
          "he was busy."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "부정 이동",
        "boxes": [
          "I don't think",
          "he's coming."
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "규칙",
      "예"
    ],
    "rows": [
      [
        "say, tell, think, know, believe: that 생략 흔함",
        "I think (that) you're right."
      ],
      [
        "reply, shout, complain, argue, explain (격식): that 남김",
        "She argued that the plan was too expensive."
      ],
      [
        "부정은 주절로 (not 이동)",
        "I don't think it'll rain. (I think it won't rain △)"
      ],
      [
        "that절 대신 to-부정사",
        "He claimed to be a doctor. (= claimed that he was)"
      ],
      [
        "목적어 + that (tell, remind, warn, assure)",
        "She assured me (that) everything was fine."
      ]
    ],
    "note": "I don't believe / suppose / expect / imagine … 도 같은 부정 이동",
    "modes": {
      "긍정": [
        "I **knew** you'd say that.",
        "She **claimed** that she'd never been there.",
        "He **reminded** me that the rent was due."
      ],
      "부정": [
        "I **don't think** that's a good idea.",
        "I **don't suppose** you've seen my keys?",
        "She **didn't realize** it was so late."
      ],
      "의문": [
        "Do you **think** he'll agree?",
        "Did she **mention** that she was sick?",
        "Are you **sure** (that) it's safe?"
      ]
    }
  },
  "points": [
    {
      "h": "부드러운 반대",
      "body": "I don't think …는 직접적 반대보다 부드러워요.",
      "ex": [
        [
          "**I don't think** we should sign the contract yet.",
          "아직 계약서에 서명하지 않는 게 좋을 것 같아요."
        ],
        [
          "**I don't suppose** you could lend me $20?",
          "혹시 20달러 빌려줄 수 있어?"
        ],
        [
          "The landlord **assured** us that the heat would be fixed by Friday.",
          "집주인이 금요일까지 난방을 고쳐 준다고 장담했어."
        ]
      ],
      "vs": [
        [
          "I think it isn't true.",
          "I don't think it's true."
        ]
      ]
    },
    {
      "h": "think / believe / expect + so / not",
      "body": "대답을 짧게 할 때 that절 대신 so를 써요. 부정은 I don't think so가 자연스러워요.",
      "ex": [
        [
          "\"Is it going to rain?\" \"I **think so**.\"",
          "\"비 올까?\" \"그럴 것 같아.\""
        ],
        [
          "\"Will he come?\" \"I **don't think so**.\"",
          "\"그가 올까?\" \"안 올 것 같아.\""
        ]
      ],
      "vs": [
        [
          "\"Is she coming?\" \"I think.\"",
          "\"Is she coming?\" \"I think so.\""
        ]
      ]
    },
    {
      "h": "hope는 부정을 that절에",
      "body": "think·believe는 주절을 부정하지만, hope는 that절을 부정해요. 짧은 답은 I hope not이에요.",
      "ex": [
        [
          "I **hope** it **doesn't** rain tomorrow.",
          "내일 비 안 왔으면 좋겠다."
        ],
        [
          "\"Is the flight delayed?\" \"I **hope not**.\"",
          "\"비행기 지연됐어?\" \"아니길 바라.\""
        ]
      ],
      "vs": [
        [
          "I don't hope it rains.",
          "I hope it doesn't rain."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2032",
    "Unit 2035: tense"
  ],
  "next": [
    2032,
    2034,
    2035
  ],
  "exercises": [
    {
      "id": "A33.1",
      "instr": "괄호의 말을 써서 자연스러운 문장으로 완성하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "(not / think / it / rain) → I ___ .",
          "a": [
            "don't think it'll rain / don't think it will rain / don't think it's going to rain"
          ]
        },
        {
          "n": 2,
          "q": "(remind / me / the rent / due) → She ___ .",
          "a": [
            "reminded me that the rent was due / reminded me the rent was due"
          ]
        },
        {
          "n": 3,
          "q": "(claim / be / a lawyer) → He ___ . (to-부정사)",
          "a": [
            "claimed to be a lawyer"
          ]
        },
        {
          "n": 4,
          "q": "(not / suppose / you / have / a pen) → I ___ ?",
          "a": [
            "don't suppose you have a pen"
          ]
        },
        {
          "n": 5,
          "q": "(assure / us / everything / be / fine) → The doctor ___ .",
          "a": [
            "assured us that everything was fine / assured us everything was fine / assured us that everything would be fine"
          ]
        }
      ]
    },
    {
      "id": "A33.2",
      "instr": "괄호의 말을 써서 자연스러운 문장으로 완성하세요.",
      "items": [
        {
          "n": 1,
          "q": "\"Are we lost?\" \"I ___ (hope / not).\"",
          "a": [
            "hope not"
          ]
        },
        {
          "n": 2,
          "q": "\"Is the store open?\" \"I ___ (think / so).\"",
          "a": [
            "think so"
          ]
        },
        {
          "n": 3,
          "q": "I ___ (not / think) she'll like it.",
          "a": [
            "don't think / do not think"
          ]
        },
        {
          "n": 4,
          "q": "I ___ (hope / not / be) late.",
          "a": [
            "hope I'm not / hope I am not"
          ]
        },
        {
          "n": 5,
          "q": "She ___ (claim / see) a UFO last night. (to-부정사)",
          "a": [
            "claimed to have seen / claims to have seen"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "가장 자연스러운 문장은?",
      "o": [
        "I think she won't come.",
        "I don't think she'll come.",
        "I think she doesn't come."
      ],
      "a": 1,
      "why": "부정은 주절(think)로 옮겨요."
    },
    {
      "t": "mc",
      "q": "He claimed ___ the president personally.",
      "o": [
        "to know",
        "knowing",
        "that know"
      ],
      "a": 0,
      "why": "claim + to-부정사예요."
    },
    {
      "t": "mc",
      "q": "She ___ that the plan was too risky.",
      "o": [
        "argued",
        "told",
        "said me"
      ],
      "a": 0,
      "why": "argue + that이에요."
    },
    {
      "t": "order",
      "ko": "그건 좋은 생각이 아닌 것 같아.",
      "w": [
        "I",
        "don't",
        "think",
        "that's",
        "a",
        "good",
        "idea."
      ]
    },
    {
      "t": "order",
      "ko": "이렇게 늦은 줄 몰랐어.",
      "w": [
        "I",
        "didn't",
        "realize",
        "it",
        "was",
        "so",
        "late."
      ]
    },
    {
      "t": "spot",
      "s": "I think he isn't coming to the party.",
      "bad": [
        1,
        3
      ],
      "fix": "I don't think he's coming to the party.",
      "why": "부정은 think 쪽에 둬요."
    },
    {
      "t": "spot",
      "s": "\"Will it snow?\" \"I don't hope so.\"",
      "bad": [
        4,
        5,
        6
      ],
      "fix": "\"Will it snow?\" \"I hope not.\"",
      "why": "hope의 부정 짧은 답은 I hope not이에요."
    },
    {
      "t": "write",
      "ko": "혹시 내 열쇠 봤어? (I don't suppose …)",
      "a": [
        "I don't suppose you've seen my keys / I don't suppose you have seen my keys / I don't suppose you saw my keys"
      ]
    },
    {
      "t": "write",
      "ko": "네가 그렇게 말할 줄 알았어.",
      "a": [
        "I knew you'd say that / I knew you would say that"
      ]
    }
  ]
};
