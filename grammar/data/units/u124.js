window.UNITS = window.UNITS || {};
window.UNITS[124] = {
  num: 124,
  hook: "탈것·직장·행사도 굳은 짝이 있어요. on the bus, at work, at a party",
  timeline: { title: "굳어진 장소 표현", rows: [
    { label: "at", boxes: ["at home", "at work", "at school", "at a party"], hi: [0, 1, 2, 3] },
    { label: "in", boxes: ["in bed", "in the hospital", "in a car / taxi"], hi: [0, 1, 2] },
    { label: "on", boxes: ["on a bus / train / plane", "on the way"], hi: [0, 1] }
  ] },
  form: {
    head: ["전치사", "표현"],
    rows: [
      ["at", "at home, at work, at school, at university, at the station, at the airport"],
      ["at + 행사", "at a party, at a concert, at a meeting, at a conference"],
      ["in", "in bed, in the hospital (미국), in prison, in the sky, in the world"],
      ["in + 작은 탈것", "in a car, in a taxi"],
      ["on + 큰 탈것", "on a bus, on a train, on a plane, on a ship, on a bike"],
      ["on", "on the way, on the first floor, on the island"]
    ],
    note: "도시에 도착은 arrive in Seoul, 건물에 도착은 arrive at the airport (arrive to ✗)",
    modes: {
      "긍정": ["I'm **at work** until 6.", "I read **on the bus**.", "We met **at a party**."],
      "부정": ["She's not **at home**.", "I can't sleep **on planes**.", "He wasn't **in bed** yet."],
      "의문": ["Are you **at the airport** yet?", "Were you **in a taxi**?", "Did you see anyone **at the concert**?"]
    }
  },
  points: [
    {
      h: "at: 일상 장소·행사",
      body: "home, work, school, 역·공항, 파티·회의 같은 행사에는 at이에요.",
      ex: [
        ["Sorry, I can't talk. I'm **at work**.", "미안, 통화 못 해. 회사야."],
        ["I met my wife **at a friend's wedding**.", "친구 결혼식에서 아내를 만났어."],
        ["We arrived **at** Incheon Airport at 6.", "인천공항에 6시에 도착했어."]
      ]
    },
    {
      h: "탈것: in a car, on a bus",
      body: "작아서 몸을 굽혀 타는 건 in, 서서 걸어 다닐 수 있는 큰 건 on이에요.",
      ex: [
        ["I left my umbrella **on the train**.", "기차에 우산을 두고 내렸어."],
        ["We talked **in the car** for hours.", "차 안에서 몇 시간 얘기했어."]
      ],
      vs: [["I fell asleep in the bus.", "I fell asleep on the bus."]]
    },
    {
      h: "arrive in / at",
      body: "도시·나라는 arrive in, 건물·장소는 arrive at이에요. arrive to는 쓰지 않아요.",
      ex: [
        ["We **arrived in** Paris on Monday.", "월요일에 파리에 도착했어."],
        ["What time did you **arrive at** the hotel?", "호텔에 몇 시에 도착했어?"]
      ],
      vs: [["We arrived to Busan at noon.", "We arrived in Busan at noon."]]
    }
  ],
  traps: [
    "get to + 장소: get to work, get to the station (arrive 대신 자주 씀)",
    "home 앞에는 to를 쓰지 않아요: go home, get home"
  ],
  next: [123, 125],
  exercises: [
    {
      id: "124.1",
      instr: "in / at / on 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I'm still ___ work. I'll be home late.", a: ["at"] },
        { n: 2, q: "I always read ___ the subway.", a: ["on"] },
        { n: 3, q: "She's sick ___ bed.", a: ["in"] },
        { n: 4, q: "We had a great time ___ the party.", a: ["at"] },
        { n: 5, q: "There were three of us ___ the taxi.", a: ["in"] },
        { n: 6, q: "We arrived ___ Tokyo at midnight.", a: ["in"] },
        { n: 7, q: "What time does the plane arrive ___ the airport?", a: ["at"] },
        { n: 8, q: "I'll buy some bread ___ the way home.", a: ["on"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I fell asleep ___ the bus.", o: ["in", "on", "at"], a: 1, why: "버스·기차·비행기는 on이에요." },
    { t: "mc", q: "We arrived ___ London yesterday.", o: ["to", "at", "in"], a: 2, why: "도시에 도착은 arrive in이에요." },
    { t: "mc", q: "I'm ___ home right now.", o: ["in", "at", "to"], a: 1, why: "at home이에요." },
    { t: "order", ko: "기차에 우산을 두고 내렸어.", w: ["I", "left", "my", "umbrella", "on", "the", "train."] },
    { t: "order", ko: "친구 결혼식에서 아내를 만났어.", w: ["I", "met", "my", "wife", "at", "a", "friend's", "wedding."] },
    { t: "order", ko: "집에 가는 길에 빵 살게.", w: ["I'll", "buy", "some", "bread", "on", "the", "way", "home."] },
    { t: "spot", s: "We arrived to the hotel late.", bad: [2], fix: "We arrived at the hotel late.", why: "건물에 도착은 arrive at이에요." },
    { t: "spot", s: "She was sitting on the taxi.", bad: [3], fix: "She was sitting in the taxi.", why: "택시·차는 in이에요." },
    { t: "write", ko: "미안, 통화 못 해. 회사야.", a: ["Sorry, I can't talk. I'm at work / Sorry, I cannot talk. I am at work / Sorry I can't talk, I'm at work"] },
    { t: "write", ko: "월요일에 파리에 도착했어.", a: ["We arrived in Paris on Monday / I arrived in Paris on Monday / We got to Paris on Monday / I got to Paris on Monday"] },
    { t: "write", ko: "비행기에서는 잠을 못 자.", a: ["I can't sleep on planes / I can't sleep on a plane / I cannot sleep on planes / I can't sleep on airplanes"] }
  ]
};
