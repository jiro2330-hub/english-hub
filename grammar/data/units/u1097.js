window.UNITS = window.UNITS || {};
window.UNITS[1097] = {
  "num": 1097,
  "hook": "주다: give + 사람 + 물건, 또는 give + 물건 + to + 사람. 물건이 it / them이면 to 순서만",
  "timeline": {
    "title": "두 가지 순서",
    "rows": [
      {
        "label": "사람 먼저",
        "boxes": [
          "Give",
          "me",
          "that book."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "물건 먼저",
        "boxes": [
          "Give",
          "that book",
          "to me."
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "it / them",
        "boxes": [
          "Give",
          "it",
          "to me."
        ],
        "hi": [
          1,
          2
        ]
      }
    ]
  },
  "form": {
    "head": [
      "모양",
      "예"
    ],
    "rows": [
      [
        "동사 + 사람 + 물건",
        "I gave Mina a present."
      ],
      [
        "동사 + 물건 + to + 사람",
        "I gave a present to Mina."
      ],
      [
        "it / them일 때",
        "I gave it to Mina. (I gave Mina it △)"
      ],
      [
        "같은 동사들",
        "give, send, show, lend, sell, pass, bring, tell, teach, buy (for)"
      ],
      [
        "buy / make / get",
        "+ for + 사람: I bought a gift for my mom."
      ]
    ],
    "note": "Give it me (✗) → Give it to me",
    "modes": {
      "긍정": [
        "**Send me** the file.",
        "I **lent it to** Jake.",
        "She **showed us** her photos."
      ],
      "부정": [
        "Don't **give him** any candy.",
        "I didn't **send it to** you.",
        "He never **tells me** anything."
      ],
      "의문": [
        "Can you **pass me** the salt?",
        "Did you **give it to** her?",
        "Could you **show me** the way?"
      ]
    }
  },
  "points": [
    {
      "h": "선물과 부탁",
      "body": "회화에선 사람을 먼저 두는 게 자연스러워요.",
      "ex": [
        [
          "Can you **send me** the photos from the party?",
          "파티 사진 좀 보내 줄래?"
        ],
        [
          "\"Where's my charger?\" \"I **gave it to** Jun.\"",
          "\"내 충전기 어딨어?\" \"준한테 줬어.\""
        ],
        [
          "I **bought** this **for** you.",
          "이거 너 주려고 샀어."
        ]
      ],
      "vs": [
        [
          "Give it me.",
          "Give it to me."
        ]
      ]
    },
    {
      "h": "give + 사람 + 물건 / give + 물건 + to + 사람",
      "body": "두 가지 순서가 모두 가능해요. 사람이 뒤로 가면 to를 붙여요.",
      "ex": [
        [
          "I **gave Jun** a book.",
          "준한테 책을 줬어."
        ],
        [
          "I **gave a book to** Jun.",
          "책을 준한테 줬어."
        ]
      ],
      "vs": [
        [
          "I gave to Jun a book.",
          "I gave Jun a book. / I gave a book to Jun."
        ]
      ]
    },
    {
      "h": "it / them이면 to를 써요",
      "body": "물건이 it / them이면 give it to me 순서만 자연스러워요.",
      "ex": [
        [
          "Can you **give it to** me?",
          "그거 나한테 줄래?"
        ],
        [
          "I **sent them to** my mom.",
          "그거 엄마한테 보냈어."
        ]
      ],
      "vs": [
        [
          "Give me it.",
          "Give it to me."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 60: me, him, them",
    "Unit 54"
  ],
  "next": [
    1060,
    1098
  ],
  "exercises": [
    {
      "id": "B97.1",
      "instr": "괄호의 말을 알맞은 순서로 쓰세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Can you pass ___ ? (the salt / me)",
          "a": [
            "me the salt / the salt to me"
          ]
        },
        {
          "n": 2,
          "q": "I lent ___ . (my bike / Jake)",
          "a": [
            "Jake my bike / my bike to Jake"
          ]
        },
        {
          "n": 3,
          "q": "\"Where are my keys?\" \"I gave ___ .\" (them / to you)",
          "a": [
            "them to you"
          ]
        },
        {
          "n": 4,
          "q": "Mina showed ___ . (her new apartment / us)",
          "a": [
            "us her new apartment / her new apartment to us"
          ]
        },
        {
          "n": 5,
          "q": "I bought these flowers ___ . (you)",
          "a": [
            "for you"
          ]
        }
      ]
    },
    {
      "id": "B97.2",
      "instr": "괄호의 말을 알맞은 순서로 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "Can you ___ ? (me / the salt / pass)",
          "a": [
            "pass me the salt / pass the salt to me"
          ]
        },
        {
          "n": 2,
          "q": "I'll ___ . (to you / it / send)",
          "a": [
            "send it to you"
          ]
        },
        {
          "n": 3,
          "q": "She ___ . (her mom / flowers / bought)",
          "a": [
            "bought her mom flowers / bought flowers for her mom"
          ]
        },
        {
          "n": 4,
          "q": "Please ___ . (them / give / to Jun)",
          "a": [
            "give them to Jun"
          ]
        },
        {
          "n": 5,
          "q": "Can you ___ ? (me / your number / tell)",
          "a": [
            "tell me your number"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "Give ___ , please.",
      "o": [
        "it me",
        "me it",
        "it to me"
      ],
      "a": 2,
      "why": "it은 to 순서예요."
    },
    {
      "t": "mc",
      "q": "I sent ___ an email.",
      "o": [
        "to her",
        "her",
        "she"
      ],
      "a": 1,
      "why": "사람을 먼저 쓰면 to 없이 her예요."
    },
    {
      "t": "mc",
      "q": "I made a cake ___ my dad.",
      "o": [
        "to",
        "for",
        "with"
      ],
      "a": 1,
      "why": "make + 물건 + for + 사람이에요."
    },
    {
      "t": "order",
      "ko": "사진 좀 보내 줄래?",
      "w": [
        "Can",
        "you",
        "send",
        "me",
        "the",
        "photos?"
      ]
    },
    {
      "t": "order",
      "ko": "준한테 줬어.",
      "w": [
        "I",
        "gave",
        "it",
        "to",
        "Jun."
      ]
    },
    {
      "t": "spot",
      "s": "Can you give it me?",
      "bad": [
        4
      ],
      "fix": "Can you give it to me?",
      "why": "it 뒤에는 to + 사람이에요."
    },
    {
      "t": "spot",
      "s": "Please send to me the photos.",
      "bad": [
        2
      ],
      "fix": "Please send me the photos.",
      "why": "사람 + 물건 순서일 땐 to를 쓰지 않아요."
    },
    {
      "t": "write",
      "ko": "이거 너 주려고 샀어.",
      "a": [
        "I bought this for you / I got this for you"
      ]
    },
    {
      "t": "write",
      "ko": "길 좀 알려 주실래요?",
      "a": [
        "Could you show me the way / Can you show me the way / Could you tell me the way / Can you tell me the way"
      ]
    }
  ]
};
