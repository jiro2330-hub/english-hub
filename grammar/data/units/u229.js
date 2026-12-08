window.UNITS = window.UNITS || {};
window.UNITS[229] = {
  "num": 229,
  "hook": "some/any, no/none, much/many, all/most/both/each … 명사 앞 '얼마나'를 정하는 말 총정리",
  "timeline": {
    "title": "수량 표현 지도",
    "rows": [
      {
        "label": "있다/없다",
        "boxes": [
          "some (긍정)",
          "any (부정·의문)",
          "no / none"
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "많다/적다",
        "boxes": [
          "many / much",
          "a few / a little",
          "few / little"
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "전체/일부",
        "boxes": [
          "all / most",
          "some of",
          "none of"
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "둘",
        "boxes": [
          "both",
          "either",
          "neither"
        ],
        "hi": [
          0,
          1,
          2
        ]
      }
    ]
  },
  "form": {
    "head": [
      "표현",
      "규칙",
      "예"
    ],
    "rows": [
      [
        "some / any",
        "긍정 some, 부정·의문 any (권유는 some)",
        "Would you like some tea?"
      ],
      [
        "no + 명사 / none",
        "no는 명사 앞, none은 혼자",
        "There's no milk. — None."
      ],
      [
        "many·few / much·little",
        "가산 / 불가산",
        "many books, much time"
      ],
      [
        "most / most of the",
        "일반 / 특정 무리",
        "Most people … / Most of my friends …"
      ],
      [
        "each / every",
        "단수 명사 + 단수 동사",
        "Every room has a TV."
      ],
      [
        "both / either / neither",
        "둘에 대해서만",
        "Neither answer is right."
      ]
    ],
    "note": "대명사 앞에는 반드시 of: all of us, both of them, none of it",
    "modes": {
      "긍정": [
        "**Most of** my friends live nearby.",
        "**Both** my parents are teachers.",
        "**Every** student **has** a locker."
      ],
      "부정": [
        "There **aren't any** seats left.",
        "**None of** us knew the answer.",
        "I have **little** free time."
      ],
      "의문": [
        "Do you have **any** questions?",
        "How **much** sugar do you want?",
        "Is **either** of these yours?"
      ]
    }
  },
  "points": [
    {
      "h": "가장 많이 틀리는 세 가지",
      "body": "most of + 일반명사, every + 복수, neither + 부정 동사가 단골 실수예요.",
      "ex": [
        [
          "**Most people** like weekends.",
          "대부분의 사람은 주말을 좋아해. (most of people ✗)"
        ],
        [
          "**Every** room **has** a balcony.",
          "모든 방에 발코니가 있어. (every rooms ✗)"
        ],
        [
          "**Neither** of them **called**.",
          "둘 다 전화 안 했어. (didn't call ✗)"
        ]
      ]
    }
  ],
  "traps": [
    "Unit 82~91",
    "a few (조금 있다) / few (거의 없다)"
  ],
  "next": [
    85,
    86,
    87,
    88,
    89,
    90,
    91
  ],
  "exercises": [
    {
      "id": "R29.1",
      "instr": "회사 설문 결과 보고예요. 괄호 안에서 맞는 것을 골라 쓰세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "We asked ___ (every / all) employee three questions.",
          "a": [
            "every"
          ]
        },
        {
          "n": 2,
          "q": "___ (Most / Most of) the staff said they were happy.",
          "a": [
            "Most of"
          ]
        },
        {
          "n": 3,
          "q": "But ___ (a few / few) people complained about the canteen. About ten.",
          "a": [
            "a few"
          ]
        },
        {
          "n": 4,
          "q": "There wasn't ___ (some / any) interest in a Saturday sports day.",
          "a": [
            "any"
          ]
        },
        {
          "n": 5,
          "q": "We offered two new benefits, but ___ (either / neither) was very popular.",
          "a": [
            "neither"
          ]
        },
        {
          "n": 6,
          "q": "___ (None / No) of the managers took part in the survey.",
          "a": [
            "None"
          ]
        },
        {
          "n": 7,
          "q": "We don't have ___ (much / many) money for changes this year.",
          "a": [
            "much"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "___ people enjoy vacations.",
      "o": [
        "Most of",
        "Most",
        "The most of"
      ],
      "a": 1,
      "why": "일반적인 사람들은 most예요."
    },
    {
      "t": "mc",
      "q": "Every student ___ a laptop.",
      "o": [
        "have",
        "has",
        "having"
      ],
      "a": 1,
      "why": "every + 단수 동사예요."
    },
    {
      "t": "mc",
      "q": "There's ___ milk left. Let's buy some.",
      "o": [
        "no",
        "none",
        "any"
      ],
      "a": 0,
      "why": "명사 앞의 '없음'은 no예요."
    },
    {
      "t": "order",
      "ko": "친구들 대부분이 근처에 살아.",
      "w": [
        "Most",
        "of",
        "my",
        "friends",
        "live",
        "nearby."
      ]
    },
    {
      "t": "order",
      "ko": "우리 중 아무도 답을 몰랐어.",
      "w": [
        "None",
        "of",
        "us",
        "knew",
        "the",
        "answer."
      ]
    },
    {
      "t": "spot",
      "s": "Neither of them didn't come.",
      "bad": [
        3,
        4
      ],
      "fix": "Neither of them came.",
      "why": "neither는 이미 부정이에요."
    },
    {
      "t": "spot",
      "s": "There were too much people at the concert.",
      "bad": [
        3
      ],
      "fix": "There were too many people at the concert.",
      "why": "people은 가산 복수라 many예요."
    },
    {
      "t": "write",
      "ko": "질문 있어요?",
      "a": [
        "Do you have any questions / Are there any questions / Have you got any questions / Any questions"
      ]
    },
    {
      "t": "write",
      "ko": "부모님 두 분 다 선생님이야.",
      "a": [
        "Both my parents are teachers / Both of my parents are teachers / My parents are both teachers"
      ]
    }
  ]
};
