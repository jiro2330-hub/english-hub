window.UNITS = window.UNITS || {};
window.UNITS[2040] = {
  "num": 2040,
  "hook": "주어-동사 수일치: 진짜 주어를 찾아요. 수식어(of …, with …)에 속지 않기, each / every는 단수",
  "timeline": {
    "title": "진짜 주어 찾기",
    "rows": [
      {
        "label": "of 구",
        "boxes": [
          "The quality",
          "of the products",
          "is",
          "excellent."
        ],
        "hi": [
          0,
          2
        ]
      },
      {
        "label": "with 구",
        "boxes": [
          "The CEO,",
          "along with two managers,",
          "was",
          "fired."
        ],
        "hi": [
          0,
          2
        ]
      },
      {
        "label": "each",
        "boxes": [
          "Each",
          "of the rooms",
          "has",
          "a TV."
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
      "규칙",
      "예"
    ],
    "rows": [
      [
        "head 명사에 맞춤",
        "The list of names is long."
      ],
      [
        "along with / as well as / together with는 무시",
        "The teacher, as well as the students, was excited."
      ],
      [
        "each / every / either / neither + 단수",
        "Neither answer is correct."
      ],
      [
        "A and B = 복수 (한 덩어리면 단수)",
        "Mac and cheese is my favorite. (한 요리)"
      ],
      [
        "one of + 복수명사 + 단수동사",
        "One of my friends lives in LA."
      ],
      [
        "the number of (단수) / a number of (복수)",
        "The number of users is growing. A number of users are complaining."
      ]
    ],
    "note": "neither of + 복수: 격식은 단수, 회화는 복수도 흔해요 (Neither of them is/are …)",
    "modes": {
      "긍정": [
        "**One of** my coworkers **is** from Peru.",
        "**The number of** students **has** doubled.",
        "**A number of** problems **have** come up."
      ],
      "부정": [
        "**None** of the tickets **was** refunded. (회화: were)",
        "**Neither** option **is** ideal.",
        "**The price** of these shoes **isn't** worth it."
      ],
      "의문": [
        "**Is** either of you free?",
        "**Does** everyone **have** a ticket?",
        "**Are** a number of people **coming**?"
      ]
    }
  },
  "points": [
    {
      "h": "보고서 문장",
      "body": "길어진 주어에서 동사 형태가 자주 틀려요.",
      "ex": [
        [
          "**The results** of the survey **were** surprising.",
          "설문 결과는 놀라웠다."
        ],
        [
          "**One** of our biggest clients **is** leaving.",
          "우리 큰 고객 중 하나가 떠나."
        ],
        [
          "**The number** of remote workers **has** tripled since 2019.",
          "원격 근무자 수가 2019년 이후 세 배가 됐어."
        ]
      ],
      "vs": [
        [
          "One of my friends live in LA.",
          "One of my friends lives in LA."
        ]
      ]
    },
    {
      "h": "there is/are는 뒤 명사에 맞춤",
      "body": "there 구문은 동사 뒤의 명사가 진짜 주어예요. 구어에선 there's + 복수가 흔하지만 글에선 틀려요.",
      "ex": [
        [
          "**There are** a lot of people here.",
          "여기 사람 많다."
        ],
        [
          "**There is** a bank and two cafés on this street. (가까운 명사에 맞춤)",
          "이 거리에 은행 하나와 카페 두 곳이 있어."
        ]
      ],
      "vs": [
        [
          "There is two problems with this plan.",
          "There are two problems with this plan."
        ]
      ]
    },
    {
      "h": "돈·시간·거리 = 단수",
      "body": "금액·기간·거리 같은 양 하나는 복수형이라도 단수 취급해요.",
      "ex": [
        [
          "Ten dollars **is** too much for a coffee.",
          "커피에 10달러는 너무 비싸."
        ],
        [
          "Five miles **is** a long way to walk.",
          "5마일은 걷기엔 먼 거리야."
        ]
      ],
      "vs": [
        [
          "Two hours are not enough time.",
          "Two hours is not enough time."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2041, 2042",
    "Unit 2051: each, every"
  ],
  "next": [
    2041,
    2042
  ],
  "exercises": [
    {
      "id": "A40.1",
      "instr": "괄호에서 알맞은 동사를 고르세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "The quality of these photos ___ (is / are) amazing.",
          "a": [
            "is"
          ]
        },
        {
          "n": 2,
          "q": "One of my roommates ___ (work / works) at Google.",
          "a": [
            "works"
          ]
        },
        {
          "n": 3,
          "q": "Each of the apartments ___ (has / have) a balcony.",
          "a": [
            "has"
          ]
        },
        {
          "n": 4,
          "q": "A number of employees ___ (has / have) complained.",
          "a": [
            "have"
          ]
        },
        {
          "n": 5,
          "q": "The number of applications ___ (is / are) increasing.",
          "a": [
            "is"
          ]
        },
        {
          "n": 6,
          "q": "The singer, along with her band, ___ (was / were) late.",
          "a": [
            "was"
          ]
        }
      ]
    },
    {
      "id": "A40.2",
      "instr": "괄호에서 알맞은 동사를 고르세요.",
      "items": [
        {
          "n": 1,
          "q": "There ___ (is / are) some cookies on the counter.",
          "a": [
            "are"
          ]
        },
        {
          "n": 2,
          "q": "Twenty dollars ___ (is / are) a fair price.",
          "a": [
            "is"
          ]
        },
        {
          "n": 3,
          "q": "Everyone in my family ___ (love / loves) football.",
          "a": [
            "loves"
          ]
        },
        {
          "n": 4,
          "q": "The news ___ (was / were) shocking.",
          "a": [
            "was"
          ]
        },
        {
          "n": 5,
          "q": "Neither of my parents ___ (speak / speaks) English. (글)",
          "a": [
            "speaks"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "The list of items ___ on the table.",
      "o": [
        "is",
        "are",
        "were"
      ],
      "a": 0,
      "why": "head는 list(단수)예요."
    },
    {
      "t": "mc",
      "q": "Every student ___ a laptop.",
      "o": [
        "need",
        "needs",
        "are needing"
      ],
      "a": 1,
      "why": "every + 단수예요."
    },
    {
      "t": "mc",
      "q": "Mac and cheese ___ my favorite comfort food.",
      "o": [
        "is",
        "are",
        "were"
      ],
      "a": 0,
      "why": "한 요리라 단수예요."
    },
    {
      "t": "order",
      "ko": "설문 결과는 놀라웠다.",
      "w": [
        "The",
        "results",
        "of",
        "the",
        "survey",
        "were",
        "surprising."
      ]
    },
    {
      "t": "order",
      "ko": "우리 큰 고객 중 하나가 떠나.",
      "w": [
        "One",
        "of",
        "our",
        "biggest",
        "clients",
        "is",
        "leaving."
      ]
    },
    {
      "t": "spot",
      "s": "The price of these sneakers are too high.",
      "bad": [
        5
      ],
      "fix": "The price of these sneakers is too high.",
      "why": "주어는 price(단수)예요."
    },
    {
      "t": "spot",
      "s": "There is three cars in the driveway.",
      "bad": [
        1
      ],
      "fix": "There are three cars in the driveway.",
      "why": "there 뒤 명사가 복수라 are예요."
    },
    {
      "t": "write",
      "ko": "둘 다 이상적이지 않아. (neither)",
      "a": [
        "Neither option is ideal / Neither is ideal / Neither one is ideal / Neither of them is ideal"
      ]
    },
    {
      "t": "write",
      "ko": "원격 근무자 수가 늘고 있어.",
      "a": [
        "The number of remote workers is growing / The number of remote workers is increasing / The number of remote workers is rising"
      ]
    }
  ]
};
