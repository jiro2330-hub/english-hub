window.UNITS = window.UNITS || {};
window.UNITS[94] = {
  num: 94,
  hook: "소유는 whose, 장소는 where, 격식 있는 목적어는 whom",
  timeline: { title: "whose / where / whom", rows: [
    { label: "소유", boxes: ["a friend", "whose", "dad is a chef"], hi: [1] },
    { label: "장소", boxes: ["the town", "where", "I grew up"], hi: [1] },
    { label: "격식", boxes: ["the man", "to whom", "I spoke"], hi: [1] }
  ] },
  form: {
    head: ["관계사", "대신하는 것", "예"],
    rows: [
      ["whose + 명사", "his / her / their", "the woman whose car was stolen"],
      ["where", "장소 (= in / at which)", "the hotel where we stayed"],
      ["whom", "목적어인 사람 (격식)", "the person whom I met"],
      ["when", "시간", "the day when we met"],
      ["why", "이유", "the reason why I'm late"]
    ],
    note: "회화에서는 whom 대신 who나 생략을 더 많이 써요",
    modes: {
      "긍정": ["I have a friend **whose** sister is famous.", "That's the café **where** we first met.", "I remember **the day** we met."],
      "부정": ["I don't know anyone **whose** car is that big.", "It's not the place **where** I left it.", "There's no reason **why** you should worry."],
      "의문": ["Is that the guy **whose** phone you found?", "Do you know a place **where** we can talk?", "What's the reason **why** you quit?"]
    }
  },
  points: [
    {
      h: "whose: ~의",
      body: "who + his / her의 뜻이에요. 뒤에 반드시 명사가 와요.",
      ex: [
        ["I met a man **whose** wife works with my mom.", "아내가 우리 엄마랑 같이 일하는 남자를 만났어."],
        ["What's the name of the singer **whose** song we heard?", "우리가 들은 노래 부른 가수 이름이 뭐야?"]
      ],
      vs: [["a girl who her dad is a pilot", "a girl whose dad is a pilot"]]
    },
    {
      h: "where: 장소",
      body: "장소 명사 뒤에 '거기서 ~하는'을 붙여요. 뒤 문장에 there를 또 쓰지 않아요.",
      ex: [
        ["This is the town **where** I grew up.", "여기가 내가 자란 동네야."],
        ["I need a quiet place **where** I can study.", "공부할 수 있는 조용한 곳이 필요해."]
      ],
      vs: [["the café where we met there", "the café where we met"]]
    },
    {
      h: "whom (격식)",
      body: "목적어인 사람, 특히 전치사 바로 뒤에 써요. 일상 회화에서는 드물어요.",
      ex: [
        ["The candidate **whom** we interviewed was excellent.", "우리가 면접 본 지원자는 훌륭했어."],
        ["To **whom** should I send this?", "이걸 누구에게 보내야 하나요?"]
      ]
    }
  ],
  traps: [
    "whose는 사물에도 써요: a house whose roof is red",
    "the reason why / the day when은 why, when 생략 가능"
  ],
  next: [93, 95],
  exercises: [
    {
      id: "94.1",
      instr: "who / whose / where 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I know a girl ___ brother plays in a band.", a: ["whose"] },
        { n: 2, q: "That's the hospital ___ I was born.", a: ["where"] },
        { n: 3, q: "The man ___ car was stolen called the police.", a: ["whose"] },
        { n: 4, q: "The woman ___ lives next door is a lawyer.", a: ["who / that"] },
        { n: 5, q: "Is there a store near here ___ I can buy stamps?", a: ["where"] },
        { n: 6, q: "We met a couple ___ kids go to the same school as ours.", a: ["whose"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I have a friend ___ mother is a famous actor.", o: ["who", "whose", "whom"], a: 1, why: "소유(그녀의 엄마)는 whose예요." },
    { t: "mc", q: "This is the café ___ we first met.", o: ["which", "where", "whose"], a: 1, why: "장소는 where예요." },
    { t: "mc", q: "To ___ did you give the letter?", o: ["who", "whom", "whose"], a: 1, why: "전치사 바로 뒤의 사람은 whom이에요." },
    { t: "order", ko: "여기가 내가 자란 동네야.", w: ["This", "is", "the", "town", "where", "I", "grew", "up."] },
    { t: "order", ko: "공부할 수 있는 조용한 곳이 필요해.", w: ["I", "need", "a", "quiet", "place", "where", "I", "can", "study."] },
    { t: "order", ko: "차를 도둑맞은 남자가 경찰에 신고했어.", w: ["The", "man", "whose", "car", "was", "stolen", "called", "the", "police."] },
    { t: "spot", s: "I met a woman who her son is a doctor.", bad: [4, 5], fix: "I met a woman whose son is a doctor.", why: "소유는 whose + 명사예요." },
    { t: "spot", s: "This is the house where I lived there as a child.", bad: [7], fix: "This is the house where I lived as a child.", why: "where가 이미 장소라 there를 또 쓰지 않아요." },
    { t: "write", ko: "우리가 처음 만난 카페야.", a: ["It's the café where we first met / This is the café where we first met / That's the café where we first met / It's the cafe where we first met / This is the cafe where we first met / That's the cafe where we first met"] },
    { t: "write", ko: "늦은 이유가 뭐야?", a: ["What's the reason why you're late / What is the reason why you are late / Why are you late / What's the reason you're late"] },
    { t: "write", ko: "아빠가 요리사인 친구가 있어.", a: ["I have a friend whose dad is a chef / I have a friend whose father is a chef / I've got a friend whose dad is a chef / I have a friend whose dad is a cook / I have a friend whose father is a cook"] }
  ]
};
