window.UNITS = window.UNITS || {};
window.UNITS[49] = {
  num: 49,
  hook: "의문문은 조동사를 앞으로. 단, 누가/무엇이 했는지 물으면 순서 그대로",
  timeline: { title: "평서문 → 의문문", rows: [
    { label: "be·조동사", boxes: ["You", "can", "swim"], },
    { label: "", boxes: ["Can", "you", "swim?"], hi: [0] },
    { label: "일반동사", boxes: ["Do", "you", "live", "here?"], hi: [0] },
    { label: "주어 질문", boxes: ["Who", "called", "you?"], hi: [0, 1] }
  ] },
  form: {
    head: ["질문 대상", "모양", "예"],
    rows: [
      ["목적어·기타", "의문사 + do/does/did + 주어 + 원형", "Who did you call?"],
      ["주어", "의문사 + 동사 (do 없음)", "Who called you?"],
      ["부정 의문", "Isn't / Don't / Didn't ~?", "Don't you like it? (놀람·확인)"]
    ],
    note: "전치사는 보통 문장 끝에: Who are you talking to? · What's it about?",
    modes: {
      "긍정": ["**Where do** you **live**?", "**What happened**?", "**Who are** you **waiting for**?"],
      "부정": ["**Don't** you **like** spicy food?", "**Why didn't** you **call** me?", "**Isn't** it beautiful?"],
      "의문": ["**Who did** you **meet**?", "**Who met** you?", "**What is** this song **about**?"]
    }
  },
  points: [
    {
      h: "기본: 조동사를 앞으로",
      body: "be·조동사가 있으면 그것을 앞으로, 없으면 do/does/did를 꺼내서 앞에 둬요.",
      ex: [
        ["**Have** you **been** to Japan?", "일본 가 본 적 있어?"],
        ["**What time does** the store **close**?", "가게 몇 시에 닫아?"],
        ["**Where did** you **buy** that jacket?", "그 재킷 어디서 샀어?"]
      ]
    },
    {
      h: "주어를 물을 땐 do 없이",
      body: "who, what, which가 '주어'일 때는 평서문 순서 그대로예요.",
      ex: [
        ["**Who broke** the window? (누가 깼어?)", "누가 창문 깼어?"],
        ["**Who did** you **see** at the party? (누구를 봤어?)", "파티에서 누구 봤어?"],
        ["**What happened** to your phone?", "폰 어떻게 된 거야?"]
      ],
      vs: [["What did happen?", "What happened?"]]
    },
    {
      h: "전치사는 끝에, 부정 의문은 놀람",
      body: "전치사는 문장 끝에 남겨요. Don't you ~?, Isn't it ~?은 놀람이나 확인이에요.",
      ex: [
        ["**Who** are you **talking to**?", "누구랑 통화해?"],
        ["**What** are you **looking for**?", "뭐 찾아?"],
        ["**Didn't** you **hear** the alarm? It was so loud!", "알람 못 들었어? 엄청 컸는데!"]
      ]
    }
  ],
  traps: [
    "does/did 뒤 동사는 원형: Where does she work? (✗ works)",
    "부정 의문에 대답할 때: Don't you like it? → Yes, I do (좋아함) / No, I don't (안 좋아함)."
  ],
  next: [50, 51],
  exercises: [
    {
      id: "49.1",
      instr: "밑줄 친 부분을 묻는 질문을 만드세요.",
      items: [
        { n: 1, ex: true, q: "Mina called <u>Jun</u>. → Who ___ ?", a: ["did Mina call"] },
        { n: 2, q: "<u>Mina</u> called Jun. → Who ___ ?", a: ["called Jun"] },
        { n: 3, q: "Jun lives <u>in Busan</u>. → Where ___ ?", a: ["does Jun live"] },
        { n: 4, q: "<u>Something</u> happened last night. → What ___ last night?", a: ["happened"] },
        { n: 5, q: "The movie starts <u>at 7</u>. → What time ___ ?", a: ["does the movie start"] },
        { n: 6, q: "I'm waiting <u>for Mina</u>. → Who ___ for?", a: ["are you waiting"] },
        { n: 7, q: "<u>The cat</u> broke the vase. → What ___ the vase?", a: ["broke"] }
      ]
    },
    {
      id: "49.2",
      instr: "부정 의문문을 만드세요.",
      items: [
        { n: 1, ex: true, q: "(You're surprised Jun doesn't like pizza.) ___ like pizza?", a: ["Doesn't Jun / Doesn't he"] },
        { n: 2, q: "(You think the view is amazing.) ___ beautiful?", a: ["Isn't it"] },
        { n: 3, q: "(Mina didn't come. You're surprised.) Why ___ ?", a: ["didn't Mina come / didn't she come"] },
        { n: 4, q: "(You're surprised your friend can't swim.) ___ swim?", a: ["Can't you"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Who ___ you this present?", o: ["did give", "gave", "did gave"], a: 1, why: "who가 주어라서 do 없이 gave예요." },
    { t: "mc", q: "What time ___ the bank open?", o: ["do", "does", "is"], a: 1, why: "the bank는 3인칭 단수라 does예요." },
    { t: "mc", q: "Who are you waiting ___ ?", o: ["—", "for", "to"], a: 1, why: "wait for에서 for는 끝에 남아요." },
    { t: "order", ko: "폰 어떻게 된 거야?", w: ["What", "happened", "to", "your", "phone?"] },
    { t: "order", ko: "그 재킷 어디서 샀어?", w: ["Where", "did", "you", "buy", "that", "jacket?"] },
    { t: "order", ko: "누구랑 통화해?", w: ["Who", "are", "you", "talking", "to?"] },
    { t: "spot", s: "What did happen at the meeting?", bad: [1, 2], fix: "What happened at the meeting?", why: "what이 주어라 did 없이 happened예요." },
    { t: "spot", s: "Where does she works?", bad: [3], fix: "Where does she work?", why: "does 뒤에는 원형이에요." },
    { t: "write", ko: "누가 창문 깼어?", a: ["Who broke the window"] },
    { t: "write", ko: "파티에서 누구 봤어?", a: ["Who did you see at the party / Who did you meet at the party"] },
    { t: "write", ko: "알람 못 들었어?", a: ["Didn't you hear the alarm / Did you not hear the alarm"] }
  ]
};
