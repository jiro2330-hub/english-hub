window.UNITS = window.UNITS || {};
window.UNITS[1110] = {
  "num": 1110,
  "hook": "목적어가 있는 구동사: 명사는 앞뒤 어디든, 대명사(it / them)는 반드시 가운데",
  "timeline": {
    "title": "목적어 자리",
    "rows": [
      {
        "label": "명사 (뒤)",
        "boxes": [
          "Put on",
          "your shoes."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "명사 (가운데)",
        "boxes": [
          "Put",
          "your shoes",
          "on."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "대명사",
        "boxes": [
          "Put",
          "them",
          "on."
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "구동사",
      "뜻",
      "예"
    ],
    "rows": [
      [
        "put on / take off",
        "입다 / 벗다",
        "Take off your jacket. Take it off."
      ],
      [
        "turn on / turn off",
        "켜다 / 끄다",
        "Turn off the TV. Turn it off."
      ],
      [
        "pick up / throw away",
        "줍다·데리러 가다 / 버리다",
        "I'll pick you up at 7. Throw it away."
      ],
      [
        "fill out / try on",
        "작성하다 / 입어 보다 (미국)",
        "Fill out this form. Can I try it on?"
      ],
      [
        "give back / turn down",
        "돌려주다 / 소리를 줄이다",
        "Give it back! Turn it down."
      ]
    ],
    "note": "turn off it (✗) → turn it off",
    "modes": {
      "긍정": [
        "**Put** your coat **on**.",
        "I'll **pick** you **up**.",
        "**Fill out** this form, please."
      ],
      "부정": [
        "Don't **throw** it **away**!",
        "I didn't **turn** the lights **off**.",
        "Don't **take** your shoes **off** here."
      ],
      "의문": [
        "Can I **try** it **on**?",
        "Could you **turn** the music **down**?",
        "Did you **give** it **back**?"
      ]
    }
  },
  "points": [
    {
      "h": "옷 가게에서",
      "body": "옷을 입어 볼 때 try on, 벗을 때 take off.",
      "ex": [
        [
          "Can I **try** these jeans **on**?",
          "이 청바지 입어 봐도 돼요?"
        ],
        [
          "Please **fill out** this form and give **it back** to me.",
          "이 양식 작성해서 저한테 다시 주세요."
        ],
        [
          "\"Where's my old hoodie?\" \"Sorry, I **threw** it **away**.\"",
          "\"내 옛날 후드티 어디 있어?\" \"미안, 버렸어.\""
        ]
      ],
      "vs": [
        [
          "Can you turn down it?",
          "Can you turn it down?"
        ]
      ]
    },
    {
      "h": "명사는 앞뒤 둘 다, 대명사는 가운데",
      "body": "put on your shoes / put your shoes on 둘 다 되지만, it / them이면 put it on만 돼요.",
      "ex": [
        [
          "**Take off** your jacket. = **Take** your jacket **off**.",
          "재킷 벗어."
        ],
        [
          "It's cold. **Put it on**.",
          "추워. 그거 입어."
        ]
      ],
      "vs": [
        [
          "Put on it.",
          "Put it on."
        ]
      ]
    },
    {
      "h": "try on / pick up / turn on",
      "body": "옷 가게·집에서 자주 쓰는 구동사예요.",
      "ex": [
        [
          "Can I **try** these jeans **on**?",
          "이 청바지 입어 봐도 돼요?"
        ],
        [
          "Can you **pick** me **up** at 5?",
          "5시에 데리러 올 수 있어?"
        ]
      ],
      "vs": [
        [
          "Can I try on it?",
          "Can I try it on?"
        ]
      ]
    }
  ],
  "traps": [
    "Unit 109",
    "Unit 97: give it to me"
  ],
  "next": [
    1109,
    1097
  ],
  "exercises": [
    {
      "id": "B110.1",
      "instr": "it 또는 them을 써서 대답하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "\"Should I turn off the TV?\" \"Yes, turn ___ .\"",
          "a": [
            "it off"
          ]
        },
        {
          "n": 2,
          "q": "\"Can I try on these shoes?\" \"Sure, try ___ .\"",
          "a": [
            "them on"
          ]
        },
        {
          "n": 3,
          "q": "\"What should I do with this form?\" \"Fill ___ , please.\"",
          "a": [
            "it out"
          ]
        },
        {
          "n": 4,
          "q": "\"Can you pick up the kids at 3?\" \"Sure, I'll pick ___ .\"",
          "a": [
            "them up"
          ]
        },
        {
          "n": 5,
          "q": "\"This milk is old.\" \"Throw ___ .\"",
          "a": [
            "it away / it out"
          ]
        }
      ]
    },
    {
      "id": "B110.2",
      "instr": "괄호의 말을 알맞은 순서로 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "It's dark. Can you ___ ? (turn / on / it)",
          "a": [
            "turn it on"
          ]
        },
        {
          "n": 2,
          "q": "Your shoes are dirty. ___ . (them / off / take)",
          "a": [
            "Take them off"
          ]
        },
        {
          "n": 3,
          "q": "I like this hat. Can I ___ ? (it / try / on)",
          "a": [
            "try it on"
          ]
        },
        {
          "n": 4,
          "q": "Please ___ . (pick / your toys / up)",
          "a": [
            "pick up your toys / pick your toys up"
          ]
        },
        {
          "n": 5,
          "q": "The music is loud. ___ ! (it / turn / down)",
          "a": [
            "Turn it down"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "The music is too loud. Please turn ___ .",
      "o": [
        "down it",
        "it down",
        "it"
      ],
      "a": 1,
      "why": "대명사는 가운데예요."
    },
    {
      "t": "mc",
      "q": "It's cold. ___ your jacket.",
      "o": [
        "Put on",
        "Take off",
        "Try off"
      ],
      "a": 0,
      "why": "입다 = put on이에요."
    },
    {
      "t": "mc",
      "q": "I'll pick ___ at the airport.",
      "o": [
        "up you",
        "you up",
        "you"
      ],
      "a": 1,
      "why": "대명사는 가운데예요."
    },
    {
      "t": "order",
      "ko": "입어 봐도 돼요?",
      "w": [
        "Can",
        "I",
        "try",
        "it",
        "on?"
      ]
    },
    {
      "t": "order",
      "ko": "7시에 데리러 갈게.",
      "w": [
        "I'll",
        "pick",
        "you",
        "up",
        "at",
        "7."
      ]
    },
    {
      "t": "spot",
      "s": "Please turn off it before you leave.",
      "bad": [
        2,
        3
      ],
      "fix": "Please turn it off before you leave.",
      "why": "대명사는 turn과 off 사이예요."
    },
    {
      "t": "spot",
      "s": "I dropped my phone. Can you pick up it?",
      "bad": [
        7,
        8
      ],
      "fix": "I dropped my phone. Can you pick it up?",
      "why": "대명사는 가운데에 와요."
    },
    {
      "t": "write",
      "ko": "이 양식 작성해 주세요.",
      "a": [
        "Fill out this form, please / Please fill out this form / Please fill this form out / Fill this form out, please"
      ]
    },
    {
      "t": "write",
      "ko": "그거 버리지 마!",
      "a": [
        "Don't throw it away / Don't throw it out / Do not throw it away"
      ]
    }
  ]
};
