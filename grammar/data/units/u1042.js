window.UNITS = window.UNITS || {};
window.UNITS[1042] = {
  "num": 1042,
  "hook": "\"You have? / Have you?\" 짧은 되물음으로 맞장구, \"…, isn't it?\" 꼬리질문으로 동의 구하기",
  "timeline": {
    "title": "맞장구와 꼬리질문",
    "rows": [
      {
        "label": "맞장구",
        "boxes": [
          "\"I've lost my phone.\"",
          "\"You have?",
          "Oh no!\""
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "꼬리 (긍정→부정)",
        "boxes": [
          "It's cold,",
          "isn't it?"
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "꼬리 (부정→긍정)",
        "boxes": [
          "You aren't busy,",
          "are you?"
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "",
      "모양",
      "예"
    ],
    "rows": [
      [
        "맞장구 (놀람·관심)",
        "You have? / Have you? / You are? / Is it? / Did you?",
        "\"I met Jake.\" \"Did you?\""
      ],
      [
        "꼬리질문: 긍정문",
        "…, 부정 조동사 + 대명사?",
        "You live here, don't you?"
      ],
      [
        "꼬리질문: 부정문",
        "…, 긍정 조동사 + 대명사?",
        "He can't swim, can he?"
      ],
      [
        "I am",
        "…, aren't I?",
        "I'm right, aren't I?"
      ]
    ],
    "note": "꼬리질문 끝을 내리면 '그렇지?'(확인), 올리면 '정말?'(질문)",
    "modes": {
      "긍정": [
        "The movie was great, **wasn't it**?",
        "You know Emily, **don't you**?",
        "She's from Texas, **isn't she**?"
      ],
      "부정": [
        "You didn't call me, **did you**?",
        "It isn't far, **is it**?",
        "They haven't left, **have they**?"
      ],
      "의문": [
        "\"I'm getting married.\" \"**You are**? Congratulations!\"",
        "\"Jun can speak French.\" \"**Can he**?\"",
        "\"I didn't sleep at all.\" \"**You didn't**?\""
      ]
    }
  },
  "points": [
    {
      "h": "스몰토크",
      "body": "날씨나 공통 화제에 동의를 구할 때 꼬리질문을 써요.",
      "ex": [
        [
          "Nice day, **isn't it**?",
          "날씨 좋죠?"
        ],
        [
          "You're new here, **aren't you**?",
          "여기 새로 오셨죠?"
        ],
        [
          "\"I just got a puppy.\" \"**You did**? What's its name?\"",
          "\"강아지 생겼어.\" \"진짜? 이름이 뭐야?\""
        ]
      ],
      "vs": [
        [
          "You live in Seoul, isn't it?",
          "You live in Seoul, don't you?"
        ]
      ]
    },
    {
      "h": "되묻기로 반응하기",
      "body": "상대 말에 놀라거나 관심을 보일 때 You do? / Did you? / Are you?처럼 짧게 되물어요.",
      "ex": [
        [
          "\"I'm from Alaska.\" \"**Are you?** Cool!\"",
          "\"알래스카 출신이야.\" \"그래? 멋지다!\""
        ],
        [
          "\"I met Taylor Swift.\" \"**You did?** Wow!\"",
          "\"테일러 스위프트 만났어.\" \"정말? 와!\""
        ]
      ],
      "vs": [
        [
          "\"I'm tired.\" \"Do you?\"",
          "\"I'm tired.\" \"Are you?\""
        ]
      ]
    },
    {
      "h": "부가의문문: 긍정 → 부정 꼬리",
      "body": "확인할 때 긍정문 뒤엔 부정 꼬리, 부정문 뒤엔 긍정 꼬리를 붙여요.",
      "ex": [
        [
          "It's hot, **isn't it**?",
          "덥다, 그치?"
        ],
        [
          "You don't eat meat, **do you**?",
          "너 고기 안 먹지, 그치?"
        ]
      ],
      "vs": [
        [
          "She likes jazz, isn't she?",
          "She likes jazz, doesn't she?"
        ]
      ]
    }
  ],
  "traps": [
    "Unit 41",
    "Unit 43"
  ],
  "next": [
    1041,
    1043
  ],
  "exercises": [
    {
      "id": "B42.1",
      "instr": "Emily가 처음 만난 Jun에게 말해요. 꼬리질문을 붙이세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "You're Mina's brother, ___ ?",
          "a": [
            "aren't you"
          ]
        },
        {
          "n": 2,
          "q": "You live in Seoul, ___ ?",
          "a": [
            "don't you"
          ]
        },
        {
          "n": 3,
          "q": "You weren't at the party last week, ___ ?",
          "a": [
            "were you"
          ]
        },
        {
          "n": 4,
          "q": "You can speak English very well, ___ ?",
          "a": [
            "can't you"
          ]
        },
        {
          "n": 5,
          "q": "This is your first time in New York, ___ ?",
          "a": [
            "isn't it"
          ]
        },
        {
          "n": 6,
          "q": "You haven't tried a bagel yet, ___ ?",
          "a": [
            "have you"
          ]
        }
      ]
    },
    {
      "id": "B42.2",
      "instr": "되묻기 또는 부가의문문을 완성하세요.",
      "items": [
        {
          "n": 1,
          "q": "\"I can speak four languages.\" \"___ you? That's amazing!\"",
          "a": [
            "Can"
          ]
        },
        {
          "n": 2,
          "q": "You're from Texas, ___ ?",
          "a": [
            "aren't you"
          ]
        },
        {
          "n": 3,
          "q": "They didn't come, ___ ?",
          "a": [
            "did they"
          ]
        },
        {
          "n": 4,
          "q": "\"I've been to Paris.\" \"___ you?\"",
          "a": [
            "Have"
          ]
        },
        {
          "n": 5,
          "q": "It's a beautiful day, ___ ?",
          "a": [
            "isn't it"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "It's hot today, ___ ?",
      "o": [
        "is it",
        "isn't it",
        "doesn't it"
      ],
      "a": 1,
      "why": "긍정 be → isn't it?예요."
    },
    {
      "t": "mc",
      "q": "You didn't see him, ___ ?",
      "o": [
        "did you",
        "didn't you",
        "do you"
      ],
      "a": 0,
      "why": "부정 → 긍정 꼬리예요."
    },
    {
      "t": "mc",
      "q": "\"I've been to Brazil.\" \"___ ? When?\"",
      "o": [
        "You did",
        "You have",
        "You are"
      ],
      "a": 1,
      "why": "have로 말했으니 You have?예요."
    },
    {
      "t": "order",
      "ko": "날씨 좋죠?",
      "w": [
        "Nice",
        "day,",
        "isn't",
        "it?"
      ]
    },
    {
      "t": "order",
      "ko": "여기 새로 오셨죠?",
      "w": [
        "You're",
        "new",
        "here,",
        "aren't",
        "you?"
      ]
    },
    {
      "t": "spot",
      "s": "You like sushi, isn't it?",
      "bad": [
        3,
        4
      ],
      "fix": "You like sushi, don't you?",
      "why": "like는 do 타입이라 don't you예요."
    },
    {
      "t": "spot",
      "s": "You're coming tonight, don't you?",
      "bad": [
        3
      ],
      "fix": "You're coming tonight, aren't you?",
      "why": "be동사 문장엔 be동사 꼬리예요."
    },
    {
      "t": "write",
      "ko": "그는 수영 못 하지, 그렇지?",
      "a": [
        "He can't swim, can he / He cannot swim, can he"
      ]
    },
    {
      "t": "write",
      "ko": "너 나한테 전화 안 했지, 그렇지?",
      "a": [
        "You didn't call me, did you / You did not call me, did you"
      ]
    }
  ]
};
