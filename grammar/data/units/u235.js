window.UNITS = window.UNITS || {};
window.UNITS[235] = {
  num: 235,
  hook: "in 안, at 지점, on 표면. 움직임은 to / into, 수단은 by",
  timeline: { title: "장소·이동 전치사", rows: [
    { label: "위치", boxes: ["in the box", "at the door", "on the wall"], hi: [0, 1, 2] },
    { label: "이동", boxes: ["go to", "get into", "get out of"], hi: [0, 1, 2] },
    { label: "탈것", boxes: ["in a car / taxi", "on a bus / train"], hi: [0, 1] },
    { label: "수단", boxes: ["by car", "on foot"], hi: [0, 1] }
  ] },
  form: {
    head: ["전치사", "쓰임", "예"],
    rows: [
      ["in", "공간 안, 도시·나라, 사진 속", "in the kitchen, in Busan, in the photo"],
      ["at", "지점, 일상 장소, 행사", "at the bus stop, at work, at a party"],
      ["on", "표면, 좌우, 큰 탈것", "on the wall, on the left, on the bus"],
      ["to / into / out of", "방향 / 안으로 / 밖으로", "go to Seoul, walk into the room"],
      ["arrive in / at", "도시 / 장소 (arrive to ✗)", "arrive in Tokyo, arrive at the hotel"],
      ["by", "수단 (관사 없음) / 옆 / 행위자", "by bus, by the window, by Picasso"]
    ],
    note: "go home / get home (to ✗)",
    modes: {
      "긍정": ["I'll meet you **at** the station.", "There's a picture **on** the wall.", "I came **by** subway."],
      "부정": ["She's not **at** home.", "I didn't get **on** the right bus.", "We didn't arrive **in** Paris until 10."],
      "의문": ["What's **in** the box?", "Is the bathroom **on** the left?", "How did you get here? — **On** foot."]
    }
  },
  points: [
    {
      h: "길 안내 한 번에",
      body: "길 안내 문장에는 장소·이동 전치사가 다 나와요.",
      ex: [
        ["Get **off** the bus **at** City Hall and walk **to** the corner.", "시청에서 버스 내려서 모퉁이까지 걸어가."],
        ["The café is **on** the left, **in** a red building **next to** the bank.", "카페는 왼쪽, 은행 옆 빨간 건물 안에 있어."]
      ],
      vs: [["We arrived to the airport.", "We arrived at the airport."]]
    }
  ],
  traps: ["Unit 123~128", "in bed / on the bed, in the corner / at the corner"],
  next: [123, 124, 125, 126, 127, 128],
  exercises: [
    {
      id: "R35.1",
      instr: "Mina가 집 오는 길을 알려 줘요. 알맞은 전치사를 넣으세요. 필요 없으면 - 또는 x.",
      items: [
        { n: 1, ex: true, q: "Take the subway and get off ___ Hapjeong Station.", a: ["at"] },
        { n: 2, q: "When you get ___ of the station, turn right.", a: ["out"] },
        { n: 3, q: "Walk ___ the end of the street.", a: ["to"] },
        { n: 4, q: "My building is ___ the left, next to a flower store.", a: ["on"] },
        { n: 5, q: "I live ___ the fourth floor.", a: ["on"] },
        { n: 6, q: "If you come ___ car, you can park ___ the back.", a: ["by", "at / in"] },
        { n: 7, q: "Text me when you get ___ home tonight!", a: ["-"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I left my umbrella ___ the bus.", o: ["in", "on", "at"], a: 1, why: "버스·기차는 on이에요." },
    { t: "mc", q: "We arrived ___ Busan at noon.", o: ["to", "at", "in"], a: 2, why: "도시에 도착은 arrive in이에요." },
    { t: "mc", q: "There's a clock ___ the wall.", o: ["in", "on", "at"], a: 1, why: "벽 표면은 on이에요." },
    { t: "order", ko: "시청에서 버스 내려.", w: ["Get", "off", "the", "bus", "at", "City", "Hall."] },
    { t: "order", ko: "역에서 만나자.", w: ["I'll", "meet", "you", "at", "the", "station."] },
    { t: "spot", s: "I came here by the taxi.", bad: [4], fix: "I came here by taxi.", why: "by 뒤 탈것에는 관사가 없어요." },
    { t: "spot", s: "She got out the car and waved.", bad: [2], fix: "She got out of the car and waved.", why: "명사 앞은 out of예요." },
    { t: "write", ko: "걸어서 왔어.", a: ["I came on foot / I walked here / I walked"] },
    { t: "write", ko: "화장실은 왼쪽에 있어요.", a: ["The bathroom is on the left / The toilet is on the left / The restroom is on the left"] }
  ]
};
