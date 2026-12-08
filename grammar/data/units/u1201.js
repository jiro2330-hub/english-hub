window.UNITS = window.UNITS || {};
window.UNITS[1201] = {
  "num": 1201,
  "hook": "현재 총정리: be동사(am/is/are), 현재형(늘 그런 일), 현재진행(지금 하는 일)을 섞어서 골라요",
  "timeline": {
    "title": "현재 세 가지",
    "rows": [
      {
        "label": "be",
        "boxes": [
          "I",
          "am",
          "tired."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "현재형",
        "boxes": [
          "I",
          "work",
          "every day."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "진행형",
        "boxes": [
          "I'm",
          "working",
          "now."
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "형태",
      "언제",
      "예"
    ],
    "rows": [
      [
        "am / is / are",
        "상태·장소·직업",
        "She's a nurse. We're at home."
      ],
      [
        "현재형 (-s)",
        "습관·사실",
        "He works at a bank."
      ],
      [
        "am / is / are + -ing",
        "지금·요즘",
        "It's raining now."
      ],
      [
        "don't / doesn't + 원형",
        "현재형 부정",
        "I don't eat meat."
      ]
    ],
    "note": "상태동사(know, want, like)는 진행형 ✗",
    "modes": {
      "긍정": [
        "I **usually drive**, but today I'**m taking** the bus.",
        "She'**s** a teacher. She **teaches** math."
      ],
      "부정": [
        "He **isn't** home. He **doesn't** work today.",
        "I'**m not watching** TV."
      ],
      "의문": [
        "**Are** you busy? / **Do** you work here?",
        "What **are** you **doing**?"
      ]
    }
  },
  "points": [
    {
      "h": "What do you do? / What are you doing?",
      "body": "What do you do?는 직업, What are you doing?은 지금 하는 일이에요.",
      "ex": [
        [
          "\"What **do** you **do**?\" \"I'**m** an engineer.\"",
          "\"무슨 일 해?\" \"엔지니어야.\""
        ],
        [
          "\"What **are** you **doing**?\" \"I'**m cooking**.\"",
          "\"뭐 해?\" \"요리 중이야.\""
        ]
      ],
      "vs": [
        [
          "What are you do?",
          "What do you do? / What are you doing?"
        ]
      ]
    },
    {
      "h": "be와 do를 섞지 않기",
      "body": "형용사·명사 앞엔 be, 일반동사 질문·부정엔 do예요. Are you like …? 같은 실수를 조심해요.",
      "ex": [
        [
          "**Are** you hungry?",
          "배고파?"
        ],
        [
          "**Do** you **like** pizza?",
          "피자 좋아해?"
        ]
      ],
      "vs": [
        [
          "Are you like coffee?",
          "Do you like coffee?"
        ]
      ]
    }
  ],
  "traps": [
    "3인칭 단수 현재형엔 -s: She works / He has",
    "진행형에 be 빠뜨리지 않기: I'm working (I working ✗)"
  ],
  "next": [
    1001,
    1008
  ],
  "exercises": [
    {
      "id": "BR1.1",
      "instr": "괄호의 동사를 알맞은 현재 시제로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "q": "My brother ___ (be) a firefighter.",
          "a": [
            "is / 's"
          ]
        },
        {
          "n": 2,
          "q": "Look! The kids ___ (play) in the snow.",
          "a": [
            "are playing / 're playing"
          ]
        },
        {
          "n": 3,
          "q": "She ___ (not / like) spicy food.",
          "a": [
            "doesn't like / does not like"
          ]
        },
        {
          "n": 4,
          "q": "___ you ___ (know) where the station is?",
          "a": [
            "Do",
            "know"
          ]
        },
        {
          "n": 5,
          "q": "I ___ (work) from home this week.",
          "a": [
            "'m working / am working"
          ]
        },
        {
          "n": 6,
          "q": "Water ___ (boil) at 212°F.",
          "a": [
            "boils"
          ]
        },
        {
          "n": 7,
          "q": "We ___ (not / be) ready yet.",
          "a": [
            "aren't / are not / 're not"
          ]
        },
        {
          "n": 8,
          "q": "What ___ Jun ___ (do) right now?",
          "a": [
            "is",
            "doing"
          ]
        }
      ]
    },
    {
      "id": "BR1.2",
      "instr": "am / is / are / do / does 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "___ your parents live in Texas?",
          "a": [
            "Do"
          ]
        },
        {
          "n": 2,
          "q": "Where ___ you going?",
          "a": [
            "are"
          ]
        },
        {
          "n": 3,
          "q": "___ she a student?",
          "a": [
            "Is"
          ]
        },
        {
          "n": 4,
          "q": "What time ___ the store close?",
          "a": [
            "does"
          ]
        },
        {
          "n": 5,
          "q": "I ___ not hungry, thanks.",
          "a": [
            "am / 'm"
          ]
        },
        {
          "n": 6,
          "q": "___ it raining outside?",
          "a": [
            "Is"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "Shh! The baby ___ .",
      "o": [
        "sleeps",
        "is sleeping",
        "sleep"
      ],
      "a": 1,
      "why": "지금 하는 일은 진행형이에요."
    },
    {
      "t": "mc",
      "q": "My dad ___ coffee every morning.",
      "o": [
        "drinks",
        "is drinking",
        "drink"
      ],
      "a": 0,
      "why": "습관은 현재형, 3인칭 -s예요."
    },
    {
      "t": "mc",
      "q": "___ you like jazz?",
      "o": [
        "Are",
        "Do",
        "Is"
      ],
      "a": 1,
      "why": "일반동사 질문은 Do예요."
    },
    {
      "t": "order",
      "ko": "보통은 걸어가는데 오늘은 버스 타.",
      "w": [
        "I",
        "usually",
        "walk,",
        "but",
        "today",
        "I'm",
        "taking",
        "the",
        "bus."
      ]
    },
    {
      "t": "order",
      "ko": "그녀는 지금 뭐 하고 있어?",
      "w": [
        "What",
        "is",
        "she",
        "doing",
        "right",
        "now?"
      ]
    },
    {
      "t": "spot",
      "s": "She don't work on weekends.",
      "bad": [
        1
      ],
      "fix": "She doesn't work on weekends.",
      "why": "3인칭 단수 부정은 doesn't예요."
    },
    {
      "t": "spot",
      "s": "I'm knowing his sister.",
      "bad": [
        0,
        1
      ],
      "fix": "I know his sister.",
      "why": "know는 진행형으로 쓰지 않아요."
    },
    {
      "t": "write",
      "ko": "무슨 일 하세요?",
      "a": [
        "What do you do / What do you do for a living"
      ]
    },
    {
      "t": "write",
      "ko": "지금 비 와?",
      "a": [
        "Is it raining now / Is it raining right now / Is it raining"
      ]
    },
    {
      "t": "write",
      "ko": "우리 아빠는 은행에서 일해.",
      "a": [
        "My dad works at a bank / My dad works in a bank / My father works at a bank / My father works in a bank"
      ]
    }
  ]
};
