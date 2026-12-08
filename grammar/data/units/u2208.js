window.UNITS = window.UNITS || {};
window.UNITS[2208] = {
  "num": 2208,
  "hook": "관계절·분사구문 총정리: 제한/비제한(쉼표 + which), whose/where, 전치사 + whom/which, 관계절 축약(-ing / p.p.), 분사구문",
  "timeline": {
    "title": "명사에 정보 붙이기",
    "rows": [
      {
        "label": "관계절",
        "boxes": [
          "The man",
          "who lives next door"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "축약",
        "boxes": [
          "People",
          "living nearby"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "분사구문",
        "boxes": [
          "Walking home,",
          "I saw Jun."
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "형태",
      "규칙",
      "예"
    ],
    "rows": [
      [
        "who / that / which",
        "제한: 쉼표 없이",
        "The car that I rented was old."
      ],
      [
        ", who / , which",
        "비제한: 쉼표 + (that ✗)",
        "My dad, who is 70, still runs."
      ],
      [
        "whose / where / when",
        "소유 / 장소 / 시간",
        "the house where I grew up"
      ],
      [
        "전치사 + whom / which",
        "격식",
        "the job for which you applied"
      ],
      [
        "명사 + -ing / p.p.",
        "관계절 축약",
        "the girl playing the violin"
      ],
      [
        "-ing / Having p.p. / p.p., 주절",
        "분사구문 (주어 같아야)",
        "Having finished, she left."
      ]
    ],
    "note": ", which = 앞 문장 전체도 받음",
    "modes": {
      "긍정": [
        "He showed up late, **which** annoyed everyone.",
        "The bridge, **built** in 1937, is famous."
      ],
      "부정": [
        "**Not knowing** what to say, I stayed quiet.",
        "I have three cousins, **none of whom** live here."
      ],
      "의문": [
        "Is this the café **where** you work?",
        "Who's the guy **standing** by the door?"
      ]
    }
  },
  "points": [
    {
      "h": "쉼표 + which / who",
      "body": "비제한 관계절엔 that을 쓸 수 없어요. 앞 문장 전체를 받을 때도 which예요.",
      "ex": [
        [
          "My sister, **who** lives in Denver, is a nurse.",
          "덴버에 사는 언니는 간호사야."
        ],
        [
          "She passed, **which** surprised everyone.",
          "그녀가 합격했고, 다들 놀랐어."
        ]
      ],
      "vs": [
        [
          "My mom, that lives in Ohio, called.",
          "My mom, who lives in Ohio, called."
        ]
      ]
    },
    {
      "h": "분사구문 주어 일치",
      "body": "분사구문의 숨은 주어는 주절 주어와 같아야 해요.",
      "ex": [
        [
          "**Walking** to work, **I** saw an accident.",
          "출근길에 사고를 봤어."
        ],
        [
          "**Located** downtown, **the hotel** is convenient.",
          "시내에 있어서 호텔이 편리해."
        ]
      ],
      "vs": [
        [
          "Being late, the teacher yelled at me.",
          "Because I was late, the teacher yelled at me."
        ]
      ]
    }
  ],
  "traps": [
    "where 뒤엔 완전한 문장, 목적어가 빠지면 which/that",
    "with + 명사 + 분사: with his eyes closed"
  ],
  "next": [
    2053,
    2059
  ],
  "exercises": [
    {
      "id": "AR8.1",
      "instr": "who / which / that / whose / where / - 중 알맞게 넣으세요. (생략 가능하면 -)",
      "items": [
        {
          "n": 1,
          "q": "The movie ___ we saw was boring.",
          "a": [
            "- / that / which"
          ]
        },
        {
          "n": 2,
          "q": "My boss, ___ is from Texas, is very funny.",
          "a": [
            "who"
          ]
        },
        {
          "n": 3,
          "q": "I know a guy ___ brother is a pilot.",
          "a": [
            "whose"
          ]
        },
        {
          "n": 4,
          "q": "This is the hotel ___ we stayed last year.",
          "a": [
            "where"
          ]
        },
        {
          "n": 5,
          "q": "He forgot my birthday, ___ really hurt.",
          "a": [
            "which"
          ]
        },
        {
          "n": 6,
          "q": "The woman ___ called you left a message.",
          "a": [
            "who / that"
          ]
        },
        {
          "n": 7,
          "q": "That's the town ___ I visited last summer.",
          "a": [
            "- / that / which"
          ]
        },
        {
          "n": 8,
          "q": "I applied to ten schools, two of ___ accepted me.",
          "a": [
            "which"
          ]
        }
      ]
    },
    {
      "id": "AR8.2",
      "instr": "관계절을 줄이거나 분사구문으로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "The man who is standing by the door → The man ___ by the door",
          "a": [
            "standing"
          ]
        },
        {
          "n": 2,
          "q": "Cars that are made in Japan → Cars ___ in Japan",
          "a": [
            "made"
          ]
        },
        {
          "n": 3,
          "q": "Because I didn't have a car, I took the bus. → ___ a car, I took the bus.",
          "a": [
            "Not having"
          ]
        },
        {
          "n": 4,
          "q": "After she had finished her work, she went home. → ___ her work, she went home.",
          "a": [
            "Having finished"
          ]
        },
        {
          "n": 5,
          "q": "She was the first person who arrived. → She was the first ___ .",
          "a": [
            "to arrive"
          ]
        },
        {
          "n": 6,
          "q": "He listened, and his eyes were closed. → He listened with his eyes ___ .",
          "a": [
            "closed"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "She quit her job, ___ shocked everyone.",
      "o": [
        "that",
        "which",
        "what"
      ],
      "a": 1,
      "why": "쉼표 + which예요."
    },
    {
      "t": "mc",
      "q": "The photos ___ at the wedding are amazing.",
      "o": [
        "taking",
        "taken",
        "took"
      ],
      "a": 1,
      "why": "수동 축약은 p.p.예요."
    },
    {
      "t": "mc",
      "q": "The man with ___ she works is French.",
      "o": [
        "who",
        "whom",
        "that"
      ],
      "a": 1,
      "why": "전치사 뒤엔 whom이에요."
    },
    {
      "t": "order",
      "ko": "그가 늦게 와서 다들 짜증 났어.",
      "w": [
        "He",
        "showed",
        "up",
        "late,",
        "which",
        "annoyed",
        "everyone."
      ]
    },
    {
      "t": "order",
      "ko": "뭐라고 해야 할지 몰라서 가만히 있었어.",
      "w": [
        "Not",
        "knowing",
        "what",
        "to",
        "say,",
        "I",
        "stayed",
        "quiet."
      ]
    },
    {
      "t": "spot",
      "s": "My dad, that is 65, still works.",
      "bad": [
        2
      ],
      "fix": "My dad, who is 65, still works.",
      "why": "비제한 관계절엔 that ✗예요."
    },
    {
      "t": "spot",
      "s": "I met a man who's wife is a singer.",
      "bad": [
        4
      ],
      "fix": "I met a man whose wife is a singer.",
      "why": "소유는 whose예요."
    },
    {
      "t": "write",
      "ko": "여기가 내가 자란 집이야.",
      "a": [
        "This is the house where I grew up / This is the house I grew up in / This is the house that I grew up in"
      ]
    },
    {
      "t": "write",
      "ko": "창가에 서 있는 남자 누구야?",
      "a": [
        "Who's the man standing by the window / Who is the man standing by the window / Who's the guy standing by the window / Who's the man standing at the window"
      ]
    },
    {
      "t": "write",
      "ko": "일을 끝내고 그녀는 집에 갔어. (Having)",
      "a": [
        "Having finished her work, she went home / Having finished work, she went home"
      ]
    }
  ]
};
