window.UNITS = window.UNITS || {};
window.UNITS[234] = {
  "num": 234,
  "hook": "at 시각, on 날짜, in 달·해·계절. 그리고 for / during / by / until / since",
  "timeline": {
    "title": "시간 전치사 총정리",
    "left": "좁음",
    "right": "넓음",
    "scale": [
      {
        "v": 10,
        "label": "at 7:00",
        "sub": "시각"
      },
      {
        "v": 40,
        "label": "on Friday",
        "sub": "요일·날짜"
      },
      {
        "v": 72,
        "label": "in May",
        "sub": "달·계절"
      },
      {
        "v": 93,
        "label": "in 2026",
        "sub": "해"
      }
    ]
  },
  "form": {
    "head": [
      "전치사",
      "쓰임",
      "예"
    ],
    "rows": [
      [
        "at / on / in",
        "시각 / 날짜·요일 / 달·해·계절",
        "at 9, on Monday, in July"
      ],
      [
        "없음",
        "this / next / last / every 앞",
        "next week, every day"
      ],
      [
        "for / during",
        "기간 길이 / 어떤 일이 벌어지는 중",
        "for 2 hours / during the movie"
      ],
      [
        "since",
        "시작 시점 (현재완료와)",
        "since 2020"
      ],
      [
        "by / until",
        "늦어도 그때까지 / 그때까지 계속",
        "by Friday / until Friday"
      ],
      [
        "on time / in time",
        "정시에 / 늦지 않게",
        "The train was on time."
      ]
    ],
    "note": "in + 기간 = 지금부터 ~ 후: I'll be back in 10 minutes.",
    "modes": {
      "긍정": [
        "The meeting is **at** 3 **on** Friday.",
        "I've lived here **since** 2019.",
        "Finish it **by** tomorrow."
      ],
      "부정": [
        "I don't work **on** Sundays.",
        "I haven't seen her **for** ages.",
        "I didn't sleep **during** the flight."
      ],
      "의문": [
        "What do you do **in** the evening?",
        "How long have you been here? — **For** an hour.",
        "Can you stay **until** 6?"
      ]
    }
  },
  "points": [
    {
      "h": "일정 이메일 한 통",
      "body": "약속을 잡는 이메일엔 시간 전치사가 몰려 나와요.",
      "ex": [
        [
          "The workshop starts **at** 9 a.m. **on** May 12 and runs **for** three days.",
          "워크숍은 5월 12일 오전 9시에 시작해서 3일간 진행됩니다."
        ],
        [
          "Please register **by** April 30. Phones must be off **during** sessions.",
          "4월 30일까지 등록해 주세요. 세션 중에는 휴대폰을 꺼 주세요."
        ]
      ],
      "vs": [
        [
          "I'll see you on next Monday.",
          "I'll see you next Monday."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 119~122",
    "at night / in the morning / on Monday morning"
  ],
  "next": [
    119,
    120,
    121,
    122
  ],
  "exercises": [
    {
      "id": "R34.1",
      "instr": "회사 공지예요. 알맞은 시간 전치사를 넣으세요. 필요 없으면 - 또는 x.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "The office will be closed ___ Friday, December 25.",
          "a": [
            "on"
          ]
        },
        {
          "n": 2,
          "q": "We will reopen ___ 9 a.m. on Monday.",
          "a": [
            "at"
          ]
        },
        {
          "n": 3,
          "q": "Please submit all invoices ___ December 20.",
          "a": [
            "by"
          ]
        },
        {
          "n": 4,
          "q": "The heating system will be repaired ___ the holiday.",
          "a": [
            "during"
          ]
        },
        {
          "n": 5,
          "q": "The repair work will last ___ about four days.",
          "a": [
            "for"
          ]
        },
        {
          "n": 6,
          "q": "Mr. Park has been our manager ___ 2018.",
          "a": [
            "since"
          ]
        },
        {
          "n": 7,
          "q": "Our next meeting is ___ next Wednesday.",
          "a": [
            "-"
          ]
        },
        {
          "n": 8,
          "q": "The parking lot will stay open ___ 10 p.m.",
          "a": [
            "until / till"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I was born ___ 1998.",
      "o": [
        "on",
        "in",
        "at"
      ],
      "a": 1,
      "why": "연도는 in이에요."
    },
    {
      "t": "mc",
      "q": "I fell asleep ___ the movie.",
      "o": [
        "for",
        "during",
        "while"
      ],
      "a": 1,
      "why": "명사(사건) 앞은 during이에요."
    },
    {
      "t": "mc",
      "q": "I'll stay here ___ Sunday.",
      "o": [
        "by",
        "until",
        "since"
      ],
      "a": 1,
      "why": "그때까지 계속은 until이에요."
    },
    {
      "t": "order",
      "ko": "회의는 금요일 3시야.",
      "w": [
        "The",
        "meeting",
        "is",
        "at",
        "3",
        "on",
        "Friday."
      ]
    },
    {
      "t": "order",
      "ko": "4월 30일까지 등록해 주세요.",
      "w": [
        "Please",
        "register",
        "by",
        "April",
        "30."
      ]
    },
    {
      "t": "spot",
      "s": "I studied in Canada during two years.",
      "bad": [
        4
      ],
      "fix": "I studied in Canada for two years.",
      "why": "기간 길이는 for예요."
    },
    {
      "t": "spot",
      "s": "Let's meet in Monday morning.",
      "bad": [
        2
      ],
      "fix": "Let's meet on Monday morning.",
      "why": "요일 + 아침도 on이에요."
    },
    {
      "t": "write",
      "ko": "5분 뒤에 다시 전화할게.",
      "a": [
        "I'll call you back in five minutes / I will call you back in five minutes / I'll call you back in 5 minutes"
      ]
    },
    {
      "t": "write",
      "ko": "2019년부터 여기 살았어.",
      "a": [
        "I've lived here since 2019 / I have lived here since 2019 / I've been living here since 2019"
      ]
    }
  ]
};
