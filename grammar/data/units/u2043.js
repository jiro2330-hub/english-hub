window.UNITS = window.UNITS || {};
window.UNITS[2043] = {
  "num": 2043,
  "hook": "명사 + 명사 = 복합명사(앞 명사가 형용사 역할, 단수). 길어지면 of 구, 's, 하이픈 수식어로 정리",
  "timeline": {
    "title": "명사 묶기",
    "rows": [
      {
        "label": "명사 + 명사",
        "boxes": [
          "a",
          "car",
          "key"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "숫자 + 하이픈",
        "boxes": [
          "a",
          "ten-minute",
          "walk"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "of / 's",
        "boxes": [
          "the end of the movie",
          "the company's profits"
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
      "형태",
      "쓰임",
      "예"
    ],
    "rows": [
      [
        "명사 + 명사",
        "종류·용도·재료",
        "a coffee cup, a tennis court, a bus stop"
      ],
      [
        "앞 명사는 단수",
        "",
        "a shoe store (shoes store ✗), a three-year plan"
      ],
      [
        "숫자-단위 하이픈",
        "명사 앞 수식",
        "a 20-dollar bill, a two-hour meeting, a five-year-old boy"
      ],
      [
        "'s",
        "사람·조직·시간",
        "my boss's office, the city's budget, today's news"
      ],
      [
        "of",
        "부분·추상·긴 구",
        "the top of the page, the cause of the problem"
      ]
    ],
    "note": "a cup of coffee (커피가 든 잔) vs a coffee cup (커피용 잔)",
    "modes": {
      "긍정": [
        "I bought a **new phone case**.",
        "It's a **15-minute drive**.",
        "Check **the bottom of the page**."
      ],
      "부정": [
        "There isn't a **bus stop** near here.",
        "It wasn't a **five-star hotel**.",
        "I don't like **the end of the book**."
      ],
      "의문": [
        "Where's the **car key**?",
        "Is it a **two-hour flight**?",
        "What's **the name of the restaurant**?"
      ]
    }
  },
  "points": [
    {
      "h": "숫자 + 하이픈",
      "body": "명사 앞에 올 때는 단수 + 하이픈이에요.",
      "ex": [
        [
          "It's a **ten-minute walk** from here. (= It's ten minutes' walk)",
          "여기서 걸어서 10분이야."
        ],
        [
          "She has a **six-year-old** daughter.",
          "그녀는 여섯 살 딸이 있어."
        ],
        [
          "Can you break a **20-dollar bill**?",
          "20달러짜리 잔돈으로 바꿔 줄 수 있어요?"
        ]
      ],
      "vs": [
        [
          "We had a two hours meeting.",
          "We had a two-hour meeting."
        ]
      ]
    },
    {
      "h": "앞 명사는 보통 단수",
      "body": "명사가 형용사처럼 쓰일 땐 복수라도 단수형을 써요. 단, sports, sales, clothes 같은 일부는 예외예요.",
      "ex": [
        [
          "a **shoe** store (shoes store ✗)",
          "신발 가게"
        ],
        [
          "a **sports** car / the **sales** department",
          "스포츠카 / 영업부"
        ]
      ],
      "vs": [
        [
          "a books store",
          "a bookstore"
        ]
      ]
    },
    {
      "h": "'s vs of",
      "body": "사람·동물·조직·시간은 's, 사물의 부분은 of가 자연스러워요.",
      "ex": [
        [
          "**my sister's** car / **today's** news / **Google's** CEO",
          "언니 차 / 오늘 뉴스 / 구글 CEO"
        ],
        [
          "the end **of the movie** / the top **of the page**",
          "영화 끝 / 페이지 맨 위"
        ]
      ],
      "vs": [
        [
          "the movie's end (어색)",
          "the end of the movie"
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2042",
    "Unit 2066: 형용사 위치"
  ],
  "next": [
    2044,
    2066
  ],
  "exercises": [
    {
      "id": "A43.1",
      "instr": "복합명사 또는 하이픈 수식어로 바꾸세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "a store that sells shoes → a ___",
          "a": [
            "shoe store"
          ]
        },
        {
          "n": 2,
          "q": "a meeting that lasts two hours → a ___ meeting",
          "a": [
            "two-hour"
          ]
        },
        {
          "n": 3,
          "q": "a boy who is eight years old → an ___ boy",
          "a": [
            "eight-year-old"
          ]
        },
        {
          "n": 4,
          "q": "a bill worth 50 dollars → a ___ bill",
          "a": [
            "50-dollar / fifty-dollar"
          ]
        },
        {
          "n": 5,
          "q": "a court for playing basketball → a ___",
          "a": [
            "basketball court"
          ]
        },
        {
          "n": 6,
          "q": "a drive of 30 minutes → a ___ drive",
          "a": [
            "30-minute / thirty-minute"
          ]
        }
      ]
    },
    {
      "id": "A43.2",
      "instr": "복합명사, 's, of 중 자연스러운 표현을 쓰세요.",
      "items": [
        {
          "n": 1,
          "q": "a pass for a bus → a ___",
          "a": [
            "bus pass"
          ]
        },
        {
          "n": 2,
          "q": "the name of my dog → my ___",
          "a": [
            "dog's name"
          ]
        },
        {
          "n": 3,
          "q": "the leg of the table → the ___",
          "a": [
            "leg of the table / table leg"
          ]
        },
        {
          "n": 4,
          "q": "a vacation that lasts three weeks → a ___",
          "a": [
            "three-week vacation"
          ]
        },
        {
          "n": 5,
          "q": "the newspaper of yesterday → ___ newspaper",
          "a": [
            "yesterday's"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "It was a ___ flight.",
      "o": [
        "twelve-hours",
        "twelve-hour",
        "twelve hours"
      ],
      "a": 1,
      "why": "명사 앞 숫자-단위는 단수 + 하이픈이에요."
    },
    {
      "t": "mc",
      "q": "I need a new ___ .",
      "o": [
        "toothbrush",
        "teeth brush",
        "brush of teeth"
      ],
      "a": 0,
      "why": "앞 명사는 단수 복합명사예요."
    },
    {
      "t": "mc",
      "q": "I read ___ .",
      "o": [
        "the page's top",
        "the top of the page",
        "the page top's"
      ],
      "a": 1,
      "why": "사물의 부분은 of가 자연스러워요."
    },
    {
      "t": "order",
      "ko": "여기서 걸어서 10분이야.",
      "w": [
        "It's",
        "a",
        "ten-minute",
        "walk",
        "from",
        "here."
      ]
    },
    {
      "t": "order",
      "ko": "그녀는 여섯 살 딸이 있어.",
      "w": [
        "She",
        "has",
        "a",
        "six-year-old",
        "daughter."
      ]
    },
    {
      "t": "spot",
      "s": "We stayed in a five stars hotel.",
      "bad": [
        5
      ],
      "fix": "We stayed in a five-star hotel.",
      "why": "명사 앞은 five-star(단수, 하이픈)예요."
    },
    {
      "t": "spot",
      "s": "I need to buy a new toothsbrush.",
      "bad": [
        6
      ],
      "fix": "I need to buy a new toothbrush.",
      "why": "복합명사의 앞 명사는 단수형이에요."
    },
    {
      "t": "write",
      "ko": "여기 근처에 버스 정류장 없어.",
      "a": [
        "There isn't a bus stop near here / There's no bus stop near here / There is no bus stop near here / There isn't a bus stop around here"
      ]
    },
    {
      "t": "write",
      "ko": "식당 이름이 뭐야?",
      "a": [
        "What's the name of the restaurant / What is the name of the restaurant / What's the restaurant's name"
      ]
    }
  ]
};
