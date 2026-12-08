window.UNITS = window.UNITS || {};
window.UNITS[2201] = {
  "num": 2201,
  "hook": "고급 시제 총정리: 상태동사, 현재완료 vs 과거, 과거완료, 완료진행. 시점과 연결고리로 고르기",
  "timeline": {
    "title": "시제 연결",
    "rows": [
      {
        "label": "과거완료",
        "boxes": [
          "When I arrived,",
          "she had left."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "완료진행",
        "boxes": [
          "I've been waiting",
          "for an hour."
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "과거완료진행",
        "boxes": [
          "Her eyes were red.",
          "She'd been crying."
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "시제",
      "핵심",
      "예"
    ],
    "rows": [
      [
        "현재완료",
        "과거 → 지금 연결, 결과·경험",
        "I've lost my keys."
      ],
      [
        "과거",
        "끝난 시점",
        "I lost them yesterday."
      ],
      [
        "현재완료진행",
        "지금까지 계속 (기간 강조)",
        "It's been snowing all day."
      ],
      [
        "과거완료",
        "과거보다 더 이전",
        "The movie had started when we got there."
      ],
      [
        "과거완료진행",
        "과거 시점까지 계속된 원인",
        "He was tired. He'd been running."
      ]
    ],
    "note": "상태동사(know, have 소유, belong)는 진행형 ✗",
    "modes": {
      "긍정": [
        "By the time we arrived, the party **had** already **ended**.",
        "I'**ve been working** here for six years."
      ],
      "부정": [
        "I **hadn't seen** snow before I moved to Boston.",
        "She **hasn't called** yet."
      ],
      "의문": [
        "How long **have** you **been learning** English?",
        "**Had** you ever **met** him before?"
      ]
    }
  },
  "points": [
    {
      "h": "완료 vs 완료진행",
      "body": "몇 개·몇 번은 have p.p., 얼마나 오래는 have been -ing가 자연스러워요.",
      "ex": [
        [
          "I'**ve read** three books this month.",
          "이번 달에 책 세 권 읽었어."
        ],
        [
          "I'**ve been reading** all afternoon.",
          "오후 내내 책 읽고 있어."
        ]
      ],
      "vs": [
        [
          "I've been reading three books this month.",
          "I've read three books this month."
        ]
      ]
    },
    {
      "h": "과거완료는 순서가 헷갈릴 때",
      "body": "두 과거 사건 중 더 이전 일을 분명히 할 때 had p.p.예요. after/before가 있으면 과거형도 OK예요.",
      "ex": [
        [
          "When I got to the gate, the plane **had** already **left**.",
          "게이트에 도착했을 땐 비행기가 이미 떠났어."
        ],
        [
          "**After** I **finished** work, I went to the gym.",
          "일 끝나고 헬스장 갔어."
        ]
      ],
      "vs": [
        [
          "When I arrived, the train already left.",
          "When I arrived, the train had already left."
        ]
      ]
    }
  ],
  "traps": [
    "ago / last / in 2020 + 과거형 (현재완료 ✗)",
    "know / have(소유)는 have been -ing ✗"
  ],
  "next": [
    2001,
    2008
  ],
  "exercises": [
    {
      "id": "AR1.1",
      "instr": "괄호의 동사를 알맞은 시제로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "I ___ (know) Jake since high school.",
          "a": [
            "'ve known / have known"
          ]
        },
        {
          "n": 2,
          "q": "She ___ (graduate) from NYU in 2020.",
          "a": [
            "graduated"
          ]
        },
        {
          "n": 3,
          "q": "When we got to the theater, the movie ___ (already / start).",
          "a": [
            "had already started"
          ]
        },
        {
          "n": 4,
          "q": "It ___ (rain) all day. I'm sick of it.",
          "a": [
            "'s been raining / has been raining"
          ]
        },
        {
          "n": 5,
          "q": "His clothes were dirty because he ___ (work) in the garden.",
          "a": [
            "had been working"
          ]
        },
        {
          "n": 6,
          "q": "___ you ever ___ (try) Ethiopian food?",
          "a": [
            "Have",
            "tried"
          ]
        },
        {
          "n": 7,
          "q": "I ___ (call) her three times today.",
          "a": [
            "'ve called / have called"
          ]
        },
        {
          "n": 8,
          "q": "She ___ (never / fly) before her trip to Seoul.",
          "a": [
            "had never flown"
          ]
        }
      ]
    },
    {
      "id": "AR1.2",
      "instr": "현재형 또는 진행형으로 바꾸세요. (상태동사 주의)",
      "items": [
        {
          "n": 1,
          "q": "This laptop ___ (belong) to my sister.",
          "a": [
            "belongs"
          ]
        },
        {
          "n": 2,
          "q": "I ___ (think) about changing jobs.",
          "a": [
            "'m thinking / am thinking"
          ]
        },
        {
          "n": 3,
          "q": "We ___ (have) dinner. Can I call you back?",
          "a": [
            "'re having / are having"
          ]
        },
        {
          "n": 4,
          "q": "I ___ (not / understand) what you mean.",
          "a": [
            "don't understand / do not understand"
          ]
        },
        {
          "n": 5,
          "q": "This soup ___ (taste) amazing.",
          "a": [
            "tastes"
          ]
        },
        {
          "n": 6,
          "q": "You ___ (always / leave) your shoes in the hallway! (짜증)",
          "a": [
            "'re always leaving / are always leaving"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "By the time I woke up, everyone ___ .",
      "o": [
        "left",
        "had left",
        "has left"
      ],
      "a": 1,
      "why": "더 이전 일은 과거완료예요."
    },
    {
      "t": "mc",
      "q": "I ___ her for ten years.",
      "o": [
        "know",
        "'ve known",
        "'ve been knowing"
      ],
      "a": 1,
      "why": "상태동사는 현재완료예요."
    },
    {
      "t": "mc",
      "q": "She was out of breath because she ___ .",
      "o": [
        "ran",
        "had been running",
        "has run"
      ],
      "a": 1,
      "why": "그 시점까지 계속된 원인이에요."
    },
    {
      "t": "order",
      "ko": "도착했을 때 이미 영화가 시작했었어.",
      "w": [
        "When",
        "we",
        "arrived,",
        "the",
        "movie",
        "had",
        "already",
        "started."
      ]
    },
    {
      "t": "order",
      "ko": "오후 내내 이메일 쓰고 있어.",
      "w": [
        "I've",
        "been",
        "writing",
        "emails",
        "all",
        "afternoon."
      ]
    },
    {
      "t": "spot",
      "s": "I have seen him two days ago.",
      "bad": [
        1,
        2
      ],
      "fix": "I saw him two days ago.",
      "why": "ago는 과거형이에요."
    },
    {
      "t": "spot",
      "s": "I've been having this car since 2015.",
      "bad": [
        1,
        2
      ],
      "fix": "I've had this car since 2015.",
      "why": "소유 have는 완료진행 ✗예요."
    },
    {
      "t": "write",
      "ko": "눈을 본 적이 없었어, 보스턴으로 이사하기 전까진.",
      "a": [
        "I had never seen snow before I moved to Boston / I'd never seen snow before I moved to Boston / I had never seen snow until I moved to Boston / I'd never seen snow until I moved to Boston"
      ]
    },
    {
      "t": "write",
      "ko": "영어 공부한 지 얼마나 됐어?",
      "a": [
        "How long have you been studying English / How long have you been learning English / How long have you studied English"
      ]
    },
    {
      "t": "write",
      "ko": "벌써 끝냈어.",
      "a": [
        "I've already finished / I have already finished / I already finished / I've finished already"
      ]
    }
  ]
};
