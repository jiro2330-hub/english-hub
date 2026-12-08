window.UNITS = window.UNITS || {};
window.UNITS[1203] = {
  "num": 1203,
  "hook": "현재완료 vs 과거: 지금과 연결되면 have + p.p., 끝난 시점(yesterday, ago)이 있으면 과거",
  "timeline": {
    "title": "현재완료 vs 과거",
    "rows": [
      {
        "label": "경험",
        "boxes": [
          "I've",
          "been to",
          "Hawaii."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "기간",
        "boxes": [
          "I've lived here",
          "for",
          "5 years."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "끝난 시점",
        "boxes": [
          "I went there",
          "last year."
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "형태",
      "쓰임",
      "신호어"
    ],
    "rows": [
      [
        "have / has + p.p.",
        "경험·지금까지·결과",
        "ever, never, for, since, just, already, yet"
      ],
      [
        "과거형",
        "끝난 시점의 일",
        "yesterday, last week, ago, in 2020, when"
      ],
      [
        "have been -ing",
        "지금까지 계속 하는 중",
        "all day, for an hour"
      ]
    ],
    "note": "When …? 질문은 과거형",
    "modes": {
      "긍정": [
        "I'**ve** already **eaten**.",
        "I **ate** at noon."
      ],
      "부정": [
        "I **haven't seen** him **yet**.",
        "I **didn't see** him yesterday."
      ],
      "의문": [
        "**Have** you ever **been** to Canada?",
        "**When did** you **go** there?"
      ]
    }
  },
  "points": [
    {
      "h": "경험을 말한 뒤 자세히는 과거",
      "body": "처음엔 현재완료로 경험을 말하고, 언제·어땠는지는 과거형으로 이어가요.",
      "ex": [
        [
          "I'**ve been** to Japan. I **went** there in 2019.",
          "일본 가 봤어. 2019년에 갔어."
        ],
        [
          "\"Have you seen it?\" \"Yes, I **saw** it last week.\"",
          "\"그거 봤어?\" \"응, 지난주에 봤어.\""
        ]
      ],
      "vs": [
        [
          "I have been to Japan in 2019.",
          "I went to Japan in 2019."
        ]
      ]
    },
    {
      "h": "for / since / ago",
      "body": "for + 기간, since + 시작점은 현재완료, ago는 과거형이에요.",
      "ex": [
        [
          "I'**ve known** her **for** ten years / **since** 2016.",
          "그녀를 안 지 10년 됐어 / 2016년부터 알았어."
        ],
        [
          "I **met** her ten years **ago**.",
          "10년 전에 그녀를 만났어."
        ]
      ],
      "vs": [
        [
          "I've met her two years ago.",
          "I met her two years ago."
        ]
      ]
    }
  ],
  "traps": [
    "have 뒤엔 과거분사 (have went ✗ → have gone/been)",
    "yet은 부정·질문 끝, already는 긍정 가운데"
  ],
  "next": [
    1016,
    1021
  ],
  "exercises": [
    {
      "id": "BR3.1",
      "instr": "현재완료 또는 과거로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "___ you ever ___ (eat) Thai food?",
          "a": [
            "Have",
            "eaten"
          ]
        },
        {
          "n": 2,
          "q": "I ___ (see) Mina at the mall yesterday.",
          "a": [
            "saw"
          ]
        },
        {
          "n": 3,
          "q": "We ___ (live) here since 2018.",
          "a": [
            "'ve lived / have lived / 've been living / have been living"
          ]
        },
        {
          "n": 4,
          "q": "She ___ (leave) the office an hour ago.",
          "a": [
            "left"
          ]
        },
        {
          "n": 5,
          "q": "I ___ (not / finish) my homework yet.",
          "a": [
            "haven't finished / have not finished"
          ]
        },
        {
          "n": 6,
          "q": "When ___ you ___ (start) your new job?",
          "a": [
            "did",
            "start"
          ]
        },
        {
          "n": 7,
          "q": "He ___ (just / call) me. He's on his way.",
          "a": [
            "'s just called / has just called / just called"
          ]
        },
        {
          "n": 8,
          "q": "I ___ (be) to Canada twice.",
          "a": [
            "'ve been / have been"
          ]
        }
      ]
    },
    {
      "id": "BR3.2",
      "instr": "for / since / ago / yet / already 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "I've worked here ___ three years.",
          "a": [
            "for"
          ]
        },
        {
          "n": 2,
          "q": "We moved to Texas five years ___ .",
          "a": [
            "ago"
          ]
        },
        {
          "n": 3,
          "q": "Have you eaten ___ ?",
          "a": [
            "yet"
          ]
        },
        {
          "n": 4,
          "q": "I've ___ seen this movie.",
          "a": [
            "already"
          ]
        },
        {
          "n": 5,
          "q": "She's been sick ___ Monday.",
          "a": [
            "since"
          ]
        },
        {
          "n": 6,
          "q": "I haven't called him ___ .",
          "a": [
            "yet"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I ___ my keys. I can't find them.",
      "o": [
        "lose",
        "'ve lost",
        "was losing"
      ],
      "a": 1,
      "why": "지금 결과가 중요하면 현재완료예요."
    },
    {
      "t": "mc",
      "q": "She ___ to Paris in 2022.",
      "o": [
        "has gone",
        "went",
        "has been"
      ],
      "a": 1,
      "why": "in 2022는 끝난 시점이에요."
    },
    {
      "t": "mc",
      "q": "How long ___ you known Jun?",
      "o": [
        "do",
        "did",
        "have"
      ],
      "a": 2,
      "why": "지금까지의 기간은 현재완료예요."
    },
    {
      "t": "order",
      "ko": "하와이에 가 본 적 있어?",
      "w": [
        "Have",
        "you",
        "ever",
        "been",
        "to",
        "Hawaii?"
      ]
    },
    {
      "t": "order",
      "ko": "아직 숙제 안 끝냈어.",
      "w": [
        "I",
        "haven't",
        "finished",
        "my",
        "homework",
        "yet."
      ]
    },
    {
      "t": "spot",
      "s": "I have bought this bag last month.",
      "bad": [
        1,
        2
      ],
      "fix": "I bought this bag last month.",
      "why": "last month는 과거형이에요."
    },
    {
      "t": "spot",
      "s": "She has went to the store.",
      "bad": [
        2
      ],
      "fix": "She has gone to the store.",
      "why": "have 뒤엔 과거분사(gone)예요."
    },
    {
      "t": "write",
      "ko": "여기 산 지 얼마나 됐어?",
      "a": [
        "How long have you lived here / How long have you been living here"
      ]
    },
    {
      "t": "write",
      "ko": "방금 집에 왔어.",
      "a": [
        "I've just got home / I've just gotten home / I just got home / I have just got home / I have just gotten home / I just came home"
      ]
    },
    {
      "t": "write",
      "ko": "그 영화 두 번 봤어.",
      "a": [
        "I've seen that movie twice / I have seen that movie twice / I've seen the movie twice / I have seen the movie twice"
      ]
    }
  ]
};
