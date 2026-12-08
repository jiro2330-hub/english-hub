window.UNITS = window.UNITS || {};
window.UNITS[122] = {
  num: 122,
  hook: "on time은 정시에, in time은 늦지 않게. at the end는 끝 지점, in the end는 결국",
  timeline: { title: "비슷하지만 다른 짝", rows: [
    { label: "on time", boxes: ["9:00 약속", "→", "9:00 도착 (정각)"], hi: [2] },
    { label: "in time", boxes: ["9:00 시작", "→", "8:55 도착 (여유 있게)"], hi: [2] },
    { label: "at the end", boxes: ["at the end", "of", "the movie"], hi: [0] },
    { label: "in the end", boxes: ["in the end,", "결국"], hi: [0] }
  ] },
  form: {
    head: ["표현", "뜻", "예"],
    rows: [
      ["on time", "정해진 시간에 (늦지도 이르지도 않게)", "The train left on time."],
      ["in time (for / to)", "늦지 않게, 시간 안에", "I got home in time for dinner."],
      ["just in time", "아슬아슬하게 늦지 않게", "We arrived just in time."],
      ["at the end (of)", "~의 끝 지점에", "at the end of the month"],
      ["in the end", "결국, 마침내", "In the end, we stayed home."]
    ],
    note: "in the end 뒤에 of를 쓰지 않아요",
    modes: {
      "긍정": ["The bus came **on time**.", "We got there **just in time**.", "**In the end**, I bought the blue one."],
      "부정": ["He's never **on time**.", "I didn't get there **in time** to say goodbye.", "**At the end of** the day, it doesn't matter."],
      "의문": ["Will we be **in time** for the movie?", "Did the flight leave **on time**?", "What happened **in the end**?"]
    }
  },
  points: [
    {
      h: "on time vs in time",
      body: "on time은 약속·일정 시각 그대로, in time은 무언가에 늦지 않을 만큼 일찍이에요.",
      ex: [
        ["Please be **on time** for the meeting.", "회의에 늦지 마세요. (정시에 오세요)"],
        ["Will you be home **in time for** dinner?", "저녁 시간에 늦지 않게 집에 올 거야?"],
        ["The ambulance arrived **just in time**.", "구급차가 아슬아슬하게 늦지 않게 도착했어."]
      ]
    },
    {
      h: "at the end vs in the end",
      body: "at the end of + 명사는 '끝 부분에', in the end는 '여러 일 끝에 결국'이에요.",
      ex: [
        ["Pay **at the end of** the month.", "월말에 내세요."],
        ["We argued a lot, but **in the end** we agreed.", "많이 다퉜지만 결국 합의했어."]
      ],
      vs: [["In the end of the movie, he dies.", "At the end of the movie, he dies."]]
    }
  ],
  traps: [
    "at the beginning (of) / in the beginning (처음에는)",
    "on time 대신 in time을 쓰면 '늦지 않게'라는 뜻이 돼요."
  ],
  next: [121, 123],
  exercises: [
    {
      id: "122.1",
      instr: "on time 또는 in time을 넣으세요.",
      items: [
        { n: 1, ex: true, q: "The train left exactly ___ .", a: ["on time"] },
        { n: 2, q: "Hurry up, or we won't get there ___ for the movie.", a: ["in time"] },
        { n: 3, q: "I'm always ___ for work. I'm never late.", a: ["on time"] },
        { n: 4, q: "I got to the station just ___ to catch the train.", a: ["in time"] }
      ]
    },
    {
      id: "122.2",
      instr: "at the end 또는 in the end를 넣으세요.",
      items: [
        { n: 1, ex: true, q: "We'll get paid ___ of the month.", a: ["at the end"] },
        { n: 2, q: "We couldn't decide where to go. ___ , we stayed home.", a: ["In the end"] },
        { n: 3, q: "Turn left ___ of the street.", a: ["at the end"] },
        { n: 4, q: "It was a hard year, but everything worked out ___ .", a: ["in the end"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "The concert started ___ . Not a minute late.", o: ["on time", "in time", "at time"], a: 0, why: "정시는 on time이에요." },
    { t: "mc", q: "We got to the airport ___ to check in.", o: ["on time", "in time", "at the end"], a: 1, why: "늦지 않게 ~하다는 in time이에요." },
    { t: "mc", q: "___ of the movie, everyone was crying.", o: ["In the end", "At the end", "On the end"], a: 1, why: "끝 지점은 at the end of예요." },
    { t: "order", ko: "회의에 늦지 마세요.", w: ["Please", "be", "on", "time", "for", "the", "meeting."] },
    { t: "order", ko: "많이 다퉜지만 결국 합의했어.", w: ["We", "argued", "a", "lot,", "but", "in", "the", "end", "we", "agreed."] },
    { t: "order", ko: "월말에 내세요.", w: ["Pay", "at", "the", "end", "of", "the", "month."] },
    { t: "spot", s: "In the end of the class, we had a test.", bad: [0], fix: "At the end of the class, we had a test.", why: "끝 지점은 at the end of예요." },
    { t: "spot", s: "We arrived at time for the show.", bad: [2], fix: "We arrived in time for the show.", why: "늦지 않게는 in time이에요." },
    { t: "write", ko: "버스가 제시간에 왔어.", a: ["The bus came on time / The bus arrived on time / The bus was on time"] },
    { t: "write", ko: "결국 파란 걸 샀어.", a: ["In the end, I bought the blue one / In the end I bought the blue one / I bought the blue one in the end"] },
    { t: "write", ko: "아슬아슬하게 늦지 않게 도착했어.", a: ["We arrived just in time / I arrived just in time / We got there just in time / I got there just in time"] }
  ]
};
