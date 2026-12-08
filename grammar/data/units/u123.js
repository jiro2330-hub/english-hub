window.UNITS = window.UNITS || {};
window.UNITS[123] = {
  num: 123,
  hook: "in은 안에 들어 있음, at은 한 지점, on은 표면에 닿아 있음",
  timeline: { title: "장소 전치사의 그림", rows: [
    { label: "in", boxes: ["[ ● ]", "안에", "in the box"], hi: [0] },
    { label: "at", boxes: ["●", "지점", "at the door"], hi: [0] },
    { label: "on", boxes: ["●▁▁", "표면 위", "on the table"], hi: [0] }
  ] },
  form: {
    head: ["전치사", "그림", "예"],
    rows: [
      ["in", "공간 안 (방, 건물, 상자, 도시, 나라)", "in the kitchen, in Seoul, in a car"],
      ["at", "한 지점 (문, 정류장, 신호등, 책상)", "at the bus stop, at the traffic lights"],
      ["on", "면에 닿음 (벽, 바닥, 천장, 페이지)", "on the wall, on the floor, on page 5"],
      ["at / on 줄·길", "끝 지점 at, 길 위 on", "at the end of the street, on the left"]
    ],
    note: "in a picture / in a photo (사진 속), on a map / on the menu (표면에 적힘)",
    modes: {
      "긍정": ["Your keys are **in** your bag.", "I'm waiting **at** the bus stop.", "There's a spider **on** the ceiling!"],
      "부정": ["It's not **in** the fridge.", "He isn't **at** his desk.", "There's nothing **on** the menu I like."],
      "의문": ["What's **in** the box?", "Who's **at** the door?", "What's **on** page 10?"]
    }
  },
  points: [
    {
      h: "in: 안에",
      body: "둘러싸인 공간 안이에요. 도시·나라도 in이에요.",
      ex: [
        ["There's some milk **in** the fridge.", "냉장고에 우유가 있어."],
        ["She lives **in** a small town near Busan.", "그녀는 부산 근처 작은 마을에 살아."],
        ["Who's that woman **in** the photo?", "사진 속 저 여자 누구야?"]
      ]
    },
    {
      h: "at: 한 지점",
      body: "어떤 지점·목적지예요. 크기보다 '거기'라는 위치가 중요해요.",
      ex: [
        ["Turn left **at** the traffic lights.", "신호등에서 왼쪽으로 꺾어."],
        ["Someone's **at** the door.", "누가 문 앞에 왔어."],
        ["Write your name **at** the top of the page.", "페이지 맨 위에 이름을 써."]
      ]
    },
    {
      h: "on: 표면",
      body: "바닥·벽·천장·몸 같은 면에 닿아 있어요. 왼쪽·오른쪽도 on이에요.",
      ex: [
        ["Don't leave your bag **on** the floor.", "가방 바닥에 두지 마."],
        ["The bathroom is the second door **on** the left.", "화장실은 왼쪽 두 번째 문이야."],
        ["You have something **on** your face.", "얼굴에 뭐 묻었어."]
      ],
      vs: [["There's a picture in the wall.", "There's a picture on the wall."]]
    }
  ],
  traps: [
    "in the corner (방 구석 안) / at the corner (길 모퉁이)",
    "in bed (침대에 누워) / on the bed (침대 위에)"
  ],
  next: [124, 125],
  exercises: [
    {
      id: "123.1",
      instr: "in / at / on 중 넣으세요.",
      items: [
        { n: 1, ex: true, q: "There's a lot of food ___ the fridge.", a: ["in"] },
        { n: 2, q: "Wait for me ___ the bus stop.", a: ["at"] },
        { n: 3, q: "There's a big mirror ___ the wall.", a: ["on"] },
        { n: 4, q: "My parents live ___ Daejeon.", a: ["in"] },
        { n: 5, q: "Turn right ___ the end of the street.", a: ["at"] },
        { n: 6, q: "The answer is ___ page 42.", a: ["on"] },
        { n: 7, q: "Who's the man ___ this picture?", a: ["in"] },
        { n: 8, q: "Don't sit ___ the floor. It's cold.", a: ["on"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "There's a fly ___ your soup!", o: ["on", "in", "at"], a: 1, why: "수프 안에 들어 있어서 in이에요." },
    { t: "mc", q: "Stop ___ the red light.", o: ["in", "on", "at"], a: 2, why: "한 지점은 at이에요." },
    { t: "mc", q: "The restaurant is ___ the right.", o: ["in", "on", "at"], a: 1, why: "on the left / on the right예요." },
    { t: "order", ko: "신호등에서 왼쪽으로 꺾어.", w: ["Turn", "left", "at", "the", "traffic", "lights."] },
    { t: "order", ko: "얼굴에 뭐 묻었어.", w: ["You", "have", "something", "on", "your", "face."] },
    { t: "order", ko: "사진 속 저 여자 누구야?", w: ["Who's", "that", "woman", "in", "the", "photo?"] },
    { t: "spot", s: "There's a clock in the wall.", bad: [3], fix: "There's a clock on the wall.", why: "벽(표면)에는 on이에요." },
    { t: "spot", s: "I'll meet you on the station.", bad: [3], fix: "I'll meet you at the station.", why: "만나는 지점은 at이에요." },
    { t: "write", ko: "냉장고에 우유가 있어.", a: ["There's some milk in the fridge / There is some milk in the fridge / There's milk in the fridge / There is milk in the fridge"] },
    { t: "write", ko: "누가 문 앞에 왔어.", a: ["Someone's at the door / Someone is at the door / Somebody's at the door / Somebody is at the door / There's someone at the door"] },
    { t: "write", ko: "화장실은 왼쪽에 있어.", a: ["The bathroom is on the left / The restroom is on the left / The toilet is on the left"] }
  ]
};
