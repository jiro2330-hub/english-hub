window.UNITS = window.UNITS || {};
window.UNITS[2048] = {
  "num": 2048,
  "hook": "some = 어느 정도 (긍정 기대), any = 아무거나·조금이라도 (부정·의문·조건). 강세에 따라 뉘앙스가 달라요",
  "timeline": {
    "title": "some vs any 심화",
    "rows": [
      {
        "label": "권유",
        "boxes": [
          "Would you like",
          "some",
          "coffee?"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "아무거나",
        "boxes": [
          "Take",
          "any",
          "seat you like."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "어떤 (모르는)",
        "boxes": [
          "Some",
          "guy",
          "called for you."
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "쓰임",
      "예"
    ],
    "rows": [
      [
        "some: 긍정, 권유·부탁 질문",
        "Can I have some water?"
      ],
      [
        "any: 부정, 일반 질문, if절",
        "If you have any questions, let me know."
      ],
      [
        "any (긍정문) = 어떤 ~라도 상관없이",
        "Any bus will take you downtown."
      ],
      [
        "some + 단수 = 어떤 (모르는·관심 없는)",
        "Some woman left a message."
      ],
      [
        "some (강세) = 일부는 (전부 아님)",
        "SOME people liked it. (다른 사람은 아님)"
      ],
      [
        "준부정 뒤 any (hardly any / without any)",
        "There's hardly any milk left."
      ]
    ],
    "note": "seldom, never, without, hardly 뒤에도 any",
    "modes": {
      "긍정": [
        "**Any** doctor will tell you that.",
        "**Some** guy was asking about you.",
        "Call me **any** time."
      ],
      "부정": [
        "I left without **any** money.",
        "There's hardly **any** gas in the car.",
        "I **never** have **any** free time."
      ],
      "의문": [
        "Could I have **some** more?",
        "Did you get **any** sleep?",
        "Is there **any** chance you could help?"
      ]
    }
  },
  "points": [
    {
      "h": "어떤 ~든 상관없이",
      "body": "긍정문의 any는 '아무거나 괜찮다'는 뜻이에요.",
      "ex": [
        [
          "Feel free to call me **any** time.",
          "언제든 전화해."
        ],
        [
          "**Any** of these restaurants is fine with me.",
          "이 식당들 중 아무 데나 괜찮아."
        ],
        [
          "**Some** delivery guy left this at the door.",
          "어떤 배달원이 이걸 문 앞에 두고 갔어."
        ]
      ],
      "vs": [
        [
          "I have hardly some time.",
          "I have hardly any time."
        ]
      ]
    },
    {
      "h": "something / anything",
      "body": "some/any 규칙은 something, anyone, anywhere에도 똑같이 적용돼요.",
      "ex": [
        [
          "Can I get you **something** to drink? (권유)",
          "마실 것 좀 드릴까요?"
        ],
        [
          "I didn't see **anyone** I knew.",
          "아는 사람을 한 명도 못 봤어."
        ]
      ],
      "vs": [
        [
          "I don't know something about cars.",
          "I don't know anything about cars."
        ]
      ]
    },
    {
      "h": "any + 비교급 / not … any more",
      "body": "부정문·의문문에서 비교급을 강조할 때 any를 써요.",
      "ex": [
        [
          "I can't walk **any farther**.",
          "더는 못 걷겠어."
        ],
        [
          "Is he feeling **any better**?",
          "그 사람 좀 나아졌어?"
        ]
      ],
      "vs": [
        [
          "I can't eat some more.",
          "I can't eat any more."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2049: no, none",
    "Basic Unit 77"
  ],
  "next": [
    2049,
    2050
  ],
  "exercises": [
    {
      "id": "A48.1",
      "instr": "some 또는 any를 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "If you need ___ help, just ask.",
          "a": [
            "any"
          ]
        },
        {
          "n": 2,
          "q": "Would you like ___ cake?",
          "a": [
            "some"
          ]
        },
        {
          "n": 3,
          "q": "You can park on ___ street around here. It's all free.",
          "a": [
            "any"
          ]
        },
        {
          "n": 4,
          "q": "There's hardly ___ coffee left.",
          "a": [
            "any"
          ]
        },
        {
          "n": 5,
          "q": "___ woman called and asked for you.",
          "a": [
            "Some"
          ]
        },
        {
          "n": 6,
          "q": "I can't find ___ information about it online.",
          "a": [
            "any"
          ]
        }
      ]
    },
    {
      "id": "A48.2",
      "instr": "some / any / something / anything 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "Is there ___ I can do to help?",
          "a": [
            "anything"
          ]
        },
        {
          "n": 2,
          "q": "Could you lend me ___ money until Friday?",
          "a": [
            "some"
          ]
        },
        {
          "n": 3,
          "q": "I'm not hungry. I don't want ___ .",
          "a": [
            "anything / any"
          ]
        },
        {
          "n": 4,
          "q": "Pick ___ card. It doesn't matter which one.",
          "a": [
            "any"
          ]
        },
        {
          "n": 5,
          "q": "___ told me you got a new job. Is that true?",
          "a": [
            "Someone / Somebody"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "Call me ___ time.",
      "o": [
        "some",
        "any",
        "no"
      ],
      "a": 1,
      "why": "언제든 = any time이에요."
    },
    {
      "t": "mc",
      "q": "Can I borrow ___ money?",
      "o": [
        "some",
        "any",
        "a"
      ],
      "a": 0,
      "why": "부탁은 some이에요."
    },
    {
      "t": "mc",
      "q": "He has hardly ___ friends.",
      "o": [
        "some",
        "any",
        "no"
      ],
      "a": 1,
      "why": "hardly 뒤는 any예요."
    },
    {
      "t": "order",
      "ko": "질문 있으면 말해 주세요.",
      "w": [
        "If",
        "you",
        "have",
        "any",
        "questions,",
        "let",
        "me",
        "know."
      ]
    },
    {
      "t": "order",
      "ko": "어떤 남자가 너 찾았어.",
      "w": [
        "Some",
        "guy",
        "was",
        "asking",
        "about",
        "you."
      ]
    },
    {
      "t": "spot",
      "s": "I left the house without some money.",
      "bad": [
        5
      ],
      "fix": "I left the house without any money.",
      "why": "without 뒤는 any예요."
    },
    {
      "t": "spot",
      "s": "I didn't meet somebody interesting at the party.",
      "bad": [
        3
      ],
      "fix": "I didn't meet anybody interesting at the party.",
      "why": "부정문에선 any-를 써요."
    },
    {
      "t": "write",
      "ko": "잠 좀 잤어?",
      "a": [
        "Did you get any sleep"
      ]
    },
    {
      "t": "write",
      "ko": "도와줄 수 있을 가능성 있어?",
      "a": [
        "Is there any chance you could help / Is there any chance you can help"
      ]
    }
  ]
};
