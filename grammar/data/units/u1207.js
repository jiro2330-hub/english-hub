window.UNITS = window.UNITS || {};
window.UNITS[1207] = {
  "num": 1207,
  "hook": "질문·짧은 대답 총정리: there is/are, it, 조동사로 짧게 답하기, 의문사 질문, 간접 질문",
  "timeline": {
    "title": "질문 만들기",
    "rows": [
      {
        "label": "be",
        "boxes": [
          "Is",
          "there",
          "a bank?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "do",
        "boxes": [
          "Where",
          "do",
          "you live?"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "주어 질문",
        "boxes": [
          "Who",
          "called?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "간접",
        "boxes": [
          "Do you know",
          "where it is?"
        ],
        "hi": [
          1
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
        "Is there / Are there",
        "있는지 묻기",
        "Is there a gym near here?"
      ],
      [
        "의문사 + do/be + 주어",
        "보통 질문",
        "What time does it start?"
      ],
      [
        "Who / What + 동사",
        "주어를 물을 때 do ✗",
        "Who broke it?"
      ],
      [
        "Do you know + 평서문",
        "간접 질문",
        "Do you know where he lives?"
      ],
      [
        "짧은 대답 / 되묻기",
        "같은 조동사 사용",
        "\"I'm tired.\" \"So am I.\""
      ]
    ],
    "note": "부정 동의: Neither do I / I don't either",
    "modes": {
      "긍정": [
        "\"I like it.\" \"**So do I**.\"",
        "**There's** a café on the corner."
      ],
      "부정": [
        "\"I can't swim.\" \"**Neither can I**.\"",
        "**There aren't** any eggs."
      ],
      "의문": [
        "**Who** told you?",
        "Do you know **where the bank is**?"
      ]
    }
  },
  "points": [
    {
      "h": "Who did you see? vs Who saw you?",
      "body": "who가 목적어면 did, 주어면 did 없이 써요.",
      "ex": [
        [
          "**Who did** you **call**?",
          "너 누구한테 전화했어?"
        ],
        [
          "**Who called** you?",
          "누가 너한테 전화했어?"
        ]
      ],
      "vs": [
        [
          "Who did break it?",
          "Who broke it?"
        ]
      ]
    },
    {
      "h": "간접 질문 어순",
      "body": "Do you know / Can you tell me 뒤에는 주어 + 동사 순서예요.",
      "ex": [
        [
          "Can you tell me **where the station is**?",
          "역이 어디인지 알려 줄래요?"
        ],
        [
          "I don't know **what time it starts**.",
          "몇 시에 시작하는지 몰라."
        ]
      ],
      "vs": [
        [
          "Do you know where is the station?",
          "Do you know where the station is?"
        ]
      ]
    }
  ],
  "traps": [
    "there is + 단수 / there are + 복수",
    "짧은 대답은 질문의 조동사로 (Are you…? Yes, I am)"
  ],
  "next": [
    1038,
    1050
  ],
  "exercises": [
    {
      "id": "BR7.1",
      "instr": "괄호의 말로 질문을 완성하세요.",
      "items": [
        {
          "n": 1,
          "q": "(there / a pharmacy / near here?) → ___ ?",
          "a": [
            "Is there a pharmacy near here"
          ]
        },
        {
          "n": 2,
          "q": "(where / your sister / work?) → ___ ?",
          "a": [
            "Where does your sister work"
          ]
        },
        {
          "n": 3,
          "q": "(who / eat / my cake?) (누가) → ___ ?",
          "a": [
            "Who ate my cake"
          ]
        },
        {
          "n": 4,
          "q": "(what / you / buy / yesterday?) → ___ ?",
          "a": [
            "What did you buy yesterday"
          ]
        },
        {
          "n": 5,
          "q": "(how long / it / take / to get there?) → ___ ?",
          "a": [
            "How long does it take to get there"
          ]
        },
        {
          "n": 6,
          "q": "(Do you know / where / Jun / live?) → ___ ?",
          "a": [
            "Do you know where Jun lives"
          ]
        },
        {
          "n": 7,
          "q": "(how many / people / come?) (과거) → ___ ?",
          "a": [
            "How many people came"
          ]
        },
        {
          "n": 8,
          "q": "(what / the weather / like?) → ___ ?",
          "a": [
            "What's the weather like / What is the weather like"
          ]
        }
      ]
    },
    {
      "id": "BR7.2",
      "instr": "짧은 대답이나 동의 표현을 완성하세요.",
      "items": [
        {
          "n": 1,
          "q": "\"Are you busy?\" \"No, I ___ .\"",
          "a": [
            "'m not / am not"
          ]
        },
        {
          "n": 2,
          "q": "\"I love tacos.\" \"So ___ I.\"",
          "a": [
            "do"
          ]
        },
        {
          "n": 3,
          "q": "\"I didn't sleep well.\" \"Neither ___ I.\"",
          "a": [
            "did"
          ]
        },
        {
          "n": 4,
          "q": "\"Can you drive?\" \"Yes, I ___ .\"",
          "a": [
            "can"
          ]
        },
        {
          "n": 5,
          "q": "You're from Texas, ___ you?",
          "a": [
            "aren't"
          ]
        },
        {
          "n": 6,
          "q": "\"I've been to Paris.\" \"___ you? Cool!\"",
          "a": [
            "Have"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "___ a lot of people at the party.",
      "o": [
        "There was",
        "There were",
        "It was"
      ],
      "a": 1,
      "why": "복수 people은 there were예요."
    },
    {
      "t": "mc",
      "q": "Who ___ the window?",
      "o": [
        "did break",
        "broke",
        "breaks did"
      ],
      "a": 1,
      "why": "주어 질문은 did 없이 과거형이에요."
    },
    {
      "t": "mc",
      "q": "\"I'm hungry.\" \"___ .\"",
      "o": [
        "So do I",
        "So am I",
        "Neither am I"
      ],
      "a": 1,
      "why": "be 문장은 So am I예요."
    },
    {
      "t": "order",
      "ko": "역이 어디인지 알려 줄래요?",
      "w": [
        "Can",
        "you",
        "tell",
        "me",
        "where",
        "the",
        "station",
        "is?"
      ]
    },
    {
      "t": "order",
      "ko": "누가 너한테 그거 말했어?",
      "w": [
        "Who",
        "told",
        "you",
        "that?"
      ]
    },
    {
      "t": "spot",
      "s": "Do you know what time does the store close?",
      "bad": [
        5
      ],
      "fix": "Do you know what time the store closes?",
      "why": "간접 질문엔 does를 쓰지 않아요."
    },
    {
      "t": "spot",
      "s": "It is a park near my house.",
      "bad": [
        0,
        1
      ],
      "fix": "There is a park near my house.",
      "why": "존재는 there is예요."
    },
    {
      "t": "write",
      "ko": "이 근처에 은행 있어요?",
      "a": [
        "Is there a bank near here / Is there a bank around here / Is there a bank nearby"
      ]
    },
    {
      "t": "write",
      "ko": "누가 너한테 전화했어?",
      "a": [
        "Who called you"
      ]
    },
    {
      "t": "write",
      "ko": "\"수영 못 해.\" \"나도.\" (Neither)",
      "a": [
        "Neither can I"
      ]
    }
  ]
};
