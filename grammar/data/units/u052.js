window.UNITS = window.UNITS || {};
window.UNITS[52] = {
  num: 52,
  hook: "문장 끝에 붙여서 '그렇지?' 하고 확인하는 꼬리 질문. 긍정엔 부정, 부정엔 긍정",
  timeline: { title: "긍정 ↔ 부정을 뒤집어 붙이기", rows: [
    { label: "긍정 문장", boxes: ["It's cold today,", "isn't it?"], hi: [1] },
    { label: "부정 문장", boxes: ["You don't eat meat,", "do you?"], hi: [1] },
    { label: "일반동사", boxes: ["Jun lives here,", "doesn't he?"], hi: [1] }
  ] },
  form: {
    head: ["앞 문장", "꼬리", "예"],
    rows: [
      ["긍정", "부정 꼬리", "You're Korean, aren't you?"],
      ["부정", "긍정 꼬리", "You can't swim, can you?"],
      ["일반동사", "do / does / did", "She likes K-pop, doesn't she?"],
      ["특수", "I am → aren't I? · Let's → shall we? (미국 회화: OK?) · 명령문 → will you?", "I'm right, aren't I?"]
    ],
    note: "끝을 내리면 '그렇지?'(확인), 올리면 '그래?'(진짜 궁금함)",
    modes: {
      "긍정": ["It's a beautiful day, **isn't it**?", "You've met Mina, **haven't you**?", "Jun works here, **doesn't he**?"],
      "부정": ["You aren't busy, **are you**?", "She didn't call, **did she**?", "They can't come, **can they**?"],
      "의문": ["Let's order pizza, **shall we**?", "Close the door, **will you**?", "I'm late, **aren't I**?"]
    }
  },
  points: [
    {
      h: "기본: 반대로 붙이기",
      body: "앞이 긍정이면 부정 꼬리, 앞이 부정이면 긍정 꼬리. 조동사를 그대로 따라가요.",
      ex: [
        ["The movie was great, **wasn't it**?", "영화 좋았지, 그렇지?"],
        ["You haven't seen my keys, **have you**?", "혹시 내 열쇠 못 봤지?"],
        ["Mina can speak Japanese, **can't she**?", "미나 일본어 할 줄 알지?"]
      ]
    },
    {
      h: "일반동사는 do / does / did",
      body: "조동사가 없는 문장은 do로 받아요.",
      ex: [
        ["You live near here, **don't you**?", "너 이 근처 살지?"],
        ["Jun bought a new car, **didn't he**?", "준 새 차 샀지?"]
      ],
      vs: [["You like coffee, isn't it?", "You like coffee, don't you?"]]
    },
    {
      h: "부탁과 공손한 질문",
      body: "부정 문장 + 긍정 꼬리는 조심스러운 부탁이나 질문이 돼요.",
      ex: [
        ["You couldn't lend me 10,000 won, **could you**?", "혹시 만 원만 빌려줄 수 있어?"],
        ["You don't know where the station is, **do you**?", "혹시 역이 어디 있는지 아세요?"],
        ["Pass me the salt, **will you**?", "소금 좀 건네줄래?"]
      ]
    }
  ],
  traps: [
    "never, nobody, hardly는 부정이라 긍정 꼬리: You never call me, do you?",
    "this/that은 꼬리에서 it으로: That's your bag, isn't it?"
  ],
  next: [51, 49],
  exercises: [
    {
      id: "52.1",
      instr: "알맞은 부가의문문을 넣으세요.",
      items: [
        { n: 1, ex: true, q: "It's really hot today, ___ ?", a: ["isn't it"] },
        { n: 2, q: "You're coming to the party, ___ ?", a: ["aren't you"] },
        { n: 3, q: "Jun doesn't eat meat, ___ ?", a: ["does he"] },
        { n: 4, q: "You've been to Busan, ___ ?", a: ["haven't you"] },
        { n: 5, q: "Mina called you yesterday, ___ ?", a: ["didn't she"] },
        { n: 6, q: "We can't park here, ___ ?", a: ["can we"] },
        { n: 7, q: "Let's take a break, ___ ?", a: ["shall we"] },
        { n: 8, q: "I'm late again, ___ ?", a: ["aren't I"] },
        { n: 9, q: "You never listen to me, ___ ?", a: ["do you"] },
        { n: 10, q: "That's your phone, ___ ?", a: ["isn't it"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "You speak English, ___ ?", o: ["aren't you", "don't you", "do you"], a: 1, why: "긍정 일반동사 → don't you예요." },
    { t: "mc", q: "She can't drive, ___ ?", o: ["can she", "can't she", "does she"], a: 0, why: "부정 문장 → 긍정 꼬리예요." },
    { t: "mc", q: "I'm right, ___ ?", o: ["am not I", "aren't I", "isn't it"], a: 1, why: "I am의 꼬리는 aren't I예요." },
    { t: "order", ko: "영화 좋았지, 그렇지?", w: ["The", "movie", "was", "great,", "wasn't", "it?"] },
    { t: "order", ko: "혹시 내 열쇠 못 봤지?", w: ["You", "haven't", "seen", "my", "keys,", "have", "you?"] },
    { t: "order", ko: "우리 쉬자, 응?", w: ["Let's", "take", "a", "break,", "shall", "we?"] },
    { t: "spot", s: "You like spicy food, isn't it?", bad: [4, 5], fix: "You like spicy food, don't you?", why: "일반동사 문장은 do로 받아요." },
    { t: "spot", s: "She hasn't finished, hasn't she?", bad: [3], fix: "She hasn't finished, has she?", why: "부정 문장에는 긍정 꼬리예요." },
    { t: "write", ko: "너 이 근처 살지?", a: ["You live near here, don't you / You live around here, don't you / You live nearby, don't you"] },
    { t: "write", ko: "오늘 진짜 춥다, 그렇지?", a: ["It's really cold today, isn't it / It's so cold today, isn't it / It is really cold today, isn't it / It's really cold, isn't it"] },
    { t: "write", ko: "준은 고기 안 먹지?", a: ["Jun doesn't eat meat, does he"] }
  ]
};
