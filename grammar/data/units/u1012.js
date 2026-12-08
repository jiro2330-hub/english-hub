window.UNITS = window.UNITS || {};
window.UNITS[1012] = {
  "num": 1012,
  "hook": "과거 부정은 didn't + 원형, 과거 질문은 Did + 주어 + 원형. 과거 표시는 did가 다 가져가요",
  "timeline": {
    "title": "did가 과거를 맡아요",
    "rows": [
      {
        "label": "긍정",
        "boxes": [
          "She",
          "went",
          "home."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "부정",
        "boxes": [
          "She",
          "didn't",
          "go",
          "home."
        ],
        "hi": [
          1,
          2
        ]
      },
      {
        "label": "질문",
        "boxes": [
          "Did",
          "she",
          "go",
          "home?"
        ],
        "hi": [
          0,
          2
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
        "부정",
        "didn't (did not) + 원형",
        "I didn't see him."
      ],
      [
        "질문",
        "Did + 주어 + 원형?",
        "Did you see him?"
      ],
      [
        "의문사",
        "What / Where … did + 주어 + 원형?",
        "Where did you go?"
      ],
      [
        "짧은 대답",
        "Yes, I did. / No, I didn't.",
        ""
      ]
    ],
    "note": "didn't 뒤에 과거형 금지: I didn't went (✗)",
    "modes": {
      "긍정": [
        "I **saw** Jake.",
        "They **called** me.",
        "He **did** his homework."
      ],
      "부정": [
        "I **didn't see** Jake.",
        "They **didn't call** me.",
        "He **didn't do** his homework."
      ],
      "의문": [
        "**Did** you **see** Jake?",
        "When **did** they **call**?",
        "**Did** he **do** his homework?"
      ]
    }
  },
  "points": [
    {
      "h": "엄마의 질문",
      "body": "했는지 안 했는지 확인하는 질문이에요.",
      "ex": [
        [
          "\"**Did** you **do** your homework?\" \"Yes, I **did**.\"",
          "\"숙제 했어?\" \"응, 했어.\""
        ],
        [
          "\"What time **did** you **get** home?\" \"Around midnight.\"",
          "\"몇 시에 들어왔어?\" \"자정쯤.\""
        ],
        [
          "I **didn't hear** my alarm.",
          "알람을 못 들었어."
        ]
      ],
      "vs": [
        [
          "Did you saw the game?",
          "Did you see the game?"
        ]
      ]
    },
    {
      "h": "Did + 주어 + 원형?",
      "body": "과거 질문은 Did를 앞에 두고 동사는 원형이에요.",
      "ex": [
        [
          "**Did** you **sleep** well?",
          "잘 잤어?"
        ],
        [
          "What **did** you **eat** for lunch?",
          "점심에 뭐 먹었어?"
        ]
      ],
      "vs": [
        [
          "Did you went out?",
          "Did you go out?"
        ]
      ]
    },
    {
      "h": "짧은 대답",
      "body": "Yes, I did. / No, I didn't.로 짧게 답해요.",
      "ex": [
        [
          "\"Did you call her?\" \"**Yes, I did**.\"",
          "\"그녀한테 전화했어?\" \"응.\""
        ],
        [
          "\"Did it rain?\" \"**No, it didn't**.\"",
          "\"비 왔어?\" \"아니.\""
        ]
      ],
      "vs": [
        [
          "\"Did you finish?\" \"Yes, I finished it did.\"",
          "\"Did you finish?\" \"Yes, I did.\""
        ]
      ]
    }
  ],
  "traps": [
    "Unit 11",
    "Unit 46: Who saw you?"
  ],
  "next": [
    1011,
    1013
  ],
  "exercises": [
    {
      "id": "B12.1",
      "instr": "Mina가 아침에 늦잠을 잤어요. 부정문으로 완성하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "My alarm rang, but I ___ (hear) it.",
          "a": [
            "didn't hear / did not hear"
          ]
        },
        {
          "n": 2,
          "q": "I ___ (have) time for breakfast.",
          "a": [
            "didn't have / did not have"
          ]
        },
        {
          "n": 3,
          "q": "I ran to the bus stop, but I ___ (catch) the bus.",
          "a": [
            "didn't catch / did not catch"
          ]
        },
        {
          "n": 4,
          "q": "My boss ___ (say) anything, but she ___ (look) happy.",
          "a": [
            "didn't say / did not say",
            "didn't look / did not look"
          ]
        }
      ]
    },
    {
      "id": "B12.2",
      "instr": "Jun이 Mina에게 물어봐요. 질문을 완성하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "___ (you / sleep) well? — No, I didn't.",
          "a": [
            "Did you sleep"
          ]
        },
        {
          "n": 2,
          "q": "What time ___ (you / go) to bed? — At 2!",
          "a": [
            "did you go"
          ]
        },
        {
          "n": 3,
          "q": "Why ___ (you / stay) up so late? — I was watching a show.",
          "a": [
            "did you stay"
          ]
        },
        {
          "n": 4,
          "q": "___ (your boss / get) angry? — No, she didn't.",
          "a": [
            "Did your boss get"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I ___ the game last night.",
      "o": [
        "didn't watch",
        "didn't watched",
        "don't watched"
      ],
      "a": 0,
      "why": "didn't + 원형이에요."
    },
    {
      "t": "mc",
      "q": "___ you call your mom?",
      "o": [
        "Do",
        "Did",
        "Were"
      ],
      "a": 1,
      "why": "과거 질문은 Did예요."
    },
    {
      "t": "mc",
      "q": "\"Did she come?\" \"No, she ___ .\"",
      "o": [
        "wasn't",
        "didn't",
        "doesn't"
      ],
      "a": 1,
      "why": "Did로 물었으니 didn't예요."
    },
    {
      "t": "order",
      "ko": "숙제 했어?",
      "w": [
        "Did",
        "you",
        "do",
        "your",
        "homework?"
      ]
    },
    {
      "t": "order",
      "ko": "몇 시에 집에 왔어?",
      "w": [
        "What",
        "time",
        "did",
        "you",
        "get",
        "home?"
      ]
    },
    {
      "t": "spot",
      "s": "I didn't went to school yesterday.",
      "bad": [
        2
      ],
      "fix": "I didn't go to school yesterday.",
      "why": "didn't 뒤에는 원형이에요."
    },
    {
      "t": "spot",
      "s": "Did you saw my keys?",
      "bad": [
        2
      ],
      "fix": "Did you see my keys?",
      "why": "did 뒤에는 동사원형이에요."
    },
    {
      "t": "write",
      "ko": "알람을 못 들었어.",
      "a": [
        "I didn't hear my alarm / I did not hear my alarm / I didn't hear the alarm"
      ]
    },
    {
      "t": "write",
      "ko": "어디 갔었어?",
      "a": [
        "Where did you go"
      ]
    }
  ]
};
