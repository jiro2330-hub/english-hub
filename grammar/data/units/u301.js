window.UNITS = window.UNITS || {};
window.UNITS[301] = {
  "num": 301,
  "hook": "지문 연습 1: 직장 이메일. 현재완료·과거·미래 표현과 수동태가 한 통의 메일 안에서 섞여 나와요",
  "timeline": {
    "title": "업무 메일의 시제",
    "rows": [
      {
        "label": "결과",
        "boxes": [
          "I",
          "have attached",
          "the file."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "과거",
        "boxes": [
          "We",
          "met",
          "last Tuesday."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "계획",
        "boxes": [
          "I'll",
          "send",
          "it by Friday."
        ],
        "hi": [
          0,
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "표현",
      "쓰임",
      "예"
    ],
    "rows": [
      [
        "have + p.p.",
        "방금·지금까지 (시점 없음)",
        "I've attached the report."
      ],
      [
        "과거형",
        "시점이 있는 일",
        "We discussed it yesterday."
      ],
      [
        "will / be going to",
        "약속 / 계획",
        "I'll get back to you soon."
      ],
      [
        "be + p.p.",
        "공식적·행위자 불필요",
        "The meeting has been moved."
      ],
      [
        "Could you / Would you mind -ing",
        "공손한 부탁",
        "Would you mind sending it again?"
      ]
    ],
    "note": "업무 메일은 시점 단어(yesterday, by Friday)로 시제를 정해요",
    "modes": {
      "긍정": [
        "I'**ve attached** the slides for tomorrow.",
        "The meeting **has been moved** to 3 p.m."
      ],
      "부정": [
        "I **haven't received** your invoice yet.",
        "We **didn't discuss** the budget last week."
      ],
      "의문": [
        "**Could** you **send** me the file?",
        "**Have** you **had** a chance to review it?"
      ]
    }
  },
  "points": [
    {
      "h": "메일 단골 현재완료",
      "body": "I've attached / I haven't received / Have you had a chance처럼 시점 없이 지금 상태를 말할 땐 현재완료예요.",
      "ex": [
        [
          "I'**ve attached** the contract.",
          "계약서를 첨부했습니다."
        ],
        [
          "**Have** you **had** a chance to look at it?",
          "혹시 보실 시간이 있으셨나요?"
        ]
      ],
      "vs": [
        [
          "I've attached the file yesterday. (시점 있으면 과거)",
          "I attached the file yesterday."
        ]
      ]
    },
    {
      "h": "수동태로 공손하게",
      "body": "누가 했는지보다 결과가 중요하면 수동태가 자연스러워요.",
      "ex": [
        [
          "Your order **has been shipped**.",
          "주문하신 상품이 발송되었습니다."
        ],
        [
          "The meeting **was canceled** due to the storm.",
          "폭풍 때문에 회의가 취소되었습니다."
        ]
      ],
      "vs": [
        [
          "The meeting has canceled.",
          "The meeting has been canceled."
        ]
      ]
    }
  ],
  "traps": [
    "yesterday / last week + 과거형",
    "by Friday = 늦어도 금요일까지"
  ],
  "next": [
    7,
    42
  ],
  "exercises": [
    {
      "id": "P1.1",
      "instr": "업무 메일을 읽고 괄호의 동사를 알맞은 형태로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "Hi Lisa,\nThanks for your call yesterday. As we ___ (discuss), I ___ (attach) the updated budget to this email. The numbers for Q3 ___ (not / finalize) yet, so I ___ (send) them to you by Friday. Let me know if you ___ (have) any questions.",
          "a": [
            "discussed",
            "'ve attached / have attached",
            "haven't been finalized / have not been finalized",
            "'ll send / will send / 'm going to send / am going to send",
            "have"
          ]
        },
        {
          "n": 2,
          "q": "Dear team,\nThe client meeting ___ (move) from Tuesday to Wednesday. Mark ___ (already / book) a conference room for us. Please ___ (bring) your laptops. If you can't come, ___ you ___ (let) me know by tomorrow?",
          "a": [
            "has been moved / was moved",
            "has already booked / 's already booked / already booked",
            "bring",
            "could / can / would / will",
            "let"
          ]
        }
      ]
    },
    {
      "id": "P1.2",
      "instr": "답장 메일을 읽고 빈칸에 알맞은 말을 넣거나 괄호의 동사를 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "Hi Daniel,\nSorry for the late reply. I ___ (be) out of the office since Monday. I ___ (not / receive) your invoice yet. Would you mind ___ (send) it again? I ___ (process) it as soon as I ___ (get) it.",
          "a": [
            "'ve been / have been",
            "haven't received / have not received",
            "sending",
            "'ll process / will process",
            "get"
          ]
        },
        {
          "n": 2,
          "q": "Hi everyone,\nGreat news! Our proposal ___ (accept) by the city last week. The project ___ (start) in March and ___ (expect) to take six months. I ___ (want) to thank all of you for your hard work.",
          "a": [
            "was accepted",
            "starts / will start / is starting / is going to start",
            "is expected",
            "want / 'd like"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I ___ the report to this email.",
      "o": [
        "attach",
        "'ve attached",
        "had attached"
      ],
      "a": 1,
      "why": "지금 첨부한 상태는 현재완료예요."
    },
    {
      "t": "mc",
      "q": "The meeting ___ to 3 p.m.",
      "o": [
        "has moved",
        "has been moved",
        "is moving to"
      ],
      "a": 1,
      "why": "회의는 옮겨지는 대상이라 수동태예요."
    },
    {
      "t": "mc",
      "q": "I'll call you as soon as I ___ the results.",
      "o": [
        "will get",
        "get",
        "got"
      ],
      "a": 1,
      "why": "시간절은 현재형이에요."
    },
    {
      "t": "order",
      "ko": "계약서를 첨부했습니다.",
      "w": [
        "I've",
        "attached",
        "the",
        "contract."
      ]
    },
    {
      "t": "order",
      "ko": "혹시 보실 시간이 있으셨나요?",
      "w": [
        "Have",
        "you",
        "had",
        "a",
        "chance",
        "to",
        "look",
        "at",
        "it?"
      ]
    },
    {
      "t": "spot",
      "s": "I have sent the file to Mark yesterday.",
      "bad": [
        1,
        2
      ],
      "fix": "I sent the file to Mark yesterday.",
      "why": "yesterday는 과거형이에요."
    },
    {
      "t": "spot",
      "s": "The deadline has extended to Monday.",
      "bad": [
        2,
        3
      ],
      "fix": "The deadline has been extended to Monday.",
      "why": "마감일은 연장되는 대상이라 수동태예요."
    },
    {
      "t": "write",
      "ko": "파일 다시 보내 주시겠어요? (mind)",
      "a": [
        "Would you mind sending the file again / Would you mind sending it again / Do you mind sending the file again"
      ]
    },
    {
      "t": "write",
      "ko": "아직 송장을 못 받았어요.",
      "a": [
        "I haven't received the invoice yet / I haven't received your invoice yet / I have not received the invoice yet / I haven't gotten the invoice yet"
      ]
    },
    {
      "t": "write",
      "ko": "회의가 수요일로 옮겨졌어요.",
      "a": [
        "The meeting has been moved to Wednesday / The meeting was moved to Wednesday / The meeting has been changed to Wednesday"
      ]
    }
  ]
};
