window.UNITS = window.UNITS || {};
window.UNITS[107] = {
  num: 107,
  hook: "as ~ as는 '같은 정도', not as ~ as는 '그만큼은 아닌'. the same as도 함께 익혀요",
  timeline: { title: "같은 정도 비교", rows: [
    { label: "같다", boxes: ["as", "tall", "as", "my dad"], hi: [0, 2] },
    { label: "못 미침", boxes: ["not as", "tall", "as", "my dad"], hi: [0, 2] },
    { label: "똑같다", boxes: ["the same", "as", "mine"], hi: [0] }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["as + 형용사 / 부사 + as", "~만큼 ~한", "He's as tall as me."],
      ["not as / so … as", "~만큼 ~하지 않은", "It's not as cold as yesterday."],
      ["as much / many + 명사 + as", "~만큼 많은", "I don't have as much time as you."],
      ["twice / three times as … as", "~배만큼", "It's twice as expensive as before."],
      ["the same (명사) as", "~와 같은", "My bag is the same as yours."]
    ],
    note: "as soon as possible, as much as possible도 같은 틀이에요",
    modes: {
      "긍정": ["Mina is **as tall as** her mom.", "Come **as soon as** you can.", "This is **twice as big as** that."],
      "부정": ["It's **not as** hot **as** yesterday.", "I'm **not as** good **as** you at math.", "He doesn't earn **as much as** her."],
      "의문": ["Is it **as good as** they say?", "Is your phone **the same as** mine?", "Can you come **as soon as possible**?"]
    }
  },
  points: [
    {
      h: "as ~ as: 같은 정도",
      body: "두 대상이 같은 정도일 때예요.",
      ex: [
        ["My brother is **as tall as** my dad now.", "남동생이 이제 아빠만큼 커."],
        ["I'll call you **as soon as** I get home.", "집에 도착하자마자 전화할게."],
        ["Try to eat **as much as** you can.", "먹을 수 있는 만큼 많이 먹어."]
      ],
      vs: [["She's as smart than her sister.", "She's as smart as her sister."]]
    },
    {
      h: "not as ~ as: 그만큼은 아닌",
      body: "비교급과 반대 방향이에요. A is not as big as B = B is bigger than A.",
      ex: [
        ["This movie isn't **as good as** the first one.", "이 영화는 1편만큼 좋진 않아."],
        ["I don't go out **as often as** I used to.", "예전만큼 자주 나가지 않아."]
      ]
    },
    {
      h: "~배 / the same as",
      body: "배수는 as ~ as 앞에, '똑같은'은 the same as예요.",
      ex: [
        ["Rent here is **three times as expensive as** in my hometown.", "여기 월세는 고향보다 세 배 비싸."],
        ["My phone is **the same as** yours.", "내 폰 네 거랑 똑같아."],
        ["We went to **the same** school **as** Jun.", "우리는 준이랑 같은 학교에 다녔어."]
      ],
      vs: [["My bag is the same like yours.", "My bag is the same as yours."]]
    }
  ],
  traps: [
    "than me / as me (회화) — than I am / as I am (격식)",
    "different from (the same as의 반대)"
  ],
  next: [106, 108],
  exercises: [
    {
      id: "107.1",
      instr: "as ~ as 또는 not as ~ as로 같은 뜻을 쓰세요.",
      items: [
        { n: 1, ex: true, q: "Mina is 170cm. Her mom is 170cm too.\nMina is ___ her mom.", a: ["as tall as"] },
        { n: 2, q: "Yesterday was colder than today.\nToday is ___ yesterday.", a: ["not as cold as / not so cold as"] },
        { n: 3, q: "The second book was better than the first.\nThe first book wasn't ___ the second.", a: ["as good as / so good as"] },
        { n: 4, q: "I have less free time than you.\nI don't have ___ free time as you.", a: ["as much"] },
        { n: 5, q: "This bag costs ₩60,000. That one costs ₩30,000.\nThis bag is twice ___ that one.", a: ["as expensive as"] }
      ]
    },
    {
      id: "107.2",
      instr: "as 또는 than을 넣으세요.",
      items: [
        { n: 1, ex: true, q: "My car is older ___ yours.", a: ["than"] },
        { n: 2, q: "Your shoes are the same ___ mine.", a: ["as"] },
        { n: 3, q: "Call me as soon ___ you arrive.", a: ["as"] },
        { n: 4, q: "It took longer ___ I expected.", a: ["than"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "He's as tall ___ his father.", o: ["than", "as", "like"], a: 1, why: "as ~ as예요." },
    { t: "mc", q: "My phone is the same ___ yours.", o: ["like", "as", "than"], a: 1, why: "the same as예요." },
    { t: "mc", q: "Today isn't ___ yesterday.", o: ["as hot as", "hotter as", "as hot than"], a: 0, why: "not as ~ as예요." },
    { t: "order", ko: "집에 도착하자마자 전화할게.", w: ["I'll", "call", "you", "as", "soon", "as", "I", "get", "home."] },
    { t: "order", ko: "이 영화는 1편만큼 좋진 않아.", w: ["This", "movie", "isn't", "as", "good", "as", "the", "first", "one."] },
    { t: "order", ko: "내 폰 네 거랑 똑같아.", w: ["My", "phone", "is", "the", "same", "as", "yours."] },
    { t: "spot", s: "She's not as busy than me.", bad: [4], fix: "She's not as busy as me.", why: "as ~ as예요." },
    { t: "spot", s: "Your answer is the same with mine.", bad: [5], fix: "Your answer is the same as mine.", why: "the same as예요." },
    { t: "write", ko: "가능한 한 빨리 와 줄래?", a: ["Can you come as soon as possible / Could you come as soon as possible / Can you come as soon as you can / Please come as soon as possible"] },
    { t: "write", ko: "예전만큼 자주 나가지 않아.", a: ["I don't go out as often as I used to / I do not go out as often as I used to / I don't go out as much as I used to"] },
    { t: "write", ko: "남동생이 이제 아빠만큼 커.", a: ["My brother is as tall as my dad now / My little brother is as tall as my dad now / My younger brother is as tall as my dad now / My brother is now as tall as my dad"] }
  ]
};
