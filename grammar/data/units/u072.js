window.UNITS = window.UNITS || {};
window.UNITS[72] = {
  num: 72,
  hook: "처음 꺼내는 건 a, 둘 다 아는 그것은 the",
  timeline: { title: "a에서 the로", rows: [
    { label: "처음", boxes: ["I bought", "a", "jacket"], hi: [1] },
    { label: "다시", boxes: ["The", "jacket", "was cheap"], hi: [0] },
    { label: "하나뿐", boxes: ["the", "sun / the sky"], hi: [0] }
  ] },
  form: {
    head: ["a / an", "the"],
    rows: [
      ["처음 말하는 것: I saw a cat.", "앞에서 말한 것: The cat was black."],
      ["여럿 중 아무거나 하나: Is there a bank near here?", "어느 것인지 서로 아는 것: Where's the bank? (늘 가는 그 은행)"],
      ["-", "하나뿐인 것: the sun, the moon, the world, the internet"],
      ["-", "상황상 분명한 것: Close the door, please."]
    ],
    note: "a = 어떤 하나, the = 바로 그것",
    modes: {
      "긍정": ["I saw **a** dog. **The** dog was huge.", "Turn off **the** light, please.", "**The** sun is shining."],
      "부정": ["I don't have **a** car.", "I can't find **the** remote.", "There isn't **a** cloud in **the** sky."],
      "의문": ["Is there **a** pharmacy near here?", "Where's **the** bathroom?", "Did you lock **the** door?"]
    }
  },
  points: [
    {
      h: "처음엔 a, 그다음엔 the",
      body: "처음 이야기에 등장할 땐 a, 같은 걸 다시 말할 땐 the예요.",
      ex: [
        ["I ordered **a pizza** and **a salad**. **The pizza** was great, but **the salad** was terrible.", "피자랑 샐러드를 시켰는데, 피자는 맛있었고 샐러드는 별로였어."]
      ]
    },
    {
      h: "둘 다 아는 그것: the",
      body: "상황상 어느 것인지 분명하면 처음 말해도 the예요.",
      ex: [
        ["Can you pass me **the salt**?", "소금 좀 건네줄래?"],
        ["I'm going to **the post office**. (동네 그 우체국)", "우체국 갔다 올게."],
        ["**The** wifi isn't working.", "와이파이가 안 돼."]
      ],
      vs: [["Can you open a window? (아무 창문이나 상관없을 때만)", "Can you open the window? (방에 하나뿐인 그 창문)"]]
    },
    {
      h: "세상에 하나뿐: the",
      body: "the sun, the moon, the earth, the world, the sky, the sea, the internet.",
      ex: [
        ["**The moon** is beautiful tonight.", "오늘 밤 달이 아름다워."],
        ["I found it on **the internet**.", "인터넷에서 찾았어."]
      ]
    }
  ],
  traps: [
    "the same: 언제나 the — We went to the same school.",
    "a / an은 '여러 개 중 하나', the는 '말하는 사람과 듣는 사람이 아는 그것'"
  ],
  next: [73, 71],
  exercises: [
    {
      id: "72.1",
      instr: "a / an 또는 the를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I have ___ cat and ___ dog. ___ dog is called Bori.", a: ["a", "a", "The"] },
        { n: 2, q: "Could you close ___ door, please? It's cold.", a: ["the"] },
        { n: 3, q: "We stayed at ___ nice hotel. ___ hotel had a great view.", a: ["a", "The"] },
        { n: 4, q: "Is there ___ ATM near here?", a: ["an"] },
        { n: 5, q: "___ sun rises in ___ east.", a: ["The", "the"] },
        { n: 6, q: "Where's ___ remote? I can't find it.", a: ["the"] },
        { n: 7, q: "My brother and I went to ___ same school.", a: ["the"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I saw a movie last night. ___ movie was boring.", o: ["A", "The", "-"], a: 1, why: "앞에서 말한 그 영화는 the예요." },
    { t: "mc", q: "Is there ___ supermarket near here?", o: ["a", "the", "-"], a: 0, why: "아무 하나나 있는지 묻는 거라 a예요." },
    { t: "mc", q: "I found it on ___ internet.", o: ["an", "the", "-"], a: 1, why: "하나뿐인 the internet이에요." },
    { t: "order", ko: "소금 좀 건네줄래?", w: ["Can", "you", "pass", "me", "the", "salt?"] },
    { t: "order", ko: "오늘 밤 달이 아름다워.", w: ["The", "moon", "is", "beautiful", "tonight."] },
    { t: "order", ko: "이 근처에 약국 있어요?", w: ["Is", "there", "a", "pharmacy", "near", "here?"] },
    { t: "spot", s: "I bought a shirt. A shirt was on sale.", bad: [4], fix: "I bought a shirt. The shirt was on sale.", why: "앞에서 말한 그 셔츠는 the예요." },
    { t: "spot", s: "Please turn off a light when you leave.", bad: [3], fix: "Please turn off the light when you leave.", why: "어느 불인지 서로 아는 상황이라 the예요." },
    { t: "write", ko: "와이파이가 안 돼.", a: ["The wifi isn't working / The wifi is not working / The wifi doesn't work / The Wi-Fi isn't working"] },
    { t: "write", ko: "인터넷에서 찾았어.", a: ["I found it on the internet / I found it online"] },
    { t: "write", ko: "우리는 같은 학교에 다녔어.", a: ["We went to the same school / We attended the same school"] }
  ]
};
