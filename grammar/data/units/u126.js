window.UNITS = window.UNITS || {};
window.UNITS[126] = {
  num: 126,
  hook: "움직임은 to, 도착은 at / in, 안으로 들어가는 동작은 into",
  timeline: { title: "이동과 위치", rows: [
    { label: "이동", boxes: ["go", "to", "the station"], hi: [1] },
    { label: "도착", boxes: ["arrive", "at / in"], hi: [1] },
    { label: "안으로", boxes: ["get", "into", "the car"], hi: [1] },
    { label: "밖으로", boxes: ["get", "out of", "the car"], hi: [1] }
  ] },
  form: {
    head: ["표현", "예", "주의"],
    rows: [
      ["go / come / travel / fly + to", "go to Japan, come to my house", "go home (to ✗)"],
      ["arrive in (도시·나라) / at (장소)", "arrive in Seoul, arrive at the airport", "arrive to (✗)"],
      ["get to = 도착하다", "How do I get to the museum?", "-"],
      ["into / out of", "get into a car, walk into a room", "탈것: get on / off a bus"]
    ],
    note: "be in (위치) vs go into (이동): She is in the room. She went into the room.",
    modes: {
      "긍정": ["I'm going **to** the bank.", "We arrived **at** the hotel.", "She jumped **into** the pool."],
      "부정": ["I've never been **to** Europe.", "We didn't get **to** the airport on time.", "Don't go **into** my room."],
      "의문": ["How do I get **to** the station?", "When did you arrive **in** Korea?", "Can I come **into** the kitchen?"]
    }
  },
  points: [
    {
      h: "to: 방향·목적지",
      body: "어디로 가는지는 to예요. have been to도 같아요.",
      ex: [
        ["I'm flying **to** Bangkok tomorrow.", "내일 방콕으로 날아가."],
        ["Have you ever been **to** Australia?", "호주 가 본 적 있어?"]
      ],
      vs: [["I went to home.", "I went home."]]
    },
    {
      h: "도착: arrive in / at, get to",
      body: "arrive 뒤에는 to가 아니라 in / at이에요. 회화에서는 get to를 많이 써요.",
      ex: [
        ["What time do we **get to** Busan?", "부산에 몇 시에 도착해?"],
        ["We **arrived at** the restaurant at 7.", "7시에 식당에 도착했어."]
      ]
    },
    {
      h: "into / out of: 안으로, 밖으로",
      body: "공간의 경계를 넘어 들어가거나 나오는 움직임이에요.",
      ex: [
        ["He walked **into** the room without knocking.", "그는 노크도 없이 방에 들어왔어."],
        ["Get **out of** the car. We're here.", "차에서 내려. 다 왔어."],
        ["Translate this **into** English.", "이걸 영어로 번역해 줘."]
      ]
    }
  ],
  traps: [
    "탈것: get on / off a bus, train, plane — get in / out of a car, taxi",
    "put something in / into: 둘 다 OK"
  ],
  next: [124, 127],
  exercises: [
    {
      id: "126.1",
      instr: "to / at / in / into 중 넣으세요. 필요 없으면 - 또는 x.",
      items: [
        { n: 1, ex: true, q: "I'm going ___ the supermarket. Do you need anything?", a: ["to"] },
        { n: 2, q: "What time did you arrive ___ the airport?", a: ["at"] },
        { n: 3, q: "She walked ___ the room and sat down.", a: ["into / in"] },
        { n: 4, q: "I'm tired. Let's go ___ home.", a: ["-"] },
        { n: 5, q: "We arrived ___ Jeju on Friday.", a: ["in"] },
        { n: 6, q: "Have you ever been ___ China?", a: ["to"] },
        { n: 7, q: "Can you translate this letter ___ Korean?", a: ["into"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "We arrived ___ the station at 9.", o: ["to", "at", "in"], a: 1, why: "장소에 도착은 arrive at이에요." },
    { t: "mc", q: "I've been ___ Vietnam twice.", o: ["in", "to", "at"], a: 1, why: "have been to + 장소예요." },
    { t: "mc", q: "She got ___ the taxi.", o: ["on", "into", "to"], a: 1, why: "택시·차는 get into / in이에요." },
    { t: "order", ko: "부산에 몇 시에 도착해?", w: ["What", "time", "do", "we", "get", "to", "Busan?"] },
    { t: "order", ko: "그는 노크도 없이 방에 들어왔어.", w: ["He", "walked", "into", "the", "room", "without", "knocking."] },
    { t: "order", ko: "차에서 내려.", w: ["Get", "out", "of", "the", "car."] },
    { t: "spot", s: "We arrived to Seoul late at night.", bad: [2], fix: "We arrived in Seoul late at night.", why: "도시에 도착은 arrive in이에요." },
    { t: "spot", s: "I'll go to home after work.", bad: [2], fix: "I'll go home after work.", why: "go home에는 to가 없어요." },
    { t: "write", ko: "호주 가 본 적 있어?", a: ["Have you ever been to Australia / Have you been to Australia"] },
    { t: "write", ko: "역에 어떻게 가요?", a: ["How do I get to the station / How can I get to the station / How do I go to the station"] },
    { t: "write", ko: "이걸 영어로 번역해 줘.", a: ["Translate this into English / Please translate this into English / Can you translate this into English / Could you translate this into English"] }
  ]
};
