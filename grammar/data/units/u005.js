window.UNITS = window.UNITS || {};
window.UNITS[5] = {
  num: 5,
  hook: "끝난 과거. 지금과 연결이 끊긴 한 시점의 일",
  timeline: "past-point",
  form: {
    head: ["규칙 (-ed)", "불규칙"],
    rows: [
      ["work → worked", "go → went"],
      ["stay → stayed", "buy → bought"],
      ["try → tried", "see → saw"],
      ["stop → stopped", "take → took"]
    ],
    note: "부정은 didn't + 동사원형 · 의문은 Did + 주어 + 동사원형 · be는 was / were"
  },
  points: [
    {
      h: "언제인지 분명한 끝난 일",
      body: "yesterday, last weekend, in 2007, two hours ago처럼 끝난 시점과 함께 써요.",
      ex: [
        ["I **watched** the whole series last weekend.", "지난 주말에 시리즈 전체를 다 봤어."],
        ["We **ordered** pizza at midnight.", "우리 자정에 피자 시켰어."],
        ["The first iPhone **came** out in 2007.", "첫 아이폰은 2007년에 나왔다."]
      ]
    },
    {
      h: "자주 쓰는 동사일수록 불규칙",
      body: "go, get, buy, take, lose 같은 기본 동사가 대부분 불규칙이에요. 문장째 익히는 게 빨라요.",
      ex: [
        ["I **lost** my earbuds on the bus.", "버스에서 이어폰을 잃어버렸어."],
        ["She **bought** a new laptop and **sold** the old one online.", "그녀는 새 노트북을 사고 옛날 건 온라인에 팔았어."]
      ]
    },
    {
      h: "did로 묻고 부정하기",
      body: "did가 과거를 가져가면 뒤의 동사는 원형으로 돌아가요.",
      ex: [
        ["**Did** you **see** the news?", "뉴스 봤어?"],
        ["I **didn't sleep** well last night.", "어젯밤에 잠을 잘 못 잤어."],
        ["How long **did** it **take**?", "얼마나 걸렸어?"]
      ],
      vs: [["Did you went out?", "Did you go out?"]]
    },
    {
      h: "be는 was / were",
      body: "be는 did를 쓰지 않고 was / were가 직접 움직여요.",
      ex: [
        ["The concert **was** amazing.", "콘서트 끝내줬어."],
        ["**Were** you at home yesterday?", "어제 집에 있었어?"],
        ["The tickets **weren't** cheap.", "표가 싸지 않았어."]
      ],
      vs: [["Did you be at home?", "Were you at home?"]]
    }
  ],
  traps: [
    "-ed 철자: stop → stopped, try → tried, plan → planned.",
    "didn't 뒤는 언제나 원형: didn't go (✗ didn't went)."
  ],
  next: [6, 13],
  exercises: [
    {
      id: "5.1",
      instr: "유나가 평소 하루를 이렇게 말해요.\n“I usually get up at 7 and grab a coffee. I take the subway to work, which takes about 40 minutes. I start work at 9. I never have lunch at my desk. I finish work at 6. I'm always tired when I get home. I usually cook something simple. I don't usually go out. I go to bed at about 11:30, and I always sleep well.”\n어제도 평소와 똑같았어요. 유나가 어제 한 일, 안 한 일을 쓰세요.",
      items: [
        { n: 1, ex: true, q: "___ .", a: ["She got up at 7"] },
        { n: 2, q: "She ___ a coffee.", a: ["grabbed"] },
        { n: 3, q: "She ___ to work.", a: ["took the subway"] },
        { n: 4, q: "It ___ to get to work.", a: ["took (her) (about) 40 minutes / took (her) (about) forty minutes"] },
        { n: 5, q: "___ at 9.", a: ["She started work"] },
        { n: 6, q: "___ lunch at her desk.", a: ["She didn't have / She did not have / She didn't eat / She did not eat"] },
        { n: 7, q: "___ at 6.", a: ["She finished work"] },
        { n: 8, q: "___ tired when ___ home.", a: ["She was", "she got"] },
        { n: 9, q: "___ something simple.", a: ["She cooked"] },
        { n: 10, q: "___ out.", a: ["She didn't go / She did not go"] },
        { n: 11, q: "___ at about 11:30.", a: ["She went to bed"] },
        { n: 12, q: "___ well.", a: ["She slept"] }
      ]
    },
    {
      id: "5.2",
      instr: "보기의 동사를 과거형으로 넣으세요.",
      words: ["buy", "catch", "cost", "fall", "hurt", "sell", "spend", "teach", "throw", "~write"],
      items: [
        { n: 1, ex: true, q: "My favorite band ___ all of their own songs.", a: ["wrote"] },
        { n: 2, q: "'How did you learn to code?' 'My older sister ___ me.'", a: ["taught"] },
        { n: 3, q: "I didn't need my old bike, so I ___ it online.", a: ["sold"] },
        { n: 4, q: "Minho ___ off his skateboard and ___ his arm.", a: ["fell", "hurt"] },
        { n: 5, q: "Jae ___ the ball to his dog, and the dog ___ it.", a: ["threw", "caught"] },
        { n: 6, q: "I ___ way too much money on Black Friday. I ___ a jacket that ___ ₩300,000.", a: ["spent", "bought", "cost"] }
      ]
    },
    {
      id: "5.3",
      instr: "여행에서 돌아온 샘에게 질문하세요.\nYou: Hey, how was your break?\nSam: Amazing. I just got back from a trip.",
      items: [
        { n: 1, ex: true, q: "Where ___ ?\n— Japan. We went from Tokyo to Osaka.", a: ["did you go"] },
        { n: 2, q: "How ___ ? By train?\n— Yes, we took the bullet train.", a: ["did you travel / did you go"] },
        { n: 3, q: "How long ___ ?\n— Ten days.", a: ["were you there / did you stay (there) / was the trip / did the trip take"] },
        { n: 4, q: "Where ___ ? In hotels?\n— No, mostly in guesthouses.", a: ["did you stay"] },
        { n: 5, q: "___ ?\n— Yes, but it was really hot.", a: ["Was the weather good / Was the weather nice / Did you have good weather / Did you have nice weather"] },
        { n: 6, q: "___ Mount Fuji?\n— Of course. It was beautiful.", a: ["Did you see / Did you visit / Did you go to"] }
      ]
    },
    {
      id: "5.4",
      instr: "괄호의 동사를 과거형으로 넣으세요. 긍정인지 부정인지 판단해서.",
      items: [
        { n: 1, ex: true, q: "It was warm, so I ___ off my jacket. (take)", a: ["took"] },
        { n: 2, ex: true, q: "The movie wasn't great. I ___ it much. (enjoy)", a: ["didn't enjoy / did not enjoy"] },
        { n: 3, q: "I knew Mina was busy, so I ___ her. (call)", a: ["didn't call / did not call"] },
        { n: 4, q: "I was exhausted, so I ___ the party early. (leave)", a: ["left"] },
        { n: 5, q: "The bed was so uncomfortable. I ___ well. (sleep)", a: ["didn't sleep / did not sleep"] },
        { n: 6, q: "The window was open and a bird ___ into the room. (fly)", a: ["flew"] },
        { n: 7, q: "The hotel wasn't expensive. It ___ much. (cost)", a: ["didn't cost / did not cost"] },
        { n: 8, q: "I was in a rush, so I ___ time to text you. (have)", a: ["didn't have / did not have"] },
        { n: 9, q: "Carrying those boxes was hard. They ___ really heavy. (be)", a: ["were"] }
      ]
    }
  ]
};

