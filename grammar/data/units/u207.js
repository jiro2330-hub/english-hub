window.UNITS = window.UNITS || {};
window.UNITS[207] = {
  num: 207,
  hook: "과거 이야기 안에서 '그보다 더 먼저' 일어난 일은 had done",
  timeline: "past-perfect",
  form: {
    head: ["모양", "역할", "예"],
    rows: [
      ["과거 단순", "이야기의 기준 시점", "When I got to the station, …"],
      ["과거진행", "그 시점에 진행 중", "… people were waiting …"],
      ["과거완료 had done", "그 시점보다 먼저 끝남", "… but the train had left."],
      ["과거완료진행 had been doing", "그 시점까지 계속", "I'd been waiting for an hour."]
    ],
    note: "순서대로 말하면 과거 단순으로 충분해요: The train left. Then I arrived.",
    modes: {
      "긍정": ["When I arrived, the movie **had** already **started**.", "She was tired because she**'d been working** all day.", "I **had** never **seen** snow before I went to Canada."],
      "부정": ["I **hadn't eaten** all day, so I was starving.", "He **hadn't been** there before.", "We **hadn't finished** when the boss came in."],
      "의문": ["**Had** you **met** her before?", "How long **had** you **been waiting**?", "What **had** happened?"]
    }
  },
  points: [
    {
      h: "had done이 순서를 정리해요",
      body: "말하는 순서와 일어난 순서가 다를 때 had done으로 먼저 일어난 일을 표시해요.",
      ex: [
        ["When we got home, someone **had broken** the window.", "집에 왔을 때 누군가 창문을 깨 놨더라. (깨진 게 먼저)"],
        ["When we got home, someone **broke** the window.", "집에 오자 누군가 창문을 깼어. (도착 후 깸)"]
      ]
    },
    {
      h: "세 시제 함께",
      body: "이야기 한 장면에 과거·과거진행·과거완료가 같이 나와요.",
      ex: [
        ["I **was walking** to work when I **realized** I **had left** my phone at home.", "출근길에 걷다가 휴대폰을 집에 두고 온 걸 알았어."]
      ],
      vs: [["I was hungry because I didn't eat since morning.", "I was hungry because I hadn't eaten since morning."]]
    }
  ],
  traps: ["before / after가 순서를 분명히 해 주면 과거 단순도 OK", "Unit 15, 16"],
  next: [5, 6, 15, 16],
  exercises: [
    {
      id: "R7.1",
      instr: "Mina의 여행 이야기예요. 과거 단순, 과거진행, 과거완료 중 알맞게 넣으세요.",
      items: [
        { n: 1, ex: true, q: "Last year Mina ___ (fly) to Lisbon for the first time.", a: ["flew"] },
        { n: 2, q: "She ___ (never / be) to Europe before, so she was very excited.", a: ["had never been / 'd never been"] },
        { n: 3, q: "When she ___ (arrive) at the hotel, it ___ (rain) heavily.", a: ["arrived", "was raining"] },
        { n: 4, q: "She ___ (book) a room online, but the hotel ___ (lose) her reservation.", a: ["had booked / 'd booked", "had lost"] },
        { n: 5, q: "She was exhausted because she ___ (travel) for twenty hours.", a: ["had been traveling / had been travelling / 'd been traveling / 'd been travelling"] },
        { n: 6, q: "Luckily, a kind woman who ___ (stand) behind her ___ (offer) to help.", a: ["was standing", "offered"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "When I got to the movies, the movie ___ .", o: ["already started", "had already started", "has already started"], a: 1, why: "도착 전에 이미 시작된 거라 과거완료예요." },
    { t: "mc", q: "I ___ dinner when he called.", o: ["was having", "had had", "have had"], a: 0, why: "전화 온 순간 진행 중이었어요." },
    { t: "mc", q: "She was tired because she ___ all night.", o: ["was working", "had been working", "has worked"], a: 1, why: "그 시점까지 계속된 일은 과거완료진행이에요." },
    { t: "order", ko: "집에 왔을 때 누가 창문을 깨 놨더라.", w: ["When", "we", "got", "home,", "someone", "had", "broken", "the", "window."] },
    { t: "order", ko: "캐나다 가기 전엔 눈을 본 적이 없었어.", w: ["I", "had", "never", "seen", "snow", "before", "I", "went", "to", "Canada."] },
    { t: "spot", s: "When I arrived, the meeting already finished.", bad: [5, 6], fix: "When I arrived, the meeting had already finished.", why: "도착 전에 끝난 일은 과거완료예요." },
    { t: "spot", s: "I was hungry because I didn't eat all day.", bad: [5, 6], fix: "I was hungry because I hadn't eaten all day.", why: "배고팠던 시점 이전부터의 일은 과거완료예요." },
    { t: "write", ko: "그녀를 전에 만난 적 있었어?", a: ["Had you met her before / Had you ever met her before"] },
    { t: "write", ko: "휴대폰을 집에 두고 온 걸 알았어.", a: ["I realized I had left my phone at home / I realised I had left my phone at home / I realized I'd left my phone at home / I realised I'd left my phone at home"] }
  ]
};
