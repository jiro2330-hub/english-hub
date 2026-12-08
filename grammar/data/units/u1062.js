window.UNITS = window.UNITS || {};
window.UNITS[1062] = {
  "num": 1062,
  "hook": "명사 없이 혼자 '~의 것': mine, yours, his, hers, ours, theirs. 주인을 물을 땐 Whose",
  "timeline": {
    "title": "명사 앞 vs 혼자",
    "rows": [
      {
        "label": "명사 앞",
        "boxes": [
          "It's",
          "my",
          "bag."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "혼자",
        "boxes": [
          "It's",
          "mine."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "질문",
        "boxes": [
          "Whose",
          "bag",
          "is this?"
        ],
        "hi": [
          0
        ]
      }
    ]
  },
  "form": {
    "head": [
      "명사 앞",
      "혼자",
      "예"
    ],
    "rows": [
      [
        "my / your",
        "mine / yours",
        "This seat is mine."
      ],
      [
        "his / her",
        "his / hers",
        "Is this hers?"
      ],
      [
        "our / their",
        "ours / theirs",
        "Their car is bigger than ours."
      ],
      [
        "a friend of …",
        "a friend of mine",
        "Jake is a friend of mine."
      ],
      [
        "Whose + 명사?",
        "누구의 ~?",
        "Whose phone is ringing?"
      ]
    ],
    "note": "it에는 혼자 쓰는 형태가 없어요. hers / yours / ours에 아포스트로피 ✗ (her's ✗)",
    "modes": {
      "긍정": [
        "That's **mine**!",
        "The blue car is **ours**.",
        "A friend **of mine** lives there."
      ],
      "부정": [
        "It isn't **mine**.",
        "Those aren't **theirs**.",
        "This umbrella isn't **yours**."
      ],
      "의문": [
        "**Whose** is this?",
        "Is this **yours**?",
        "**Whose** keys are these?"
      ]
    }
  },
  "points": [
    {
      "h": "분실물",
      "body": "누구 물건인지 확인할 때 써요.",
      "ex": [
        [
          "\"**Whose** jacket is this?\" \"I think it's **Jake's**.\"",
          "\"이거 누구 재킷이야?\" \"제이크 거 같아.\""
        ],
        [
          "\"Is this **yours**?\" \"No, **mine** is black.\"",
          "\"이거 네 거야?\" \"아니, 내 건 검은색이야.\""
        ],
        [
          "Emily is a coworker **of mine**.",
          "에밀리는 내 직장 동료야."
        ]
      ],
      "vs": [
        [
          "Is this your?",
          "Is this yours?"
        ]
      ]
    },
    {
      "h": "mine / yours = 명사 없이",
      "body": "mine, yours, his, hers, ours, theirs는 뒤에 명사 없이 혼자 써요.",
      "ex": [
        [
          "This phone is **mine**.",
          "이 폰은 내 거야."
        ],
        [
          "Is this bag **yours**?",
          "이 가방 네 거야?"
        ]
      ],
      "vs": [
        [
          "This is mine bag.",
          "This is my bag. / This bag is mine."
        ]
      ]
    },
    {
      "h": "Whose …?",
      "body": "'누구의'는 whose예요. Whose + 명사 + is this? / Whose is this?",
      "ex": [
        [
          "**Whose** jacket is this?",
          "이거 누구 재킷이야?"
        ],
        [
          "\"**Whose** are these?\" \"They're Jun's.\"",
          "\"이거 누구 거야?\" \"준 거야.\""
        ]
      ],
      "vs": [
        [
          "Who's car is this?",
          "Whose car is this?"
        ]
      ]
    }
  ],
  "traps": [
    "Whose ≠ Who's (who is)",
    "Unit 63, 65"
  ],
  "next": [
    1063,
    1061,
    1065
  ],
  "exercises": [
    {
      "id": "B62.1",
      "instr": "mine / yours / his / hers / ours / theirs로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "It's my book. → It's ___ .",
          "a": [
            "mine"
          ]
        },
        {
          "n": 2,
          "q": "Are these your keys? → Are these ___ ?",
          "a": [
            "yours"
          ]
        },
        {
          "n": 3,
          "q": "That's her coffee. → That's ___ .",
          "a": [
            "hers"
          ]
        },
        {
          "n": 4,
          "q": "The red house is our house. → The red house is ___ .",
          "a": [
            "ours"
          ]
        },
        {
          "n": 5,
          "q": "It isn't their dog. → It isn't ___ .",
          "a": [
            "theirs"
          ]
        },
        {
          "n": 6,
          "q": "\"___ phone is this?\" \"It's Jun's.\"",
          "a": [
            "Whose"
          ]
        }
      ]
    },
    {
      "id": "B62.2",
      "instr": "my/mine, your/yours, her/hers 등 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "\"Is this your coffee?\" \"No, ___ is the latte.\"",
          "a": [
            "mine"
          ]
        },
        {
          "n": 2,
          "q": "___ keys are these? (누구)",
          "a": [
            "Whose"
          ]
        },
        {
          "n": 3,
          "q": "That's not my car. It's ___ . (her)",
          "a": [
            "hers"
          ]
        },
        {
          "n": 4,
          "q": "We love ___ new house.",
          "a": [
            "our"
          ]
        },
        {
          "n": 5,
          "q": "Our kids are older than ___ . (them)",
          "a": [
            "theirs"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "This bag is ___ .",
      "o": [
        "my",
        "mine",
        "me"
      ],
      "a": 1,
      "why": "혼자 쓰면 mine이에요."
    },
    {
      "t": "mc",
      "q": "\"___ car is that?\" \"It's my dad's.\"",
      "o": [
        "Who's",
        "Whose",
        "Who"
      ],
      "a": 1,
      "why": "누구의 = Whose예요."
    },
    {
      "t": "mc",
      "q": "Jake is a friend of ___ .",
      "o": [
        "my",
        "me",
        "mine"
      ],
      "a": 2,
      "why": "a friend of mine예요."
    },
    {
      "t": "order",
      "ko": "이거 누구 거야?",
      "w": [
        "Whose",
        "is",
        "this?"
      ]
    },
    {
      "t": "order",
      "ko": "내 건 검은색이야.",
      "w": [
        "Mine",
        "is",
        "black."
      ]
    },
    {
      "t": "spot",
      "s": "Is this umbrella your?",
      "bad": [
        3
      ],
      "fix": "Is this umbrella yours?",
      "why": "혼자 쓰면 yours예요."
    },
    {
      "t": "spot",
      "s": "Is this umbrella yours or my?",
      "bad": [
        5
      ],
      "fix": "Is this umbrella yours or mine?",
      "why": "명사 없이 쓸 땐 mine이에요."
    },
    {
      "t": "write",
      "ko": "그건 내 거 아니야.",
      "a": [
        "It isn't mine / It's not mine / That isn't mine / That's not mine / It is not mine"
      ]
    },
    {
      "t": "write",
      "ko": "그들의 차가 우리 것보다 커.",
      "a": [
        "Their car is bigger than ours"
      ]
    }
  ]
};
