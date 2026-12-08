window.UNITS = window.UNITS || {};
window.UNITS[1105] = {
  "num": 1105,
  "hook": "움직임 전치사: up / down, into / out of, over, through, across, along, around, past",
  "timeline": {
    "title": "어디로 움직여?",
    "rows": [
      {
        "label": "안팎",
        "boxes": [
          "into",
          "out of"
        ],
        "hi": [
          0,
          1
        ]
      },
      {
        "label": "통과",
        "boxes": [
          "through",
          "across",
          "over"
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "길 따라",
        "boxes": [
          "along",
          "around",
          "past"
        ],
        "hi": [
          0,
          1,
          2
        ]
      }
    ]
  },
  "form": {
    "head": [
      "말",
      "그림",
      "예"
    ],
    "rows": [
      [
        "up / down",
        "위로 / 아래로",
        "walk up the stairs, go down the hill"
      ],
      [
        "into / out of",
        "안으로 / 밖으로",
        "She ran into the house. Get out of the car."
      ],
      [
        "through",
        "안을 통과해서",
        "drive through the tunnel"
      ],
      [
        "across",
        "가로질러 (평면)",
        "walk across the street"
      ],
      [
        "over",
        "위로 넘어서",
        "jump over the fence"
      ],
      [
        "along / around / past",
        "따라서 / 돌아서 / 지나서",
        "walk along the river, go around the corner, go past the bank"
      ]
    ],
    "note": "길 안내: Go past the bank and turn left. / It's just around the corner. (바로 근처야)",
    "modes": {
      "긍정": [
        "We walked **along** the beach.",
        "The cat jumped **over** the fence.",
        "Go **through** the park."
      ],
      "부정": [
        "Don't run **across** the street.",
        "I didn't go **into** the store.",
        "Don't walk **past** the exit."
      ],
      "의문": [
        "Can we walk **across** the bridge?",
        "Did you go **up** the Empire State Building?",
        "Is it **around** the corner?"
      ]
    }
  },
  "points": [
    {
      "h": "길 안내",
      "body": "움직이는 방향을 순서대로 말해요.",
      "ex": [
        [
          "Go **down** this street, walk **past** the church, and turn right.",
          "이 길을 따라가서 교회를 지나 우회전하세요."
        ],
        [
          "The station is just **around** the corner.",
          "역은 모퉁이만 돌면 바로 있어요."
        ],
        [
          "We drove **through** a long tunnel.",
          "긴 터널을 지나갔어."
        ]
      ],
      "vs": [
        [
          "She came in the room. (움직임 강조)",
          "She came into the room."
        ]
      ]
    },
    {
      "h": "across vs through",
      "body": "across는 평면을 가로질러(길, 강), through는 안을 통과해(터널, 숲)예요.",
      "ex": [
        [
          "Walk **across** the street.",
          "길을 건너."
        ],
        [
          "We drove **through** the tunnel.",
          "터널을 지나갔어."
        ]
      ],
      "vs": [
        [
          "We walked across the forest.",
          "We walked through the forest."
        ]
      ]
    },
    {
      "h": "up / down / over / around",
      "body": "up(위로), down(아래로), over(넘어서), around(돌아서)예요.",
      "ex": [
        [
          "Go **up** the stairs.",
          "계단으로 올라가."
        ],
        [
          "The dog jumped **over** the fence.",
          "개가 울타리를 뛰어넘었어."
        ]
      ],
      "vs": [
        [
          "Go to up the stairs.",
          "Go up the stairs."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 104: 위치",
    "Unit 109: go in, run away"
  ],
  "next": [
    1104,
    1109
  ],
  "exercises": [
    {
      "id": "B105.1",
      "instr": "Mina가 Emily에게 집 가는 길을 알려 줘요. 알맞은 전치사를 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Get ___ the subway at 14th Street.",
          "a": [
            "off"
          ]
        },
        {
          "n": 2,
          "q": "Walk ___ the stairs to the street.",
          "a": [
            "up"
          ]
        },
        {
          "n": 3,
          "q": "Go ___ the street at the crosswalk.",
          "a": [
            "across"
          ]
        },
        {
          "n": 4,
          "q": "Walk ___ the park. It's a shortcut.",
          "a": [
            "through / across"
          ]
        },
        {
          "n": 5,
          "q": "Go ___ a big church. Don't stop there.",
          "a": [
            "past"
          ]
        },
        {
          "n": 6,
          "q": "My building is just ___ the corner.",
          "a": [
            "around"
          ]
        }
      ]
    },
    {
      "id": "B105.2",
      "instr": "across / through / up / down / over / around 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "We swam ___ the lake.",
          "a": [
            "across"
          ]
        },
        {
          "n": 2,
          "q": "The train went ___ a long tunnel.",
          "a": [
            "through"
          ]
        },
        {
          "n": 3,
          "q": "Walk ___ the hill to the top.",
          "a": [
            "up"
          ]
        },
        {
          "n": 4,
          "q": "The ball went ___ the wall.",
          "a": [
            "over"
          ]
        },
        {
          "n": 5,
          "q": "We walked ___ the lake. It took an hour.",
          "a": [
            "around"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "The dog jumped ___ the fence.",
      "o": [
        "through",
        "over",
        "along"
      ],
      "a": 1,
      "why": "위로 넘으면 over예요."
    },
    {
      "t": "mc",
      "q": "We walked ___ the river.",
      "o": [
        "along",
        "across",
        "into"
      ],
      "a": 0,
      "why": "강을 따라 = along이에요."
    },
    {
      "t": "mc",
      "q": "She got ___ the taxi.",
      "o": [
        "out of",
        "out",
        "off of"
      ],
      "a": 0,
      "why": "택시에서 내리다 = get out of예요."
    },
    {
      "t": "order",
      "ko": "모퉁이만 돌면 바로 있어요.",
      "w": [
        "It's",
        "just",
        "around",
        "the",
        "corner."
      ]
    },
    {
      "t": "order",
      "ko": "교회를 지나서 우회전하세요.",
      "w": [
        "Go",
        "past",
        "the",
        "church",
        "and",
        "turn",
        "right."
      ]
    },
    {
      "t": "spot",
      "s": "We drove across the tunnel.",
      "bad": [
        2
      ],
      "fix": "We drove through the tunnel.",
      "why": "안을 통과하면 through예요."
    },
    {
      "t": "spot",
      "s": "The cat jumped through the fence.",
      "bad": [
        3
      ],
      "fix": "The cat jumped over the fence.",
      "why": "울타리를 넘는 건 over예요."
    },
    {
      "t": "write",
      "ko": "길 건너지 마!",
      "a": [
        "Don't cross the street / Don't walk across the street / Don't go across the street / Don't run across the street"
      ]
    },
    {
      "t": "write",
      "ko": "우리는 해변을 따라 걸었어.",
      "a": [
        "We walked along the beach"
      ]
    }
  ]
};
