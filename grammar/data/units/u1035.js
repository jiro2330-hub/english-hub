window.UNITS = window.UNITS || {};
window.UNITS[1035] = {
  "num": 1035,
  "hook": "Would you like …? = 공손한 '원하세요?'. I'd like … = 공손한 '주세요 / 하고 싶어요'",
  "timeline": {
    "title": "want의 공손한 버전",
    "rows": [
      {
        "label": "권하기",
        "boxes": [
          "Would you like",
          "some coffee?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "초대",
        "boxes": [
          "Would you like",
          "to come",
          "to dinner?"
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "주문",
        "boxes": [
          "I'd like",
          "a table for two."
        ],
        "hi": [
          0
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
        "물건 권하기",
        "Would you like + 명사?",
        "Would you like some water?"
      ],
      [
        "초대·제안",
        "Would you like to + 원형?",
        "Would you like to go out?"
      ],
      [
        "원하는 것",
        "I'd like + 명사 / to + 원형",
        "I'd like a refund. I'd like to check in."
      ],
      [
        "Do you like …?",
        "평소에 좋아해? (다른 뜻!)",
        "Do you like coffee?"
      ]
    ],
    "note": "대답: Yes, please. / No, thank you. / I'd love to!",
    "modes": {
      "긍정": [
        "I'**d like** a cheeseburger, please.",
        "I'**d like to** make a reservation.",
        "She'**d like to** meet you."
      ],
      "부정": [
        "I **wouldn't like** to live there.",
        "No, thanks. I'm fine.",
        "He **wouldn't like** that."
      ],
      "의문": [
        "**Would you like** some dessert?",
        "**Would you like to** join us?",
        "What **would you like** to drink?"
      ]
    }
  },
  "points": [
    {
      "h": "식당에서",
      "body": "주문받고 주문할 때 이 두 표현이 핵심이에요.",
      "ex": [
        [
          "\"What **would you like**?\" \"I'**d like** the steak, please.\"",
          "\"뭘로 하시겠어요?\" \"스테이크 주세요.\""
        ],
        [
          "\"**Would you like** anything else?\" \"No, that's all, thanks.\"",
          "\"더 필요한 거 있으세요?\" \"아뇨, 됐어요.\""
        ],
        [
          "\"**Would you like to** come to my party?\" \"I'**d love to**!\"",
          "\"내 파티 올래?\" \"당연하지!\""
        ]
      ],
      "vs": [
        [
          "Would you like coming?",
          "Would you like to come?"
        ]
      ]
    },
    {
      "h": "Would you like …? vs Do you like …?",
      "body": "Would you like …?는 지금 원하는지(권유), Do you like …?는 평소 좋아하는지예요.",
      "ex": [
        [
          "**Would you like** some coffee? (지금 드릴까요?)",
          "커피 드릴까요?"
        ],
        [
          "**Do you like** coffee? (평소)",
          "커피 좋아해?"
        ]
      ],
      "vs": [
        [
          "Do you like a drink? (권유할 때)",
          "Would you like a drink?"
        ]
      ]
    },
    {
      "h": "I'd like … = I want의 공손한 말",
      "body": "가게나 식당에서 주문할 땐 I want보다 I'd like가 공손해요.",
      "ex": [
        [
          "**I'd like** a table for two, please.",
          "두 명 자리 부탁해요."
        ],
        [
          "**I'd like to** check out, please.",
          "체크아웃하고 싶어요."
        ]
      ],
      "vs": [
        [
          "I'd like to ordering now.",
          "I'd like to order now."
        ]
      ]
    }
  ],
  "traps": [
    "Do you like …? 와 구별",
    "Unit 36: I'd rather"
  ],
  "next": [
    1036,
    1053
  ],
  "exercises": [
    {
      "id": "B35.1",
      "instr": "Mina가 식당에서 일해요. Would you like … / I'd like …로 완성하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "MINA: ___ something to drink?",
          "a": [
            "Would you like"
          ]
        },
        {
          "n": 2,
          "q": "JAKE: Yes. ___ a lemonade, please.",
          "a": [
            "I'd like / I would like"
          ]
        },
        {
          "n": 3,
          "q": "MINA: ___ to see the dessert menu?",
          "a": [
            "Would you like"
          ]
        },
        {
          "n": 4,
          "q": "JAKE: No, thanks. ___ the check, please.",
          "a": [
            "I'd like / I would like"
          ]
        },
        {
          "n": 5,
          "q": "MINA: ___ to pay by card or cash?",
          "a": [
            "Would you like"
          ]
        }
      ]
    },
    {
      "id": "B35.2",
      "instr": "Would you like / Do you like / I'd like 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "\"___ to come to my party?\" \"Sure!\"",
          "a": [
            "Would you like"
          ]
        },
        {
          "n": 2,
          "q": "\"___ Italian food?\" \"Yes, I love it.\"",
          "a": [
            "Do you like"
          ]
        },
        {
          "n": 3,
          "q": "___ a cheeseburger and fries, please.",
          "a": [
            "I'd like / I would like"
          ]
        },
        {
          "n": 4,
          "q": "\"___ some help?\" \"No, thanks. I'm fine.\"",
          "a": [
            "Would you like"
          ]
        },
        {
          "n": 5,
          "q": "___ to make a reservation for Friday.",
          "a": [
            "I'd like / I would like"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "\"___ some cake?\" \"Yes, please.\"",
      "o": [
        "Do you like",
        "Would you like",
        "Are you like"
      ],
      "a": 1,
      "why": "권할 때는 Would you like예요."
    },
    {
      "t": "mc",
      "q": "I'd like ___ a table for four.",
      "o": [
        "book",
        "to book",
        "booking"
      ],
      "a": 1,
      "why": "would like + to + 원형이에요."
    },
    {
      "t": "mc",
      "q": "\"Do you like jazz?\" 의 뜻은?",
      "o": [
        "재즈 들을래?",
        "재즈 좋아해?",
        "재즈 틀어 줄까?"
      ],
      "a": 1,
      "why": "Do you like는 평소 취향이에요."
    },
    {
      "t": "order",
      "ko": "뭐 마실래요?",
      "w": [
        "What",
        "would",
        "you",
        "like",
        "to",
        "drink?"
      ]
    },
    {
      "t": "order",
      "ko": "예약하고 싶어요.",
      "w": [
        "I'd",
        "like",
        "to",
        "make",
        "a",
        "reservation."
      ]
    },
    {
      "t": "spot",
      "s": "Would you like going to the movies?",
      "bad": [
        3
      ],
      "fix": "Would you like to go to the movies?",
      "why": "would like + to + 원형이에요."
    },
    {
      "t": "spot",
      "s": "Would you like to coming with us?",
      "bad": [
        4
      ],
      "fix": "Would you like to come with us?",
      "why": "would like to 뒤에는 동사원형이에요."
    },
    {
      "t": "write",
      "ko": "우리랑 같이 갈래?",
      "a": [
        "Would you like to join us / Would you like to come with us / Do you want to join us / Do you want to come with us"
      ]
    },
    {
      "t": "write",
      "ko": "계산서 주세요.",
      "a": [
        "I'd like the check, please / Can I have the check, please / Could I have the check, please / Check, please / The check, please"
      ]
    }
  ]
};
