window.UNITS = window.UNITS || {};
window.UNITS[63] = {
  num: 63,
  hook: "통째로 외우면 편한 -ing 표현들. 말할 때 정말 자주 써요",
  timeline: { title: "자주 쓰는 -ing 표현", rows: [
    { label: "가치", boxes: ["It's worth", "seeing"], hi: [1] },
    { label: "소용없음", boxes: ["It's no use", "crying"], hi: [1] },
    { label: "고생", boxes: ["have trouble", "sleeping"], hi: [1] },
    { label: "시간·돈", boxes: ["spend 2 hours", "cooking"], hi: [1] }
  ] },
  form: {
    head: ["표현", "뜻", "예"],
    rows: [
      ["It's no use / no good -ing", "~해 봐야 소용없다", "It's no use worrying."],
      ["There's no point (in) -ing", "~할 의미가 없다", "There's no point arguing."],
      ["It's (not) worth -ing", "~할 가치가 있다 (없다)", "It's worth visiting."],
      ["have trouble / difficulty -ing", "~하는 데 애를 먹다", "I had trouble finding it."],
      ["spend / waste 시간·돈 -ing", "~하느라 시간·돈을 쓰다", "I spent all day cleaning."],
      ["go -ing", "~하러 가다", "go shopping / go swimming"]
    ],
    note: "have trouble to do (✗) → have trouble doing (○)",
    modes: {
      "긍정": ["This book **is worth reading**.", "I **spent** the whole weekend **studying**.", "Let's **go hiking** on Saturday."],
      "부정": ["**It's no use complaining**.", "**There's no point waiting**. He's not coming.", "It **isn't worth fixing**."],
      "의문": ["**Is** it **worth buying**?", "Did you **have** any **trouble finding** the place?", "How much time do you **spend watching** YouTube?"]
    }
  },
  points: [
    {
      h: "소용없다 / 의미 없다",
      body: "It's no use -ing, There's no point (in) -ing는 '해 봐야 소용없어'라는 말이에요.",
      ex: [
        ["**It's no use** worrying about it now.", "지금 걱정해 봐야 소용없어."],
        ["**There's no point** in buying a new car. We hardly drive.", "새 차 사 봐야 의미 없어. 거의 운전 안 하잖아."]
      ]
    },
    {
      h: "worth -ing",
      body: "할 만한 가치가 있다는 말이에요. 영화, 책, 장소 추천할 때 많이 써요.",
      ex: [
        ["Jeonju is **worth visiting**. The food is amazing.", "전주는 가 볼 만해. 음식이 끝내줘."],
        ["The movie **isn't worth watching**.", "그 영화는 볼 가치가 없어."]
      ]
    },
    {
      h: "trouble / spend / go",
      body: "애먹었다, 시간을 쓰다, ~하러 가다도 모두 -ing가 뒤따라요.",
      ex: [
        ["I **had trouble sleeping** last night.", "어젯밤에 잠드는 데 애먹었어."],
        ["He **spends** hours **playing** games every day.", "그는 매일 몇 시간씩 게임해."],
        ["We **went skiing** in Pyeongchang.", "평창에 스키 타러 갔어."]
      ],
      vs: [["I had difficulty to understand him.", "I had difficulty understanding him."]]
    }
  ],
  traps: [
    "a waste of time / money: It's a waste of time watching that.",
    "go to shopping (✗) → go shopping (○)"
  ],
  next: [62, 64],
  exercises: [
    {
      id: "63.1",
      instr: "괄호의 동사를 알맞은 형태로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "It's no use ___ (cry). It won't help.", a: ["crying"] },
        { n: 2, q: "Gyeongju is worth ___ (visit).", a: ["visiting"] },
        { n: 3, q: "I had trouble ___ (find) a parking space.", a: ["finding"] },
        { n: 4, q: "She spent the whole morning ___ (clean) the house.", a: ["cleaning"] },
        { n: 5, q: "There's no point ___ (argue) with him.", a: ["arguing / in arguing"] },
        { n: 6, q: "Let's go ___ (swim) this afternoon.", a: ["swimming"] },
        { n: 7, q: "Don't waste your money ___ (buy) that.", a: ["buying"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "This restaurant is worth ___ .", o: ["to try", "trying", "try"], a: 1, why: "worth + -ing예요." },
    { t: "mc", q: "I had trouble ___ the instructions.", o: ["understanding", "to understand", "understand"], a: 0, why: "have trouble + -ing예요." },
    { t: "mc", q: "Let's go ___ this weekend.", o: ["to camp", "camping", "to camping"], a: 1, why: "go + -ing = ~하러 가다예요." },
    { t: "order", ko: "지금 걱정해 봐야 소용없어.", w: ["It's", "no", "use", "worrying", "about", "it", "now."] },
    { t: "order", ko: "어젯밤에 잠드는 데 애먹었어.", w: ["I", "had", "trouble", "sleeping", "last", "night."] },
    { t: "order", ko: "그는 매일 몇 시간씩 게임해.", w: ["He", "spends", "hours", "playing", "games", "every", "day."] },
    { t: "spot", s: "We went to shopping at the mall.", bad: [2], fix: "We went shopping at the mall.", why: "go shopping에는 to가 없어요." },
    { t: "spot", s: "That museum is worth to see.", bad: [4, 5], fix: "That museum is worth seeing.", why: "worth 뒤에는 -ing예요." },
    { t: "write", ko: "그 책은 읽을 만해.", a: ["That book is worth reading / The book is worth reading / This book is worth reading"] },
    { t: "write", ko: "주말 내내 공부했어.", a: ["I spent the whole weekend studying / I spent all weekend studying / I studied all weekend / I studied the whole weekend"] },
    { t: "write", ko: "기다려 봐야 의미 없어.", a: ["There's no point waiting / There is no point waiting / There's no point in waiting / There is no point in waiting / It's no use waiting / It is no use waiting"] }
  ]
};
