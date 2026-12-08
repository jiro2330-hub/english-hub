window.UNITS = window.UNITS || {};
window.UNITS[4] = {
  num: 4,
  hook: "진행형을 거부하는 동사들. 행동이 아니라 상태를 말하니까요",
  timeline: "state",
  form: {
    head: ["종류", "대표 동사"],
    rows: [
      ["좋고 싫음", "like · love · hate · want · need · prefer"],
      ["알고 믿음", "know · understand · believe · remember · mean · realize"],
      ["소유와 구성", "belong · own · consist · contain · depend"],
      ["겉으로 보이는 상태", "seem"]
    ],
    note: "이 동사들은 '지금'이라도 현재형으로 써요 → I need it now (✗ I'm needing)"
  },
  points: [
    {
      h: "상태동사는 현재형",
      body: "시작하고 끝나는 행동이 아니라 그냥 '그런 상태'라서 진행형이 어색해요.",
      ex: [
        ["I **need** a charger. Do you have one?", "충전기 필요해. 혹시 있어?"],
        ["Who **does** this case **belong** to?", "이 케이스 누구 거야?"],
        ["**Do** you **understand** what I mean?", "내 말 무슨 뜻인지 알겠어?"]
      ],
      vs: [["I'm wanting a coffee.", "I want a coffee."]]
    },
    {
      h: "think: 의견이면 현재형, 고민이면 진행형",
      body: "'~라고 생각해(믿어)'는 상태, '~를 곰곰이 생각 중'은 행동이에요.",
      ex: [
        ["I **think** you should quit that job.", "너 그 회사 그만두는 게 낫다고 봐. (의견)"],
        ["I**'m thinking** about quitting my job.", "회사 그만둘까 고민 중이야. (고민)"]
      ]
    },
    {
      h: "see · hear · smell · taste",
      body: "저절로 느껴지는 감각은 현재형이에요. 일부러 맛보고 냄새 맡는 '행동'이면 진행형이 돼요.",
      ex: [
        ["This pasta **tastes** amazing.", "이 파스타 맛이 끝내줘."],
        ["**Do** you **hear** that noise?", "저 소리 들려?"],
        ["I**'m tasting** the sauce to check the salt.", "간 보려고 소스 맛보는 중이야. (행동)"]
      ],
      vs: [["This bread is smelling great.", "This bread smells great."]]
    },
    {
      h: "be: 원래 성격 vs 지금 그렇게 구는 중",
      body: "is는 평소 성격이고, is being은 지금 일부러 그렇게 행동하는 거예요.",
      ex: [
        ["She **is** really nice.", "그녀는 정말 착해. (원래 성격)"],
        ["He's usually so chill. Why **is** he **being** so rude today?", "평소엔 순한데 오늘은 왜 저렇게 무례하게 굴지?"]
      ]
    },
    {
      h: "look · feel은 둘 다 가능",
      body: "기분이나 몸 상태를 말할 땐 현재형도 진행형도 자연스러워요.",
      ex: [
        ["You **look** tired. / You**'re looking** tired.", "너 피곤해 보여."],
        ["How **do** you **feel**? / How **are** you **feeling**?", "몸은 좀 어때?"]
      ]
    }
  ],
  traps: [
    "have: 가지고 있다는 상태(I have a car), 먹다·보내다는 행동(I'm having lunch).",
    "헷갈리면 '시작하고 끝나는 행동인가?'를 물어보세요. 아니면 현재형이에요."
  ],
  next: [3, 17],
  exercises: [
    {
      id: "4.1",
      instr: "밑줄 친 동사가 맞으면 OK, 틀리면 고쳐 쓰세요.",
      items: [
        { n: 1, ex: true, q: "Hana <u>is thinking</u> of quitting her job. → ___", a: ["OK"] },
        { n: 2, q: "<u>Are</u> you <u>believing</u> in ghosts? → ___", a: ["Do you believe"] },
        { n: 3, q: "<u>I'm feeling</u> hungry. Is there anything in the fridge? → ___", a: ["OK"] },
        { n: 4, q: "This ramen is amazing. It<u>'s tasting</u> so good. → ___", a: ["It tastes / tastes"] },
        { n: 5, q: "<u>I'm thinking</u> this is your charger. Am I right? → ___", a: ["I think"] },
        { n: 6, q: "<u>I'm needing</u> a break. → ___", a: ["I need"] }
      ]
    },
    {
      id: "4.2",
      instr: "장면을 보고 괄호의 단어로 말을 완성하세요.",
      items: [
        { n: 1, ex: true, q: "(on a video call)\n(you / not / seem / very happy today)\n___ .", a: ["You don't seem very happy today"] },
        { n: 2, q: "(Your roommate is staring at the ceiling.)\nA: (what / you / do?) ___ ?\nB: Shh! (I / think) ___ .", a: ["What are you doing", "I'm thinking / I am thinking"] },
        { n: 3, q: "(holding up a lost earbuds case in the office)\n(who / this case / belong to?) ___ ?\n— No idea.", a: ["Who does this case belong to"] },
        { n: 4, q: "(walking past a bakery)\n(that bread / smell / amazing) ___ .", a: ["That bread smells amazing"] },
        { n: 5, q: "(on a crowded train)\nExcuse me. (anybody / sit / here?) ___ ?\n— No, go ahead.", a: ["Is anybody sitting here / Is anyone sitting here"] },
        { n: 6, q: "(trying on sneakers)\n(these shoes / not / fit / me) ___ . They're too small.", a: ["These shoes don't fit me / These shoes do not fit me"] }
      ]
    },
    {
      id: "4.3",
      instr: "진행형 또는 현재형으로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "Are you hungry? ___ (you / want) something to eat?", a: ["Do you want"] },
        { n: 2, q: "Don't close that tab. I ___ (use) it.", a: ["'m using / am using"] },
        { n: 3, q: "Don't close that tab. I ___ (need) it.", a: ["need"] },
        { n: 4, q: "Who is that guy? What ___ (he / want)?", a: ["does he want"] },
        { n: 5, q: "Who is that guy? Why ___ (he / look) at us?", a: ["is he looking"] },
        { n: 6, q: "Leo says he once won the lottery, but nobody ___ (believe) him.", a: ["believes"] },
        { n: 7, q: "She told me her username, but I ___ (not / remember) it now.", a: ["don't remember / do not remember / can't remember / cannot remember"] },
        { n: 8, q: "I ___ (think) about selling my camera. Do you want it?", a: ["'m thinking / am thinking"] },
        { n: 9, q: "I ___ (think) you should sell it. You ___ (not / use) it very often.", a: ["think", "don't use / do not use"] },
        { n: 10, q: "Air ___ (consist) mainly of nitrogen and oxygen.", a: ["consists"] }
      ]
    },
    {
      id: "4.4",
      instr: "be를 알맞게 넣으세요. 원래 성격이면 am/is/are, 지금 그렇게 구는 중이면 am/is/are being.",
      items: [
        { n: 1, ex: true, q: "I can't understand why ___ so rude. He isn't usually like that.", a: ["he's being / he is being"] },
        { n: 2, q: "My boss ___ really nice to me this week. I wonder why.", a: ["'s being / is being"] },
        { n: 3, q: "You'll like Dana when you meet her. She ___ really funny.", a: ["'s / is"] },
        { n: 4, q: "You're usually so patient. Why ___ so difficult about a five-minute wait?", a: ["are you being"] },
        { n: 5, q: "Why isn't Jun at work today? ___ sick?", a: ["Is he"] }
      ]
    }
  ]
};

