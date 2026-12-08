window.UNITS = window.UNITS || {};
window.UNITS[86] = {
  "num": 86,
  "hook": "no는 명사 앞, none은 혼자. 영어는 부정을 한 번만 써요",
  "timeline": {
    "title": "no / none / nothing",
    "rows": [
      {
        "label": "명사 앞",
        "boxes": [
          "I have",
          "no",
          "time"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "혼자",
        "boxes": [
          "How much?",
          "None."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "같은 뜻",
        "boxes": [
          "I have nothing",
          "=",
          "I don't have anything"
        ],
        "hi": [
          0,
          2
        ]
      }
    ]
  },
  "form": {
    "head": [
      "모양",
      "쓰임",
      "예"
    ],
    "rows": [
      [
        "no + 명사",
        "명사 앞 (= not any)",
        "There's no milk."
      ],
      [
        "none",
        "명사 없이 혼자",
        "\"How many?\" \"None.\""
      ],
      [
        "none of + the / my / them",
        "~중 아무것도",
        "None of my friends came."
      ],
      [
        "nobody / nothing / nowhere",
        "주어·짧은 대답에 특히",
        "Nobody knows."
      ],
      [
        "not + anybody / anything",
        "동사 뒤 부정",
        "I didn't see anything."
      ]
    ],
    "note": "이중 부정 금지: I didn't see nothing (✗)",
    "modes": {
      "긍정": [
        "**Nobody** told me.",
        "**None of** us knew.",
        "\"What did you buy?\" \"**Nothing**.\""
      ],
      "부정": [
        "There's **no** reason to worry.",
        "I **don't** know **anyone** here.",
        "We have **nowhere** to go."
      ],
      "의문": [
        "Is there **no** other way?",
        "Did **nobody** call?",
        "Why did you say **nothing**?"
      ]
    }
  },
  "points": [
    {
      "h": "no + 명사 / none",
      "body": "no는 명사 바로 앞, none은 명사 없이 혼자 써요.",
      "ex": [
        [
          "There's **no** space in my bag.",
          "가방에 자리가 없어."
        ],
        [
          "\"How much money do you have?\" \"**None**.\"",
          "\"돈 얼마 있어?\" \"하나도 없어.\""
        ],
        [
          "**None of** the stores were open.",
          "가게가 하나도 안 열었어."
        ]
      ],
      "vs": [
        [
          "I have none money.",
          "I have no money."
        ]
      ]
    },
    {
      "h": "nobody / nothing / nowhere",
      "body": "그 자체로 부정이라 동사는 긍정이에요.",
      "ex": [
        [
          "**Nobody** came to the meeting.",
          "아무도 회의에 안 왔어."
        ],
        [
          "**Nothing** happened.",
          "아무 일도 없었어."
        ],
        [
          "There's **nowhere** to park.",
          "주차할 데가 없어."
        ]
      ],
      "vs": [
        [
          "I didn't say nothing.",
          "I didn't say anything. / I said nothing."
        ]
      ]
    },
    {
      "h": "any-: 아무거나",
      "body": "긍정문의 any-는 '아무 ~라도'예요.",
      "ex": [
        [
          "**Anybody** can join. It's free.",
          "누구나 참여할 수 있어. 무료야."
        ],
        [
          "You can eat **anything** you want.",
          "먹고 싶은 거 아무거나 먹어도 돼."
        ]
      ]
    }
  ],
  "traps": [
    "None of + 복수: 동사는 단수·복수 둘 다 (None of them is / are)",
    "no one = nobody (no one은 띄어 써요)"
  ],
  "next": [
    85,
    87
  ],
  "exercises": [
    {
      "id": "86.1",
      "instr": "no / none / nothing / nobody / nowhere 중 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "There's ___ milk left. Can you buy some?",
          "a": [
            "no"
          ]
        },
        {
          "n": 2,
          "q": "\"How many tickets are left?\" \"___ . They're all sold out.\"",
          "a": [
            "None"
          ]
        },
        {
          "n": 3,
          "q": "___ knows the answer. Not even the teacher.",
          "a": [
            "Nobody / No one"
          ]
        },
        {
          "n": 4,
          "q": "I looked everywhere, but I found ___ .",
          "a": [
            "nothing"
          ]
        },
        {
          "n": 5,
          "q": "___ of my friends could come.",
          "a": [
            "None"
          ]
        },
        {
          "n": 6,
          "q": "There's ___ to sit. Every chair is taken.",
          "a": [
            "nowhere"
          ]
        }
      ]
    },
    {
      "id": "86.2",
      "instr": "같은 뜻으로 any-를 써서 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I saw nobody. → I didn't see ___ .",
          "a": [
            "anybody / anyone"
          ]
        },
        {
          "n": 2,
          "q": "She said nothing. → She didn't say ___ .",
          "a": [
            "anything"
          ]
        },
        {
          "n": 3,
          "q": "We went nowhere. → We didn't go ___ .",
          "a": [
            "anywhere"
          ]
        },
        {
          "n": 4,
          "q": "There's no sugar. → There isn't ___ sugar.",
          "a": [
            "any"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I didn't say ___ .",
      "o": [
        "nothing",
        "anything",
        "none"
      ],
      "a": 1,
      "why": "부정은 한 번만. not + anything이에요."
    },
    {
      "t": "mc",
      "q": "\"How many emails did you get?\" \"___ .\"",
      "o": [
        "No",
        "None",
        "Nothing"
      ],
      "a": 1,
      "why": "명사 없이 혼자 쓰면 none이에요."
    },
    {
      "t": "mc",
      "q": "There's ___ time to lose.",
      "o": [
        "none",
        "no",
        "not"
      ],
      "a": 1,
      "why": "명사 앞에는 no예요."
    },
    {
      "t": "order",
      "ko": "아무도 회의에 안 왔어.",
      "w": [
        "Nobody",
        "came",
        "to",
        "the",
        "meeting."
      ]
    },
    {
      "t": "order",
      "ko": "가게가 하나도 안 열었어.",
      "w": [
        "None",
        "of",
        "the",
        "stores",
        "were",
        "open."
      ]
    },
    {
      "t": "order",
      "ko": "주차할 데가 없어.",
      "w": [
        "There's",
        "nowhere",
        "to",
        "park."
      ]
    },
    {
      "t": "spot",
      "s": "I don't know nobody here.",
      "bad": [
        3
      ],
      "fix": "I don't know anybody here.",
      "why": "이중 부정은 안 돼요."
    },
    {
      "t": "spot",
      "s": "None students came to the party.",
      "bad": [
        0
      ],
      "fix": "No students came to the party.",
      "why": "명사 앞에는 no예요."
    },
    {
      "t": "write",
      "ko": "아무 일도 없었어.",
      "a": [
        "Nothing happened"
      ]
    },
    {
      "t": "write",
      "ko": "돈이 하나도 없어.",
      "a": [
        "I have no money / I don't have any money / I do not have any money / I've got no money"
      ]
    },
    {
      "t": "write",
      "ko": "누구나 참여할 수 있어.",
      "a": [
        "Anybody can join / Anyone can join / Anyone can participate / Anybody can participate / Anyone can take part"
      ]
    }
  ]
};
