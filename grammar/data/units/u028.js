window.UNITS = window.UNITS || {};
window.UNITS[28] = {
  "num": 28,
  "hook": "증거를 보고 확신하는 추측. 분명 그렇다면 must, 그럴 리 없다면 can't",
  "timeline": {
    "title": "얼마나 확신하나",
    "left": "0% 그럴 리 없음",
    "right": "100% 분명함",
    "scale": [
      {
        "v": 5,
        "label": "can't",
        "sub": "그럴 리 없어"
      },
      {
        "v": 50,
        "label": "may · might · could",
        "sub": "그럴 수도 (Unit 29)"
      },
      {
        "v": 95,
        "label": "must",
        "sub": "분명 그럴 거야"
      }
    ]
  },
  "form": {
    "head": [
      "",
      "지금에 대한 추측",
      "과거에 대한 추측"
    ],
    "rows": [
      [
        "거의 확실",
        "must be / must + 원형",
        "must have + p.p."
      ],
      [
        "그럴 리 없음",
        "can't be / can't + 원형",
        "can't have / couldn't have + p.p."
      ]
    ],
    "note": "추측의 must의 반대는 보통 can't예요 (✗ mustn't). 미국 영어에서는 must not(축약 없이)도 '~가 아닌가 봐'라는 약한 부정 추측으로 써요: She must not be home.",
    "modes": {
      "긍정": [
        "You **must be** tired after that flight.",
        "She **must know** the answer. She's an expert.",
        "They **must have left** already."
      ],
      "부정": [
        "That **can't be** Jun. He's in Busan.",
        "You **can't be** serious!",
        "She **can't have seen** us."
      ],
      "의문": [
        "Who **can** that **be** at this hour?",
        "**Can** it really **be** true?",
        "Where **can** he **have gone**?"
      ]
    }
  },
  "points": [
    {
      "h": "must: 분명 그럴 거야",
      "body": "근거를 보고 '틀림없이 ~이다'라고 결론 내릴 때예요.",
      "ex": [
        [
          "You've been working for 12 hours. You **must be** exhausted.",
          "12시간째 일했잖아. 엄청 피곤하겠다."
        ],
        [
          "The lights are off. They **must be** asleep.",
          "불이 꺼져 있네. 다들 자나 봐."
        ],
        [
          "Jun has three cars. He **must earn** a lot of money.",
          "준은 차가 세 대야. 돈을 많이 버나 봐."
        ]
      ]
    },
    {
      "h": "can't: 그럴 리 없어",
      "body": "근거를 보고 '절대 아니다'라고 결론 내릴 때예요.",
      "ex": [
        [
          "That **can't be** Mina. She's in London this week.",
          "저 사람 미나일 리 없어. 이번 주에 런던에 있거든."
        ],
        [
          "You've just eaten! You **can't be** hungry already.",
          "방금 먹었잖아! 벌써 배고플 리가 없어."
        ]
      ],
      "vs": [
        [
          "She's at work, so she mustn't be at home.",
          "She's at work, so she can't be at home."
        ]
      ]
    },
    {
      "h": "과거 추측: must have / can't have",
      "body": "과거 일을 추측할 땐 have + p.p.를 붙여요.",
      "ex": [
        [
          "The ground is wet. It **must have rained** last night.",
          "땅이 젖었어. 어젯밤에 비가 왔나 봐."
        ],
        [
          "I can't find my keys. I **must have left** them at the office.",
          "열쇠가 없어. 사무실에 두고 왔나 봐."
        ],
        [
          "She **can't have heard** me. She didn't even look up.",
          "걔가 내 말을 들었을 리 없어. 쳐다보지도 않았거든."
        ]
      ]
    }
  ],
  "traps": [
    "진행 중인 일 추측은 must be -ing: He must be working. (지금 일하고 있나 봐)",
    "의무의 must(Unit 31)와 추측의 must는 뜻이 달라요. 문맥으로 구분하세요."
  ],
  "next": [
    29,
    31
  ],
  "exercises": [
    {
      "id": "28.1",
      "instr": "must 또는 can't + be / 동사로 추측하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "You've been traveling all day. You ___ tired.",
          "a": [
            "must be"
          ]
        },
        {
          "n": 2,
          "q": "That ___ Jun's car. He sold it last year.",
          "a": [
            "can't be / cannot be"
          ]
        },
        {
          "n": 3,
          "q": "Mina speaks perfect Spanish. She ___ (live) in Spain.",
          "a": [
            "must have lived / must've lived"
          ]
        },
        {
          "n": 4,
          "q": "You've just had lunch. You ___ hungry again!",
          "a": [
            "can't be / cannot be"
          ]
        },
        {
          "n": 5,
          "q": "The phone is ringing and nobody's answering. They ___ out.",
          "a": [
            "must be"
          ]
        },
        {
          "n": 6,
          "q": "He's wearing a suit. He ___ (go) to a job interview.",
          "a": [
            "must be going"
          ]
        }
      ]
    },
    {
      "id": "28.2",
      "instr": "must have / can't have + p.p.로 과거를 추측하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "The streets are wet. It ___ (rain) last night.",
          "a": [
            "must have rained / must've rained"
          ]
        },
        {
          "n": 2,
          "q": "I can't find my phone. I ___ (leave) it in the taxi.",
          "a": [
            "must have left / must've left"
          ]
        },
        {
          "n": 3,
          "q": "Jun ___ (see) us. He walked right past without saying hi.",
          "a": [
            "can't have seen / couldn't have seen"
          ]
        },
        {
          "n": 4,
          "q": "She passed the exam easily. She ___ (study) really hard.",
          "a": [
            "must have studied / must've studied"
          ]
        },
        {
          "n": 5,
          "q": "The door was locked. The thief ___ (come) in through the door.",
          "a": [
            "can't have come / couldn't have come"
          ]
        },
        {
          "n": 6,
          "q": "There's nobody here. Everyone ___ (go) home already.",
          "a": [
            "must have gone / must've gone"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "He's been running for an hour. He ___ be tired.",
      "o": [
        "can't",
        "must",
        "mustn't"
      ],
      "a": 1,
      "why": "근거를 보고 분명하다고 추측하면 must예요."
    },
    {
      "t": "mc",
      "q": "That ___ be true. I saw him yesterday!",
      "o": [
        "mustn't",
        "can't",
        "must"
      ],
      "a": 1,
      "why": "'그럴 리 없다'는 can't예요."
    },
    {
      "t": "mc",
      "q": "I can't find my wallet. I must ___ it at home.",
      "o": [
        "leave",
        "have left",
        "left"
      ],
      "a": 1,
      "why": "과거 추측은 must have p.p.예요."
    },
    {
      "t": "order",
      "ko": "엄청 피곤하겠다.",
      "w": [
        "You",
        "must",
        "be",
        "exhausted."
      ]
    },
    {
      "t": "order",
      "ko": "어젯밤에 비가 왔나 봐.",
      "w": [
        "It",
        "must",
        "have",
        "rained",
        "last",
        "night."
      ]
    },
    {
      "t": "order",
      "ko": "저 사람 미나일 리 없어.",
      "w": [
        "That",
        "can't",
        "be",
        "Mina."
      ]
    },
    {
      "t": "spot",
      "s": "She's in Paris, so she mustn't be at home.",
      "bad": [
        5
      ],
      "fix": "She's in Paris, so she can't be at home.",
      "why": "'그럴 리 없다' 추측은 can't예요."
    },
    {
      "t": "spot",
      "s": "They must have leave already.",
      "bad": [
        3
      ],
      "fix": "They must have left already.",
      "why": "must have 뒤에는 과거분사예요."
    },
    {
      "t": "write",
      "ko": "농담이지?",
      "a": [
        "You must be joking / You must be kidding / You can't be serious"
      ]
    },
    {
      "t": "write",
      "ko": "열쇠를 사무실에 두고 왔나 봐.",
      "a": [
        "I must have left my keys at the office / I must've left my keys at the office / I must have left my keys in the office / I must have left the keys at the office"
      ]
    },
    {
      "t": "write",
      "ko": "걔가 그 말을 했을 리 없어.",
      "a": [
        "He can't have said that / She can't have said that / He couldn't have said that / She couldn't have said that"
      ]
    }
  ]
};
