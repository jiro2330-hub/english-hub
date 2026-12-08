window.UNITS = window.UNITS || {};
window.UNITS[232] = {
  num: 232,
  hook: "비교급은 둘 사이, 최상급은 셋 이상 중 제일. as ~ as는 같은 정도",
  timeline: { title: "비교의 세 틀", rows: [
    { label: "같음", boxes: ["as", "tall", "as"], hi: [0, 2] },
    { label: "더", boxes: ["taller / more expensive", "than"], hi: [0] },
    { label: "제일", boxes: ["the tallest / the most expensive", "in / of"], hi: [0] }
  ] },
  form: {
    head: ["원형", "비교급", "최상급"],
    rows: [
      ["cheap / big / easy", "cheaper / bigger / easier", "the cheapest / the biggest / the easiest"],
      ["expensive / modern", "more expensive / more modern", "the most expensive / the most modern"],
      ["good / bad / far", "better / worse / further", "the best / the worst / the furthest"],
      ["차이 크기", "much / a bit + 비교급", "by far + 최상급"],
      ["점점", "colder and colder", "The more …, the more …"]
    ],
    note: "very + 비교급 (✗) → much better / 장소는 in, 무리는 of: the best in Korea / the best of all",
    modes: {
      "긍정": ["The KTX is **much faster than** the bus.", "This is **the best** café **in** town.", "She's **as tall as** her dad."],
      "부정": ["It's **not as** cold **as** yesterday.", "It isn't **the cheapest**, but it's good.", "He's **no better than** me."],
      "의문": ["Which is **bigger**, Seoul or Busan?", "What's **the highest** mountain **in** Korea?", "Is it **as good as** the first movie?"]
    }
  },
  points: [
    {
      h: "가게 비교 한 문단",
      body: "실제로 물건을 비교할 땐 세 틀을 섞어 써요.",
      ex: [
        ["Phone A is **cheaper than** Phone B, but it isn't **as fast as** Phone C.", "A폰은 B폰보다 싸지만 C폰만큼 빠르진 않아."],
        ["Phone C is **the most expensive**, but it's **by far the best**.", "C폰이 제일 비싸지만 단연 최고야."]
      ],
      vs: [["This phone is more cheaper.", "This phone is cheaper."]]
    }
  ],
  traps: ["Unit 105~108", "the same as (the same like ✗)"],
  next: [105, 106, 107, 108],
  exercises: [
    {
      id: "R32.1",
      instr: "Mina가 노트북 세 대를 비교해요. 괄호의 말을 알맞은 비교 형태로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "The Alpha is ___ (light) than the Beta.", a: ["lighter"] },
        { n: 2, q: "But the Beta's screen is ___ (big) than the Alpha's.", a: ["bigger"] },
        { n: 3, q: "The Gamma is ___ (expensive) of the three.", a: ["the most expensive"] },
        { n: 4, q: "The Alpha's battery isn't ___ (good) the Gamma's.", a: ["as good as"] },
        { n: 5, q: "The Beta is ___ (much / cheap) than the Gamma — half the price!", a: ["much cheaper"] },
        { n: 6, q: "Overall, I think the Gamma is ___ (good) laptop I've ever used.", a: ["the best"] },
        { n: 7, q: "Laptops are getting ___ (thin) every year.", a: ["thinner and thinner"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "This bag is ___ than that one.", o: ["more cheap", "cheaper", "cheapest"], a: 1, why: "짧은 단어는 -er이에요." },
    { t: "mc", q: "It's ___ better now.", o: ["very", "much", "more"], a: 1, why: "비교급 앞에는 much예요." },
    { t: "mc", q: "She's the tallest ___ her class.", o: ["of", "in", "than"], a: 1, why: "단체 안에서는 in이에요." },
    { t: "order", ko: "KTX가 버스보다 훨씬 빨라.", w: ["The", "KTX", "is", "much", "faster", "than", "the", "bus."] },
    { t: "order", ko: "어제만큼 춥지는 않아.", w: ["It's", "not", "as", "cold", "as", "yesterday."] },
    { t: "spot", s: "This is the most cheap hotel in the city.", bad: [3, 4], fix: "This is the cheapest hotel in the city.", why: "cheap의 최상급은 the cheapest예요." },
    { t: "spot", s: "My phone is the same like yours.", bad: [5], fix: "My phone is the same as yours.", why: "the same as예요." },
    { t: "write", ko: "내가 본 영화 중에 제일 좋았어.", a: ["It was the best movie I've ever seen / It's the best movie I've ever seen / That was the best movie I've ever seen / It was the best film I've ever seen"] },
    { t: "write", ko: "빠를수록 좋아.", a: ["The sooner, the better / The sooner the better"] }
  ]
};
