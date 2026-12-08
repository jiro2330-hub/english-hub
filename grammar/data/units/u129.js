window.UNITS = window.UNITS || {};
window.UNITS[129] = {
  num: 129,
  hook: "명사도 짝꿍 전치사가 있어요. reason for, cause of, increase in",
  timeline: { title: "명사 + 전치사", rows: [
    { label: "for", boxes: ["a reason", "for", "the delay"], hi: [1] },
    { label: "of", boxes: ["the cause", "of", "the fire"], hi: [1] },
    { label: "in", boxes: ["an increase", "in", "prices"], hi: [1] },
    { label: "to", boxes: ["the answer", "to", "the question"], hi: [1] }
  ] },
  form: {
    head: ["전치사", "명사"],
    rows: [
      ["for", "a reason for, a demand for, a need for, a check for"],
      ["of", "a cause of, a photo / picture of, an advantage / disadvantage of"],
      ["in", "an increase / rise / decrease / fall in, a change in, a difference in"],
      ["to", "an answer / reply / solution / key / invitation to, a reaction to, damage to"],
      ["with / between", "a relationship / contact with, a difference between A and B"]
    ],
    note: "advantage of (장점) / advantage over (~보다 유리함) / take advantage of (이용하다)",
    modes: {
      "긍정": ["What's the **reason for** this?", "There's been an **increase in** crime.", "I found the **answer to** the problem."],
      "부정": ["There's no **need for** that.", "I don't see any **difference between** them.", "We had no **reply to** our email."],
      "의문": ["What's the **cause of** the problem?", "Is there a **solution to** this?", "What's the **advantage of** living downtown?"]
    }
  },
  points: [
    {
      h: "reason for / cause of",
      body: "이유는 reason for, 원인은 cause of예요.",
      ex: [
        ["The **reason for** the delay was bad weather.", "지연 이유는 악천후였어."],
        ["Smoking is a major **cause of** cancer.", "흡연은 암의 주요 원인이야."]
      ],
      vs: [["the reason of the delay", "the reason for the delay"]]
    },
    {
      h: "증감: increase in",
      body: "무엇이 늘거나 줄었는지는 in이에요. 얼마만큼인지는 of예요.",
      ex: [
        ["There's been a big **increase in** house prices.", "집값이 크게 올랐어."],
        ["Sales showed **a fall of** 5%.", "판매가 5% 떨어졌어."]
      ]
    },
    {
      h: "answer to / solution to",
      body: "대답·해결책·열쇠·초대는 to예요.",
      ex: [
        ["Did you get an **invitation to** the wedding?", "결혼식 초대 받았어?"],
        ["There's no easy **solution to** this problem.", "이 문제엔 쉬운 해결책이 없어."]
      ],
      vs: [["the answer of the question", "the answer to the question"]]
    }
  ],
  traps: [
    "a photo of me (나를 찍은 사진) / my photo (내가 가진 사진일 수도)",
    "relationship with 사람 / between A and B"
  ],
  next: [130, 133],
  exercises: [
    {
      id: "129.1",
      instr: "알맞은 전치사를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "What was the reason ___ your decision?", a: ["for"] },
        { n: 2, q: "The police are looking into the cause ___ the accident.", a: ["of"] },
        { n: 3, q: "There has been a rise ___ the number of tourists.", a: ["in"] },
        { n: 4, q: "I still haven't had a reply ___ my letter.", a: ["to"] },
        { n: 5, q: "What's the difference ___ these two phones?", a: ["between"] },
        { n: 6, q: "There's a big demand ___ electric cars.", a: ["for"] },
        { n: 7, q: "The storm caused a lot of damage ___ the house.", a: ["to"] },
        { n: 8, q: "She has a good relationship ___ her boss.", a: ["with"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "What's the reason ___ the delay?", o: ["of", "for", "to"], a: 1, why: "reason for예요." },
    { t: "mc", q: "Is there a solution ___ this problem?", o: ["for", "to", "of"], a: 1, why: "solution to예요." },
    { t: "mc", q: "There's been an increase ___ prices.", o: ["of", "in", "on"], a: 1, why: "무엇이 늘었는지는 in이에요." },
    { t: "order", ko: "지연 이유는 악천후였어.", w: ["The", "reason", "for", "the", "delay", "was", "bad", "weather."] },
    { t: "order", ko: "결혼식 초대 받았어?", w: ["Did", "you", "get", "an", "invitation", "to", "the", "wedding?"] },
    { t: "order", ko: "흡연은 암의 주요 원인이야.", w: ["Smoking", "is", "a", "major", "cause", "of", "cancer."] },
    { t: "spot", s: "I don't know the answer of this question.", bad: [5], fix: "I don't know the answer to this question.", why: "answer to예요." },
    { t: "spot", s: "There's no need of a taxi.", bad: [3], fix: "There's no need for a taxi.", why: "need for예요." },
    { t: "write", ko: "이 둘의 차이가 뭐야?", a: ["What's the difference between these two / What is the difference between these two / What's the difference between them / What is the difference between them / What's the difference between the two"] },
    { t: "write", ko: "집값이 크게 올랐어.", a: ["There's been a big increase in house prices / There has been a big increase in house prices / House prices have gone up a lot / House prices have risen a lot"] },
    { t: "write", ko: "이 문제엔 쉬운 해결책이 없어.", a: ["There's no easy solution to this problem / There is no easy solution to this problem"] }
  ]
};
