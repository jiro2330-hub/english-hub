window.UNITS = window.UNITS || {};
window.UNITS[1112] = {
  "num": 1112,
  "hook": "when = ~할 때. when 문장이 앞에 오면 쉼표. 미래 이야기라도 when 뒤는 현재형",
  "timeline": {
    "title": "when의 두 자리",
    "rows": [
      {
        "label": "앞",
        "boxes": [
          "When I was a kid,",
          "I lived in Busan."
        ],
        "hi": [
          0
        ]
      },
      {
        "label": "뒤",
        "boxes": [
          "I lived in Busan",
          "when I was a kid."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "미래",
        "boxes": [
          "When I get home,",
          "I'll call you."
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "",
      "when 쪽",
      "다른 쪽",
      "예"
    ],
    "rows": [
      [
        "과거",
        "과거",
        "과거",
        "When I got home, I took a shower."
      ],
      [
        "현재 (습관)",
        "현재",
        "현재",
        "When I'm tired, I listen to music."
      ],
      [
        "미래",
        "현재 (will ✗)",
        "will",
        "When I get home, I'll call you."
      ],
      [
        "쉼표",
        "when 문장이 앞이면 쉼표",
        "",
        "When it rains, I stay home."
      ]
    ],
    "note": "When I will get home (✗) → When I get home",
    "modes": {
      "긍정": [
        "**When** I was young, I wanted to be a pilot.",
        "Call me **when** you arrive.",
        "**When** I'm stressed, I go running."
      ],
      "부정": [
        "I **didn't** like vegetables **when** I was a kid.",
        "**When** I don't sleep well, I'm grumpy.",
        "Don't call **when** I'm at work."
      ],
      "의문": [
        "What do you do **when** you're bored?",
        "Where did you live **when** you were a kid?",
        "Will you text me **when** you land?"
      ]
    }
  },
  "points": [
    {
      "h": "도착하면 연락해",
      "body": "미래 이야기라도 when 뒤엔 현재형을 써요.",
      "ex": [
        [
          "Text me **when** you **get** there.",
          "도착하면 문자해."
        ],
        [
          "**When** I **finish** work, I'll meet you at the café.",
          "일 끝나면 카페에서 만나."
        ],
        [
          "**When** I was a kid, I loved dinosaurs.",
          "어렸을 때 공룡을 정말 좋아했어."
        ]
      ],
      "vs": [
        [
          "When I will see him, I'll tell him.",
          "When I see him, I'll tell him."
        ]
      ]
    },
    {
      "h": "when 문장 순서",
      "body": "when 부분은 앞이나 뒤 어디든 와요. 앞에 오면 쉼표를 붙여요.",
      "ex": [
        [
          "**When** I got home, I took a shower.",
          "집에 와서 샤워했어."
        ],
        [
          "I took a shower **when** I got home.",
          "집에 왔을 때 샤워했어."
        ]
      ],
      "vs": [
        [
          "When I was a kid I lived in Ohio. (쉼표 권장)",
          "When I was a kid, I lived in Ohio."
        ]
      ]
    },
    {
      "h": "미래 when엔 현재형",
      "body": "미래 이야기라도 when 뒤에는 will을 쓰지 않고 현재형이에요.",
      "ex": [
        [
          "Call me **when** you **arrive**.",
          "도착하면 전화해."
        ],
        [
          "I'll buy a car **when** I **get** a job.",
          "취직하면 차 살 거야."
        ]
      ],
      "vs": [
        [
          "When I will see him, I'll tell him.",
          "When I see him, I'll tell him."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 113: if",
    "Unit 14: I was doing when …"
  ],
  "next": [
    1113,
    1014
  ],
  "exercises": [
    {
      "id": "B112.1",
      "instr": "괄호의 동사를 알맞게 바꾸세요. (현재 / will / 과거)",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "When I ___ (get) home, I'll call you.",
          "a": [
            "get"
          ]
        },
        {
          "n": 2,
          "q": "When I was a kid, I ___ (want) to be a doctor.",
          "a": [
            "wanted"
          ]
        },
        {
          "n": 3,
          "q": "I'll tell her when I ___ (see) her tomorrow.",
          "a": [
            "see"
          ]
        },
        {
          "n": 4,
          "q": "When Mina ___ (be) stressed, she usually goes for a run.",
          "a": [
            "is"
          ]
        },
        {
          "n": 5,
          "q": "When we arrive, we ___ (check) into the hotel.",
          "a": [
            "'ll check / will check"
          ]
        }
      ]
    },
    {
      "id": "B112.2",
      "instr": "괄호의 동사를 알맞은 형태로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "Text me when you ___ (get) to the hotel.",
          "a": [
            "get"
          ]
        },
        {
          "n": 2,
          "q": "When I was young, I ___ (want) to be a pilot.",
          "a": [
            "wanted"
          ]
        },
        {
          "n": 3,
          "q": "We'll eat when Dad ___ (come) home.",
          "a": [
            "comes"
          ]
        },
        {
          "n": 4,
          "q": "When she ___ (see) the gift, she cried.",
          "a": [
            "saw"
          ]
        },
        {
          "n": 5,
          "q": "I'll call you when I ___ (finish) work.",
          "a": [
            "finish"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "Call me when you ___ home.",
      "o": [
        "get",
        "will get",
        "got"
      ],
      "a": 0,
      "why": "when 뒤 미래는 현재형이에요."
    },
    {
      "t": "mc",
      "q": "When I ___ young, I lived in LA.",
      "o": [
        "am",
        "was",
        "will be"
      ],
      "a": 1,
      "why": "어렸을 때 = 과거예요."
    },
    {
      "t": "mc",
      "q": "When it rains, I ___ home.",
      "o": [
        "stay",
        "stayed",
        "will staying"
      ],
      "a": 0,
      "why": "습관은 현재-현재예요."
    },
    {
      "t": "order",
      "ko": "도착하면 문자해.",
      "w": [
        "Text",
        "me",
        "when",
        "you",
        "get",
        "there."
      ]
    },
    {
      "t": "order",
      "ko": "어렸을 때 공룡을 좋아했어.",
      "w": [
        "When",
        "I",
        "was",
        "a",
        "kid,",
        "I",
        "loved",
        "dinosaurs."
      ]
    },
    {
      "t": "spot",
      "s": "When I will finish, I'll call you.",
      "bad": [
        2
      ],
      "fix": "When I finish, I'll call you.",
      "why": "when 뒤에 will을 쓰지 않아요."
    },
    {
      "t": "spot",
      "s": "I'll buy a house when I will have more money.",
      "bad": [
        6
      ],
      "fix": "I'll buy a house when I have more money.",
      "why": "when 뒤에는 will을 쓰지 않아요."
    },
    {
      "t": "write",
      "ko": "그를 보면 말해 줄게.",
      "a": [
        "When I see him, I'll tell him / I'll tell him when I see him / When I see him, I will tell him"
      ]
    },
    {
      "t": "write",
      "ko": "심심할 때 뭐 해?",
      "a": [
        "What do you do when you're bored / What do you do when you are bored"
      ]
    }
  ]
};
