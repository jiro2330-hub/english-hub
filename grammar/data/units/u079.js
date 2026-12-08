window.UNITS = window.UNITS || {};
window.UNITS[79] = {
  "num": 79,
  "hook": "pants, glasses는 늘 복수, police, people은 복수 취급, news는 단수 취급",
  "timeline": {
    "title": "생김새와 다른 수",
    "rows": [
      {
        "label": "두 쪽짜리",
        "boxes": [
          "my jeans",
          "are",
          "new"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "복수 명사",
        "boxes": [
          "the police",
          "are",
          "coming"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "단수 취급",
        "boxes": [
          "the news",
          "is",
          "good"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "금액·거리",
        "boxes": [
          "50 dollars",
          "is",
          "too much"
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "종류",
      "예",
      "동사"
    ],
    "rows": [
      [
        "두 부분으로 된 물건",
        "pants, jeans, shorts, glasses, scissors",
        "복수 (a pair of ~는 단수)"
      ],
      [
        "-s 없어도 복수",
        "people, police, cattle",
        "복수"
      ],
      [
        "-s 있어도 단수",
        "news, mathematics, physics, athletics",
        "단수"
      ],
      [
        "집단 명사",
        "team, family, staff, government",
        "단수·복수 모두 (영국식은 복수도 흔함)"
      ],
      [
        "금액·시간·거리 하나",
        "Ten dollars, Three years, Five kilometers",
        "단수"
      ]
    ],
    "note": "a pair of jeans, two pairs of glasses처럼 셀 때는 pair",
    "modes": {
      "긍정": [
        "These **jeans are** too tight.",
        "**The police are** investigating.",
        "**Ten minutes is** enough."
      ],
      "부정": [
        "My **glasses aren't** here.",
        "**The news isn't** good.",
        "**People don't** like waiting."
      ],
      "의문": [
        "Where **are** my **scissors**?",
        "**Is** physics difficult?",
        "How many **people are** coming?"
      ]
    }
  },
  "points": [
    {
      "h": "두 쪽짜리 물건: 항상 복수",
      "body": "바지, 안경, 가위처럼 두 부분이 붙은 물건은 복수형·복수 동사예요. 셀 때는 a pair of.",
      "ex": [
        [
          "My **glasses are** on the table.",
          "내 안경 테이블 위에 있어."
        ],
        [
          "I need **a new pair of** running shoes.",
          "새 운동화 한 켤레가 필요해."
        ]
      ],
      "vs": [
        [
          "My pant is too long.",
          "My pants are too long."
        ]
      ]
    },
    {
      "h": "people, police는 복수",
      "body": "-s가 없어도 복수 명사예요. a police (✗), a police officer (○).",
      "ex": [
        [
          "**The police have** arrested two men.",
          "경찰이 두 남자를 체포했어."
        ],
        [
          "**People are** friendly here.",
          "여기 사람들 친절해."
        ]
      ]
    },
    {
      "h": "news, 학문, 금액은 단수",
      "body": "-s로 끝나도 news, 학문 이름(physics, economics)은 단수예요. 금액·기간·거리 하나도 한 덩어리라 단수예요.",
      "ex": [
        [
          "**The news was** shocking.",
          "그 소식은 충격적이었어."
        ],
        [
          "**Economics is** my favorite subject.",
          "경제학이 제일 좋아하는 과목이야."
        ],
        [
          "**Two hours is** too long to wait.",
          "두 시간은 기다리기엔 너무 길어."
        ]
      ]
    }
  ],
  "traps": [
    "a two-hour meeting, a ten-dollar bill: 명사 앞 수식어는 단수형이에요 (Unit 80)",
    "the family is / are 둘 다 가능 (영국 영어)"
  ],
  "next": [
    80,
    69
  ],
  "exercises": [
    {
      "id": "79.1",
      "instr": "is / are 중 알맞은 것을 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Your jeans ___ in the washing machine.",
          "a": [
            "are"
          ]
        },
        {
          "n": 2,
          "q": "The news ___ on at 9 o'clock.",
          "a": [
            "is"
          ]
        },
        {
          "n": 3,
          "q": "Where ___ my sunglasses?",
          "a": [
            "are"
          ]
        },
        {
          "n": 4,
          "q": "The police ___ looking for the driver.",
          "a": [
            "are"
          ]
        },
        {
          "n": 5,
          "q": "Mathematics ___ my weakest subject.",
          "a": [
            "is"
          ]
        },
        {
          "n": 6,
          "q": "Twenty dollars ___ too much for a T-shirt.",
          "a": [
            "is"
          ]
        },
        {
          "n": 7,
          "q": "A lot of people ___ waiting outside.",
          "a": [
            "are"
          ]
        },
        {
          "n": 8,
          "q": "This pair of shoes ___ really comfortable.",
          "a": [
            "is"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "My glasses ___ broken.",
      "o": [
        "is",
        "are",
        "be"
      ],
      "a": 1,
      "why": "glasses는 복수예요."
    },
    {
      "t": "mc",
      "q": "The news ___ good.",
      "o": [
        "are",
        "is",
        "were"
      ],
      "a": 1,
      "why": "news는 단수예요."
    },
    {
      "t": "mc",
      "q": "I need a new ___ .",
      "o": [
        "jean",
        "jeans",
        "pair of jeans"
      ],
      "a": 2,
      "why": "하나를 셀 땐 a pair of jeans예요."
    },
    {
      "t": "order",
      "ko": "내 안경 테이블 위에 있어.",
      "w": [
        "My",
        "glasses",
        "are",
        "on",
        "the",
        "table."
      ]
    },
    {
      "t": "order",
      "ko": "경찰이 두 남자를 체포했어.",
      "w": [
        "The",
        "police",
        "have",
        "arrested",
        "two",
        "men."
      ]
    },
    {
      "t": "order",
      "ko": "두 시간은 기다리기엔 너무 길어.",
      "w": [
        "Two",
        "hours",
        "is",
        "too",
        "long",
        "to",
        "wait."
      ]
    },
    {
      "t": "spot",
      "s": "Physics are very difficult for me.",
      "bad": [
        1
      ],
      "fix": "Physics is very difficult for me.",
      "why": "학문 이름은 단수 취급이에요."
    },
    {
      "t": "spot",
      "s": "Where is my scissors?",
      "bad": [
        1
      ],
      "fix": "Where are my scissors?",
      "why": "scissors는 복수예요."
    },
    {
      "t": "write",
      "ko": "이 바지 너무 길어.",
      "a": [
        "These pants are too long / These trousers are too long / My pants are too long / My trousers are too long"
      ]
    },
    {
      "t": "write",
      "ko": "그 소식은 충격적이었어.",
      "a": [
        "The news was shocking / That news was shocking"
      ]
    },
    {
      "t": "write",
      "ko": "여기 사람들 친절해.",
      "a": [
        "People are friendly here / People here are friendly / The people here are friendly / People are nice here"
      ]
    }
  ]
};