window.UNITS[4].form.modes = {
  "긍정": ["I **need** a break.", "This soup **tastes** great.", "I **think** you're right."],
  "부정": ["I **don't need** a break.", "This soup **doesn't taste** great.", "I **don't think** you're right."],
  "의문": ["**Do** you **need** a break?", "How **does** the soup **taste**?", "What **do** you **think**?"]
};
window.UNITS[4].drills = [
  { t: "mc", q: "I ___ what you mean.", o: ["am understanding", "understand", "understands"], a: 1, why: "understand는 상태동사라 진행형을 안 써요." },
  { t: "mc", q: "I ___ about moving to Jeju. What do you think?", o: ["think", "am thinking", "thinks"], a: 1, why: "'고민 중'인 think는 행동이라 진행형이 돼요." },
  { t: "mc", q: "Who ___ this jacket belong to?", o: ["is", "does", "do"], a: 1, why: "belong은 상태동사라 현재형 의문문(does)이에요." },
  { t: "order", ko: "이 빵 냄새 끝내준다.", w: ["This", "bread", "smells", "amazing."] },
  { t: "order", ko: "걔 오늘 왜 저렇게 이기적으로 굴지?", w: ["Why", "is", "he", "being", "so", "selfish", "today?"] },
  { t: "order", ko: "나 충전기 필요해.", w: ["I", "need", "a", "charger."] },
  { t: "spot", s: "I'm knowing the answer.", bad: [0, 1], fix: "I know the answer.", why: "know는 상태동사라 현재형이에요." },
  { t: "spot", s: "This coffee is tasting bitter.", bad: [2, 3], fix: "This coffee tastes bitter.", why: "맛이 '그렇다'는 상태라 현재형이에요." },
  { t: "write", ko: "나 커피 마시고 싶어.", a: ["I want a coffee / I want coffee / I want to drink coffee / I want to drink a coffee / I'd like a coffee / I would like a coffee"] },
  { t: "write", ko: "이 케이스 누구 거야?", a: ["Who does this case belong to / Whose case is this / Whose is this case"] },
  { t: "write", ko: "나 회사 그만둘까 고민 중이야.", a: ["I'm thinking about quitting my job / I am thinking about quitting my job / I'm thinking of quitting my job / I am thinking of quitting my job"] }
];
