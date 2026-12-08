window.UNITS = window.UNITS || {};
window.UNITS[121] = {
  "num": 121,
  "hook": "at은 콕 집은 시각, on은 날짜·요일, in은 더 긴 기간. 좁은 것에서 넓은 것으로",
  "timeline": {
    "title": "시간 전치사의 크기",
    "left": "좁음",
    "right": "넓음",
    "scale": [
      {
        "v": 12,
        "label": "at 7:30",
        "sub": "시각, 순간"
      },
      {
        "v": 45,
        "label": "on Monday",
        "sub": "요일, 날짜"
      },
      {
        "v": 80,
        "label": "in May / in 2026",
        "sub": "달, 해, 계절"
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
        "at",
        "시각, 식사 때, 짧은 때",
        "at 6 o'clock, at noon, at night, at Christmas"
      ],
      [
        "on",
        "요일, 날짜, 특정한 날",
        "on Friday, on May 3, on my birthday, on Monday morning"
      ],
      [
        "in",
        "달, 해, 계절, 하루 중 때, 긴 기간",
        "in July, in 2026, in winter, in the morning"
      ],
      [
        "in + 기간",
        "지금부터 ~ 후에",
        "I'll be back in ten minutes."
      ],
      [
        "전치사 없음",
        "this / next / last / every 앞",
        "next week, last Monday, every year"
      ]
    ],
    "note": "in the morning이지만 on Monday morning, at night (in the night ✗ 보통)",
    "modes": {
      "긍정": [
        "The movie starts **at** 8.",
        "We met **on** my birthday.",
        "I was born **in** 1990."
      ],
      "부정": [
        "I don't work **on** Sundays.",
        "It's not open **at** night.",
        "We're not going **next** week."
      ],
      "의문": [
        "What time does it start? — **At** 7.",
        "Are you free **on** Friday?",
        "What do you do **in** the evening?"
      ]
    }
  },
  "points": [
    {
      "h": "at: 콕 집은 때",
      "body": "시각, noon, night, 짧은 순간에 써요.",
      "ex": [
        [
          "The meeting is **at** 10:30.",
          "회의는 10시 30분이야."
        ],
        [
          "I can't sleep **at** night.",
          "밤에 잠이 안 와."
        ],
        [
          "Call me **at** lunchtime.",
          "점심때 전화해."
        ]
      ]
    },
    {
      "h": "on: 날짜·요일",
      "body": "특정한 하루예요. 요일 + 아침·저녁도 on이에요.",
      "ex": [
        [
          "My birthday is **on** March 12.",
          "내 생일은 3월 12일이야."
        ],
        [
          "I go to the gym **on** Mondays.",
          "월요일마다 헬스장에 가."
        ],
        [
          "Let's meet **on** Friday evening.",
          "금요일 저녁에 만나자."
        ]
      ],
      "vs": [
        [
          "in Monday morning",
          "on Monday morning"
        ]
      ]
    },
    {
      "h": "in: 더 긴 기간 / ~ 후에",
      "body": "달·해·계절·하루 중 때예요. in + 기간은 '지금부터 그만큼 뒤'예요.",
      "ex": [
        [
          "It snows a lot **in** January.",
          "1월에 눈이 많이 와."
        ],
        [
          "I'll call you back **in** five minutes.",
          "5분 뒤에 다시 전화할게."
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
    "at the weekend (영국) / on the weekend (미국)",
    "in time / on time은 Unit 122"
  ],
  "next": [
    122,
    119
  ],
  "exercises": [
    {
      "id": "121.1",
      "instr": "at / on / in 중 넣으세요. 필요 없으면 - 또는 x.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "The class starts ___ 9 o'clock.",
          "a": [
            "at"
          ]
        },
        {
          "n": 2,
          "q": "I was born ___ 1995.",
          "a": [
            "in"
          ]
        },
        {
          "n": 3,
          "q": "We're having a party ___ Saturday.",
          "a": [
            "on"
          ]
        },
        {
          "n": 4,
          "q": "I usually go for a walk ___ the evening.",
          "a": [
            "in"
          ]
        },
        {
          "n": 5,
          "q": "The store is closed ___ Christmas Day.",
          "a": [
            "on"
          ]
        },
        {
          "n": 6,
          "q": "I'm going to Jeju ___ next week.",
          "a": [
            "-"
          ]
        },
        {
          "n": 7,
          "q": "The baby woke up ___ midnight.",
          "a": [
            "at"
          ]
        },
        {
          "n": 8,
          "q": "Wait here. I'll be back ___ ten minutes.",
          "a": [
            "in"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I'll see you ___ Monday.",
      "o": [
        "at",
        "on",
        "in"
      ],
      "a": 1,
      "why": "요일은 on이에요."
    },
    {
      "t": "mc",
      "q": "It's very cold ___ winter.",
      "o": [
        "at",
        "on",
        "in"
      ],
      "a": 2,
      "why": "계절은 in이에요."
    },
    {
      "t": "mc",
      "q": "I'll finish ___ an hour.",
      "o": [
        "at",
        "in",
        "after"
      ],
      "a": 1,
      "why": "지금부터 ~ 후는 in이에요."
    },
    {
      "t": "order",
      "ko": "회의는 10시 30분이야.",
      "w": [
        "The",
        "meeting",
        "is",
        "at",
        "10:30."
      ]
    },
    {
      "t": "order",
      "ko": "금요일 저녁에 만나자.",
      "w": [
        "Let's",
        "meet",
        "on",
        "Friday",
        "evening."
      ]
    },
    {
      "t": "order",
      "ko": "5분 뒤에 다시 전화할게.",
      "w": [
        "I'll",
        "call",
        "you",
        "back",
        "in",
        "five",
        "minutes."
      ]
    },
    {
      "t": "spot",
      "s": "I was born on 1992.",
      "bad": [
        3
      ],
      "fix": "I was born in 1992.",
      "why": "연도는 in이에요."
    },
    {
      "t": "spot",
      "s": "Let's meet on next Friday.",
      "bad": [
        2
      ],
      "fix": "Let's meet next Friday.",
      "why": "next 앞에는 전치사를 쓰지 않아요."
    },
    {
      "t": "write",
      "ko": "밤에 잠이 안 와.",
      "a": [
        "I can't sleep at night / I cannot sleep at night"
      ]
    },
    {
      "t": "write",
      "ko": "월요일마다 헬스장에 가.",
      "a": [
        "I go to the gym on Mondays / I go to the gym every Monday"
      ]
    },
    {
      "t": "write",
      "ko": "내 생일은 3월 12일이야.",
      "a": [
        "My birthday is on March 12 / My birthday is on 12 March / My birthday is March 12 / My birthday is on March 12th / My birthday is on the 12th of March"
      ]
    }
  ]
};
