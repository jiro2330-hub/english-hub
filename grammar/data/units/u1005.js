window.UNITS = window.UNITS || {};
window.UNITS[1005] = {
  "num": 1005,
  "hook": "동사원형 = 원래 그런 일, 습관, 사실. 주어가 he/she/it이면 -s를 붙여요",
  "timeline": {
    "title": "늘 그런 일",
    "rows": [
      {
        "label": "I / you / we / they",
        "boxes": [
          "I",
          "work",
          "in a bank."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "he / she / it",
        "boxes": [
          "She",
          "works",
          "in a bank."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "빈도",
        "boxes": [
          "always",
          "usually",
          "often",
          "sometimes",
          "never"
        ],
        "hi": [
          0,
          1,
          2,
          3,
          4
        ]
      }
    ]
  },
  "form": {
    "head": [
      "끝소리",
      "규칙",
      "예"
    ],
    "rows": [
      [
        "대부분",
        "+ s",
        "works, likes, plays"
      ],
      [
        "-s / -sh / -ch / -x / -o",
        "+ es (-s/-sh/-ch/-x 뒤에서 발음 /iz/)",
        "watches, washes, goes, does"
      ],
      [
        "자음 + y",
        "y → ies",
        "study → studies, fly → flies"
      ],
      [
        "have",
        "has",
        "He has a car."
      ]
    ],
    "note": "always / usually / never는 동사 앞: I always drink coffee.",
    "modes": {
      "긍정": [
        "I **drink** coffee every morning.",
        "Jun **plays** the guitar.",
        "The store **opens** at 9."
      ],
      "부정": [
        "(→ Unit 6) I **don't** drink tea.",
        "He **doesn't** play tennis.",
        "It **doesn't** open on Sundays."
      ],
      "의문": [
        "(→ Unit 7) **Do** you drink coffee?",
        "**Does** he play the guitar?",
        "When **does** it open?"
      ]
    }
  },
  "points": [
    {
      "h": "가족 소개",
      "body": "직업, 습관, 사는 곳처럼 늘 그런 일을 말해요.",
      "ex": [
        [
          "My mom **teaches** English. My dad **works** at a hospital.",
          "엄마는 영어를 가르치고 아빠는 병원에서 일해."
        ],
        [
          "My brother **watches** TV every night.",
          "형은 매일 밤 TV를 봐."
        ],
        [
          "We **usually** **eat** out on Fridays.",
          "우리는 금요일엔 보통 외식해."
        ]
      ],
      "vs": [
        [
          "She work at a bank.",
          "She works at a bank."
        ]
      ]
    },
    {
      "h": "-s / -es 붙이는 법",
      "body": "he / she / it 뒤에서 -s, -sh, -ch, -x, -o로 끝나면 -es, 자음 + y는 -ies예요. have → has예요.",
      "ex": [
        [
          "watch → **watches**, go → **goes**",
          "보다, 가다"
        ],
        [
          "study → **studies**, have → **has**",
          "공부하다, 가지다"
        ]
      ],
      "vs": [
        [
          "He haves a car.",
          "He has a car."
        ]
      ]
    },
    {
      "h": "습관·사실은 현재형",
      "body": "항상 그런 일, 사실, 습관은 현재형이에요. always, usually, every day와 잘 어울려요.",
      "ex": [
        [
          "I **drink** coffee every morning.",
          "매일 아침 커피 마셔."
        ],
        [
          "Water **boils** at 212°F.",
          "물은 화씨 212도에서 끓어."
        ]
      ],
      "vs": [
        [
          "I am drinking coffee every morning.",
          "I drink coffee every morning."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 6, 7: 부정·질문",
    "Unit 95: always의 위치"
  ],
  "next": [
    1006,
    1007,
    1095
  ],
  "exercises": [
    {
      "id": "B5.1",
      "instr": "Mina가 가족을 소개해요. 괄호의 동사를 알맞게 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "My father ___ (work) at a hospital.",
          "a": [
            "works"
          ]
        },
        {
          "n": 2,
          "q": "My mother ___ (teach) English at a high school.",
          "a": [
            "teaches"
          ]
        },
        {
          "n": 3,
          "q": "My brother ___ (study) at college in Boston.",
          "a": [
            "studies"
          ]
        },
        {
          "n": 4,
          "q": "He ___ (have) a small apartment there.",
          "a": [
            "has"
          ]
        },
        {
          "n": 5,
          "q": "My grandparents ___ (live) in the country.",
          "a": [
            "live"
          ]
        },
        {
          "n": 6,
          "q": "Our dog ___ (sleep) all day!",
          "a": [
            "sleeps"
          ]
        }
      ]
    },
    {
      "id": "B5.2",
      "instr": "괄호의 빈도부사를 넣어 다시 쓰세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I drink coffee in the morning. (always) → ___",
          "a": [
            "I always drink coffee in the morning"
          ]
        },
        {
          "n": 2,
          "q": "Jun gets up late. (usually) → ___",
          "a": [
            "Jun usually gets up late"
          ]
        },
        {
          "n": 3,
          "q": "We eat meat. (never) → ___",
          "a": [
            "We never eat meat"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "She ___ the piano.",
      "o": [
        "play",
        "plays",
        "playes"
      ],
      "a": 1,
      "why": "she는 동사 + s예요."
    },
    {
      "t": "mc",
      "q": "He ___ TV every night.",
      "o": [
        "watchs",
        "watches",
        "watch"
      ],
      "a": 1,
      "why": "-ch로 끝나면 + es예요."
    },
    {
      "t": "mc",
      "q": "My parents ___ in Busan.",
      "o": [
        "live",
        "lives",
        "living"
      ],
      "a": 0,
      "why": "my parents = they → 원형이에요."
    },
    {
      "t": "order",
      "ko": "나는 항상 아침에 커피를 마셔.",
      "w": [
        "I",
        "always",
        "drink",
        "coffee",
        "in",
        "the",
        "morning."
      ]
    },
    {
      "t": "order",
      "ko": "가게는 9시에 열어.",
      "w": [
        "The",
        "store",
        "opens",
        "at",
        "9."
      ]
    },
    {
      "t": "spot",
      "s": "My sister study at college.",
      "bad": [
        2
      ],
      "fix": "My sister studies at college.",
      "why": "my sister = she → studies예요."
    },
    {
      "t": "spot",
      "s": "My mom watchs TV every evening.",
      "bad": [
        2
      ],
      "fix": "My mom watches TV every evening.",
      "why": "-ch로 끝나면 -es를 붙여요."
    },
    {
      "t": "write",
      "ko": "그는 차가 있어.",
      "a": [
        "He has a car / He's got a car"
      ]
    },
    {
      "t": "write",
      "ko": "우리는 금요일엔 보통 외식해.",
      "a": [
        "We usually eat out on Fridays / We usually eat out on Friday"
      ]
    }
  ]
};
