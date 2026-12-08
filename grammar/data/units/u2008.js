window.UNITS = window.UNITS || {};
window.UNITS[2008] = {
  "num": 2008,
  "hook": "시제 총정리: 기준 시점(지금 / 과거)과 관점(단순 / 진행 / 완료 / 완료진행)의 조합",
  "timeline": {
    "title": "8개 시제 지도",
    "rows": [
      {
        "label": "지금 기준",
        "boxes": [
          "do",
          "am doing",
          "have done",
          "have been doing"
        ],
        "hi": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "label": "과거 기준",
        "boxes": [
          "did",
          "was doing",
          "had done",
          "had been doing"
        ],
        "hi": [
          0,
          1,
          2,
          3
        ]
      }
    ]
  },
  "form": {
    "head": [
      "관점",
      "현재",
      "과거"
    ],
    "rows": [
      [
        "단순 (사실·완결)",
        "She works in sales.",
        "She worked in sales."
      ],
      [
        "진행 (그 순간 진행)",
        "She's working now.",
        "She was working when I called."
      ],
      [
        "완료 (그 기준까지 결과)",
        "She's worked here for 2 years.",
        "She'd worked there for 2 years when she quit."
      ],
      [
        "완료진행 (그 기준까지 지속)",
        "She's been working all day.",
        "She'd been working all day, so she was tired."
      ]
    ],
    "note": "고르는 순서: 기준 시점 → 끝났나 / 진행 중인가 → 기간·흔적 강조인가",
    "modes": {
      "긍정": [
        "I **live** in Brooklyn.",
        "I**'ve been living** here since May.",
        "Before that, I **had lived** in Queens."
      ],
      "부정": [
        "I **don't drive**.",
        "I **haven't driven** since the accident.",
        "I **wasn't driving** when it happened."
      ],
      "의문": [
        "What **do** you **do**?",
        "What **have** you **been up to**?",
        "What **were** you **doing** at the time?"
      ]
    }
  },
  "points": [
    {
      "h": "자기소개를 시제로",
      "body": "경력을 말할 때 시제가 자연스럽게 섞여요.",
      "ex": [
        [
          "I **work** as a nurse. I**'ve been** at this hospital since 2021.",
          "간호사로 일해. 2021년부터 이 병원에 있어."
        ],
        [
          "Before that, I **had worked** in Atlanta for three years, and I **was studying** for my master's at night.",
          "그 전엔 애틀랜타에서 3년 일했고 밤엔 석사 공부를 하고 있었어."
        ]
      ],
      "vs": [
        [
          "I work here since 2021.",
          "I've worked here since 2021."
        ]
      ]
    },
    {
      "h": "이야기는 과거, 결과는 현재완료",
      "body": "경험 전체를 소개할 땐 현재완료, 구체적인 사건으로 들어가면 과거형으로 바꿔요.",
      "ex": [
        [
          "I'**ve been** to Japan twice. The first time, I **went** with my parents.",
          "일본에 두 번 가 봤어. 처음엔 부모님이랑 갔어."
        ],
        [
          "I'**ve worked** in sales for ten years. I **started** at Target.",
          "영업 일을 10년 했어. 타깃에서 시작했지."
        ]
      ],
      "vs": [
        [
          "I've been to Paris last year.",
          "I went to Paris last year."
        ]
      ]
    },
    {
      "h": "현재 습관 vs 지금 진행",
      "body": "자기소개에선 현재형(직업·습관)과 현재진행(요즘 하는 일)을 섞어 써요.",
      "ex": [
        [
          "I **teach** high school English, and I'**m taking** a Spanish class this semester.",
          "고등학교 영어를 가르치고, 이번 학기엔 스페인어 수업을 듣고 있어."
        ],
        [
          "I usually **bike** to work, but I'**m driving** this week.",
          "평소엔 자전거로 출근하는데 이번 주는 차로 가."
        ]
      ],
      "vs": [
        [
          "I'm teaching math for ten years.",
          "I've been teaching math for ten years."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2001~2007"
  ],
  "next": [
    2001,
    2003,
    2005
  ],
  "exercises": [
    {
      "id": "A8.1",
      "instr": "Emily의 이메일이에요. 괄호의 동사를 알맞은 시제로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Hi Jun! Sorry I ___ (not / write) for so long.",
          "a": [
            "haven't written / have not written"
          ]
        },
        {
          "n": 2,
          "q": "I ___ (be) really busy. We ___ (move) to Denver last month.",
          "a": [
            "'ve been / have been",
            "moved"
          ]
        },
        {
          "n": 3,
          "q": "When we ___ (arrive), the movers ___ (already / unload) everything.",
          "a": [
            "arrived",
            "had already unloaded / 'd already unloaded"
          ]
        },
        {
          "n": 4,
          "q": "Right now I ___ (sit) on a box because we ___ (not / buy) a couch yet!",
          "a": [
            "'m sitting / am sitting",
            "haven't bought / have not bought"
          ]
        },
        {
          "n": 5,
          "q": "I ___ (look) for a job since we got here, but nothing yet.",
          "a": [
            "'ve been looking / have been looking"
          ]
        }
      ]
    },
    {
      "id": "A8.2",
      "instr": "괄호의 동사를 알맞은 시제로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "I ___ (be) a nurse for six years. Before that, I ___ (work) in a hotel.",
          "a": [
            "'ve been / have been",
            "worked"
          ]
        },
        {
          "n": 2,
          "q": "Right now I ___ (study) for my real estate license.",
          "a": [
            "'m studying / am studying"
          ]
        },
        {
          "n": 3,
          "q": "I ___ (grow) up in Ohio, but I ___ (live) in Texas now.",
          "a": [
            "grew",
            "live"
          ]
        },
        {
          "n": 4,
          "q": "When I ___ (be) in college, I ___ (play) on the soccer team.",
          "a": [
            "was",
            "played"
          ]
        },
        {
          "n": 5,
          "q": "Since I moved here, I ___ (make) a lot of friends.",
          "a": [
            "'ve made / have made"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I ___ here since 2019.",
      "o": [
        "work",
        "worked",
        "have worked"
      ],
      "a": 2,
      "why": "since + 지금까지 = 현재완료예요."
    },
    {
      "t": "mc",
      "q": "She was tired because she ___ all day.",
      "o": [
        "has been working",
        "had been working",
        "was worked"
      ],
      "a": 1,
      "why": "과거 기준점까지의 지속이에요."
    },
    {
      "t": "mc",
      "q": "\"What ___ up to lately?\" \"Not much.\"",
      "o": [
        "are you",
        "have you been",
        "did you"
      ],
      "a": 1,
      "why": "최근까지 = have been이에요."
    },
    {
      "t": "order",
      "ko": "요즘 뭐 하고 지냈어?",
      "w": [
        "What",
        "have",
        "you",
        "been",
        "up",
        "to?"
      ]
    },
    {
      "t": "order",
      "ko": "사고 이후로 운전 안 했어.",
      "w": [
        "I",
        "haven't",
        "driven",
        "since",
        "the",
        "accident."
      ]
    },
    {
      "t": "spot",
      "s": "I live in Brooklyn since last May.",
      "bad": [
        1
      ],
      "fix": "I've lived in Brooklyn since last May.",
      "why": "since + 현재까지 = 현재완료예요."
    },
    {
      "t": "spot",
      "s": "I've grown up in Ohio, but now I live in Texas.",
      "bad": [0, 1],
      "fix": "I grew up in Ohio, but now I live in Texas.",
      "why": "어린 시절(끝난 과거)은 과거형이에요."
    },
    {
      "t": "write",
      "ko": "오래 연락 못 해서 미안해.",
      "a": [
        "Sorry I haven't written for so long / Sorry I haven't been in touch for so long / Sorry I haven't written in so long / Sorry I haven't been in touch in so long"
      ]
    },
    {
      "t": "write",
      "ko": "그 일이 일어났을 때 나는 운전 중이 아니었어.",
      "a": [
        "I wasn't driving when it happened / I was not driving when it happened"
      ]
    }
  ]
};
