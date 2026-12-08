window.UNITS = window.UNITS || {};
window.UNITS[2077] = {
  "num": 2077,
  "hook": "정도 부사(extremely, fairly, a bit)와 초점 부사(only, just, even, especially, particularly)",
  "timeline": {
    "title": "정도의 사다리",
    "left": "약함",
    "right": "강함",
    "scale": [
      {
        "v": 10,
        "label": "a little / a bit",
        "sub": "조금"
      },
      {
        "v": 35,
        "label": "fairly / kind of",
        "sub": "어느 정도"
      },
      {
        "v": 60,
        "label": "pretty / quite",
        "sub": "꽤"
      },
      {
        "v": 90,
        "label": "very / really / extremely",
        "sub": "매우"
      }
    ]
  },
  "form": {
    "head": [
      "종류",
      "예"
    ],
    "rows": [
      [
        "약함",
        "a little / a bit (부정적 형용사와 잘 어울림): It's a bit expensive."
      ],
      [
        "회화",
        "kind of / sort of (미국 구어): I'm kind of tired."
      ],
      [
        "중간",
        "fairly, pretty (미국 구어 최다), quite"
      ],
      [
        "강함",
        "very, really, extremely, incredibly, super (구어)"
      ],
      [
        "초점",
        "especially, particularly, mainly, mostly, just, only, even"
      ],
      [
        "too / enough",
        "too는 형용사 앞, enough는 뒤: too hot / hot enough"
      ]
    ],
    "note": "a bit + 긍정 형용사는 어색할 수 있어요: a bit nice (✗) → pretty nice",
    "modes": {
      "긍정": [
        "I'm **kind of** hungry.",
        "It was **super** fun!",
        "I love fruit, **especially** mangoes."
      ],
      "부정": [
        "It's **not very** far.",
        "I'm **not particularly** interested.",
        "It's **a bit** too loud."
      ],
      "의문": [
        "Is it **really** that bad?",
        "Are you **kind of** nervous?",
        "What do you like **most**?"
      ]
    }
  },
  "points": [
    {
      "h": "kind of / super",
      "body": "미국 구어에서 정말 많이 들려요.",
      "ex": [
        [
          "I'm **kind of** busy right now. Can I call you back?",
          "지금 좀 바빠서. 다시 전화해도 돼?"
        ],
        [
          "The party was **super** fun!",
          "파티 엄청 재밌었어!"
        ],
        [
          "I'm **not particularly** good at math.",
          "난 수학을 딱히 잘하진 않아."
        ]
      ],
      "vs": [
        [
          "It's a bit good.",
          "It's pretty good."
        ]
      ]
    },
    {
      "h": "too vs enough",
      "body": "too + 형용사 + (for 사람) + to = 너무 ~해서 못함, 형용사 + enough + to = 충분히 ~해서 할 수 있음이에요.",
      "ex": [
        [
          "This coffee is **too hot to** drink.",
          "커피가 너무 뜨거워서 못 마셔."
        ],
        [
          "He's **old enough to** drive.",
          "그는 운전할 수 있는 나이야."
        ]
      ],
      "vs": [
        [
          "She's too young for drive.",
          "She's too young to drive."
        ]
      ]
    },
    {
      "h": "just의 여러 뜻",
      "body": "just는 '방금', '그냥/딱', '겨우'처럼 문맥에 따라 뜻이 달라져요.",
      "ex": [
        [
          "I **just** got here. (방금)",
          "방금 도착했어."
        ],
        [
          "I'm **just** looking, thanks. (그냥)",
          "그냥 구경하는 거예요."
        ]
      ],
      "vs": [
        [
          "I've just now arrived.",
          "I just arrived. / I've just arrived."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2067, 2068",
    "Unit 2075"
  ],
  "next": [
    2078,
    2067
  ],
  "exercises": [
    {
      "id": "A77.1",
      "instr": "괄호에서 자연스러운 것을 고르세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "This jacket is ___ (a bit / pretty) expensive. Let's look for something cheaper.",
          "a": [
            "a bit / a little"
          ]
        },
        {
          "n": 2,
          "q": "The concert was ___ (super / a bit) fun!",
          "a": [
            "super"
          ]
        },
        {
          "n": 3,
          "q": "I like all sports, ___ (especially / even) basketball.",
          "a": [
            "especially / particularly"
          ]
        },
        {
          "n": 4,
          "q": "I'm ___ (kind of / extremely) tired, but I can still go out.",
          "a": [
            "kind of / a little / a bit"
          ]
        },
        {
          "n": 5,
          "q": "This coffee is ___ (too / enough) hot to drink.",
          "a": [
            "too"
          ]
        }
      ]
    },
    {
      "id": "A77.2",
      "instr": "too / enough / just / especially 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "Is the room big ___ for ten people?",
          "a": [
            "enough"
          ]
        },
        {
          "n": 2,
          "q": "I'm ___ tired to go out tonight.",
          "a": [
            "too"
          ]
        },
        {
          "n": 3,
          "q": "\"Can I help you?\" \"No, I'm ___ browsing.\"",
          "a": [
            "just"
          ]
        },
        {
          "n": 4,
          "q": "I love Italian food, ___ lasagna.",
          "a": [
            "especially / particularly"
          ]
        },
        {
          "n": 5,
          "q": "He didn't study ___ to pass.",
          "a": [
            "enough / hard enough"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "It's ___ cold. Bring a jacket just in case.",
      "o": [
        "a bit",
        "a bit very",
        "bit"
      ],
      "a": 0,
      "why": "a bit + 형용사예요."
    },
    {
      "t": "mc",
      "q": "I love Italian food, ___ pasta.",
      "o": [
        "especially",
        "even",
        "too"
      ],
      "a": 0,
      "why": "특히 = especially예요."
    },
    {
      "t": "mc",
      "q": "미국 구어로 '좀 피곤해'는?",
      "o": [
        "I'm kind of tired.",
        "I'm kind tired.",
        "I'm a kind of tired."
      ],
      "a": 0,
      "why": "kind of + 형용사예요."
    },
    {
      "t": "order",
      "ko": "지금 좀 바빠.",
      "w": [
        "I'm",
        "kind",
        "of",
        "busy",
        "right",
        "now."
      ]
    },
    {
      "t": "order",
      "ko": "난 수학을 딱히 잘하진 않아.",
      "w": [
        "I'm",
        "not",
        "particularly",
        "good",
        "at",
        "math."
      ]
    },
    {
      "t": "spot",
      "s": "The room is enough big for us.",
      "bad": [
        3,
        4
      ],
      "fix": "The room is big enough for us.",
      "why": "enough는 형용사 뒤예요."
    },
    {
      "t": "spot",
      "s": "She isn't enough old to vote.",
      "bad": [
        2,
        3
      ],
      "fix": "She isn't old enough to vote.",
      "why": "enough는 형용사 뒤에 와요."
    },
    {
      "t": "write",
      "ko": "파티 엄청 재밌었어!",
      "a": [
        "The party was super fun / The party was so much fun / The party was really fun"
      ]
    },
    {
      "t": "write",
      "ko": "그렇게 멀지 않아.",
      "a": [
        "It's not very far / It isn't very far / It's not that far / It isn't that far"
      ]
    }
  ]
};
