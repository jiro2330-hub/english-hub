window.UNITS = window.UNITS || {};
window.UNITS[2035] = {
  "num": 2035,
  "hook": "전달할 때 시제를 한 칸 뒤로(backshift). 하지만 지금도 사실이면 현재형을 그대로 써도 돼요",
  "timeline": {
    "title": "시제 이동",
    "rows": [
      {
        "label": "직접",
        "boxes": [
          "\"I'm tired.\"",
          "\"I'll call.\"",
          "\"I saw it.\""
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "전달",
        "boxes": [
          "she was tired",
          "she would call",
          "she had seen it"
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "여전히 사실",
        "boxes": [
          "He said he lives",
          "in Austin."
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "직접 화법",
      "간접 화법"
    ],
    "rows": [
      [
        "현재 (am, do)",
        "과거 (was, did)"
      ],
      [
        "현재완료 / 과거",
        "과거완료 (had done) — 과거는 그대로도 OK"
      ],
      [
        "will / can / may",
        "would / could / might"
      ],
      [
        "must / should / would",
        "그대로 (must → had to 도 가능)"
      ],
      [
        "지금도 사실",
        "현재형 유지 가능: She said she's from Texas."
      ],
      [
        "시간·장소 표현",
        "today → that day, tomorrow → the next day, here → there"
      ]
    ],
    "note": "보고 동사가 현재(says)면 시제 이동 없음: He says he's busy.",
    "modes": {
      "긍정": [
        "She said she **was** exhausted.",
        "He told me he**'d** already **eaten**.",
        "They said they **would** be here by 8."
      ],
      "부정": [
        "He said he **didn't know**.",
        "She told me she **couldn't** come.",
        "They said they **hadn't seen** it."
      ],
      "의문": [
        "What did he say he **wanted**?",
        "Did she say when she **would** arrive?",
        "Who did you say **was** calling?"
      ]
    }
  },
  "points": [
    {
      "h": "여전히 사실인 내용",
      "body": "말한 내용이 지금도 사실이면 현재형을 써도 자연스러워요.",
      "ex": [
        [
          "Mina said she **lives** in Brooklyn. (지금도 거기 삶)",
          "미나는 브루클린에 산다고 했어."
        ],
        [
          "The teacher said the earth **goes** around the sun.",
          "선생님이 지구는 태양 주위를 돈다고 했어."
        ],
        [
          "He said he **would** call me the next day, but he never did.",
          "그는 다음 날 전화한다고 했지만 안 했어."
        ]
      ],
      "vs": [
        [
          "She said she will come tomorrow. (어제 들은 말)",
          "She said she would come the next day."
        ]
      ]
    },
    {
      "h": "방금 한 말은 시제 그대로",
      "body": "들은 지 얼마 안 됐거나 지금도 유효하면 backshift 하지 않아도 돼요.",
      "ex": [
        [
          "Mom just called. She **says** dinner **is** ready.",
          "엄마가 방금 전화했는데, 저녁 다 됐대."
        ],
        [
          "Jake **said** he'**s** coming tonight. (아직 오늘)",
          "제이크가 오늘 밤 온대."
        ]
      ],
      "vs": [
        [
          "(방금 들은 말) She said she was hungry, so let's eat now.",
          "She said she's hungry, so let's eat now."
        ]
      ]
    },
    {
      "h": "시간·장소 표현 바꾸기",
      "body": "날이 바뀌면 tomorrow → the next day, yesterday → the day before, here → there로 바꿔요.",
      "ex": [
        [
          "\"I'll call you **tomorrow**.\" → He said he'd call me **the next day**.",
          "다음 날 전화하겠다고 했어."
        ],
        [
          "\"I met her **yesterday**.\" → He said he'd met her **the day before**.",
          "그 전날 그녀를 만났다고 했어."
        ]
      ],
      "vs": [
        [
          "(지난주에 들은 말) She said she would come tomorrow.",
          "She said she would come the next day."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2032",
    "Unit 2037: modal verbs"
  ],
  "next": [
    2032,
    2036,
    2037
  ],
  "exercises": [
    {
      "id": "A35.1",
      "instr": "어제 Jake가 한 말을 오늘 전해요. 간접화법으로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "\"I'm starving.\" → Jake said he ___ starving.",
          "a": [
            "was"
          ]
        },
        {
          "n": 2,
          "q": "\"I've lost my wallet.\" → Jake said he ___ his wallet.",
          "a": [
            "had lost / 'd lost"
          ]
        },
        {
          "n": 3,
          "q": "\"I'll fix it tomorrow.\" → Jake said he ___ fix it the next day.",
          "a": [
            "would / 'd"
          ]
        },
        {
          "n": 4,
          "q": "\"I can't come to the party.\" → Jake said he ___ come to the party.",
          "a": [
            "couldn't / could not"
          ]
        },
        {
          "n": 5,
          "q": "\"I work in finance.\" (지금도 사실) → Jake said he ___ in finance.",
          "a": [
            "works / worked"
          ]
        }
      ]
    },
    {
      "id": "A35.2",
      "instr": "어제 Jake가 한 말을 오늘 전해요. 간접화법으로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "\"I'm moving next week.\" → Jake said he ___ the following week.",
          "a": [
            "was moving"
          ]
        },
        {
          "n": 2,
          "q": "\"I saw your sister.\" → Jake said he ___ my sister.",
          "a": [
            "had seen / saw"
          ]
        },
        {
          "n": 3,
          "q": "\"I'll be here at 9.\" → Jake said he would be ___ at 9.",
          "a": [
            "there"
          ]
        },
        {
          "n": 4,
          "q": "\"I can't swim.\" → Jake said he ___ swim.",
          "a": [
            "couldn't / could not / can't"
          ]
        },
        {
          "n": 5,
          "q": "\"I bought it yesterday.\" → Jake said he had bought it ___ .",
          "a": [
            "the day before / the previous day"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "\"I will help.\" → She said she ___ help.",
      "o": [
        "will",
        "would",
        "had"
      ],
      "a": 1,
      "why": "will → would예요."
    },
    {
      "t": "mc",
      "q": "He says he ___ busy right now.",
      "o": [
        "is",
        "was",
        "had been"
      ],
      "a": 0,
      "why": "says(현재)면 시제 이동 없어요."
    },
    {
      "t": "mc",
      "q": "\"I saw her yesterday.\" → He said he had seen her ___ .",
      "o": [
        "yesterday",
        "the day before",
        "tomorrow"
      ],
      "a": 1,
      "why": "yesterday → the day before예요."
    },
    {
      "t": "order",
      "ko": "그녀는 올 수 없다고 했어.",
      "w": [
        "She",
        "told",
        "me",
        "she",
        "couldn't",
        "come."
      ]
    },
    {
      "t": "order",
      "ko": "그는 이미 먹었다고 했어.",
      "w": [
        "He",
        "said",
        "he'd",
        "already",
        "eaten."
      ]
    },
    {
      "t": "spot",
      "s": "Last week she said she will call me the next day, but she never did.",
      "bad": [
        5
      ],
      "fix": "Last week she said she would call me the next day, but she never did.",
      "why": "과거 보고라 would예요."
    },
    {
      "t": "spot",
      "s": "Last month he told me he will visit us the next week.",
      "bad": [
        6
      ],
      "fix": "Last month he told me he would visit us the next week.",
      "why": "지난 일을 전할 땐 will → would예요."
    },
    {
      "t": "write",
      "ko": "그는 몰랐다고 했어.",
      "a": [
        "He said he didn't know / He said that he didn't know / He said he hadn't known"
      ]
    },
    {
      "t": "write",
      "ko": "미나는 브루클린에 산다고 했어. (지금도 사실)",
      "a": [
        "Mina said she lives in Brooklyn / Mina said that she lives in Brooklyn / Mina said she lived in Brooklyn"
      ]
    }
  ]
};