window.UNITS[5].form.modes = {
  "긍정": ["I **watched** the whole series last night.", "She **bought** a new laptop.", "The concert **was** amazing."],
  "부정": ["I **didn't watch** the whole series last night.", "She **didn't buy** a new laptop.", "The concert **wasn't** amazing."],
  "의문": ["**Did** you **watch** the whole series last night?", "What **did** she **buy**?", "**Was** the concert amazing?"]
};
window.UNITS[5].drills = [
  { t: "mc", q: "We ___ to Jeju last summer.", o: ["go", "went", "gone"], a: 1, why: "last summer는 끝난 과거라 과거형(went)이에요." },
  { t: "mc", q: "___ you see the game yesterday?", o: ["Do", "Were", "Did"], a: 2, why: "일반동사 과거 의문문은 Did + 원형이에요." },
  { t: "mc", q: "The tickets ___ cheap.", o: ["didn't", "weren't", "wasn't"], a: 1, why: "be동사 과거는 was/were, tickets는 복수라 weren't예요." },
  { t: "order", ko: "어젯밤에 잠을 잘 못 잤어.", w: ["I", "didn't", "sleep", "well", "last", "night."] },
  { t: "order", ko: "공항까지 얼마나 걸렸어?", w: ["How", "long", "did", "it", "take", "to", "the", "airport?"] },
  { t: "order", ko: "버스에서 이어폰을 잃어버렸어.", w: ["I", "lost", "my", "earbuds", "on", "the", "bus."] },
  { t: "spot", s: "Did you went to the party?", bad: [2], fix: "Did you go to the party?", why: "did 뒤는 원형이에요." },
  { t: "spot", s: "She buyed a new phone yesterday.", bad: [1], fix: "She bought a new phone yesterday.", why: "buy의 과거형은 bought예요." },
  { t: "write", ko: "어제 집에 있었어?", a: ["Were you at home yesterday / Were you home yesterday"] },
  { t: "write", ko: "우리 자정에 피자 시켰어.", a: ["We ordered pizza at midnight / We ordered a pizza at midnight / We ordered pizza at 12 / We ordered pizza at twelve"] },
  { t: "write", ko: "그 영화 별로 재미없었어.", a: ["I didn't enjoy the movie much / I didn't enjoy the movie / I didn't really enjoy the movie / The movie wasn't very good / The movie wasn't good / The movie wasn't that good / The movie wasn't very fun / The movie wasn't fun"] }
];
