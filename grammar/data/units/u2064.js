window.UNITS = window.UNITS || {};
window.UNITS[2064] = {
  "num": 2064,
  "hook": "조동사 뒤 생략: 앞에서 나온 동사구는 조동사만 남기고 지워요. 완료·진행은 어디까지 남길지 주의",
  "timeline": {
    "title": "남기는 조동사",
    "rows": [
      {
        "label": "기본",
        "boxes": [
          "\"Can you help?\"",
          "\"Sure, I",
          "can.\""
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "완료",
        "boxes": [
          "\"Have you eaten?\"",
          "\"Yes, I",
          "have.\""
        ],
        "hi": [
          2
        ]
      },
      {
        "label": "be",
        "boxes": [
          "She's tired, and",
          "so am I."
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "원래",
      "생략"
    ],
    "rows": [
      [
        "I can't swim, but she can swim.",
        "… but she can."
      ],
      [
        "He hasn't called, but he should have called.",
        "… but he should have."
      ],
      [
        "I'm not busy, but Jake is busy.",
        "… but Jake is."
      ],
      [
        "You don't have to come, but you can come if you want to come.",
        "… but you can if you want to."
      ],
      [
        "완료 질문의 짧은 대답 (미국)",
        "\"Have you finished?\" \"Yes, I have.\" (I have done 영국식 ✗)"
      ],
      [
        "강조 축약 금지",
        "Yes, I have. (Yes, I've ✗)"
      ]
    ],
    "note": "미국 영어는 조동사 뒤에 done / do를 붙이지 않아요: I might (do 영국식)",
    "modes": {
      "긍정": [
        "\"Will you be there?\" \"I **will**.\"",
        "I didn't go, but I **should have**.",
        "\"Is it raining?\" \"It **might be**.\""
      ],
      "부정": [
        "I wanted to help, but I **couldn't**.",
        "\"Are you coming?\" \"I'm **not**.\"",
        "He said he'd call, but he **hasn't**."
      ],
      "의문": [
        "I'm going. **Are** you?",
        "I've tried it. **Have** you?",
        "She can drive, **can't** she?"
      ]
    }
  },
  "points": [
    {
      "h": "되돌려 묻기",
      "body": "앞 문장을 받아 조동사만으로 되물어요.",
      "ex": [
        [
          "I've never been to Vegas. **Have** you?",
          "나 베가스 안 가 봤어. 너는?"
        ],
        [
          "I didn't want to go, but I **had to**.",
          "가기 싫었는데 가야 했어."
        ],
        [
          "\"Did you lock the door?\" \"I **think so**… I **may not have**.\"",
          "\"문 잠갔어?\" \"그런 것 같은데… 안 잠갔을 수도.\""
        ]
      ],
      "vs": [
        [
          "\"Have you finished?\" \"Yes, I've.\"",
          "\"Have you finished?\" \"Yes, I have.\""
        ]
      ]
    },
    {
      "h": "be 동사는 남겨요",
      "body": "앞 문장이 be동사면 생략 문장에도 be동사를 남겨요. 일반동사면 do/does/did로 받아요.",
      "ex": [
        [
          "I'm not hungry, but Jake **is**.",
          "난 배 안 고픈데 제이크는 고파."
        ],
        [
          "She likes jazz, and so **does** her husband.",
          "그녀는 재즈를 좋아하고 남편도 그래."
        ]
      ],
      "vs": [
        [
          "I'm tired, and so do you.",
          "I'm tired, and so are you."
        ]
      ]
    },
    {
      "h": "완료형 생략",
      "body": "should have p.p. 같은 완료 표현은 조동사 + have까지 남겨요.",
      "ex": [
        [
          "\"Did you call her?\" \"No, but I **should have**.\"",
          "\"그녀한테 전화했어?\" \"아니, 했어야 했는데.\""
        ],
        [
          "I haven't finished yet, but I **will have** by Friday.",
          "아직 못 끝냈는데 금요일까진 끝낼 거야."
        ]
      ],
      "vs": [
        [
          "\"Did you study?\" \"No, but I should.\" (과거 후회면)",
          "\"Did you study?\" \"No, but I should have.\""
        ]
      ]
    }
  ],
  "traps": [
    "Unit 2065: to 생략",
    "Basic Unit 41"
  ],
  "next": [
    2065,
    2062
  ],
  "exercises": [
    {
      "id": "A64.1",
      "instr": "생략하고 조동사만 남겨 완성하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "I can't speak French, but my sister ___ .",
          "a": [
            "can"
          ]
        },
        {
          "n": 2,
          "q": "He hasn't apologized, but he really ___ . (should + 완료)",
          "a": [
            "should have"
          ]
        },
        {
          "n": 3,
          "q": "\"Are you tired?\" \"Yes, I ___ .\"",
          "a": [
            "am"
          ]
        },
        {
          "n": 4,
          "q": "I've seen the movie three times. ___ you?",
          "a": [
            "Have"
          ]
        },
        {
          "n": 5,
          "q": "I didn't want to work on Sunday, but I ___ .",
          "a": [
            "had to"
          ]
        },
        {
          "n": 6,
          "q": "\"Will it be ready by Friday?\" \"It ___ . I'm not sure.\"",
          "a": [
            "might / may / might be / may be"
          ]
        }
      ]
    },
    {
      "id": "A64.2",
      "instr": "앞 내용을 생략하고 조동사·be 동사로 짧게 답하세요.",
      "items": [
        {
          "n": 1,
          "q": "\"Is Mina coming?\" \"I think she ___ .\"",
          "a": [
            "is"
          ]
        },
        {
          "n": 2,
          "q": "He said he'd help, but he ___ . (안 했음)",
          "a": [
            "didn't / hasn't"
          ]
        },
        {
          "n": 3,
          "q": "\"Have you ever been to Alaska?\" \"No, but my parents ___ .\"",
          "a": [
            "have"
          ]
        },
        {
          "n": 4,
          "q": "\"Did you tell him?\" \"No, but I ___ . (했어야 했는데)\"",
          "a": [
            "should have"
          ]
        },
        {
          "n": 5,
          "q": "I'm not good at math, but my brother ___ .",
          "a": [
            "is"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "\"Have you been to Alaska?\" \"Yes, I ___ .\"",
      "o": [
        "'ve",
        "have",
        "have done"
      ],
      "a": 1,
      "why": "끝에 오는 조동사는 줄이지 않아요 (미국식)."
    },
    {
      "t": "mc",
      "q": "I didn't call her, but I ___ .",
      "o": [
        "should",
        "should have",
        "should called"
      ],
      "a": 1,
      "why": "과거 일 → should have예요."
    },
    {
      "t": "mc",
      "q": "\"Are you coming?\" \"I'm ___ .\"",
      "o": [
        "no",
        "not",
        "don't"
      ],
      "a": 1,
      "why": "be 동사 + not이에요."
    },
    {
      "t": "order",
      "ko": "가기 싫었는데 가야 했어.",
      "w": [
        "I",
        "didn't",
        "want",
        "to",
        "go,",
        "but",
        "I",
        "had",
        "to."
      ]
    },
    {
      "t": "order",
      "ko": "나 베가스 안 가 봤어. 너는?",
      "w": [
        "I've",
        "never",
        "been",
        "to",
        "Vegas.",
        "Have",
        "you?"
      ]
    },
    {
      "t": "spot",
      "s": "\"Can you swim?\" \"Yes, I can swimming.\"",
      "bad": [
        6
      ],
      "fix": "\"Can you swim?\" \"Yes, I can.\"",
      "why": "조동사 뒤 동사를 생략해요."
    },
    {
      "t": "spot",
      "s": "\"Are you ready?\" \"Yes, I do.\"",
      "bad": [
        5
      ],
      "fix": "\"Are you ready?\" \"Yes, I am.\"",
      "why": "be동사 질문엔 be동사로 답해요."
    },
    {
      "t": "write",
      "ko": "그는 전화한다고 했는데 안 했어.",
      "a": [
        "He said he'd call, but he hasn't / He said he would call, but he didn't / He said he'd call, but he didn't"
      ]
    },
    {
      "t": "write",
      "ko": "도와주고 싶었는데 못 했어.",
      "a": [
        "I wanted to help, but I couldn't / I wanted to help but I couldn't"
      ]
    }
  ]
};
