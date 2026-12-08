window.UNITS = window.UNITS || {};
window.UNITS[2028] = {
  "num": 2028,
  "hook": "동사마다 뒤에 오는 구조가 정해져 있어요: 목적어만 / 목적어 + 보어 / 목적어 + 전치사구",
  "timeline": {
    "title": "동사 뒤 구조",
    "rows": [
      {
        "label": "목적어",
        "boxes": [
          "She",
          "discussed",
          "the plan.",
          "(about ✗)"
        ],
        "hi": [
          1,
          2
        ]
      },
      {
        "label": "목적어 + 보어",
        "boxes": [
          "They",
          "elected",
          "him",
          "mayor."
        ],
        "hi": [
          2,
          3
        ]
      },
      {
        "label": "목적어 + 형용사",
        "boxes": [
          "The news",
          "made",
          "me",
          "nervous."
        ],
        "hi": [
          2,
          3
        ]
      }
    ]
  },
  "form": {
    "head": [
      "구조",
      "동사",
      "예"
    ],
    "rows": [
      [
        "전치사 없이 바로 목적어",
        "discuss, enter, marry, approach, reach, answer, resemble",
        "We discussed the issue. (discussed about ✗)"
      ],
      [
        "목적어 + 명사 보어",
        "call, name, elect, appoint, consider",
        "They named the baby Leo."
      ],
      [
        "목적어 + 형용사 보어",
        "make, keep, find, leave, drive, paint",
        "The noise drove me crazy."
      ],
      [
        "목적어 생략 가능",
        "eat, read, drive, write",
        "I'm eating. / I'm eating lunch."
      ],
      [
        "목적어 필수",
        "enjoy, like, need, want",
        "I enjoyed it. (I enjoyed ✗)"
      ]
    ],
    "note": "enjoy yourself / help yourself처럼 재귀대명사로 목적어를 채우기도 해요",
    "modes": {
      "긍정": [
        "We **discussed** the budget.",
        "They **elected** her governor.",
        "This song **makes** me **happy**."
      ],
      "부정": [
        "Don't **leave** the door **open**.",
        "I **didn't find** the movie **funny**.",
        "He **didn't marry** her."
      ],
      "의문": [
        "Did you **enjoy** it?",
        "What did they **name** the baby?",
        "Can you **keep** it **quiet**?"
      ]
    }
  },
  "points": [
    {
      "h": "전치사 실수",
      "body": "한국어에 끌려 전치사를 넣기 쉬운 동사들이에요.",
      "ex": [
        [
          "Let's **discuss** your proposal tomorrow.",
          "내일 네 제안 얘기하자."
        ],
        [
          "She **married** a doctor from Boston.",
          "그녀는 보스턴 출신 의사와 결혼했어."
        ],
        [
          "The long wait **drove** everyone **crazy**.",
          "긴 기다림에 다들 미칠 지경이었어."
        ]
      ],
      "vs": [
        [
          "We discussed about the problem.",
          "We discussed the problem."
        ]
      ]
    },
    {
      "h": "make / find / keep + 목적어 + 형용사",
      "body": "목적어의 상태를 보어로 나타내요. 부사를 쓰면 틀려요.",
      "ex": [
        [
          "The news **made** her **happy**.",
          "그 소식에 그녀가 기뻐했어."
        ],
        [
          "I **find** this app really **useful**.",
          "이 앱 정말 유용해."
        ]
      ],
      "vs": [
        [
          "Please keep the door closely.",
          "Please keep the door closed."
        ]
      ]
    },
    {
      "h": "자동사 + 전치사 짝",
      "body": "listen to, wait for, look at, reply to처럼 목적어 앞에 전치사가 꼭 필요한 동사도 있어요.",
      "ex": [
        [
          "Please **reply to** this email by Friday.",
          "금요일까지 이 메일에 답해 주세요."
        ],
        [
          "I'm **waiting for** my Uber.",
          "우버 기다리는 중이야."
        ]
      ],
      "vs": [
        [
          "I'm waiting my friend.",
          "I'm waiting for my friend."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2029: 목적어 2개",
    "Unit 2092: 동사 + 전치사"
  ],
  "next": [
    2029,
    2092
  ],
  "exercises": [
    {
      "id": "A28.1",
      "instr": "필요하면 전치사를 넣고, 필요 없으면 - 를 쓰세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "We need to discuss ___ the schedule.",
          "a": [
            "-"
          ]
        },
        {
          "n": 2,
          "q": "She married ___ her college boyfriend.",
          "a": [
            "-"
          ]
        },
        {
          "n": 3,
          "q": "Please listen ___ me.",
          "a": [
            "to"
          ]
        },
        {
          "n": 4,
          "q": "The plane is approaching ___ JFK.",
          "a": [
            "-"
          ]
        },
        {
          "n": 5,
          "q": "Can you explain ___ me how this works?",
          "a": [
            "to"
          ]
        },
        {
          "n": 6,
          "q": "Jun resembles ___ his father.",
          "a": [
            "-"
          ]
        }
      ]
    },
    {
      "id": "A28.2",
      "instr": "필요하면 전치사를 넣고, 필요 없으면 - 를 쓰세요.",
      "items": [
        {
          "n": 1,
          "q": "Did you reply ___ her text?",
          "a": [
            "to"
          ]
        },
        {
          "n": 2,
          "q": "Please contact ___ customer service for help.",
          "a": [
            "-"
          ]
        },
        {
          "n": 3,
          "q": "I've been waiting ___ you for an hour!",
          "a": [
            "for"
          ]
        },
        {
          "n": 4,
          "q": "We reached ___ the summit at noon.",
          "a": [
            "-"
          ]
        },
        {
          "n": 5,
          "q": "Don't laugh ___ me!",
          "a": [
            "at"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "They elected her ___ .",
      "o": [
        "for mayor",
        "mayor",
        "to mayor"
      ],
      "a": 1,
      "why": "elect + 목적어 + 명사 보어예요 (as 생략이 일반적)."
    },
    {
      "t": "mc",
      "q": "The heat made ___ .",
      "o": [
        "me tired",
        "me tiredly",
        "tired me"
      ],
      "a": 0,
      "why": "make + 목적어 + 형용사예요."
    },
    {
      "t": "mc",
      "q": "Did you enjoy ___ ?",
      "o": [
        "—",
        "it",
        "about it"
      ],
      "a": 1,
      "why": "enjoy는 목적어가 필요해요."
    },
    {
      "t": "order",
      "ko": "이 노래 들으면 행복해져.",
      "w": [
        "This",
        "song",
        "makes",
        "me",
        "happy."
      ]
    },
    {
      "t": "order",
      "ko": "문 열어 두지 마.",
      "w": [
        "Don't",
        "leave",
        "the",
        "door",
        "open."
      ]
    },
    {
      "t": "spot",
      "s": "Let's discuss about this tomorrow.",
      "bad": [
        2
      ],
      "fix": "Let's discuss this tomorrow.",
      "why": "discuss는 전치사 없이 목적어예요."
    },
    {
      "t": "spot",
      "s": "Please answer to my question.",
      "bad": [
        2
      ],
      "fix": "Please answer my question.",
      "why": "answer는 바로 목적어를 받아요."
    },
    {
      "t": "write",
      "ko": "아기 이름을 뭐라고 지었어?",
      "a": [
        "What did they name the baby / What did you name the baby"
      ]
    },
    {
      "t": "write",
      "ko": "그 영화 재밌었어? (enjoy 사용)",
      "a": [
        "Did you enjoy the movie / Did you enjoy it"
      ]
    }
  ]
};
