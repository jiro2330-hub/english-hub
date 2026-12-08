window.UNITS = window.UNITS || {};
window.UNITS[1301] = {
  "num": 1301,
  "hook": "지문 연습 1: 문자·이메일 속 시제. 한 문장이 아니라 흐름(어제 → 지금 → 내일)을 보고 시제를 골라요",
  "timeline": {
    "title": "글 속 시제 흐름",
    "rows": [
      {
        "label": "어제",
        "boxes": [
          "Yesterday I",
          "went",
          "…"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "지금",
        "boxes": [
          "Right now I'm",
          "working",
          "…"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "내일",
        "boxes": [
          "Tomorrow I'm",
          "going to",
          "…"
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "단서",
      "시제",
      "예"
    ],
    "rows": [
      [
        "yesterday, last, ago",
        "과거",
        "I went to the store yesterday."
      ],
      [
        "now, right now, these days",
        "현재진행",
        "I'm studying now."
      ],
      [
        "every day, usually, always",
        "현재형",
        "I usually walk."
      ],
      [
        "tomorrow, next, this weekend",
        "be going to / 현재진행",
        "I'm meeting Jun tomorrow."
      ]
    ],
    "note": "지문은 문장마다 시간 단서를 먼저 찾고 풀어요",
    "modes": {
      "긍정": [
        "I **went** to the beach yesterday, and today I'**m** really tired.",
        "We'**re having** a party on Saturday."
      ],
      "부정": [
        "I **didn't** sleep well last night.",
        "I **don't** usually drink coffee."
      ],
      "의문": [
        "**Are** you free tomorrow?",
        "How **was** your weekend?"
      ]
    }
  },
  "points": [
    {
      "h": "시간 단서부터 찾기",
      "body": "빈칸 앞뒤의 yesterday, now, tomorrow 같은 단서가 시제를 정해요. 단서가 없으면 앞 문장의 시제를 따라가요.",
      "ex": [
        [
          "Last night we **watched** a movie. It **was** great.",
          "어젯밤 영화를 봤어. 정말 좋았어."
        ],
        [
          "I'**m writing** this on the train. I **get** home at 7.",
          "기차에서 이거 쓰고 있어. 7시에 집에 도착해."
        ]
      ],
      "vs": [
        [
          "Yesterday I go to the mall.",
          "Yesterday I went to the mall."
        ]
      ]
    },
    {
      "h": "주어를 다시 확인",
      "body": "긴 글에서는 주어가 멀리 떨어져 있어요. 3인칭 단수(-s)와 be동사(is/are)를 주어에 맞춰요.",
      "ex": [
        [
          "My brother, who lives in Ohio, **works** at a bank.",
          "오하이오에 사는 우리 형은 은행에서 일해."
        ],
        [
          "The kids **are** at school.",
          "애들은 학교에 있어."
        ]
      ],
      "vs": [
        [
          "My sister and her husband lives in LA.",
          "My sister and her husband live in LA."
        ]
      ]
    }
  ],
  "traps": [
    "과거 이야기 중간에 현재형으로 새지 않기",
    "did / didn't 뒤에는 원형"
  ],
  "next": [
    1201,
    1202
  ],
  "exercises": [
    {
      "id": "BP1.1",
      "instr": "문자를 읽고 괄호의 동사를 알맞은 형태로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "Hi Mina! How ___ (be) your weekend? I ___ (go) to a baseball game on Saturday. The Dodgers ___ (win)! Right now I ___ (sit) in a café near my office. ___ you ___ (want) to get lunch tomorrow?",
          "a": [
            "was",
            "went",
            "won",
            "'m sitting / am sitting",
            "Do",
            "want"
          ]
        },
        {
          "n": 2,
          "q": "Hey Jun, sorry I ___ (not / answer) your call last night. I ___ (be) at the gym. I usually ___ (go) on Tuesdays and Thursdays. I ___ (call) you back tonight, OK?",
          "a": [
            "didn't answer / did not answer",
            "was",
            "go",
            "'ll call / will call"
          ]
        }
      ]
    },
    {
      "id": "BP1.2",
      "instr": "이메일을 읽고 괄호의 동사를 알맞은 형태로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "Dear Mr. Kim,\nThank you for your email. I ___ (receive) the package yesterday, but one of the cups ___ (be) broken. I ___ (attach) a photo now. Could you ___ (send) a new one? I ___ (need) it before next Friday.",
          "a": [
            "received",
            "was",
            "'m attaching / am attaching / attached / have attached",
            "send",
            "need"
          ]
        },
        {
          "n": 2,
          "q": "Hi Amy,\nWe ___ (have) a party next Saturday. It ___ (start) at 6. My sister ___ (bring) her famous lasagna. Are you ___ (come)? Let me know!",
          "a": [
            "'re having / are having / 're going to have / are going to have",
            "starts / 's going to start / will start",
            "'s bringing / is bringing / 's going to bring / is going to bring / will bring",
            "coming"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I ___ to the dentist yesterday. My tooth still hurts.",
      "o": [
        "go",
        "went",
        "am going"
      ],
      "a": 1,
      "why": "yesterday는 과거형이에요."
    },
    {
      "t": "mc",
      "q": "My roommate ___ TV right now, so I can't study.",
      "o": [
        "watches",
        "is watching",
        "watched"
      ],
      "a": 1,
      "why": "right now는 현재진행이에요."
    },
    {
      "t": "mc",
      "q": "We ___ dinner with my parents tomorrow.",
      "o": [
        "had",
        "are having",
        "have had"
      ],
      "a": 1,
      "why": "정해진 내일 약속은 현재진행이에요."
    },
    {
      "t": "order",
      "ko": "어젯밤에 잠을 잘 못 잤어.",
      "w": [
        "I",
        "didn't",
        "sleep",
        "well",
        "last",
        "night."
      ]
    },
    {
      "t": "order",
      "ko": "토요일에 파티 할 거야.",
      "w": [
        "We're",
        "having",
        "a",
        "party",
        "on",
        "Saturday."
      ]
    },
    {
      "t": "spot",
      "s": "Last summer we visit my grandparents in Texas.",
      "bad": [
        3
      ],
      "fix": "Last summer we visited my grandparents in Texas.",
      "why": "last summer는 과거형이에요."
    },
    {
      "t": "spot",
      "s": "My boss always leave the office at 7.",
      "bad": [
        3
      ],
      "fix": "My boss always leaves the office at 7.",
      "why": "3인칭 단수 현재형은 -s예요."
    },
    {
      "t": "write",
      "ko": "주말 어땠어?",
      "a": [
        "How was your weekend"
      ]
    },
    {
      "t": "write",
      "ko": "내일 점심 같이 먹을래?",
      "a": [
        "Do you want to get lunch tomorrow / Do you want to have lunch tomorrow / Do you want to eat lunch tomorrow / Do you wanna get lunch tomorrow / Want to get lunch tomorrow"
      ]
    },
    {
      "t": "write",
      "ko": "오늘 밤에 다시 전화할게.",
      "a": [
        "I'll call you back tonight / I will call you back tonight"
      ]
    }
  ]
};
