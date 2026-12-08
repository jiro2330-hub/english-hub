window.UNITS = window.UNITS || {};
window.UNITS[1007] = {
  "num": 1007,
  "hook": "일반동사 질문은 Do / Does를 맨 앞에. Does 뒤에도 동사원형이에요",
  "timeline": {
    "title": "질문 만드는 순서",
    "rows": [
      {
        "label": "Yes/No",
        "boxes": [
          "Do",
          "you",
          "like",
          "jazz?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "3인칭",
        "boxes": [
          "Does",
          "she",
          "like",
          "jazz?"
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "의문사",
        "boxes": [
          "What",
          "do",
          "you",
          "do?"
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
      "질문",
      "Yes",
      "No"
    ],
    "rows": [
      [
        "Do you play tennis?",
        "Yes, I do.",
        "No, I don't."
      ],
      [
        "Does he work here?",
        "Yes, he does.",
        "No, he doesn't."
      ],
      [
        "How often do you …?",
        "Every day. / Twice a week.",
        ""
      ]
    ],
    "note": "What do you do? = 직업이 뭐예요?",
    "modes": {
      "긍정": [
        "You **live** near here.",
        "She **speaks** Spanish.",
        "They **work** on Sundays."
      ],
      "부정": [
        "You **don't live** near here.",
        "She **doesn't speak** Spanish.",
        "They **don't work** on Sundays."
      ],
      "의문": [
        "**Do** you **live** near here?",
        "**Does** she **speak** Spanish?",
        "When **do** they **work**?"
      ]
    }
  },
  "points": [
    {
      "h": "처음 만난 사람에게",
      "body": "직업, 사는 곳, 취미를 물을 때 써요.",
      "ex": [
        [
          "\"What **do** you **do**?\" \"I'm a nurse.\"",
          "\"무슨 일 하세요?\" \"간호사예요.\""
        ],
        [
          "\"Where **does** your sister **live**?\" \"In Denver.\"",
          "\"언니는 어디 살아?\" \"덴버.\""
        ],
        [
          "\"How often **do** you **go** to the gym?\" \"Three times a week.\"",
          "\"헬스장 얼마나 자주 가?\" \"일주일에 세 번.\""
        ]
      ],
      "vs": [
        [
          "Does she speaks Spanish?",
          "Does she speak Spanish?"
        ]
      ]
    },
    {
      "h": "Do / Does + 주어 + 원형?",
      "body": "현재형 질문은 Do / Does로 시작해요. Does 뒤 동사에는 -s가 없어요.",
      "ex": [
        [
          "**Do** you **like** pizza?",
          "피자 좋아해?"
        ],
        [
          "**Does** your dad **work** on weekends?",
          "아빠 주말에도 일하셔?"
        ]
      ],
      "vs": [
        [
          "Do she like coffee?",
          "Does she like coffee?"
        ]
      ]
    },
    {
      "h": "의문사 + do / does",
      "body": "의문사는 맨 앞, 그다음 do / does + 주어 + 원형이에요.",
      "ex": [
        [
          "Where **do** you **live**?",
          "어디 살아?"
        ],
        [
          "What time **does** the movie **start**?",
          "영화 몇 시에 시작해?"
        ]
      ],
      "vs": [
        [
          "Where you live?",
          "Where do you live?"
        ]
      ]
    }
  ],
  "traps": [
    "Are you …? (be)와 Do you …? (일반동사) 구별",
    "Unit 45"
  ],
  "next": [
    1006,
    1008
  ],
  "exercises": [
    {
      "id": "B7.1",
      "instr": "Jun이 새 룸메이트 Carlos에게 물어봐요. 질문을 완성하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "___ (you / speak) Korean? — A little.",
          "a": [
            "Do you speak"
          ]
        },
        {
          "n": 2,
          "q": "What ___ (you / do)? — I'm a cook.",
          "a": [
            "do you do"
          ]
        },
        {
          "n": 3,
          "q": "Where ___ (your family / live)? — In Texas.",
          "a": [
            "does your family live"
          ]
        },
        {
          "n": 4,
          "q": "___ (you / cook) at home? — Yes, every day!",
          "a": [
            "Do you cook"
          ]
        },
        {
          "n": 5,
          "q": "How often ___ (your brother / visit) you? — Twice a year.",
          "a": [
            "does your brother visit"
          ]
        },
        {
          "n": 6,
          "q": "___ (your girlfriend / like) spicy food? — No, she doesn't.",
          "a": [
            "Does your girlfriend like"
          ]
        }
      ]
    },
    {
      "id": "B7.2",
      "instr": "Do 또는 Does를 넣어 질문을 완성하세요.",
      "items": [
        {
          "n": 1,
          "q": "___ your kids play any sports?",
          "a": [
            "Do"
          ]
        },
        {
          "n": 2,
          "q": "How often ___ Jun go to the gym?",
          "a": [
            "does"
          ]
        },
        {
          "n": 3,
          "q": "___ this bus go downtown?",
          "a": [
            "Does"
          ]
        },
        {
          "n": 4,
          "q": "What ___ you usually do on Sundays?",
          "a": [
            "do"
          ]
        },
        {
          "n": 5,
          "q": "\"___ she speak English?\" \"Yes, she does.\"",
          "a": [
            "Does"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "___ your sister work here?",
      "o": [
        "Do",
        "Does",
        "Is"
      ],
      "a": 1,
      "why": "your sister = she → Does예요."
    },
    {
      "t": "mc",
      "q": "\"Do you like jazz?\" \"Yes, I ___ .\"",
      "o": [
        "am",
        "do",
        "like"
      ],
      "a": 1,
      "why": "Do로 물었으니 do로 대답해요."
    },
    {
      "t": "mc",
      "q": "What time ___ the movie start?",
      "o": [
        "do",
        "does",
        "is"
      ],
      "a": 1,
      "why": "the movie = it → does예요."
    },
    {
      "t": "order",
      "ko": "무슨 일 하세요?",
      "w": [
        "What",
        "do",
        "you",
        "do?"
      ]
    },
    {
      "t": "order",
      "ko": "언니는 어디 살아?",
      "w": [
        "Where",
        "does",
        "your",
        "sister",
        "live?"
      ]
    },
    {
      "t": "spot",
      "s": "Does he plays tennis?",
      "bad": [
        2
      ],
      "fix": "Does he play tennis?",
      "why": "Does 뒤에는 원형이에요."
    },
    {
      "t": "spot",
      "s": "Where does your sister works?",
      "bad": [
        4
      ],
      "fix": "Where does your sister work?",
      "why": "does 뒤에는 동사원형이에요."
    },
    {
      "t": "write",
      "ko": "이 근처에 살아?",
      "a": [
        "Do you live near here / Do you live around here"
      ]
    },
    {
      "t": "write",
      "ko": "헬스장 얼마나 자주 가?",
      "a": [
        "How often do you go to the gym"
      ]
    }
  ]
};
