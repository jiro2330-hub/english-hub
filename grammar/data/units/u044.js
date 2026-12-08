window.UNITS = window.UNITS || {};
window.UNITS[44] = {
  "num": 44,
  "hook": "받는 사람을 주어로, 태어난 건 born, 일상 대화의 수동은 get",
  "timeline": {
    "title": "목적어가 둘일 때 수동태",
    "rows": [
      {
        "label": "능동",
        "boxes": [
          "They",
          "gave",
          "me",
          "a voucher"
        ]
      },
      {
        "label": "수동 1",
        "boxes": [
          "I",
          "was given",
          "a voucher"
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "수동 2",
        "boxes": [
          "A voucher",
          "was given",
          "to me"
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
      "모양",
      "뜻",
      "예"
    ],
    "rows": [
      [
        "사람 + be given / told / offered / sent",
        "사람을 주어로",
        "I was offered the job."
      ],
      [
        "be born",
        "태어나다 (항상 수동)",
        "I was born in Gwangju."
      ],
      [
        "get + p.p.",
        "(갑자기, 우연히) ~되다 · 구어",
        "My phone got stolen."
      ]
    ],
    "note": "get 수동은 사건·변화에 써요. 상태에는 be: The door is locked (✗ gets locked).",
    "modes": {
      "긍정": [
        "I **was given** a second chance.",
        "Mina **was born** in 1995.",
        "He **got fired** last week."
      ],
      "부정": [
        "We **weren't told** about the change.",
        "I **wasn't born** in Seoul.",
        "Luckily, nobody **got hurt**."
      ],
      "의문": [
        "**Were** you **offered** the job?",
        "Where **were** you **born**?",
        "How did your phone **get broken**?"
      ]
    }
  },
  "points": [
    {
      "h": "사람을 주어로",
      "body": "give, tell, offer, send, show, teach처럼 목적어가 둘인 동사는 '받는 사람'을 주어로 하는 게 자연스러워요.",
      "ex": [
        [
          "I **was offered** a job in Singapore.",
          "싱가포르에서 일자리를 제안받았어."
        ],
        [
          "We **were told** to wait outside.",
          "밖에서 기다리라는 말을 들었어."
        ],
        [
          "Mina **was given** flowers on her birthday.",
          "미나는 생일에 꽃을 받았어."
        ]
      ]
    },
    {
      "h": "be born",
      "body": "'태어나다'는 항상 수동형이에요.",
      "ex": [
        [
          "I **was born** in Gwangju in 1990.",
          "나는 1990년에 광주에서 태어났어."
        ],
        [
          "Where **were** you **born**?",
          "어디서 태어났어?"
        ]
      ],
      "vs": [
        [
          "I born in 1990.",
          "I was born in 1990."
        ]
      ]
    },
    {
      "h": "get + p.p.: 일어난 사건",
      "body": "말할 때 '~되어 버렸다'는 사건에는 be 대신 get을 많이 써요.",
      "ex": [
        [
          "My phone **got stolen** at the festival.",
          "축제에서 폰을 도둑맞았어."
        ],
        [
          "Be careful or you'll **get hurt**.",
          "조심해. 안 그러면 다쳐."
        ],
        [
          "They **got married** last spring.",
          "걔네 작년 봄에 결혼했어."
        ]
      ]
    }
  ],
  "traps": [
    "get married / get lost / get dressed / get changed는 덩어리로 기억하세요.",
    "자기가 태어난 일을 말할 땐 과거형 was/were born이에요: I was born in 1990 (✗ I am born)."
  ],
  "next": [
    42,
    46
  ],
  "exercises": [
    {
      "id": "44.1",
      "instr": "사람을 주어로 수동태 문장을 만드세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "They gave me a free coffee. → I ___ a free coffee.",
          "a": [
            "was given"
          ]
        },
        {
          "n": 2,
          "q": "They offered Mina a promotion. → Mina ___ a promotion.",
          "a": [
            "was offered"
          ]
        },
        {
          "n": 3,
          "q": "Someone told us to arrive early. → We ___ to arrive early.",
          "a": [
            "were told"
          ]
        },
        {
          "n": 4,
          "q": "They sent me the wrong size. → I ___ the wrong size.",
          "a": [
            "was sent"
          ]
        },
        {
          "n": 5,
          "q": "They didn't show us the room. → We ___ the room.",
          "a": [
            "weren't shown / were not shown"
          ]
        },
        {
          "n": 6,
          "q": "Did they pay you for the work? → ___ for the work?",
          "a": [
            "Were you paid"
          ]
        }
      ]
    },
    {
      "id": "44.2",
      "instr": "be born 또는 get + p.p.로 완성하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "My grandma ___ (born) in 1945.",
          "a": [
            "was born"
          ]
        },
        {
          "n": 2,
          "q": "Where ___ (you / born)?",
          "a": [
            "were you born"
          ]
        },
        {
          "n": 3,
          "q": "Nobody ___ (hurt) in the accident. (get 사용)",
          "a": [
            "got hurt"
          ]
        },
        {
          "n": 4,
          "q": "Jun and Mina ___ (marry) last year. (get 사용)",
          "a": [
            "got married"
          ]
        },
        {
          "n": 5,
          "q": "We ___ (lose) in the old town. (get 사용)",
          "a": [
            "got lost"
          ]
        },
        {
          "n": 6,
          "q": "My bike ___ (steal) last week. (get 사용)",
          "a": [
            "got stolen"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I ___ in Busan.",
      "o": [
        "born",
        "was born",
        "am born"
      ],
      "a": 1,
      "why": "'태어나다'는 was/were born이에요."
    },
    {
      "t": "mc",
      "q": "We ___ that the flight was delayed.",
      "o": [
        "told",
        "were told",
        "was telling"
      ],
      "a": 1,
      "why": "'들었다(전달받았다)'는 사람 주어 수동태예요."
    },
    {
      "t": "mc",
      "q": "He ___ fired because he was always late.",
      "o": [
        "got",
        "get",
        "was get"
      ],
      "a": 0,
      "why": "일어난 사건의 수동은 get + p.p.로 자주 말해요."
    },
    {
      "t": "order",
      "ko": "싱가포르에서 일자리를 제안받았어.",
      "w": [
        "I",
        "was",
        "offered",
        "a",
        "job",
        "in",
        "Singapore."
      ]
    },
    {
      "t": "order",
      "ko": "어디서 태어났어?",
      "w": [
        "Where",
        "were",
        "you",
        "born?"
      ]
    },
    {
      "t": "order",
      "ko": "다행히 아무도 안 다쳤어.",
      "w": [
        "Luckily,",
        "nobody",
        "got",
        "hurt."
      ]
    },
    {
      "t": "spot",
      "s": "I born in a small town.",
      "bad": [
        1
      ],
      "fix": "I was born in a small town.",
      "why": "born 앞에 be동사가 필요해요."
    },
    {
      "t": "spot",
      "s": "Mina was gave a gift.",
      "bad": [
        2
      ],
      "fix": "Mina was given a gift.",
      "why": "was 뒤에는 과거분사 given이에요."
    },
    {
      "t": "write",
      "ko": "나 1990년에 태어났어.",
      "a": [
        "I was born in 1990"
      ]
    },
    {
      "t": "write",
      "ko": "우리 길 잃었어.",
      "a": [
        "We got lost / We are lost / We're lost / We've got lost"
      ]
    },
    {
      "t": "write",
      "ko": "밖에서 기다리라는 말을 들었어.",
      "a": [
        "We were told to wait outside / I was told to wait outside"
      ]
    }
  ]
};
