window.UNITS = window.UNITS || {};
window.UNITS[113] = {
  num: 113,
  hook: "although 뒤에는 문장, in spite of / despite 뒤에는 명사나 -ing",
  timeline: { title: "양보: ~에도 불구하고", rows: [
    { label: "+ 문장", boxes: ["Although", "it rained,", "we went out"], hi: [0] },
    { label: "+ 명사", boxes: ["Despite", "the rain,", "we went out"], hi: [0] },
    { label: "+ -ing", boxes: ["In spite of", "being tired,", "I went"], hi: [0] },
    { label: "문장 끝", boxes: ["It was cold.", "We went out,", "though."], hi: [2] }
  ] },
  form: {
    head: ["모양", "뒤에 오는 것", "예"],
    rows: [
      ["although / though / even though", "주어 + 동사", "Although I was tired, I stayed up."],
      ["in spite of / despite", "명사 / -ing", "Despite the noise, I slept well."],
      ["in spite of / despite the fact (that)", "주어 + 동사", "Despite the fact that it was late, …"],
      ["…, though. (문장 끝)", "회화체 '그래도'", "It's expensive. I love it, though."]
    ],
    note: "despite of (✗) — despite 뒤에는 of가 없어요",
    modes: {
      "긍정": ["**Although** it was raining, we played.", "**Despite** the traffic, we arrived on time.", "I liked it, **though**."],
      "부정": ["**Although** he didn't study, he passed.", "**In spite of not** having a map, we found it.", "It wasn't cheap, **though**."],
      "의문": ["Why did you go **although** you were sick?", "Did you enjoy it **despite** the rain?", "It's good, isn't it, **though**?"]
    }
  },
  points: [
    {
      h: "although / though / even though + 문장",
      body: "예상과 반대되는 결과예요. even though가 가장 강해요.",
      ex: [
        ["**Although** the hotel was expensive, it wasn't very nice.", "호텔이 비쌌는데도 별로였어."],
        ["I went to work **even though** I had a cold.", "감기에 걸렸는데도 출근했어."]
      ],
      vs: [["Although the rain, we played golf.", "Although it was raining, we played golf. / Despite the rain, we played golf."]]
    },
    {
      h: "in spite of / despite + 명사 / -ing",
      body: "같은 뜻이지만 뒤에 문장이 아니라 명사나 -ing가 와요.",
      ex: [
        ["**Despite** the bad weather, the flight left on time.", "날씨가 나빴는데도 비행기는 제시간에 떠났어."],
        ["**In spite of** feeling sick, she gave a great speech.", "몸이 안 좋았는데도 그녀는 멋진 연설을 했어."]
      ],
      vs: [["Despite of the rain, …", "Despite the rain, … / In spite of the rain, …"]]
    },
    {
      h: "문장 끝 though",
      body: "회화에서 '그래도, 근데'처럼 앞 말에 반전을 줘요.",
      ex: [
        ["The food was great. The service was slow, **though**.", "음식은 좋았어. 서비스는 느렸지만."]
      ]
    }
  ],
  traps: [
    "although와 but을 같이 쓰지 않아요: Although …, but … (✗)",
    "despite + being: Despite being tired"
  ],
  next: [112, 114],
  exercises: [
    {
      id: "113.1",
      instr: "although 또는 despite를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "___ the heavy traffic, we got there on time.", a: ["Despite / In spite of"] },
        { n: 2, q: "___ I had a map, I got lost.", a: ["Although / Though / Even though"] },
        { n: 3, q: "She passed the exam ___ she didn't study much.", a: ["although / though / even though"] },
        { n: 4, q: "___ being very tired, he couldn't sleep.", a: ["Despite / In spite of"] },
        { n: 5, q: "We enjoyed the trip ___ the bad weather.", a: ["despite / in spite of"] },
        { n: 6, q: "___ it was cold, they went swimming.", a: ["Although / Though / Even though"] }
      ]
    },
    {
      id: "113.2",
      instr: "Despite를 써서 같은 뜻으로 바꾸세요. 빈칸 부분만 쓰세요.",
      items: [
        { n: 1, ex: true, q: "Although it rained, we went out.\nDespite ___ , we went out.", a: ["the rain"] },
        { n: 2, q: "Although I was tired, I kept working.\nDespite ___ , I kept working.", a: ["being tired / my tiredness"] },
        { n: 3, q: "Although he is rich, he isn't happy.\nDespite ___ , he isn't happy.", a: ["being rich / his wealth / his money"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "___ the rain, we went hiking.", o: ["Although", "Despite", "Despite of"], a: 1, why: "명사 앞에는 despite예요." },
    { t: "mc", q: "___ it was late, she kept working.", o: ["Despite", "In spite of", "Although"], a: 2, why: "문장 앞에는 although예요." },
    { t: "mc", q: "In spite of ___ sick, he came to work.", o: ["he was", "being", "be"], a: 1, why: "in spite of + -ing예요." },
    { t: "order", ko: "감기에 걸렸는데도 출근했어.", w: ["I", "went", "to", "work", "even", "though", "I", "had", "a", "cold."] },
    { t: "order", ko: "날씨가 나빴는데도 비행기는 제시간에 떠났어.", w: ["Despite", "the", "bad", "weather,", "the", "flight", "left", "on", "time."] },
    { t: "order", ko: "서비스는 느렸지만.", w: ["The", "service", "was", "slow,", "though."] },
    { t: "spot", s: "Despite of the noise, I fell asleep.", bad: [1], fix: "Despite the noise, I fell asleep.", why: "despite 뒤에는 of가 없어요." },
    { t: "spot", s: "Although it was cold, but we went out.", bad: [4], fix: "Although it was cold, we went out.", why: "although와 but을 같이 쓰지 않아요." },
    { t: "write", ko: "호텔이 비쌌는데도 별로였어.", a: ["Although the hotel was expensive, it wasn't very nice / Although the hotel was expensive, it wasn't very good / Even though the hotel was expensive, it wasn't very nice / Even though the hotel was expensive, it wasn't very good / Though the hotel was expensive, it wasn't very nice"] },
    { t: "write", ko: "비에도 불구하고 우리는 경기를 했어.", a: ["Despite the rain, we played / In spite of the rain, we played / We played despite the rain / We played in spite of the rain"] },
    { t: "write", ko: "비싸. 그래도 마음에 들어.", a: ["It's expensive. I like it, though / It's expensive. I love it, though / It's expensive, but I like it / It's expensive, but I love it"] }
  ]
};
