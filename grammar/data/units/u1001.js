window.UNITS = window.UNITS || {};
window.UNITS[1001] = {
  "num": 1001,
  "hook": "단어는 다 있는데 동사가 없을 때, 주어 뒤에 be동사(am/is/are)를 넣으면 문장이 돼요",
  "timeline": {
    "title": "주어에 맞는 be동사",
    "rows": [
      {
        "label": "나",
        "boxes": [
          "I",
          "am",
          "Mina."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "3인칭 단수",
        "boxes": [
          "He / She / It",
          "is",
          "from Seoul."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "나머지",
        "boxes": [
          "You / We / They",
          "are",
          "late."
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "주어",
      "긍정",
      "줄임",
      "부정"
    ],
    "rows": [
      [
        "I",
        "I am",
        "I'm",
        "I'm not"
      ],
      [
        "he / she / it",
        "he is",
        "he's",
        "he isn't / he's not"
      ],
      [
        "you / we / they",
        "you are",
        "you're",
        "you aren't / you're not"
      ]
    ],
    "note": "패턴 3가지: be + 명사 (I'm a nurse.) / be + 형용사 (I'm hungry.) / be + 장소 (She's at work.)",
    "modes": {
      "긍정": [
        "I'**m** hungry.",
        "My father **is** a doctor.",
        "We'**re** from Korea."
      ],
      "부정": [
        "I'**m not** tired.",
        "It **isn't** cold today.",
        "They **aren't** at home."
      ],
      "의문": [
        "**Are** you OK?",
        "**Is** he American?",
        "**Are** they your friends?"
      ]
    }
  },
  "points": [
    {
      "h": "자기소개는 be동사로",
      "body": "이름, 나이, 출신, 직업 모두 be동사로 말해요. 나이에 years old는 빼도 돼요.",
      "ex": [
        [
          "My name **is** Mina. I'**m** 22.",
          "내 이름은 미나야. 22살이야."
        ],
        [
          "I'**m** Korean. I'**m** a student.",
          "나는 한국인이고 학생이야."
        ],
        [
          "John **is** afraid of dogs.",
          "존은 개를 무서워해."
        ]
      ],
      "vs": [
        [
          "I 22 years old.",
          "I'm 22. / I'm 22 years old."
        ]
      ]
    },
    {
      "h": "줄임말: I'm / you're / he's",
      "body": "회화에서는 거의 항상 줄여 말해요. 부정은 isn't / aren't, 그리고 I'm not이에요 (I amn't ✗).",
      "ex": [
        [
          "**I'm** from Korea. **She's** my sister.",
          "나는 한국 출신이야. 그녀는 내 여동생이야."
        ],
        [
          "I'**m not** hungry. We **aren't** ready.",
          "나 배 안 고파. 우리 준비 안 됐어."
        ]
      ],
      "vs": [
        [
          "I amn't tired.",
          "I'm not tired."
        ]
      ]
    },
    {
      "h": "be + 형용사 / 장소 / 나이",
      "body": "be동사 뒤에는 상태(형용사), 장소, 나이가 와요. 나이는 I'm 25 (years old)예요.",
      "ex": [
        [
          "It'**s cold** today.",
          "오늘 추워."
        ],
        [
          "My keys **are in my bag**. I'**m 30**.",
          "열쇠는 가방에 있어. 나는 서른 살이야."
        ]
      ],
      "vs": [
        [
          "I have 30 years.",
          "I'm 30. / I'm 30 years old."
        ]
      ]
    }
  ],
  "traps": [
    "I have 22 years (✗) → I'm 22",
    "Unit 2: 의문문"
  ],
  "next": [
    1002,
    1003
  ],
  "exercises": [
    {
      "id": "B1.1",
      "instr": "Mina가 미국 친구 Emily에게 자기소개를 해요. am / is / are를 넣으세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Hi! My name ___ Mina.",
          "a": [
            "is"
          ]
        },
        {
          "n": 2,
          "q": "I ___ from Busan, but I live in Seoul now.",
          "a": [
            "am / 'm"
          ]
        },
        {
          "n": 3,
          "q": "My brother Jun ___ 25. He's a nurse.",
          "a": [
            "is"
          ]
        },
        {
          "n": 4,
          "q": "My parents ___ teachers.",
          "a": [
            "are"
          ]
        },
        {
          "n": 5,
          "q": "We ___ (not) rich, but we're happy.",
          "a": [
            "aren't / are not / 're not"
          ]
        },
        {
          "n": 6,
          "q": "My apartment ___ small, but it ___ near the subway.",
          "a": [
            "is",
            "is / 's"
          ]
        }
      ]
    },
    {
      "id": "B1.2",
      "instr": "am / is / are / 'm not / isn't / aren't 중 알맞게 넣으세요.",
      "items": [
        {
          "n": 1,
          "q": "My brother ___ a nurse.",
          "a": [
            "is / 's"
          ]
        },
        {
          "n": 2,
          "q": "We ___ late. We're early!",
          "a": [
            "aren't / are not / 're not"
          ]
        },
        {
          "n": 3,
          "q": "I ___ from Chicago. I'm from Denver.",
          "a": [
            "'m not / am not"
          ]
        },
        {
          "n": 4,
          "q": "The stores ___ open on Sunday.",
          "a": [
            "are / aren't"
          ]
        },
        {
          "n": 5,
          "q": "It ___ very hot today. Let's go to the beach.",
          "a": [
            "is / 's"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "My sister ___ a nurse.",
      "o": [
        "am",
        "is",
        "are"
      ],
      "a": 1,
      "why": "my sister = she → is예요."
    },
    {
      "t": "mc",
      "q": "I ___ 30.",
      "o": [
        "am",
        "have",
        "is"
      ],
      "a": 0,
      "why": "나이는 be동사로 말해요."
    },
    {
      "t": "mc",
      "q": "They ___ at home. They're at work.",
      "o": [
        "isn't",
        "aren't",
        "not"
      ],
      "a": 1,
      "why": "they의 부정은 aren't예요."
    },
    {
      "t": "order",
      "ko": "나 배고파.",
      "w": [
        "I'm",
        "hungry."
      ]
    },
    {
      "t": "order",
      "ko": "존은 개를 무서워해.",
      "w": [
        "John",
        "is",
        "afraid",
        "of",
        "dogs."
      ]
    },
    {
      "t": "spot",
      "s": "My parents is teachers.",
      "bad": [
        2
      ],
      "fix": "My parents are teachers.",
      "why": "my parents = they → are예요."
    },
    {
      "t": "spot",
      "s": "I am have 25 years old.",
      "bad": [
        2
      ],
      "fix": "I am 25 years old.",
      "why": "나이는 be동사로 말해요. have는 쓰지 않아요."
    },
    {
      "t": "write",
      "ko": "나는 늦지 않았어.",
      "a": [
        "I'm not late / I am not late"
      ]
    },
    {
      "t": "write",
      "ko": "우리 아빠는 의사야.",
      "a": [
        "My father is a doctor / My dad is a doctor / My father's a doctor / My dad's a doctor"
      ]
    }
  ]
};
