window.UNITS = window.UNITS || {};
window.UNITS[1104] = {
  "num": 1104,
  "hook": "위치 전치사: next to 옆, between 사이, across from 맞은편(미국), behind 뒤, in front of 앞, under 아래",
  "timeline": {
    "title": "어디에 있어?",
    "rows": [
      {
        "label": "옆·사이",
        "boxes": [
          "next to",
          "between A and B",
          "near"
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "앞·뒤",
        "boxes": [
          "in front of",
          "behind",
          "across from"
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "위·아래",
        "boxes": [
          "above / over",
          "under / below"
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
      "말",
      "뜻",
      "예"
    ],
    "rows": [
      [
        "next to / beside",
        "바로 옆",
        "The bank is next to the post office."
      ],
      [
        "between A and B",
        "A와 B 사이",
        "I sat between Jun and Mina."
      ],
      [
        "across from (미국)",
        "맞은편",
        "The café is across from the library. (영국: opposite)"
      ],
      [
        "in front of / behind",
        "앞 / 뒤",
        "There's a tree in front of my house."
      ],
      [
        "near",
        "근처",
        "Is there a gas station near here?"
      ],
      [
        "under / above",
        "아래 / 위 (안 닿음)",
        "The cat is under the bed. The light is above the table."
      ]
    ],
    "note": "in front of ≠ across from: 바로 앞 vs 길 건너 맞은편",
    "modes": {
      "긍정": [
        "The ATM is **next to** the entrance.",
        "Park **behind** the building.",
        "It's **across from** the station."
      ],
      "부정": [
        "It isn't **near** here.",
        "Don't park **in front of** the gate.",
        "My keys weren't **under** the sofa."
      ],
      "의문": [
        "Is there a pharmacy **near** here?",
        "What's **between** the two buildings?",
        "Who's sitting **next to** you?"
      ]
    }
  },
  "points": [
    {
      "h": "길 안내",
      "body": "건물 위치를 설명할 때 써요.",
      "ex": [
        [
          "The pharmacy is **between** the bank and the coffee shop.",
          "약국은 은행과 커피숍 사이에 있어요."
        ],
        [
          "It's right **across from** the park.",
          "공원 바로 맞은편이에요."
        ],
        [
          "You can park **behind** the store.",
          "가게 뒤에 주차하시면 돼요."
        ]
      ],
      "vs": [
        [
          "The café is in front of the bank. (길 건너)",
          "The café is across from the bank."
        ]
      ]
    },
    {
      "h": "next to / between / across from",
      "body": "next to(옆), between A and B(사이), across from(맞은편, 미국)을 써요.",
      "ex": [
        [
          "The bank is **next to** the post office.",
          "은행은 우체국 옆이야."
        ],
        [
          "The café is **across from** the park.",
          "카페는 공원 맞은편이야."
        ]
      ],
      "vs": [
        [
          "The bank is next the café.",
          "The bank is next to the café."
        ]
      ]
    },
    {
      "h": "in front of / behind / under / above",
      "body": "in front of(앞), behind(뒤), under(아래), above(위쪽)예요.",
      "ex": [
        [
          "Park **in front of** the store.",
          "가게 앞에 주차해."
        ],
        [
          "The cat is **under** the bed.",
          "고양이가 침대 밑에 있어."
        ]
      ],
      "vs": [
        [
          "The car is in front the house.",
          "The car is in front of the house."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 105: 움직임",
    "Unit 101"
  ],
  "next": [
    1105,
    1101
  ],
  "exercises": [
    {
      "id": "B104.1",
      "instr": "Jake가 동네 지도를 설명해요. 알맞은 전치사를 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "The bakery is ___ the bank. They share a wall.",
          "a": [
            "next to / beside"
          ]
        },
        {
          "n": 2,
          "q": "The post office is ___ the library and the school.",
          "a": [
            "between"
          ]
        },
        {
          "n": 3,
          "q": "The park is on the other side of the street, ___ my apartment.",
          "a": [
            "across from / opposite"
          ]
        },
        {
          "n": 4,
          "q": "There's a big parking lot ___ the supermarket. You can't see it from the street.",
          "a": [
            "behind"
          ]
        },
        {
          "n": 5,
          "q": "My cat always sleeps ___ the bed.",
          "a": [
            "under"
          ]
        }
      ]
    },
    {
      "id": "B104.2",
      "instr": "next to / between / across from / behind / under 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "The pharmacy is ___ the bank and the gym.",
          "a": [
            "between"
          ]
        },
        {
          "n": 2,
          "q": "Your shoes are ___ the bed.",
          "a": [
            "under"
          ]
        },
        {
          "n": 3,
          "q": "Sit ___ me. There's a free seat.",
          "a": [
            "next to / by / beside"
          ]
        },
        {
          "n": 4,
          "q": "The school is ___ the park, on the other side of the street.",
          "a": [
            "across from / opposite"
          ]
        },
        {
          "n": 5,
          "q": "Who's hiding ___ the door?",
          "a": [
            "behind"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "I sat ___ Mina and Jake.",
      "o": [
        "next",
        "between",
        "among"
      ],
      "a": 1,
      "why": "둘 사이는 between이에요."
    },
    {
      "t": "mc",
      "q": "The bank is ___ the street from the park. (미국)",
      "o": [
        "across",
        "in front",
        "opposite of"
      ],
      "a": 0,
      "why": "across the street from / across from이에요."
    },
    {
      "t": "mc",
      "q": "There's a bus stop ___ my house.",
      "o": [
        "in front of",
        "in front",
        "front of"
      ],
      "a": 0,
      "why": "in front of예요."
    },
    {
      "t": "order",
      "ko": "공원 바로 맞은편이에요.",
      "w": [
        "It's",
        "right",
        "across",
        "from",
        "the",
        "park."
      ]
    },
    {
      "t": "order",
      "ko": "이 근처에 약국 있어요?",
      "w": [
        "Is",
        "there",
        "a",
        "pharmacy",
        "near",
        "here?"
      ]
    },
    {
      "t": "spot",
      "s": "The ATM is next the entrance.",
      "bad": [
        3
      ],
      "fix": "The ATM is next to the entrance.",
      "why": "next to예요."
    },
    {
      "t": "spot",
      "s": "The bus stop is in front the bank.",
      "bad": [
        5,
        6
      ],
      "fix": "The bus stop is in front of the bank.",
      "why": "in front of로 써요."
    },
    {
      "t": "write",
      "ko": "가게 뒤에 주차하세요.",
      "a": [
        "Park behind the store / You can park behind the store / Please park behind the store"
      ]
    },
    {
      "t": "write",
      "ko": "고양이가 침대 밑에 있어.",
      "a": [
        "The cat is under the bed / The cat's under the bed"
      ]
    }
  ]
};
