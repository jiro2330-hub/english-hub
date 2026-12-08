window.UNITS = window.UNITS || {};
window.UNITS[226] = {
  "num": 226,
  "hook": "셀 수 있으면 a·복수·many·few, 셀 수 없으면 관사 없이·much·little. 한국어 감각과 다른 단어가 함정",
  "timeline": {
    "title": "셀 수 있나?",
    "rows": [
      {
        "label": "가산",
        "boxes": [
          "a chair",
          "chairs",
          "many / few"
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "불가산",
        "boxes": [
          "furniture",
          "much / little",
          "a piece of"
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
      "한국어로는 셀 것 같지만",
      "영어는 불가산",
      "셀 때"
    ],
    "rows": [
      [
        "가구",
        "furniture",
        "a piece of furniture"
      ],
      [
        "짐",
        "luggage / baggage",
        "a suitcase, a bag"
      ],
      [
        "조언",
        "advice",
        "a piece of advice"
      ],
      [
        "정보, 소식",
        "information, news",
        "a piece of information"
      ],
      [
        "숙제, 일",
        "homework, work",
        "an assignment, a job, a task"
      ],
      [
        "빵, 돈",
        "bread, money",
        "a loaf, a coin / a bill"
      ]
    ],
    "note": "같은 단어도 뜻에 따라: a coffee (한 잔) / coffee (커피 전체), a room / room (공간)",
    "modes": {
      "긍정": [
        "I need **some advice**.",
        "We bought **some new furniture**.",
        "There's **a lot of traffic**."
      ],
      "부정": [
        "I don't have **much luggage**.",
        "There **aren't many** people here.",
        "I **didn't get any information**."
      ],
      "의문": [
        "How **much** money do you need?",
        "How **many** bags do you have?",
        "**Is** there **any news**?"
      ]
    }
  },
  "points": [
    {
      "h": "불가산 명사의 흔한 실수",
      "body": "a / an, -s, many를 붙이면 틀려요. 동사도 단수예요.",
      "ex": [
        [
          "The **news is** good.",
          "좋은 소식이야."
        ],
        [
          "She gave me **some useful advice**.",
          "그녀가 유용한 조언을 해 줬어."
        ]
      ],
      "vs": [
        [
          "I have many homeworks.",
          "I have a lot of homework."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 69~71",
    "work (일) vs a job (일자리)"
  ],
  "next": [
    69,
    70,
    71
  ],
  "exercises": [
    {
      "id": "R26.1",
      "instr": "Jun이 이사 준비를 하며 친구에게 보낸 메시지예요. 틀린 부분을 고쳐 빈칸에 쓰세요. 맞으면 OK.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I have so many furnitures to move. → ___",
          "a": [
            "I have so much furniture to move"
          ]
        },
        {
          "n": 2,
          "q": "Can you give me an advice about moving companies? → ___",
          "a": [
            "Can you give me some advice about moving companies / Can you give me a piece of advice about moving companies / Can you give me advice about moving companies"
          ]
        },
        {
          "n": 3,
          "q": "I need some information about prices. → ___",
          "a": [
            "OK"
          ]
        },
        {
          "n": 4,
          "q": "The news are not good: the van is broken. → ___",
          "a": [
            "The news is not good: the van is broken / The news isn't good: the van is broken"
          ]
        },
        {
          "n": 5,
          "q": "I don't have much luggages, just three boxes. → ___",
          "a": [
            "I don't have much luggage, just three boxes"
          ]
        }
      ]
    },
    {
      "id": "R26.2",
      "instr": "much / many / a little / a few 중 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "How ___ money did the move cost?",
          "a": [
            "much"
          ]
        },
        {
          "n": 2,
          "q": "There weren't ___ boxes left.",
          "a": [
            "many"
          ]
        },
        {
          "n": 3,
          "q": "I only need ___ help with the sofa.",
          "a": [
            "a little"
          ]
        },
        {
          "n": 4,
          "q": "___ friends came to help. Just three.",
          "a": [
            "A few"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "Can I give you ___ advice?",
      "o": [
        "an",
        "some",
        "many"
      ],
      "a": 1,
      "why": "advice는 불가산이라 some이에요."
    },
    {
      "t": "mc",
      "q": "How ___ luggage do you have?",
      "o": [
        "many",
        "much",
        "few"
      ],
      "a": 1,
      "why": "luggage는 불가산이라 much예요."
    },
    {
      "t": "mc",
      "q": "The news ___ shocking.",
      "o": [
        "were",
        "was",
        "are"
      ],
      "a": 1,
      "why": "news는 단수 취급이에요."
    },
    {
      "t": "order",
      "ko": "그녀가 유용한 조언을 해 줬어.",
      "w": [
        "She",
        "gave",
        "me",
        "some",
        "useful",
        "advice."
      ]
    },
    {
      "t": "order",
      "ko": "새 가구를 좀 샀어.",
      "w": [
        "We",
        "bought",
        "some",
        "new",
        "furniture."
      ]
    },
    {
      "t": "spot",
      "s": "I have too many homeworks tonight.",
      "bad": [
        3,
        4
      ],
      "fix": "I have too much homework tonight.",
      "why": "homework는 불가산이에요."
    },
    {
      "t": "spot",
      "s": "We need an information about the hotel.",
      "bad": [
        2
      ],
      "fix": "We need some information about the hotel.",
      "why": "information은 불가산이에요."
    },
    {
      "t": "write",
      "ko": "좋은 소식이야.",
      "a": [
        "The news is good / It's good news / It is good news / That's good news"
      ]
    },
    {
      "t": "write",
      "ko": "짐이 많지 않아.",
      "a": [
        "I don't have much luggage / I do not have much luggage / I haven't got much luggage"
      ]
    }
  ]
};
