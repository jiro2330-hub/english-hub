window.UNITS = window.UNITS || {};
window.UNITS[2047] = {
  "num": 2047,
  "hook": "관사 고르기 3: 고유명사와 지명, 신문·기관 이름, 시간 표현의 관사",
  "timeline": {
    "title": "이름과 the",
    "rows": [
      {
        "label": "무관사",
        "boxes": [
          "Texas",
          "Lake Tahoe",
          "Main Street",
          "Harvard"
        ],
        "hi": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "label": "the",
        "boxes": [
          "the Pacific",
          "the Rockies",
          "the White House"
        ],
        "hi": [
          0,
          1,
          2
        ]
      },
      {
        "label": "of 들어가면",
        "boxes": [
          "the University of Michigan",
          "the Statue of Liberty"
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
      "무관사",
      "the"
    ],
    "rows": [
      [
        "나라·주·도시: Canada, Ohio, Miami",
        "복수·연합: the US, the UK, the Philippines"
      ],
      [
        "거리·공원·공항: Fifth Avenue, Central Park, JFK",
        "바다·강·사막: the Atlantic, the Hudson, the Mojave"
      ],
      [
        "산 하나·호수: Mount Rainier, Lake Erie",
        "산맥·섬 무리: the Andes, the Hawaiian Islands"
      ],
      [
        "회사·대학(이름형): Google, Stanford",
        "of가 있는 이름: the University of Texas"
      ],
      [
        "잡지 일부: Time, Forbes",
        "신문: The New York Times, The Washington Post"
      ],
      [
        "시간: at night, in 2020, next week",
        "in the morning, the 1990s, the day before"
      ]
    ],
    "note": "the + 가족 이름 복수 = 그 가족: the Smiths (스미스 가족)",
    "modes": {
      "긍정": [
        "She works at **Google** in **California**.",
        "We sailed across **the Pacific**.",
        "I read **The Washington Post** every day."
      ],
      "부정": [
        "I've never been to **the Philippines**.",
        "**Lake Michigan** isn't salty.",
        "He didn't go to **Harvard**."
      ],
      "의문": [
        "Have you visited **the Grand Canyon**?",
        "Is **the Empire State Building** open?",
        "Are **the Johnsons** coming?"
      ]
    }
  },
  "points": [
    {
      "h": "미국 지명",
      "body": "여행 계획에서 the 유무가 계속 나와요.",
      "ex": [
        [
          "We drove from **Los Angeles** to **the Grand Canyon**.",
          "LA에서 그랜드캐니언까지 운전했어."
        ],
        [
          "**The Smiths** live on **Maple Street**.",
          "스미스 가족은 메이플가에 살아."
        ],
        [
          "She graduated from **the University of Florida**.",
          "그녀는 플로리다 대학교를 졸업했어."
        ]
      ],
      "vs": [
        [
          "I visited the Chicago last year.",
          "I visited Chicago last year."
        ]
      ]
    },
    {
      "h": "복수형·of 이름엔 the",
      "body": "the United States, the Philippines, the Rocky Mountains, the University of Texas처럼 복수형이나 of가 들어간 이름엔 the가 붙어요.",
      "ex": [
        [
          "She moved to **the Philippines**.",
          "그녀는 필리핀으로 이사했어."
        ],
        [
          "We hiked in **the Rocky Mountains**.",
          "로키산맥에서 하이킹했어."
        ]
      ],
      "vs": [
        [
          "He lives in United States.",
          "He lives in the United States."
        ]
      ]
    },
    {
      "h": "강·바다·사막·호텔은 the",
      "body": "강, 바다, 사막, 호텔, 극장, 박물관 이름엔 the가 붙어요.",
      "ex": [
        [
          "**The Mississippi** is over 2,000 miles long.",
          "미시시피강은 2,000마일이 넘어."
        ],
        [
          "We stayed at **the Hilton** near **the Met**.",
          "메트 미술관 근처 힐튼에 묵었어."
        ]
      ],
      "vs": [
        [
          "We swam in Pacific Ocean.",
          "We swam in the Pacific Ocean."
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2045, 2046",
    "Basic Unit 74"
  ],
  "next": [
    2045,
    2048
  ],
  "exercises": [
    {
      "id": "A47.1",
      "instr": "the가 필요하면 the, 필요 없으면 - 를 쓰세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "My cousin lives in ___ Arizona.",
          "a": [
            "-"
          ]
        },
        {
          "n": 2,
          "q": "We went rafting on ___ Colorado River.",
          "a": [
            "the"
          ]
        },
        {
          "n": 3,
          "q": "She studied at ___ University of Chicago.",
          "a": [
            "the"
          ]
        },
        {
          "n": 4,
          "q": "My office is near ___ Union Square.",
          "a": [
            "-"
          ]
        },
        {
          "n": 5,
          "q": "___ Johnsons invited us for Thanksgiving.",
          "a": [
            "The"
          ]
        },
        {
          "n": 6,
          "q": "Music was amazing in ___ 1980s.",
          "a": [
            "the"
          ]
        }
      ]
    },
    {
      "id": "A47.2",
      "instr": "the 또는 - 를 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "We drove across ___ Mojave Desert.",
          "a": [
            "the"
          ]
        },
        {
          "n": 2,
          "q": "She works at ___ Microsoft.",
          "a": [
            "-"
          ]
        },
        {
          "n": 3,
          "q": "Have you been to ___ Netherlands?",
          "a": [
            "the"
          ]
        },
        {
          "n": 4,
          "q": "We climbed ___ Mount Hood last summer.",
          "a": [
            "-"
          ]
        },
        {
          "n": 5,
          "q": "I saw a Broadway show at ___ Majestic Theatre.",
          "a": [
            "the"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "We hiked in ___ Rocky Mountains.",
      "o": [
        "the",
        "—",
        "a"
      ],
      "a": 0,
      "why": "산맥은 the예요."
    },
    {
      "t": "mc",
      "q": "She works for ___ Microsoft.",
      "o": [
        "the",
        "—",
        "a"
      ],
      "a": 1,
      "why": "회사 이름은 무관사예요."
    },
    {
      "t": "mc",
      "q": "I subscribe to ___ New York Times.",
      "o": [
        "the",
        "—",
        "a"
      ],
      "a": 0,
      "why": "신문 이름은 the예요."
    },
    {
      "t": "order",
      "ko": "스미스 가족은 메이플가에 살아.",
      "w": [
        "The",
        "Smiths",
        "live",
        "on",
        "Maple",
        "Street."
      ]
    },
    {
      "t": "order",
      "ko": "필리핀에 가 본 적 없어.",
      "w": [
        "I've",
        "never",
        "been",
        "to",
        "the",
        "Philippines."
      ]
    },
    {
      "t": "spot",
      "s": "We flew over the Lake Michigan.",
      "bad": [
        3
      ],
      "fix": "We flew over Lake Michigan.",
      "why": "Lake + 이름은 무관사예요."
    },
    {
      "t": "spot",
      "s": "We went camping in Rocky Mountains.",
      "bad": [
        4
      ],
      "fix": "We went camping in the Rocky Mountains.",
      "why": "산맥 이름(복수형)엔 the가 붙어요."
    },
    {
      "t": "write",
      "ko": "그녀는 플로리다 대학교를 졸업했어.",
      "a": [
        "She graduated from the University of Florida"
      ]
    },
    {
      "t": "write",
      "ko": "그랜드캐니언 가 봤어?",
      "a": [
        "Have you been to the Grand Canyon / Have you visited the Grand Canyon / Have you ever been to the Grand Canyon"
      ]
    }
  ]
};
