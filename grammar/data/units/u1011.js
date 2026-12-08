window.UNITS = window.UNITS || {};
window.UNITS[1011] = {
  "num": 1011,
  "hook": "과거는 동사 + -ed. 자주 쓰는 동사는 불규칙이라 따로 외워요 (go → went)",
  "timeline": {
    "title": "과거의 한 시점",
    "left": "과거",
    "right": "지금",
    "scale": [
      {
        "v": 20,
        "label": "yesterday / last week / in 2020",
        "sub": "worked, went"
      },
      {
        "v": 92,
        "label": "now",
        "sub": "이미 끝난 일"
      }
    ]
  },
  "form": {
    "head": [
      "종류",
      "규칙",
      "예"
    ],
    "rows": [
      [
        "대부분",
        "+ ed",
        "work → worked, play → played"
      ],
      [
        "-e로 끝남",
        "+ d",
        "live → lived"
      ],
      [
        "자음 + y",
        "y → ied",
        "study → studied"
      ],
      [
        "단모음 + 자음",
        "자음 한 번 더",
        "stop → stopped, plan → planned"
      ],
      [
        "불규칙",
        "외우기",
        "go → went, get → got, eat → ate, see → saw, buy → bought"
      ]
    ],
    "note": "주어가 무엇이든 과거형은 하나: I / she / they went",
    "modes": {
      "긍정": [
        "I **worked** late yesterday.",
        "We **went** to the movies.",
        "She **bought** a new phone."
      ],
      "부정": [
        "(→ Unit 12) I **didn't work**.",
        "We **didn't go** out.",
        "She **didn't buy** it."
      ],
      "의문": [
        "(→ Unit 12) **Did** you **work**?",
        "Where **did** you **go**?",
        "What **did** she **buy**?"
      ]
    }
  },
  "points": [
    {
      "h": "어제 있었던 일",
      "body": "지나간 일을 차례대로 말할 때 써요.",
      "ex": [
        [
          "I **got** up at 7, **had** breakfast, and **went** to work.",
          "7시에 일어나서 아침 먹고 출근했어."
        ],
        [
          "We **watched** a movie and **ordered** pizza.",
          "영화 보고 피자 시켰어."
        ],
        [
          "Mozart **died** in 1791.",
          "모차르트는 1791년에 죽었다."
        ]
      ],
      "vs": [
        [
          "I goed to the store.",
          "I went to the store."
        ]
      ]
    },
    {
      "h": "-ed 만드는 법",
      "body": "보통 + -ed, e로 끝나면 + -d, 자음 + y는 -ied, 짧은 단어는 자음을 하나 더 써요.",
      "ex": [
        [
          "live → **lived**, study → **studied**",
          "살다, 공부하다"
        ],
        [
          "stop → **stopped**, plan → **planned**",
          "멈추다, 계획하다"
        ]
      ],
      "vs": [
        [
          "I studyed all night.",
          "I studied all night."
        ]
      ]
    },
    {
      "h": "자주 쓰는 불규칙 과거",
      "body": "go → went, have → had, eat → ate, buy → bought, see → saw처럼 따로 외워야 해요.",
      "ex": [
        [
          "I **bought** a new jacket.",
          "새 재킷 샀어."
        ],
        [
          "We **saw** a great movie last night.",
          "어젯밤에 좋은 영화 봤어."
        ]
      ],
      "vs": [
        [
          "I buyed it online.",
          "I bought it online."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 25: 불규칙동사 목록",
    "Unit 12: 부정·질문"
  ],
  "next": [
    1012,
    1025
  ],
  "exercises": [
    {
      "id": "B11.1",
      "instr": "Jun이 어제 하루를 이야기해요. 괄호의 동사를 과거형으로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I ___ (get) up at 6:30.",
          "a": [
            "got"
          ]
        },
        {
          "n": 2,
          "q": "I ___ (take) the subway to work.",
          "a": [
            "took"
          ]
        },
        {
          "n": 3,
          "q": "I ___ (finish) work at 6 and ___ (meet) Mina.",
          "a": [
            "finished",
            "met"
          ]
        },
        {
          "n": 4,
          "q": "We ___ (eat) tacos and ___ (talk) for hours.",
          "a": [
            "ate",
            "talked"
          ]
        },
        {
          "n": 5,
          "q": "Then we ___ (go) to a café. Mina ___ (pay).",
          "a": [
            "went",
            "paid"
          ]
        },
        {
          "n": 6,
          "q": "I ___ (stop) at a store and ___ (buy) some milk.",
          "a": [
            "stopped",
            "bought"
          ]
        }
      ]
    },
    {
      "id": "B11.2",
      "instr": "괄호의 동사를 과거형으로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "We ___ (eat) at a Mexican restaurant.",
          "a": [
            "ate"
          ]
        },
        {
          "n": 2,
          "q": "She ___ (stop) at the gas station.",
          "a": [
            "stopped"
          ]
        },
        {
          "n": 3,
          "q": "I ___ (see) Jun at the mall yesterday.",
          "a": [
            "saw"
          ]
        },
        {
          "n": 4,
          "q": "They ___ (try) the new burger place.",
          "a": [
            "tried"
          ]
        },
        {
          "n": 5,
          "q": "He ___ (take) a lot of pictures.",
          "a": [
            "took"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "study의 과거형은?",
      "o": [
        "studyed",
        "studied",
        "studed"
      ],
      "a": 1,
      "why": "자음 + y → ied예요."
    },
    {
      "t": "mc",
      "q": "We ___ to Jeju last summer.",
      "o": [
        "go",
        "went",
        "gone"
      ],
      "a": 1,
      "why": "last summer = 과거 → went예요."
    },
    {
      "t": "mc",
      "q": "She ___ a new phone yesterday.",
      "o": [
        "buyed",
        "bought",
        "buys"
      ],
      "a": 1,
      "why": "buy → bought예요."
    },
    {
      "t": "order",
      "ko": "영화 보고 피자 시켰어.",
      "w": [
        "We",
        "watched",
        "a",
        "movie",
        "and",
        "ordered",
        "pizza."
      ]
    },
    {
      "t": "order",
      "ko": "7시에 일어났어.",
      "w": [
        "I",
        "got",
        "up",
        "at",
        "7."
      ]
    },
    {
      "t": "spot",
      "s": "I goed to the store yesterday.",
      "bad": [
        1
      ],
      "fix": "I went to the store yesterday.",
      "why": "go의 과거는 went예요."
    },
    {
      "t": "spot",
      "s": "We buyed a new couch last week.",
      "bad": [
        1
      ],
      "fix": "We bought a new couch last week.",
      "why": "buy의 과거는 bought예요."
    },
    {
      "t": "write",
      "ko": "나 어제 늦게까지 일했어.",
      "a": [
        "I worked late yesterday"
      ]
    },
    {
      "t": "write",
      "ko": "그녀는 버스를 탔어.",
      "a": [
        "She took the bus / She got on the bus"
      ]
    }
  ]
};
