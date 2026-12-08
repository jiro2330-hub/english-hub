window.UNITS = window.UNITS || {};
window.UNITS[141] = {
  num: 141,
  hook: "on은 '계속 이어감', off는 '출발·떨어져 나감'. go on, carry on, set off, show off",
  timeline: { title: "on / off 2", rows: [
    { label: "계속", boxes: ["go on / carry on / keep on", "+ -ing"], hi: [0] },
    { label: "출발", boxes: ["set off / take off", "떠나다"], hi: [0] },
    { label: "배웅", boxes: ["see someone off", "배웅하다"], hi: [0] },
    { label: "자랑", boxes: ["show off", "뽐내다"], hi: [0] }
  ] },
  form: {
    head: ["구동사", "뜻", "예"],
    rows: [
      ["go on / carry on (-ing)", "계속하다", "Carry on. Don't stop."],
      ["keep on -ing", "계속 ~하다 (짜증 날 정도로)", "He keeps on calling me."],
      ["get on (with)", "잘 지내다 / 계속하다", "I get on well with my boss."],
      ["set off", "출발하다", "We set off at 6 a.m."],
      ["see someone off", "배웅하다", "They saw me off at the airport."],
      ["show off", "자랑하다", "He's always showing off."],
      ["go off", "(알람이) 울리다 / (폭탄이) 터지다", "My alarm went off at 6."],
      ["doze off / nod off", "깜빡 졸다", "I dozed off during the movie."]
    ],
    note: "get on with 사람 = 잘 지내다 / get on with 일 = 계속하다",
    modes: {
      "긍정": ["**Carry on** with your work.", "We **set off** early.", "My alarm **went off** at 5."],
      "부정": ["Don't **show off**.", "I don't **get on with** my brother.", "The bomb didn't **go off**."],
      "의문": ["What time should we **set off**?", "Do you **get on** well **with** your boss?", "Did you **doze off**?"]
    }
  },
  points: [
    {
      h: "계속: go on / carry on / keep on",
      body: "하던 걸 멈추지 않고 이어가요. 뒤에 -ing가 와요.",
      ex: [
        ["Sorry for interrupting. Please **go on**.", "끼어들어서 미안. 계속해."],
        ["He **kept on** asking the same question.", "그는 같은 질문을 계속 했어."]
      ],
      vs: [["Carry on to work.", "Carry on working."]]
    },
    {
      h: "관계: get on with",
      body: "사람과 잘 지내는 거예요. get along with와 같아요.",
      ex: [
        ["I **get on** really well **with** my new roommate.", "새 룸메이트랑 정말 잘 지내."]
      ]
    },
    {
      h: "출발·배웅·자랑·울림",
      body: "off는 어딘가에서 떨어져 나가는 느낌이에요.",
      ex: [
        ["We **set off** for Busan at 7 a.m.", "아침 7시에 부산으로 출발했어."],
        ["My parents came to **see** me **off** at the airport.", "부모님이 공항에 배웅 나오셨어."],
        ["He bought a sports car just to **show off**.", "그는 자랑하려고 스포츠카를 샀어."],
        ["I **dozed off** in the meeting.", "회의 중에 깜빡 졸았어."]
      ]
    }
  ],
  traps: [
    "go off = (음식이) 상하다도 있어요: The milk has gone off.",
    "Unit 142: up / down"
  ],
  next: [140, 142],
  exercises: [
    {
      id: "141.1",
      instr: "괄호의 구동사를 알맞은 형태로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "Don't stop. ___ (carry on) talking.", a: ["Carry on"] },
        { n: 2, q: "We ___ (set off) at dawn to avoid the traffic.", a: ["set off"] },
        { n: 3, q: "My alarm ___ (go off) at 6, but I didn't hear it.", a: ["went off"] },
        { n: 4, q: "I ___ (get on) well with my colleagues.", a: ["get on"] },
        { n: 5, q: "He's always ___ (show off) his new car.", a: ["showing off"] },
        { n: 6, q: "Mina came to the station to ___ (see off) me.", a: ["see me off"] },
        { n: 7, q: "I ___ (doze off) on the bus and missed my stop.", a: ["dozed off"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Sorry I interrupted. Please ___ .", o: ["go on", "go off", "set off"], a: 0, why: "계속하다 = go on이에요." },
    { t: "mc", q: "We ___ early to avoid traffic.", o: ["set off", "showed off", "saw off"], a: 0, why: "출발하다 = set off예요." },
    { t: "mc", q: "Do you ___ well with your sister?", o: ["get off", "get on", "go on"], a: 1, why: "잘 지내다 = get on (with)이에요." },
    { t: "order", ko: "부모님이 공항에 배웅 나오셨어.", w: ["My", "parents", "came", "to", "see", "me", "off", "at", "the", "airport."] },
    { t: "order", ko: "그는 같은 질문을 계속 했어.", w: ["He", "kept", "on", "asking", "the", "same", "question."] },
    { t: "order", ko: "회의 중에 깜빡 졸았어.", w: ["I", "dozed", "off", "in", "the", "meeting."] },
    { t: "spot", s: "Carry on to read. Don't stop.", bad: [2, 3], fix: "Carry on reading. Don't stop.", why: "carry on + -ing예요." },
    { t: "spot", s: "They saw off me at the station.", bad: [2, 3], fix: "They saw me off at the station.", why: "대명사는 가운데예요." },
    { t: "write", ko: "새 룸메이트랑 정말 잘 지내.", a: ["I get on really well with my new roommate / I get along really well with my new roommate / I get on very well with my new roommate / I get along very well with my new roommate"] },
    { t: "write", ko: "자랑하지 마.", a: ["Don't show off / Do not show off / Stop showing off"] },
    { t: "write", ko: "알람이 6시에 울렸어.", a: ["My alarm went off at 6 / My alarm went off at six / The alarm went off at 6 / The alarm went off at six"] }
  ]
};
