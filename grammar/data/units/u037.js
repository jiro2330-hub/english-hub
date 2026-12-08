window.UNITS = window.UNITS || {};
window.UNITS[37] = {
  num: 37,
  hook: "부탁하고, 허락 구하고, 권하고, 초대하기. 같은 말도 단어에 따라 공손함이 달라져요",
  timeline: { title: "얼마나 공손한가", left: "친구 사이", right: "아주 공손", scale: [
    { v: 10, label: "Can you ~?", sub: "편하게" },
    { v: 40, label: "Could you ~?", sub: "공손하게" },
    { v: 70, label: "Would you ~?", sub: "정중하게" },
    { v: 95, label: "Would you mind -ing?", sub: "아주 조심스럽게" }
  ] },
  form: {
    head: ["하고 싶은 것", "표현", "예"],
    rows: [
      ["부탁", "Can / Could / Would you ~? · Do you think you could ~?", "Could you send me the file?"],
      ["허락 구하기", "Can / Could / May I ~? · Do you mind if I ~?", "Could I borrow your charger?"],
      ["권하기 · 제안", "Would you like ~? · Can I get you ~? · Should I ~?", "Would you like some tea?"],
      ["초대", "Would you like to ~?", "Would you like to come to dinner?"]
    ],
    note: "Do you mind if I ~?에 '괜찮아요'라고 답할 땐 No, not at all. (= 전혀 신경 안 써요)",
    modes: {
      "긍정": ["Sure, you **can use** my laptop.", "I**'d like** a coffee, please.", "I**'d love to** come!"],
      "부정": ["Sorry, you **can't park** here.", "I**'d rather not**, thanks.", "No, I **don't mind** at all."],
      "의문": ["**Could** you **open** the window?", "**Do** you **mind if** I **sit** here?", "**Would** you **like to** join us?"]
    }
  },
  points: [
    {
      h: "부탁하기",
      body: "Can you는 편한 사이, Could you는 기본 공손, Would you mind -ing는 아주 조심스러운 부탁이에요.",
      ex: [
        ["**Can you pass** me the remote?", "리모컨 좀 줄래?"],
        ["**Could you send** me the slides after the meeting?", "회의 끝나고 슬라이드 좀 보내 주실 수 있을까요?"],
        ["**Would you mind turning** the music down?", "음악 소리 좀 줄여 주시겠어요?"]
      ],
      vs: [["Would you mind to wait a moment?", "Would you mind waiting a moment?"]]
    },
    {
      h: "허락 구하기",
      body: "Can I는 편하게, Could I / May I는 공손하게. Do you mind if I ~?도 많이 써요.",
      ex: [
        ["**Can I use** your charger for a minute?", "충전기 잠깐 써도 돼?"],
        ["**May I ask** a question?", "질문 하나 해도 될까요?"],
        ["**Do you mind if I open** the window? — **No, not at all.**", "창문 좀 열어도 될까요? — 네, 그럼요."]
      ]
    },
    {
      h: "권하기와 초대",
      body: "Would you like ~?는 무언가를 권할 때, Would you like to ~?는 함께 하자고 초대할 때예요.",
      ex: [
        ["**Would you like** something to drink?", "마실 것 좀 드릴까요?"],
        ["**Would you like to come** to my birthday party on Saturday?", "토요일에 내 생일 파티 올래?"],
        ["**Can I get you** anything? — I**'m fine**, thanks.", "뭐 좀 갖다 줄까? — 괜찮아, 고마워."]
      ],
      vs: [["Do you want come with us?", "Would you like to come with us?"]]
    }
  ],
  traps: [
    "May you ~?는 안 써요. May는 허락 구할 때 I/we와만: May I ~?",
    "Would you mind 뒤에는 -ing, Do you mind if 뒤에는 주어 + 현재형."
  ],
  next: [36, 26],
  exercises: [
    {
      id: "37.1",
      instr: "상황에 맞는 공손한 표현으로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "(You want a friend to pass the salt.) ___ pass me the salt?", a: ["Can you / Could you / Would you"] },
        { n: 2, q: "(You want to borrow a coworker's pen.) ___ borrow your pen?", a: ["Can I / Could I / May I"] },
        { n: 3, q: "(You offer a guest some tea.) ___ some tea?", a: ["Would you like"] },
        { n: 4, q: "(You invite Mina to dinner.) ___ come to dinner on Friday?", a: ["Would you like to / Do you want to"] },
        { n: 5, q: "(You ask a stranger to wait.) Would you mind ___ (wait) a moment?", a: ["waiting"] },
        { n: 6, q: "(You want to sit next to someone.) Do you mind if I ___ (sit) here?", a: ["sit"] }
      ]
    },
    {
      id: "37.2",
      instr: "질문에 알맞게 대답하세요.",
      items: [
        { n: 1, ex: true, q: "'Do you mind if I open the window?' (괜찮다고 할 때) '___ , not at all.'", a: ["No"] },
        { n: 2, q: "'Would you like some cake?' (먹겠다고 할 때) 'Yes, I'd ___ some. Thanks!'", a: ["love / like"] },
        { n: 3, q: "'Would you like to join us?' (가겠다고 할 때) 'I'd love ___ !'", a: ["to"] },
        { n: 4, q: "'Can I get you anything?' (괜찮다고 할 때) 'I'm ___ , thanks.'", a: ["fine / OK / good / okay"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "Would you mind ___ the door?", o: ["to close", "closing", "close"], a: 1, why: "Would you mind 뒤에는 -ing예요." },
    { t: "mc", q: "'Do you mind if I sit here?' '___ , go ahead.'", o: ["Yes, I do", "No, not at all", "Yes, please"], a: 1, why: "mind는 '싫어하다'라서 괜찮으면 No로 답해요." },
    { t: "mc", q: "___ I use your bathroom?", o: ["May", "Would", "Shall"], a: 0, why: "허락 구하기는 May I / Can I / Could I예요." },
    { t: "order", ko: "마실 것 좀 드릴까요?", w: ["Would", "you", "like", "something", "to", "drink?"] },
    { t: "order", ko: "음악 소리 좀 줄여 주시겠어요?", w: ["Would", "you", "mind", "turning", "the", "music", "down?"] },
    { t: "order", ko: "토요일에 저녁 먹으러 올래?", w: ["Would", "you", "like", "to", "come", "to", "dinner", "on", "Saturday?"] },
    { t: "spot", s: "Would you mind to help me with this?", bad: [3, 4], fix: "Would you mind helping me with this?", why: "mind 뒤에는 -ing예요." },
    { t: "spot", s: "May you send me the file?", bad: [0], fix: "Could you send me the file?", why: "부탁은 Could / Can / Would you예요. May you는 안 써요." },
    { t: "write", ko: "충전기 잠깐 써도 될까요?", a: ["Could I use your charger for a minute / Can I use your charger for a minute / May I use your charger for a minute / Could I borrow your charger for a minute / Can I borrow your charger for a minute / Could I use your charger / Can I use your charger"] },
    { t: "write", ko: "슬라이드 좀 보내 주실 수 있을까요?", a: ["Could you send me the slides / Can you send me the slides / Would you send me the slides / Could you please send me the slides"] },
    { t: "write", ko: "창문 좀 열어도 될까요?", a: ["Do you mind if I open the window / Can I open the window / Could I open the window / May I open the window / Would you mind if I opened the window"] }
  ]
};
