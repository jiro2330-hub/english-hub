window.UNITS = window.UNITS || {};
window.UNITS[1060] = {
  "num": 1060,
  "hook": "주어 자리는 I / he / they, 동사·전치사 뒤는 me / him / them",
  "timeline": {
    "title": "주격 → 목적격",
    "rows": [
      {
        "label": "주어",
        "boxes": [
          "I",
          "he",
          "she",
          "we",
          "they"
        ],
        "hi": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "label": "목적어",
        "boxes": [
          "me",
          "him",
          "her",
          "us",
          "them"
        ],
        "hi": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "label": "그대로",
        "boxes": [
          "you",
          "it"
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
      "주어",
      "목적어",
      "예"
    ],
    "rows": [
      [
        "I",
        "me",
        "Call me. / Come with me."
      ],
      [
        "he / she",
        "him / her",
        "I like him. Ask her."
      ],
      [
        "we",
        "us",
        "Wait for us!"
      ],
      [
        "they",
        "them",
        "I don't know them."
      ],
      [
        "you / it",
        "you / it",
        "I'll tell you. Put it here."
      ]
    ],
    "note": "they / them은 사람·사물 모두. 성별을 모를 때 한 사람도 they로 받아요",
    "modes": {
      "긍정": [
        "I know **her**.",
        "Give **them** to **me**.",
        "Jun is waiting for **us**."
      ],
      "부정": [
        "I don't like **it**.",
        "Don't call **him** now.",
        "She didn't see **me**."
      ],
      "의문": [
        "Can you help **us**?",
        "Did you invite **them**?",
        "Who is with **her**?"
      ]
    }
  },
  "points": [
    {
      "h": "같이 가자",
      "body": "with, for, to 같은 전치사 뒤도 목적격이에요.",
      "ex": [
        [
          "Do you want to come with **us**?",
          "우리랑 같이 갈래?"
        ],
        [
          "These flowers are for **you**.",
          "이 꽃 너 주려고."
        ],
        [
          "Somebody called, but I don't know who **they** were.",
          "누가 전화했는데 누군지 몰라."
        ]
      ],
      "vs": [
        [
          "Between you and I …",
          "Between you and me …"
        ]
      ]
    },
    {
      "h": "주어 자리 vs 목적어 자리",
      "body": "동사 앞(주어)은 I / he / she / we / they, 동사·전치사 뒤(목적어)는 me / him / her / us / them이에요.",
      "ex": [
        [
          "**She** called **me**.",
          "그녀가 나한테 전화했어."
        ],
        [
          "Can you help **us**?",
          "우리 좀 도와줄래?"
        ]
      ],
      "vs": [
        [
          "Him is my brother.",
          "He is my brother."
        ]
      ]
    },
    {
      "h": "it vs them",
      "body": "하나는 it, 여러 개는 them이에요.",
      "ex": [
        [
          "I lost my key. I can't find **it**.",
          "열쇠를 잃어버렸어. 못 찾겠어."
        ],
        [
          "Where are my glasses? I can't find **them**.",
          "내 안경 어디 있지? 못 찾겠어."
        ]
      ],
      "vs": [
        [
          "I like these shoes. I'll buy it.",
          "I like these shoes. I'll buy them."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 61: my / his",
    "Unit 63: I, me, my, mine"
  ],
  "next": [
    1061,
    1063
  ],
  "exercises": [
    {
      "id": "B60.1",
      "instr": "괄호의 말을 알맞은 대명사로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I don't know that man. Do you know ___ ?",
          "a": [
            "him"
          ]
        },
        {
          "n": 2,
          "q": "Mina sent ___ a text, but I didn't read it. (I)",
          "a": [
            "me"
          ]
        },
        {
          "n": 3,
          "q": "Where are my glasses? I can't find ___ .",
          "a": [
            "them"
          ]
        },
        {
          "n": 4,
          "q": "We're going to the park. Do you want to come with ___ ?",
          "a": [
            "us"
          ]
        },
        {
          "n": 5,
          "q": "Emily is really nice. I like ___ a lot.",
          "a": [
            "her"
          ]
        },
        {
          "n": 6,
          "q": "This soup is great. Did you make ___ ?",
          "a": [
            "it"
          ]
        }
      ]
    },
    {
      "id": "B60.2",
      "instr": "알맞은 대명사를 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "Jun is nice. I like ___ a lot.",
          "a": [
            "him"
          ]
        },
        {
          "n": 2,
          "q": "Mina and I are going out. Do you want to come with ___ ?",
          "a": [
            "us"
          ]
        },
        {
          "n": 3,
          "q": "These cookies are great. Did you make ___ ?",
          "a": [
            "them"
          ]
        },
        {
          "n": 4,
          "q": "___ is my sister. Her name is Amy.",
          "a": [
            "She"
          ]
        },
        {
          "n": 5,
          "q": "I called Jake, but ___ didn't answer.",
          "a": [
            "he"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "Can you help ___ ?",
      "o": [
        "I",
        "me",
        "my"
      ],
      "a": 1,
      "why": "동사 뒤는 me예요."
    },
    {
      "t": "mc",
      "q": "I saw Jake and Emily, but ___ didn't see me.",
      "o": [
        "them",
        "they",
        "their"
      ],
      "a": 1,
      "why": "주어 자리는 they예요."
    },
    {
      "t": "mc",
      "q": "These are for ___ .",
      "o": [
        "she",
        "her",
        "hers"
      ],
      "a": 1,
      "why": "전치사 뒤는 her예요."
    },
    {
      "t": "order",
      "ko": "우리랑 같이 갈래?",
      "w": [
        "Do",
        "you",
        "want",
        "to",
        "come",
        "with",
        "us?"
      ]
    },
    {
      "t": "order",
      "ko": "나한테 전화해.",
      "w": [
        "Call",
        "me."
      ]
    },
    {
      "t": "spot",
      "s": "Jun is waiting for we.",
      "bad": [
        4
      ],
      "fix": "Jun is waiting for us.",
      "why": "전치사 뒤는 us예요."
    },
    {
      "t": "spot",
      "s": "Can you give the book to she?",
      "bad": [
        6
      ],
      "fix": "Can you give the book to her?",
      "why": "전치사 뒤에는 목적격(her)이에요."
    },
    {
      "t": "write",
      "ko": "나는 그들을 몰라.",
      "a": [
        "I don't know them / I do not know them"
      ]
    },
    {
      "t": "write",
      "ko": "그녀에게 물어봐.",
      "a": [
        "Ask her"
      ]
    }
  ]
};
