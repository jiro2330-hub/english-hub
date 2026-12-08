window.UNITS = window.UNITS || {};
window.UNITS[89] = {
  "num": 89,
  "hook": "둘에 대해 말할 때만. both는 둘 다, either는 둘 중 하나, neither는 둘 다 아님",
  "timeline": {
    "title": "둘 중에서",
    "rows": [
      {
        "label": "둘 다",
        "boxes": [
          "both",
          "A ✓",
          "B ✓"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "어느 하나",
        "boxes": [
          "either",
          "A ✓ 또는 B ✓"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "둘 다 아님",
        "boxes": [
          "neither",
          "A ✗",
          "B ✗"
        ],
        "hi": [
          0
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
        "both / either / neither + 단수 명사 (both는 복수)",
        "both restaurants, either day, neither answer"
      ],
      [
        "… of + the / my / them",
        "both of them, either of us, neither of my parents"
      ],
      [
        "both A and B",
        "Both Mina and Jun came."
      ],
      [
        "either A or B",
        "You can either call or text."
      ],
      [
        "neither A nor B",
        "Neither Mina nor Jun came."
      ]
    ],
    "note": "neither는 이미 부정이에요: Neither of them didn't come (✗)",
    "modes": {
      "긍정": [
        "**Both** my parents work.",
        "You can sit on **either** side.",
        "**Both** Mina **and** Jun passed."
      ],
      "부정": [
        "**Neither** answer is correct.",
        "I don't like **either** of them.",
        "**Neither** of us knew."
      ],
      "의문": [
        "Do **both** of you speak English?",
        "Is **either** of these yours?",
        "Which one? — **Either** is fine."
      ]
    }
  },
  "points": [
    {
      "h": "both: 둘 다",
      "body": "두 명·두 개 모두 해당돼요. 동사는 복수예요.",
      "ex": [
        [
          "**Both** my sisters live abroad.",
          "누나 둘 다 해외에 살아."
        ],
        [
          "We **both** like hiking. / **Both of us** like hiking.",
          "우리 둘 다 등산 좋아해."
        ]
      ]
    },
    {
      "h": "either: 둘 중 아무거나 하나",
      "body": "긍정문에서는 '어느 쪽이든 괜찮다', 부정문에서는 '둘 다 아니다'예요.",
      "ex": [
        [
          "\"Tea or coffee?\" \"**Either**. I don't mind.\"",
          "\"차? 커피?\" \"아무거나. 상관없어.\""
        ],
        [
          "I don't know **either** of them.",
          "그 둘 다 몰라."
        ],
        [
          "You can pay **either** by card **or** in cash.",
          "카드나 현금 중에 결제하시면 돼요."
        ]
      ]
    },
    {
      "h": "neither: 둘 다 아님",
      "body": "neither 자체가 부정이라 동사는 긍정형이에요.",
      "ex": [
        [
          "**Neither** restaurant was open.",
          "두 식당 다 안 열었어."
        ],
        [
          "**Neither** Mina **nor** I could find it.",
          "미나도 나도 그걸 못 찾았어."
        ]
      ],
      "vs": [
        [
          "Neither of them didn't call.",
          "Neither of them called."
        ]
      ]
    }
  ],
  "traps": [
    "셋 이상이면 all / any / none (Unit 88)",
    "both of + 대명사: both of them (of 필수)"
  ],
  "next": [
    88,
    90
  ],
  "exercises": [
    {
      "id": "89.1",
      "instr": "both / either / neither 중 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "\"Do you want the red one or the blue one?\" \"___ . I like them equally.\"",
          "a": [
            "Either"
          ]
        },
        {
          "n": 2,
          "q": "___ my parents are teachers. Mom teaches math and Dad teaches English.",
          "a": [
            "Both"
          ]
        },
        {
          "n": 3,
          "q": "I tried two keys, but ___ of them worked.",
          "a": [
            "neither"
          ]
        },
        {
          "n": 4,
          "q": "There are buses every hour on ___ side of the street.",
          "a": [
            "either"
          ]
        },
        {
          "n": 5,
          "q": "We can meet ___ on Friday or on Saturday.",
          "a": [
            "either"
          ]
        },
        {
          "n": 6,
          "q": "___ Mina nor Jun knew the answer.",
          "a": [
            "Neither"
          ]
        },
        {
          "n": 7,
          "q": "I don't like ___ of these jackets.",
          "a": [
            "either"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "___ of my brothers are married.",
      "o": [
        "Either",
        "Both",
        "Neither"
      ],
      "a": 1,
      "why": "복수 동사 are와 맞는 건 both예요."
    },
    {
      "t": "mc",
      "q": "Neither of them ___ the answer.",
      "o": [
        "knew",
        "didn't know",
        "not knew"
      ],
      "a": 0,
      "why": "neither는 이미 부정이라 동사는 긍정이에요."
    },
    {
      "t": "mc",
      "q": "You can ___ stay here or come with me.",
      "o": [
        "both",
        "either",
        "neither"
      ],
      "a": 1,
      "why": "either A or B예요."
    },
    {
      "t": "order",
      "ko": "우리 둘 다 등산 좋아해.",
      "w": [
        "Both",
        "of",
        "us",
        "like",
        "hiking."
      ]
    },
    {
      "t": "order",
      "ko": "두 식당 다 안 열었어.",
      "w": [
        "Neither",
        "restaurant",
        "was",
        "open."
      ]
    },
    {
      "t": "order",
      "ko": "카드나 현금 중에 결제하시면 돼요.",
      "w": [
        "You",
        "can",
        "pay",
        "either",
        "by",
        "card",
        "or",
        "in",
        "cash."
      ]
    },
    {
      "t": "spot",
      "s": "Neither of us didn't sleep well.",
      "bad": [
        3
      ],
      "fix": "Neither of us slept well.",
      "why": "neither에 not을 또 쓰지 않아요."
    },
    {
      "t": "spot",
      "s": "Both Mina or Jun came to the party.",
      "bad": [
        2
      ],
      "fix": "Both Mina and Jun came to the party.",
      "why": "both A and B예요."
    },
    {
      "t": "write",
      "ko": "아무거나 괜찮아.",
      "a": [
        "Either is fine / Either one is fine / Either is OK / Either is okay / Either one is OK / Either one is okay"
      ]
    },
    {
      "t": "write",
      "ko": "그 둘 다 몰라.",
      "a": [
        "I don't know either of them / I do not know either of them / I know neither of them"
      ]
    },
    {
      "t": "write",
      "ko": "누나 둘 다 해외에 살아.",
      "a": [
        "Both my sisters live abroad / Both of my sisters live abroad / My sisters both live abroad"
      ]
    }
  ]
};
