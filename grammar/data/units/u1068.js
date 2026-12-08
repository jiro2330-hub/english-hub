window.UNITS = window.UNITS || {};
window.UNITS[1068] = {
  "num": 1068,
  "hook": "셀 수 있는 것(a car, two cars) vs 셀 수 없는 것(money, water, music). 셀 수 없으면 a도 -s도 없어요",
  "timeline": {
    "title": "셀 수 있나?",
    "rows": [
      {
        "label": "셀 수 있음",
        "boxes": [
          "a banana",
          "two bananas"
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "셀 수 없음",
        "boxes": [
          "rice",
          "water",
          "money",
          "music",
          "advice"
        ],
        "hi": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "label": "세려면",
        "boxes": [
          "a glass of water",
          "a piece of advice"
        ],
        "hi": [
          0,
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "",
      "셀 수 있는",
      "셀 수 없는"
    ],
    "rows": [
      [
        "a / an",
        "a car, an egg",
        "✗ (a money ✗)"
      ],
      [
        "복수",
        "cars, eggs",
        "✗ (moneys ✗)"
      ],
      [
        "동사",
        "The eggs are fresh.",
        "The money is on the table."
      ],
      [
        "자주 틀리는 셀 수 없는 명사",
        "",
        "advice, information, homework, furniture, news, luggage, bread"
      ],
      [
        "세는 법",
        "",
        "a bottle of water, a slice of bread, a piece of furniture"
      ]
    ],
    "note": "news는 -s로 끝나도 단수: The news is good.",
    "modes": {
      "긍정": [
        "I need **some advice**.",
        "There's **a lot of traffic**.",
        "I bought **a loaf of bread**."
      ],
      "부정": [
        "I don't have **much money**.",
        "There **isn't** any **milk**.",
        "We don't have **any homework**."
      ],
      "의문": [
        "Can I have **a glass of water**?",
        "**Is** there any **information**?",
        "How much **luggage** do you have?"
      ]
    }
  },
  "points": [
    {
      "h": "공항에서",
      "body": "luggage, information은 셀 수 없어요.",
      "ex": [
        [
          "How much **luggage** do you have? — Two **suitcases**.",
          "짐이 얼마나 돼요? — 여행 가방 두 개요."
        ],
        [
          "Can I get some **information** about the tour?",
          "투어 정보 좀 받을 수 있을까요?"
        ],
        [
          "Let me give you **a piece of advice**.",
          "조언 하나 할게."
        ]
      ],
      "vs": [
        [
          "Can you give me an advice?",
          "Can you give me some advice? / … a piece of advice?"
        ]
      ]
    },
    {
      "h": "셀 수 없는 명사 목록",
      "body": "water, money, music, advice, information, furniture, homework, news는 셀 수 없어요. a / an, -s를 붙이지 않아요.",
      "ex": [
        [
          "Can you give me **some advice**?",
          "조언 좀 해 줄래?"
        ],
        [
          "I have **a lot of homework**.",
          "숙제가 많아."
        ]
      ],
      "vs": [
        [
          "I need an information.",
          "I need some information."
        ]
      ]
    },
    {
      "h": "세는 방법: a piece of / a cup of",
      "body": "셀 수 없는 것을 셀 땐 단위를 붙여요.",
      "ex": [
        [
          "**a piece of** cake / **a slice of** pizza",
          "케이크 한 조각 / 피자 한 조각"
        ],
        [
          "**two cups of** coffee / **a bottle of** water",
          "커피 두 잔 / 물 한 병"
        ]
      ],
      "vs": [
        [
          "two coffees cups",
          "two cups of coffee"
        ]
      ]
    }
  ],
  "traps": [
    "Unit 69: a / some",
    "Unit 84: much / many"
  ],
  "next": [
    1069,
    1084
  ],
  "exercises": [
    {
      "id": "B68.1",
      "instr": "맞는 것을 고르세요. a / an이 필요 없으면 - 를 쓰세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I'd like ___ glass of water, please.",
          "a": [
            "a"
          ]
        },
        {
          "n": 2,
          "q": "Can you give me ___ advice?",
          "a": [
            "some / -"
          ]
        },
        {
          "n": 3,
          "q": "We need ___ new sofa for the living room.",
          "a": [
            "a"
          ]
        },
        {
          "n": 4,
          "q": "I love ___ jazz music.",
          "a": [
            "-"
          ]
        },
        {
          "n": 5,
          "q": "The news ___ (be) really bad today.",
          "a": [
            "is / was"
          ]
        },
        {
          "n": 6,
          "q": "I have too much ___ (homework / homeworks).",
          "a": [
            "homework"
          ]
        }
      ]
    },
    {
      "id": "B68.2",
      "instr": "a / an / some / a piece of 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "Would you like ___ water?",
          "a": [
            "some"
          ]
        },
        {
          "n": 2,
          "q": "She gave me ___ good advice.",
          "a": [
            "some"
          ]
        },
        {
          "n": 3,
          "q": "I'd like ___ apple, please.",
          "a": [
            "an"
          ]
        },
        {
          "n": 4,
          "q": "Can I have ___ cake?",
          "a": [
            "a piece of / some"
          ]
        },
        {
          "n": 5,
          "q": "We need ___ new furniture.",
          "a": [
            "some"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I need some ___ about the hotel.",
      "o": [
        "information",
        "informations",
        "an information"
      ],
      "a": 0,
      "why": "information은 셀 수 없어요."
    },
    {
      "t": "mc",
      "q": "The news ___ good.",
      "o": [
        "is",
        "are",
        "were"
      ],
      "a": 0,
      "why": "news는 단수예요."
    },
    {
      "t": "mc",
      "q": "Can I have ___ bread?",
      "o": [
        "a",
        "a slice of",
        "breads"
      ],
      "a": 1,
      "why": "bread는 a slice of로 세요."
    },
    {
      "t": "order",
      "ko": "물 한 잔 주실래요?",
      "w": [
        "Can",
        "I",
        "have",
        "a",
        "glass",
        "of",
        "water?"
      ]
    },
    {
      "t": "order",
      "ko": "조언 하나 할게.",
      "w": [
        "Let",
        "me",
        "give",
        "you",
        "a",
        "piece",
        "of",
        "advice."
      ]
    },
    {
      "t": "spot",
      "s": "We bought a lot of furnitures.",
      "bad": [
        5
      ],
      "fix": "We bought a lot of furniture.",
      "why": "furniture는 셀 수 없어요."
    },
    {
      "t": "spot",
      "s": "Can you give me some informations?",
      "bad": [
        5
      ],
      "fix": "Can you give me some information?",
      "why": "information은 셀 수 없어서 -s를 붙이지 않아요."
    },
    {
      "t": "write",
      "ko": "돈이 별로 없어.",
      "a": [
        "I don't have much money / I do not have much money / I haven't got much money"
      ]
    },
    {
      "t": "write",
      "ko": "짐이 얼마나 돼요?",
      "a": [
        "How much luggage do you have / How much baggage do you have"
      ]
    }
  ]
};
