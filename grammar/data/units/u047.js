window.UNITS = window.UNITS || {};
window.UNITS[47] = {
  "num": 47,
  "hook": "남의 말을 전할 때 시제를 한 칸 뒤로. 지금도 사실이면 그대로 둬도 돼요",
  "timeline": {
    "title": "직접 들은 말 → 전하는 말",
    "rows": [
      {
        "label": "그때 말",
        "boxes": [
          "\"I'm tired.\""
        ]
      },
      {
        "label": "전하기",
        "boxes": [
          "She said",
          "(that)",
          "she was tired"
        ],
        "hi": [
          2
        ]
      }
    ]
  },
  "form": {
    "head": [
      "직접 화법",
      "간접 화법 (said 뒤)"
    ],
    "rows": [
      [
        "am / is → was · are → were",
        "\"I'm busy.\" → He said he was busy."
      ],
      [
        "현재 → 과거 · will → would · can → could",
        "\"I'll call you.\" → She said she would call me."
      ],
      [
        "과거 · 현재완료 → had p.p. (그대로도 가능)",
        "\"I've lost my key.\" → He said he had lost his key."
      ],
      [
        "this → that · here → there · today → that day",
        "장소·시간이 달라지면 같이 바꿔요"
      ]
    ],
    "note": "지금도 사실이면 시제를 안 바꿔도 돼요: He said he lives in Seoul. (지금도 서울 삶)",
    "modes": {
      "긍정": [
        "Jun said he **was** hungry.",
        "Mina said she**'d call** me later.",
        "He told me he **had finished** the report."
      ],
      "부정": [
        "She said she **didn't like** horror movies.",
        "He said he **couldn't come**.",
        "They said they **hadn't seen** the email."
      ],
      "의문": [
        "What did she say?",
        "Did he say why he **was** late?",
        "What did the doctor tell you?"
      ]
    }
  },
  "points": [
    {
      "h": "시제를 한 칸 뒤로",
      "body": "말한 시점이 과거면, 전하는 내용도 과거 쪽으로 한 칸 옮겨요.",
      "ex": [
        [
          "\"I**'m** tired.\" → Mina said (that) she **was** tired.",
          "미나가 피곤하다고 했어."
        ],
        [
          "\"I**'ll** help you.\" → Jun said he **would** help me.",
          "준이 도와주겠다고 했어."
        ],
        [
          "\"I **can't** swim.\" → She said she **couldn't** swim.",
          "그녀는 수영을 못 한다고 했어."
        ]
      ]
    },
    {
      "h": "지금도 사실이면 그대로",
      "body": "전하는 내용이 지금도 여전히 사실이면 시제를 바꾸지 않아도 돼요.",
      "ex": [
        [
          "Jun said he **lives** in Busan. (지금도 부산에 삶)",
          "준이 부산에 산다고 했어."
        ],
        [
          "The teacher said the Earth **goes** around the sun.",
          "선생님이 지구는 태양 주위를 돈다고 했어."
        ]
      ]
    },
    {
      "h": "대명사와 시간 표현도 바꾸기",
      "body": "말한 사람, 장소, 날짜가 달라지면 그에 맞게 바꿔요.",
      "ex": [
        [
          "\"I'll see **you tomorrow**.\" → He said he'd see **me the next day**.",
          "그가 다음 날 보자고 했어."
        ],
        [
          "\"I love **this** place.\" → She said she loved **that** place.",
          "그녀는 그곳이 너무 좋다고 했어."
        ]
      ],
      "vs": [
        [
          "He said me that he was busy.",
          "He told me that he was busy. / He said that he was busy."
        ]
      ]
    }
  ],
  "traps": [
    "said 뒤에 바로 사람이 오지 않아요: said to me / told me (Unit 48).",
    "that은 말할 때 거의 빼요: She said she was tired."
  ],
  "next": [
    48,
    50
  ],
  "exercises": [
    {
      "id": "47.1",
      "instr": "들은 말을 He said / She said로 전하세요.",
      "items": [
        {
          "n": 1,
          "ex": true,
          "q": "Jun: \"I'm hungry.\"\nJun said he ___ hungry.",
          "a": [
            "was"
          ]
        },
        {
          "n": 2,
          "q": "Mina: \"I don't like coffee.\"\nMina said she ___ coffee.",
          "a": [
            "didn't like / did not like"
          ]
        },
        {
          "n": 3,
          "q": "Jun: \"I'll call you tonight.\"\nJun said he ___ me that night.",
          "a": [
            "would call / 'd call"
          ]
        },
        {
          "n": 4,
          "q": "Mina: \"I can't come to the party.\"\nMina said she ___ to the party.",
          "a": [
            "couldn't come / could not come"
          ]
        },
        {
          "n": 5,
          "q": "Jun: \"I've lost my phone.\"\nJun said he ___ his phone.",
          "a": [
            "had lost / 'd lost"
          ]
        },
        {
          "n": 6,
          "q": "Mina: \"I'm working from home today.\"\nMina said she ___ from home that day.",
          "a": [
            "was working"
          ]
        },
        {
          "n": 7,
          "q": "Jun: \"I saw the movie last week.\"\nJun said he ___ the movie the week before.",
          "a": [
            "had seen / 'd seen / saw"
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "t": "mc",
      "q": "\"I'm busy.\" → She said she ___ busy.",
      "o": [
        "is being",
        "was",
        "has been"
      ],
      "a": 1,
      "why": "말한 시점이 과거라 am → was예요."
    },
    {
      "t": "mc",
      "q": "\"I will help you.\" → He said he ___ help me.",
      "o": [
        "will",
        "would",
        "can"
      ],
      "a": 1,
      "why": "will은 would로 바뀌어요."
    },
    {
      "t": "mc",
      "q": "He said ___ he was tired.",
      "o": [
        "me",
        "to me that",
        "me that"
      ],
      "a": 1,
      "why": "say 뒤에 사람을 쓰려면 to가 필요해요."
    },
    {
      "t": "order",
      "ko": "미나가 피곤하다고 했어.",
      "w": [
        "Mina",
        "said",
        "she",
        "was",
        "tired."
      ]
    },
    {
      "t": "order",
      "ko": "준이 도와주겠다고 했어.",
      "w": [
        "Jun",
        "said",
        "he",
        "would",
        "help",
        "me."
      ]
    },
    {
      "t": "order",
      "ko": "그녀는 수영을 못 한다고 했어.",
      "w": [
        "She",
        "said",
        "she",
        "couldn't",
        "swim."
      ]
    },
    {
      "t": "spot",
      "s": "He said me that he was hungry.",
      "bad": [
        1,
        2
      ],
      "fix": "He told me that he was hungry.",
      "why": "said 뒤에 바로 사람(me)이 올 수 없어요."
    },
    {
      "t": "spot",
      "s": "She said she will call me the next day.",
      "bad": [
        3
      ],
      "fix": "She said she would call me the next day.",
      "why": "과거에 한 말이라 will → would예요."
    },
    {
      "t": "write",
      "ko": "그는 배고프다고 했어.",
      "a": [
        "He said he was hungry / He said that he was hungry / He told me he was hungry"
      ]
    },
    {
      "t": "write",
      "ko": "그녀는 못 온다고 했어.",
      "a": [
        "She said she couldn't come / She said that she couldn't come / She said she could not come / She told me she couldn't come"
      ]
    },
    {
      "t": "write",
      "ko": "준은 휴대폰을 잃어버렸다고 했어.",
      "a": [
        "Jun said he had lost his phone / Jun said he'd lost his phone / Jun said he lost his phone / Jun said that he had lost his phone"
      ]
    }
  ]
};
