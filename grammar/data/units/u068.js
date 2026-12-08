window.UNITS = window.UNITS || {};
window.UNITS[68] = {
  num: 68,
  hook: "Feeling tired, I went to bed. 두 문장을 -ing로 짧게 붙이는 법이에요",
  timeline: { title: "-ing 절로 줄이기", rows: [
    { label: "원래", boxes: ["Because I felt tired,", "I went to bed"], hi: [0] },
    { label: "줄임", boxes: ["Feeling tired,", "I went to bed"], hi: [0] },
    { label: "먼저 끝남", boxes: ["Having finished,", "I left"], hi: [0] },
    { label: "동시", boxes: ["She sat there", "reading a book"], hi: [1] }
  ] },
  form: {
    head: ["모양", "뜻", "예"],
    rows: [
      ["-ing, 주절", "이유 (~해서)", "Being a student, I get a discount."],
      ["주절, -ing", "동시 동작 (~하면서)", "He walked home, singing."],
      ["Having + p.p., 주절", "먼저 끝난 일 (~하고 나서)", "Having eaten, we left."],
      ["while / when / after + -ing", "시간을 분명히", "Be careful when crossing the road."]
    ],
    note: "-ing 절의 주어는 주절의 주어와 같아야 해요",
    modes: {
      "긍정": ["**Feeling** hungry, I made a sandwich.", "She ran out, **slamming** the door.", "**Having finished** work, I went home."],
      "부정": ["**Not knowing** what to say, I stayed quiet.", "**Not having** a car, I take the bus.", "**Not wanting** to wake him, I tiptoed out."],
      "의문": ["Who was the man **standing** by the door?", "Did you hurt yourself **while cooking**?", "What did you do **after leaving** school?"]
    }
  },
  points: [
    {
      h: "동시 동작: ~하면서",
      body: "주절 뒤에 -ing를 붙이면 그 동작을 하면서 다른 일도 한 거예요.",
      ex: [
        ["She was sitting on the sofa, **scrolling** through her phone.", "그녀는 소파에 앉아 폰을 넘기고 있었어."],
        ["I hurt my back **lifting** a heavy box.", "무거운 상자 들다가 허리를 다쳤어."]
      ]
    },
    {
      h: "이유: ~해서",
      body: "as / because 문장을 줄여요. 부정은 Not -ing예요.",
      ex: [
        ["**Being** a morning person, I like to work early.", "아침형 인간이라 일찍 일하는 걸 좋아해."],
        ["**Not knowing** his number, I sent him an email.", "그의 번호를 몰라서 이메일을 보냈어."]
      ],
      vs: [["Knowing not the answer, I guessed.", "Not knowing the answer, I guessed."]]
    },
    {
      h: "Having p.p.: 먼저 끝난 일",
      body: "한 일이 끝난 다음 다른 일이 일어났다는 걸 분명히 할 때예요.",
      ex: [
        ["**Having lived** in Japan, he speaks Japanese well.", "일본에 살아 봐서 그는 일본어를 잘해."],
        ["**Having finished** the report, she went home.", "보고서를 다 끝내고 그녀는 집에 갔어."]
      ]
    }
  ],
  traps: [
    "Walking down the street, a car hit me (✗): 걸은 건 차가 아니라 나예요.",
    "명사 뒤 -ing는 '~하고 있는'이에요 (Unit 97): the girl wearing a red hat"
  ],
  next: [67, 97],
  exercises: [
    {
      id: "68.1",
      instr: "-ing 또는 Having p.p.로 줄여 쓰세요.",
      items: [
        { n: 1, ex: true, q: "Because I felt sick, I stayed home.\n___ sick, I stayed home.", a: ["Feeling"] },
        { n: 2, q: "As I didn't have an umbrella, I got wet.\n___ an umbrella, I got wet.", a: ["Not having"] },
        { n: 3, q: "After she had finished dinner, she watched TV.\n___ dinner, she watched TV.", a: ["Having finished"] },
        { n: 4, q: "He walked into the room. He was smiling.\nHe walked into the room, ___ .", a: ["smiling"] },
        { n: 5, q: "Because I am a nurse, I work shifts.\n___ a nurse, I work shifts.", a: ["Being"] },
        { n: 6, q: "I cut my finger while I was chopping onions.\nI cut my finger ___ onions.", a: ["chopping / while chopping"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "___ what to do, I called my mom.", o: ["Knowing not", "Not knowing", "Didn't know"], a: 1, why: "-ing 절의 부정은 Not -ing예요." },
    { t: "mc", q: "___ the email, she closed her laptop.", o: ["Having sent", "Have sent", "Sent having"], a: 0, why: "먼저 끝난 일은 Having + p.p.예요." },
    { t: "mc", q: "He sat by the window, ___ the rain.", o: ["watch", "watched", "watching"], a: 2, why: "동시 동작은 주절, -ing예요." },
    { t: "order", ko: "피곤해서 일찍 잤어.", w: ["Feeling", "tired,", "I", "went", "to", "bed", "early."] },
    { t: "order", ko: "무거운 상자 들다가 허리를 다쳤어.", w: ["I", "hurt", "my", "back", "lifting", "a", "heavy", "box."] },
    { t: "order", ko: "보고서를 다 끝내고 그녀는 집에 갔어.", w: ["Having", "finished", "the", "report,", "she", "went", "home."] },
    { t: "spot", s: "Not have a car, I take the bus to work.", bad: [1], fix: "Not having a car, I take the bus to work.", why: "-ing 절은 Not having이에요." },
    { t: "spot", s: "She left the room, slammed the door.", bad: [4], fix: "She left the room, slamming the door.", why: "동시 동작은 -ing로 붙여요." },
    { t: "write", ko: "그의 번호를 몰라서 이메일을 보냈어.", a: ["Not knowing his number, I sent him an email / Not knowing his number, I emailed him / Not knowing his phone number, I sent him an email"] },
    { t: "write", ko: "배고파서 샌드위치를 만들었어.", a: ["Feeling hungry, I made a sandwich / Being hungry, I made a sandwich"] },
    { t: "write", ko: "길 건널 때 조심해.", a: ["Be careful when crossing the road / Be careful when crossing the street / Be careful when you cross the road / Be careful when you cross the street"] }
  ]
};
