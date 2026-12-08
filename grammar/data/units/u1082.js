window.UNITS = window.UNITS || {};
window.UNITS[1082] = {
  "num": 1082,
  "hook": "all / most / some / any / no + 명사 (일반), 또는 + of + the·my·them (특정 무리)",
  "timeline": {
    "title": "얼마나?",
    "left": "없음",
    "right": "전부",
    "scale": [
      {
        "v": 5,
        "label": "no / none",
        "sub": "0"
      },
      {
        "v": 30,
        "label": "some",
        "sub": "일부"
      },
      {
        "v": 70,
        "label": "most",
        "sub": "대부분"
      },
      {
        "v": 96,
        "label": "all",
        "sub": "전부"
      }
    ]
  },
  "form": {
    "head": [
      "일반적 (of ✗)",
      "특정 무리 (of ✓)",
      "대명사 (of 필수)"
    ],
    "rows": [
      [
        "all children",
        "all (of) the children",
        "all of us"
      ],
      [
        "most people",
        "most of my friends",
        "most of them"
      ],
      [
        "some food",
        "some of the food",
        "some of it"
      ],
      [
        "no money",
        "none of the money",
        "none of them"
      ]
    ],
    "note": "most of people (✗) → most people / most of the people",
    "modes": {
      "긍정": [
        "**Most** people like music.",
        "**Some of** my friends live in LA.",
        "**All of** us were tired."
      ],
      "부정": [
        "**None of** the stores were open.",
        "There's **no** time.",
        "I didn't eat **any of** it."
      ],
      "의문": [
        "Did **all of** you finish?",
        "Are **any of** these yours?",
        "Do **most of** your friends drive?"
      ]
    }
  },
  "points": [
    {
      "h": "설문 결과",
      "body": "숫자 대신 이 말들로 비율을 표현해요.",
      "ex": [
        [
          "**Most** Americans drive to work.",
          "대부분의 미국인은 차로 출근해."
        ],
        [
          "**Most of the** people in my office take the subway.",
          "우리 회사 사람들은 대부분 지하철을 타."
        ],
        [
          "**None of** us knew the answer.",
          "우리 중 아무도 답을 몰랐어."
        ]
      ],
      "vs": [
        [
          "All us were happy.",
          "All of us were happy."
        ]
      ]
    },
    {
      "h": "most of + the / my / 대명사",
      "body": "특정한 무리를 말할 땐 most of the / my / them을 써요. 일반적인 이야기엔 of 없이 most + 명사예요.",
      "ex": [
        [
          "**Most people** like music. (일반)",
          "대부분의 사람은 음악을 좋아해."
        ],
        [
          "**Most of my friends** live in Seoul. (특정)",
          "내 친구 대부분은 서울에 살아."
        ]
      ],
      "vs": [
        [
          "Most of people drive.",
          "Most people drive."
        ]
      ]
    },
    {
      "h": "none of = 하나도 ~않다",
      "body": "none of + the / my / them은 '아무도/하나도 ~않다'예요.",
      "ex": [
        [
          "**None of** them speak English.",
          "그들 중 아무도 영어를 못 해."
        ],
        [
          "**None of** the food was spicy.",
          "음식이 하나도 안 매웠어."
        ]
      ],
      "vs": [
        [
          "No of my friends came.",
          "None of my friends came."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 81",
    "Unit 83: both / either / neither"
  ],
  "next": [
    1081,
    1083
  ],
  "exercises": [
    {
      "id": "B82.1",
      "instr": "Jake 반 학생 20명 설문이에요. all / most / some / none으로 쓰세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "20 have a phone. → ___ of the students have a phone.",
          "a": [
            "All"
          ]
        },
        {
          "n": 2,
          "q": "17 like pizza. → ___ of them like pizza.",
          "a": [
            "Most"
          ]
        },
        {
          "n": 3,
          "q": "6 play an instrument. → ___ of them play an instrument.",
          "a": [
            "Some"
          ]
        },
        {
          "n": 4,
          "q": "0 have a car. → ___ of them have a car.",
          "a": [
            "None"
          ]
        },
        {
          "n": 5,
          "q": "In general, ___ teenagers love their phones. (of 없이)",
          "a": [
            "most / all"
          ]
        }
      ]
    },
    {
      "id": "B82.2",
      "instr": "all / most / some / none 중 알맞게 넣고 필요하면 of를 붙이세요.",
      "items": [
        {
          "n": 1,
          "q": "___ my coworkers are really nice. (대부분)",
          "a": [
            "Most of"
          ]
        },
        {
          "n": 2,
          "q": "___ the cookies are gone. (하나도 없음 → 다 먹음)",
          "a": [
            "All of / All"
          ]
        },
        {
          "n": 3,
          "q": "___ people love vacations. (대부분, 일반)",
          "a": [
            "Most"
          ]
        },
        {
          "n": 4,
          "q": "___ the guests stayed late. (일부)",
          "a": [
            "Some of"
          ]
        },
        {
          "n": 5,
          "q": "___ my friends could come. (아무도 못 옴)",
          "a": [
            "None of"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "___ people like holidays.",
      "o": [
        "Most",
        "Most of",
        "Most the"
      ],
      "a": 0,
      "why": "일반 이야기는 of 없이요."
    },
    {
      "t": "mc",
      "q": "___ my friends are married.",
      "o": [
        "Most",
        "Most of",
        "Most the"
      ],
      "a": 1,
      "why": "my friends 앞은 most of예요."
    },
    {
      "t": "mc",
      "q": "___ of us were late.",
      "o": [
        "No",
        "None",
        "Nothing"
      ],
      "a": 1,
      "why": "of 앞에는 none이에요."
    },
    {
      "t": "order",
      "ko": "우리 모두 피곤했어.",
      "w": [
        "All",
        "of",
        "us",
        "were",
        "tired."
      ]
    },
    {
      "t": "order",
      "ko": "내 친구 몇 명은 LA에 살아.",
      "w": [
        "Some",
        "of",
        "my",
        "friends",
        "live",
        "in",
        "LA."
      ]
    },
    {
      "t": "spot",
      "s": "Most of people drive to work.",
      "bad": [
        1
      ],
      "fix": "Most people drive to work.",
      "why": "일반적인 사람들은 most people이에요."
    },
    {
      "t": "spot",
      "s": "Some of people don't like coffee.",
      "bad": [
        1
      ],
      "fix": "Some people don't like coffee.",
      "why": "일반적인 이야기엔 of 없이 some + 명사예요."
    },
    {
      "t": "write",
      "ko": "가게가 하나도 안 열었어.",
      "a": [
        "None of the stores were open / None of the stores was open / None of the shops were open"
      ]
    },
    {
      "t": "write",
      "ko": "우리 중 아무도 답을 몰랐어.",
      "a": [
        "None of us knew the answer"
      ]
    }
  ]
};
