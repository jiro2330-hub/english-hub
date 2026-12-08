window.UNITS = window.UNITS || {};
window.UNITS[2206] = {
  "num": 2206,
  "hook": "간접화법 총정리: say / tell / ask, 시제 한 칸 뒤로, 지금도 사실이면 유지, 보고 동사 패턴, 가정법 현재(that + 원형)",
  "timeline": {
    "title": "전달하기",
    "rows": [
      {
        "label": "진술",
        "boxes": [
          "She said",
          "(that) she was tired."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "질문",
        "boxes": [
          "He asked",
          "if I was free."
        ],
        "hi": [
          1
        ]
      },
      {
        "label": "요청",
        "boxes": [
          "She told me",
          "to wait."
        ],
        "hi": [
          1
        ]
      }
    ]
  },
  "form": {
    "head": [
      "형태",
      "규칙",
      "예"
    ],
    "rows": [
      [
        "say (that) / tell + 사람 (that)",
        "진술",
        "He told me he was moving."
      ],
      [
        "ask + if / wh- + 평서문",
        "질문",
        "She asked where I lived."
      ],
      [
        "tell / ask + 사람 + to",
        "명령·부탁",
        "He asked me to help."
      ],
      [
        "offer / refuse / promise + to",
        "보고 동사 + to",
        "She offered to drive."
      ],
      [
        "deny / admit / suggest + -ing",
        "보고 동사 + -ing",
        "He denied taking it."
      ],
      [
        "suggest / insist + that + 원형",
        "미국식 가정법 현재",
        "I suggest that he leave now."
      ]
    ],
    "note": "will → would, can → could, may → might, must → had to",
    "modes": {
      "긍정": [
        "She **said** she **would** be late.",
        "He **offered to** pay."
      ],
      "부정": [
        "She **told me not to** worry.",
        "He **denied breaking** it."
      ],
      "의문": [
        "She **asked if** I **was** OK.",
        "They **asked where** we **lived**."
      ]
    }
  },
  "points": [
    {
      "h": "지금도 사실이면 그대로",
      "body": "들은 지 얼마 안 됐거나 지금도 사실이면 시제를 안 바꿔도 돼요.",
      "ex": [
        [
          "Mina said she **lives** in Brooklyn. (지금도)",
          "미나는 브루클린에 산대."
        ],
        [
          "He said the earth **goes** around the sun.",
          "그는 지구가 태양 주위를 돈다고 했어."
        ]
      ],
      "vs": [
        [
          "(지난달 들은 말) He said he will visit us.",
          "He said he would visit us."
        ]
      ]
    },
    {
      "h": "suggest 패턴",
      "body": "suggest + -ing / suggest + that + 원형이에요. suggest + 사람 + to ✗",
      "ex": [
        [
          "She **suggested going** to the beach.",
          "그녀가 해변에 가자고 했어."
        ],
        [
          "I **suggest (that)** you **talk** to HR.",
          "인사팀에 얘기해 보세요."
        ]
      ],
      "vs": [
        [
          "He suggested me to see a doctor.",
          "He suggested (that) I see a doctor."
        ]
      ]
    }
  ],
  "traps": [
    "say + 사람 ✗ (said me ✗)",
    "간접 의문은 if / wh- + 평서문 어순"
  ],
  "next": [
    2032,
    2039
  ],
  "exercises": [
    {
      "id": "AR6.1",
      "instr": "간접화법으로 바꾸세요. (지난주에 들은 말)",
      "items": [
        {
          "n": 1,
          "q": "\"I'm tired.\" → She said she ___ tired.",
          "a": [
            "was"
          ]
        },
        {
          "n": 2,
          "q": "\"I'll call you.\" → He said he ___ call me.",
          "a": [
            "would"
          ]
        },
        {
          "n": 3,
          "q": "\"Where do you live?\" → She asked me where I ___ .",
          "a": [
            "lived"
          ]
        },
        {
          "n": 4,
          "q": "\"Are you free?\" → He asked ___ I was free.",
          "a": [
            "if / whether"
          ]
        },
        {
          "n": 5,
          "q": "\"Don't be late.\" → She told me ___ late.",
          "a": [
            "not to be"
          ]
        },
        {
          "n": 6,
          "q": "\"I can't swim.\" → He said he ___ swim.",
          "a": [
            "couldn't / could not"
          ]
        },
        {
          "n": 7,
          "q": "\"I've lost my keys.\" → She said she ___ her keys.",
          "a": [
            "had lost"
          ]
        },
        {
          "n": 8,
          "q": "\"You must wear a badge.\" → They said we ___ wear a badge.",
          "a": [
            "had to / must"
          ]
        }
      ]
    },
    {
      "id": "AR6.2",
      "instr": "괄호의 동사로 전달하세요.",
      "items": [
        {
          "n": 1,
          "q": "\"I'll drive you home.\" → He offered ___ .",
          "a": [
            "to drive me home"
          ]
        },
        {
          "n": 2,
          "q": "\"I didn't take it!\" → She denied ___ .",
          "a": [
            "taking it / having taken it"
          ]
        },
        {
          "n": 3,
          "q": "\"Let's get pizza.\" → He suggested ___ .",
          "a": [
            "getting pizza / that we get pizza"
          ]
        },
        {
          "n": 4,
          "q": "\"I won't help.\" → She refused ___ .",
          "a": [
            "to help"
          ]
        },
        {
          "n": 5,
          "q": "\"Please call me.\" → She asked me ___ .",
          "a": [
            "to call her"
          ]
        },
        {
          "n": 6,
          "q": "The doctor recommended that he ___ (rest) for a week.",
          "a": [
            "rest"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "She ___ me she was pregnant.",
      "o": [
        "said",
        "told",
        "spoke"
      ],
      "a": 1,
      "why": "사람 목적어는 tell이에요."
    },
    {
      "t": "mc",
      "q": "He asked where ___ .",
      "o": [
        "did I live",
        "I lived",
        "I did live"
      ],
      "a": 1,
      "why": "간접 의문은 평서문 어순이에요."
    },
    {
      "t": "mc",
      "q": "They insisted that she ___ .",
      "o": [
        "stays",
        "stay",
        "stayed"
      ],
      "a": 1,
      "why": "insist that + 원형이에요."
    },
    {
      "t": "order",
      "ko": "그녀가 늦을 거라고 했어.",
      "w": [
        "She",
        "said",
        "she",
        "would",
        "be",
        "late."
      ]
    },
    {
      "t": "order",
      "ko": "그가 나한테 기다리라고 했어.",
      "w": [
        "He",
        "told",
        "me",
        "to",
        "wait."
      ]
    },
    {
      "t": "spot",
      "s": "She said me that she was leaving.",
      "bad": [
        1,
        2
      ],
      "fix": "She told me that she was leaving.",
      "why": "사람 목적어가 있으면 told예요."
    },
    {
      "t": "spot",
      "s": "My friend suggested me to try yoga.",
      "bad": [
        3,
        4
      ],
      "fix": "My friend suggested (that) I try yoga.",
      "why": "suggest + 사람 + to ✗예요."
    },
    {
      "t": "write",
      "ko": "그가 나한테 괜찮냐고 물었어.",
      "a": [
        "He asked me if I was OK / He asked me if I was okay / He asked if I was OK / He asked me whether I was OK / He asked if I was okay"
      ]
    },
    {
      "t": "write",
      "ko": "그녀가 운전해 주겠다고 했어.",
      "a": [
        "She offered to drive / She offered to drive me"
      ]
    },
    {
      "t": "write",
      "ko": "그는 그걸 가져간 걸 부인했어.",
      "a": [
        "He denied taking it / He denied having taken it / He denied that he took it"
      ]
    }
  ]
};
