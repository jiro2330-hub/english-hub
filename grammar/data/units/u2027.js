window.UNITS = window.UNITS || {};
window.UNITS[2027] = {
  "num": 2027,
  "hook": "부정 의문(Don't you …?)은 놀람·확인, 되묻기(You did what?)는 놀람, that절 질문은 어순에 주의",
  "timeline": {
    "title": "특수한 질문들",
    "rows": [
      {
        "label": "부정 의문",
        "boxes": [
          "Didn't you",
          "get my email?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "되묻기",
        "boxes": [
          "You paid",
          "how much?"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "that절",
        "boxes": [
          "What do you think",
          "he wants?"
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
      "쓰임",
      "예"
    ],
    "rows": [
      [
        "Don't / Didn't / Isn't …?",
        "놀람, '당연히 ~하지 않아?' 확인",
        "Isn't it a beautiful day?"
      ],
      [
        "대답 주의",
        "사실에 맞춰 Yes / No",
        "\"Don't you like it?\" \"Yes, I do. (좋아해)\" / \"No. (안 좋아해)\""
      ],
      [
        "되묻기 (echo)",
        "들은 말 일부를 의문사로",
        "\"I'm moving to Alaska.\" \"You're moving where?\""
      ],
      [
        "Do you think + 의문사 …?",
        "의문사를 맨 앞으로",
        "Where do you think he went? (Do you think where ✗)"
      ],
      [
        "Who did you say …?",
        "같은 원리",
        "Who did you say called?"
      ]
    ],
    "note": "Yes / No는 질문 형태가 아니라 '사실'에 맞춰요 (한국어와 반대)",
    "modes": {
      "긍정": [
        "**Isn't** this place amazing?",
        "**Wasn't** that a great movie?",
        "You **did** what?!"
      ],
      "부정": [
        "**Don't** you remember me?",
        "**Haven't** we met before?",
        "**Why don't** you join us?"
      ],
      "의문": [
        "What **do you think** she'll say?",
        "Who **did you say** is coming?",
        "How much **do you suppose** it costs?"
      ]
    }
  },
  "points": [
    {
      "h": "Yes / No 함정",
      "body": "한국어 '응, 안 좋아해'를 Yes로 하면 오해가 생겨요.",
      "ex": [
        [
          "\"Aren't you hungry?\" \"**No**, I just ate.\"",
          "\"배 안 고파?\" \"응, 방금 먹었어.\""
        ],
        [
          "\"Didn't you lock the door?\" \"**Yes**, I did.\"",
          "\"문 안 잠갔어?\" \"아니, 잠갔어.\""
        ],
        [
          "**What do you think** he meant by that?",
          "그가 그게 무슨 뜻으로 한 말 같아?"
        ]
      ],
      "vs": [
        [
          "Do you think what she wants?",
          "What do you think she wants?"
        ]
      ]
    },
    {
      "h": "Why don't you … ? = 제안",
      "body": "부정 의문이지만 '~하는 게 어때?'라는 제안이에요. Why didn't you …?는 '왜 안 했어?'라는 비판이에요.",
      "ex": [
        [
          "**Why don't you** take a day off?",
          "하루 쉬는 게 어때?"
        ],
        [
          "**Why didn't you** tell me?",
          "왜 말 안 했어?"
        ]
      ],
      "vs": [
        [
          "Why you don't come with us?",
          "Why don't you come with us?"
        ]
      ]
    },
    {
      "h": "간접 의문으로 공손하게",
      "body": "Do you know / Could you tell me 뒤에는 평서문 어순이에요.",
      "ex": [
        [
          "**Could you tell me where** the restroom **is**?",
          "화장실이 어디인지 알려 주시겠어요?"
        ],
        [
          "**Do you know if** this bus goes downtown?",
          "이 버스 시내 가는지 아세요?"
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
    "Unit 2026",
    "Unit 2034: verb + wh-clause"
  ],
  "next": [
    2026,
    2034
  ],
  "exercises": [
    {
      "id": "A27.1",
      "instr": "괄호의 말을 써서 질문을 완성하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "(where / you think / he / go?) → ___",
          "a": [
            "Where do you think he went / Where do you think he's gone / Where do you think he has gone"
          ]
        },
        {
          "n": 2,
          "q": "(who / you say / call?) → ___",
          "a": [
            "Who did you say called"
          ]
        },
        {
          "n": 3,
          "q": "(how much / you think / it / cost?) → ___",
          "a": [
            "How much do you think it costs / How much do you think it will cost / How much do you think it'll cost"
          ]
        },
        {
          "n": 4,
          "q": "(부정 의문: you / remember / me?) → ___",
          "a": [
            "Don't you remember me"
          ]
        },
        {
          "n": 5,
          "q": "\"I spent $500 on sneakers.\" \"You spent ___ ?\" (되묻기)",
          "a": [
            "how much / what"
          ]
        }
      ]
    },
    {
      "id": "A27.2",
      "instr": "괄호의 말을 써서 질문을 완성하세요.",
      "items": [
        {
          "n": 1,
          "q": "(could / tell me / what time / the store / close) → ___ ?",
          "a": [
            "Could you tell me what time the store closes"
          ]
        },
        {
          "n": 2,
          "q": "(why / not / you / join us) → ___ ? (제안)",
          "a": [
            "Why don't you join us"
          ]
        },
        {
          "n": 3,
          "q": "(do / know / if / Mina / be / coming) → ___ ?",
          "a": [
            "Do you know if Mina is coming / Do you know if Mina's coming"
          ]
        },
        {
          "n": 4,
          "q": "(부정 의문: it / be / beautiful) → ___ ?",
          "a": [
            "Isn't it beautiful"
          ]
        },
        {
          "n": 5,
          "q": "\"I met Taylor Swift.\" \"You met ___ ?\" (되묻기)",
          "a": [
            "who / WHO"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "\"Don't you like coffee?\" (사실: 안 좋아함) \"___\"",
      "o": [
        "Yes, I don't.",
        "No, I don't.",
        "Yes, I do."
      ],
      "a": 1,
      "why": "사실이 '안 좋아함'이면 No예요."
    },
    {
      "t": "mc",
      "q": "___ she wants for her birthday?",
      "o": [
        "Do you think what",
        "What do you think",
        "Do you know what does"
      ],
      "a": 1,
      "why": "think 질문은 의문사가 맨 앞이에요."
    },
    {
      "t": "mc",
      "q": "\"I met the president.\" \"You met ___ ?\"",
      "o": [
        "who",
        "whom did",
        "who did"
      ],
      "a": 0,
      "why": "되묻기는 의문사만 바꿔요."
    },
    {
      "t": "order",
      "ko": "우리 전에 만난 적 있지 않아요?",
      "w": [
        "Haven't",
        "we",
        "met",
        "before?"
      ]
    },
    {
      "t": "order",
      "ko": "그가 무슨 뜻으로 한 말 같아?",
      "w": [
        "What",
        "do",
        "you",
        "think",
        "he",
        "meant?"
      ]
    },
    {
      "t": "spot",
      "s": "Do you think where they went?",
      "bad": [
        0,
        3
      ],
      "fix": "Where do you think they went?",
      "why": "think 질문은 의문사를 맨 앞에 둬요."
    },
    {
      "t": "spot",
      "s": "Could you tell me where is the parking lot?",
      "bad": [
        5
      ],
      "fix": "Could you tell me where the parking lot is?",
      "why": "간접 의문은 평서문 어순이에요."
    },
    {
      "t": "write",
      "ko": "오늘 날씨 정말 좋지 않아? (부정 의문)",
      "a": [
        "Isn't it a beautiful day / Isn't it a nice day / Isn't the weather nice today / Isn't it beautiful today"
      ]
    },
    {
      "t": "write",
      "ko": "누가 온다고 했지?",
      "a": [
        "Who did you say is coming / Who did you say was coming"
      ]
    }
  ]
};
