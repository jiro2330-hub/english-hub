window.UNITS = window.UNITS || {};
window.UNITS[88] = {
  num: 88,
  hook: "일반적으로 말하면 of 없이, 특정한 무리 중에서 말하면 of + the / my / them",
  timeline: { title: "all / most / some / none", rows: [
    { label: "일반", boxes: ["Most", "people", "like music"], hi: [0] },
    { label: "특정", boxes: ["Most", "of the people", "here"], hi: [1] },
    { label: "대명사", boxes: ["all", "of us / of them"], hi: [1] }
  ] },
  form: {
    head: ["일반 (of 없이)", "특정 (of + the / my / these)", "대명사"],
    rows: [
      ["all cats", "all (of) the cats", "all of them"],
      ["most people", "most of the people", "most of us"],
      ["some food", "some of the food", "some of it"],
      ["no children", "none of the children", "none of them"],
      ["many / much / few / any …", "many of my friends", "any of you"]
    ],
    note: "all은 of 생략 가능 (all the cats), 대명사 앞에서는 of 필수 (all of us)",
    modes: {
      "긍정": ["**Most** people work on weekdays.", "**Most of** my friends live nearby.", "**All of** us agreed."],
      "부정": ["**None of** the stores were open.", "**Not all** students passed.", "I didn't like **any of** the songs."],
      "의문": ["Did **all of** you finish?", "Are **some of** these yours?", "Which **of** them do you want?"]
    }
  },
  points: [
    {
      h: "일반: of 없이",
      body: "사람 전반, 사물 전반을 말할 때예요.",
      ex: [
        ["**Most** people use smartphones.", "대부분의 사람이 스마트폰을 써."],
        ["**Some** cats don't like water.", "어떤 고양이들은 물을 싫어해."]
      ],
      vs: [["Most of people like weekends.", "Most people like weekends."]]
    },
    {
      h: "특정한 무리: of + the / my / these",
      body: "범위가 정해진 무리 안에서 몇 명·얼마인지 말할 땐 of를 써요.",
      ex: [
        ["**Most of the** people in my office are young.", "우리 사무실 사람 대부분은 젊어."],
        ["**Some of my** friends are coming over.", "친구 몇 명이 놀러 와."],
        ["I spent **half of my** salary on rent.", "월급의 절반을 월세에 썼어."]
      ]
    },
    {
      h: "대명사 앞: 반드시 of",
      body: "us / you / them / it 앞에서는 of를 빼면 안 돼요.",
      ex: [
        ["**All of us** were tired.", "우리 모두 피곤했어."],
        ["I ate **most of it**.", "그거 거의 다 먹었어."]
      ],
      vs: [["All us were there.", "All of us were there. / We were all there."]]
    }
  ],
  traps: [
    "주어 자리 대신 뒤로: We all went. = All of us went.",
    "none of + 복수: 동사는 단수·복수 둘 다 가능"
  ],
  next: [89, 87],
  exercises: [
    {
      id: "88.1",
      instr: "of가 필요하면 넣고, 필요 없으면 - 또는 x를 쓰세요.",
      items: [
        { n: 1, ex: true, q: "Most ___ people enjoy vacations.", a: ["-"] },
        { n: 2, q: "Most ___ my colleagues are friendly.", a: ["of"] },
        { n: 3, q: "Some ___ children are afraid of the dark.", a: ["-"] },
        { n: 4, q: "None ___ the answers were correct.", a: ["of"] },
        { n: 5, q: "All ___ us wanted to go home.", a: ["of"] },
        { n: 6, q: "Many ___ Koreans like spicy food.", a: ["-"] },
        { n: 7, q: "I've read some ___ his books.", a: ["of"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "___ people like chocolate.", o: ["Most of", "Most", "The most"], a: 1, why: "일반적인 사람들은 of 없이 most예요." },
    { t: "mc", q: "___ my friends are married.", o: ["Most", "Most of", "Most the"], a: 1, why: "my friends는 특정 무리라 most of예요." },
    { t: "mc", q: "I invited them, but ___ came.", o: ["none of them", "no of them", "none them"], a: 0, why: "대명사 앞에는 of가 필요해요." },
    { t: "order", ko: "우리 사무실 사람 대부분은 젊어.", w: ["Most", "of", "the", "people", "in", "my", "office", "are", "young."] },
    { t: "order", ko: "우리 모두 피곤했어.", w: ["All", "of", "us", "were", "tired."] },
    { t: "order", ko: "그거 거의 다 먹었어.", w: ["I", "ate", "most", "of", "it."] },
    { t: "spot", s: "Most of people work from Monday to Friday.", bad: [1], fix: "Most people work from Monday to Friday.", why: "일반적인 사람들은 of 없이 most people이에요." },
    { t: "spot", s: "Some them are coming later.", bad: [1], fix: "Some of them are coming later.", why: "대명사 앞에는 of가 필요해요." },
    { t: "write", ko: "친구 몇 명이 놀러 와.", a: ["Some of my friends are coming over / Some of my friends are coming / A few of my friends are coming over / Some friends are coming over"] },
    { t: "write", ko: "대부분의 사람이 스마트폰을 써.", a: ["Most people use smartphones / Most people use a smartphone / Most people have smartphones"] },
    { t: "write", ko: "가게가 하나도 안 열었어.", a: ["None of the stores were open / None of the shops were open / None of the stores was open / None of the shops was open"] }
  ]
};
