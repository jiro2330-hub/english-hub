window.UNITS = window.UNITS || {};
window.UNITS[1209] = {
  "num": 1209,
  "hook": "명사·관사·대명사·수량 총정리: a/an/the, 셀 수 있는·없는 명사, some/any/no, much/many, 대명사 모양",
  "timeline": {
    "title": "명사 앞 고르기",
    "rows": [
      {
        "label": "처음",
        "boxes": [
          "I saw",
          "a",
          "dog."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "두 번째",
        "boxes": [
          "The",
          "dog was cute."
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "일반",
        "boxes": [
          "I love",
          "dogs."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "양",
        "boxes": [
          "a lot of",
          "water"
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "구분",
      "규칙",
      "예"
    ],
    "rows": [
      [
        "a / an / the",
        "처음 a, 아는 것 the, 일반 복수 무관사",
        "I like cats. The cat is mine."
      ],
      [
        "셀 수 없는 명사",
        "a ✗, -s ✗, much / a little",
        "some advice, much money"
      ],
      [
        "셀 수 있는 복수",
        "many / a few",
        "many people, a few days"
      ],
      [
        "some / any / no",
        "긍정 / 부정·질문 / not any",
        "I don't have any. I have no time."
      ],
      [
        "I-me-my-mine",
        "주어-목적어-소유-혼자",
        "She called me. It's mine."
      ]
    ],
    "note": "the 없이: go to work, go home, play soccer / the 있게: play the piano",
    "modes": {
      "긍정": [
        "I need **some** advice.",
        "**The** coffee here is great."
      ],
      "부정": [
        "We don't have **any** milk.",
        "There's **no** time."
      ],
      "의문": [
        "How **much** money do you need?",
        "Is this bag **yours**?"
      ]
    }
  },
  "points": [
    {
      "h": "셀 수 없는 명사 주의",
      "body": "advice, information, furniture, homework, money, traffic은 a / -s를 쓰지 않아요.",
      "ex": [
        [
          "She gave me **some good advice**.",
          "그녀가 좋은 조언을 해 줬어."
        ],
        [
          "There's **a lot of traffic**.",
          "차가 많이 막혀."
        ]
      ],
      "vs": [
        [
          "I have many homeworks.",
          "I have a lot of homework."
        ]
      ]
    },
    {
      "h": "the를 쓰나 안 쓰나",
      "body": "일반적인 이야기는 무관사, 특정한 것은 the예요.",
      "ex": [
        [
          "I love **music**.",
          "음악을 좋아해."
        ],
        [
          "**The music** at the party was loud.",
          "파티 음악이 시끄러웠어."
        ]
      ],
      "vs": [
        [
          "The life is short.",
          "Life is short."
        ]
      ]
    }
  ],
  "traps": [
    "an + 모음 '소리' (an hour, a university)",
    "everybody / everyone + 단수 동사"
  ],
  "next": [
    1060,
    1085
  ],
  "exercises": [
    {
      "id": "BR9.1",
      "instr": "a / an / the / - 중 알맞게 넣으세요. (필요 없으면 -)",
      "items": [
        {
          "n": 1,
          "q": "I waited for ___ hour.",
          "a": [
            "an"
          ]
        },
        {
          "n": 2,
          "q": "Can you close ___ door?",
          "a": [
            "the"
          ]
        },
        {
          "n": 3,
          "q": "I love ___ dogs.",
          "a": [
            "-"
          ]
        },
        {
          "n": 4,
          "q": "She's ___ engineer.",
          "a": [
            "an"
          ]
        },
        {
          "n": 5,
          "q": "We went to ___ movies last night.",
          "a": [
            "the"
          ]
        },
        {
          "n": 6,
          "q": "I play ___ tennis on Sundays.",
          "a": [
            "-"
          ]
        },
        {
          "n": 7,
          "q": "What time do you go to ___ bed?",
          "a": [
            "-"
          ]
        },
        {
          "n": 8,
          "q": "He plays ___ guitar in a band.",
          "a": [
            "the"
          ]
        }
      ]
    },
    {
      "id": "BR9.2",
      "instr": "much / many / some / any / no / mine / him 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "How ___ people are coming?",
          "a": [
            "many"
          ]
        },
        {
          "n": 2,
          "q": "There isn't ___ coffee left.",
          "a": [
            "any"
          ]
        },
        {
          "n": 3,
          "q": "Would you like ___ cake?",
          "a": [
            "some"
          ]
        },
        {
          "n": 4,
          "q": "I have ___ idea. (전혀 모름)",
          "a": [
            "no"
          ]
        },
        {
          "n": 5,
          "q": "That's not your phone. It's ___ .",
          "a": [
            "mine"
          ]
        },
        {
          "n": 6,
          "q": "Jun is nice. I like ___ .",
          "a": [
            "him"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "Can you give me ___ information?",
      "o": [
        "an",
        "some",
        "many"
      ],
      "a": 1,
      "why": "information은 셀 수 없어요."
    },
    {
      "t": "mc",
      "q": "How ___ water do you drink?",
      "o": [
        "many",
        "much",
        "few"
      ],
      "a": 1,
      "why": "water는 much예요."
    },
    {
      "t": "mc",
      "q": "Is this umbrella ___ ?",
      "o": [
        "your",
        "yours",
        "you"
      ],
      "a": 1,
      "why": "명사 없이 쓰면 yours예요."
    },
    {
      "t": "order",
      "ko": "우유가 하나도 없어.",
      "w": [
        "We",
        "don't",
        "have",
        "any",
        "milk."
      ]
    },
    {
      "t": "order",
      "ko": "그녀가 좋은 조언을 해 줬어.",
      "w": [
        "She",
        "gave",
        "me",
        "some",
        "good",
        "advice."
      ]
    },
    {
      "t": "spot",
      "s": "We bought some new furnitures.",
      "bad": [
        4
      ],
      "fix": "We bought some new furniture.",
      "why": "furniture는 셀 수 없어요."
    },
    {
      "t": "spot",
      "s": "My sister and me went shopping.",
      "bad": [
        3
      ],
      "fix": "My sister and I went shopping.",
      "why": "주어 자리는 I예요."
    },
    {
      "t": "write",
      "ko": "돈이 별로 없어.",
      "a": [
        "I don't have much money / I don't have a lot of money"
      ]
    },
    {
      "t": "write",
      "ko": "이거 누구 거야?",
      "a": [
        "Whose is this / Whose is this one"
      ]
    },
    {
      "t": "write",
      "ko": "나는 음악을 좋아해.",
      "a": [
        "I like music / I love music"
      ]
    }
  ]
};
