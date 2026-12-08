window.UNITS = window.UNITS || {};
window.UNITS[208] = {
  num: 208,
  hook: "예전엔 그랬는데 지금은 아닌 일은 used to. 한 번 있었던 일에는 쓰지 않아요",
  timeline: "used-to",
  form: {
    head: ["모양", "쓰임", "예"],
    rows: [
      ["used to + 원형", "예전의 반복 습관·상태 (지금은 아님)", "I used to live in Busan."],
      ["과거 단순", "한 번 / 특정 시점 / 기간 + 횟수", "I lived in Busan for 10 years."],
      ["would + 원형", "예전의 반복 행동 (상태 ✗)", "Every summer we would go to the beach."],
      ["didn't use to / Did … use to?", "부정 / 의문", "I didn't use to like coffee."]
    ],
    note: "used to는 '얼마나 오래 / 몇 번'과 함께 쓰지 않아요: I used to go there three times (✗)",
    modes: {
      "긍정": ["I **used to** play the piano.", "We **would** visit Grandma every Sunday.", "I **went** to Japan last year."],
      "부정": ["I **didn't use to** like vegetables.", "There **didn't use to** be a café here.", "I **didn't go** out last night."],
      "의문": ["**Did** you **use to** have long hair?", "Where **did** you **use to** live?", "What **did** you **do** last weekend?"]
    }
  },
  points: [
    {
      h: "used to vs 과거 단순",
      body: "used to는 반복·상태가 끝났다는 느낌, 과거 단순은 그냥 일어난 사실이에요.",
      ex: [
        ["I **used to** smoke, but I gave up.", "예전엔 담배 피웠는데 끊었어."],
        ["I **smoked** my first cigarette when I was 18.", "첫 담배는 18살 때 피웠어. (한 번)"]
      ],
      vs: [["I used to go to Paris last year.", "I went to Paris last year."]]
    },
    {
      h: "would: 추억 속 반복",
      body: "옛날 이야기에서 반복된 행동은 would로도 써요. 상태(live, have, be)에는 안 써요.",
      ex: [
        ["When I was a kid, my dad **would** read to me every night.", "어릴 때 아빠가 매일 밤 책을 읽어 주셨어."]
      ]
    }
  ],
  traps: ["be used to -ing (익숙하다)와 헷갈리지 마세요 (Unit 61)", "Unit 18"],
  next: [18, 5, 6, 61],
  exercises: [
    {
      id: "R8.1",
      instr: "할아버지가 옛 동네 이야기를 해요. used to, 과거 단순, 과거진행 중 알맞게 넣으세요.",
      items: [
        { n: 1, ex: true, q: "When I was young, there ___ (be) no cars in our village.", a: ["used to be / were"] },
        { n: 2, q: "We ___ (walk) everywhere.", a: ["used to walk / walked / would walk"] },
        { n: 3, q: "Every morning my mother ___ (get) up at five to make breakfast.", a: ["used to get / would get / got"] },
        { n: 4, q: "One day in 1965, while I ___ (play) by the river, I ___ (find) an old coin.", a: ["was playing", "found"] },
        { n: 5, q: "I ___ (keep) it for fifty years. I still have it!", a: ["'ve kept / have kept"] },
        { n: 6, q: "___ you ___ (have) a favorite place when you were a child?", a: ["Did", "use to have / have"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ long hair, but now it's short.", o: ["used to have", "was having", "use to have"], a: 0, why: "예전 상태는 used to예요." },
    { t: "mc", q: "I ___ to Busan three times last year.", o: ["used to go", "went", "would go"], a: 1, why: "횟수가 있는 과거 사실은 과거 단순이에요." },
    { t: "mc", q: "___ you use to play sports?", o: ["Did", "Were", "Do"], a: 0, why: "의문문은 Did you use to예요." },
    { t: "order", ko: "예전엔 담배 피웠는데 끊었어.", w: ["I", "used", "to", "smoke,", "but", "I", "gave", "up."] },
    { t: "order", ko: "예전엔 여기 카페가 없었어.", w: ["There", "didn't", "use", "to", "be", "a", "café", "here."] },
    { t: "spot", s: "I used to go to Japan last summer.", bad: [1, 2, 3], fix: "I went to Japan last summer.", why: "한 번 있었던 일은 과거 단순이에요." },
    { t: "spot", s: "Did you used to live here?", bad: [2], fix: "Did you use to live here?", why: "did 뒤에는 use to예요." },
    { t: "write", ko: "어릴 때 어디 살았어?", a: ["Where did you use to live when you were a kid / Where did you live when you were a kid / Where did you use to live when you were a child / Where did you live when you were a child"] },
    { t: "write", ko: "예전엔 채소를 안 좋아했어.", a: ["I didn't use to like vegetables / I did not use to like vegetables / I used to not like vegetables / I used to hate vegetables"] }
  ]
};
