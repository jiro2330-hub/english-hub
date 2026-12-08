window.UNITS = window.UNITS || {};
window.UNITS[11] = {
  num: 11,
  hook: "'얼마나 됐어?'는 현재형이 아니라 현재완료로 물어요",
  timeline: "since",
  form: {
    head: ["질문", "대답"],
    rows: [
      ["How long have you been here?", "I've been here for two hours."],
      ["How long have you known her?", "I've known her since 2019."],
      ["How long have you been learning ~?", "I've been learning it for a year."]
    ],
    note: "현재형(✗ How long are you here?)이 아니라 have been / have known / have been -ing",
    modes: {
      "긍정": ["I**'ve been** in Seoul for three years.", "We**'ve known** each other since school.", "She**'s been working** here since May."],
      "부정": ["I **haven't been** in Seoul for long.", "We **haven't seen** each other for ages.", "She **hasn't been working** here long."],
      "의문": ["How long **have** you **been** in Seoul?", "How long **have** you **known** each other?", "How long **has** she **been working** here?"]
    }
  },
  points: [
    {
      h: "지금까지 이어진 기간을 물을 때",
      body: "'지금 ~이다'와 '얼마나 됐다'는 모양이 달라요. 기간이 붙으면 현재완료예요.",
      ex: [
        ["Jun is in Tokyo. He**'s been** there since Monday.", "준은 도쿄에 있어. 월요일부터 거기 있었어."],
        ["How long **have** you **had** that cat?", "그 고양이 키운 지 얼마나 됐어?"],
        ["I**'ve been** a designer for six years.", "디자이너로 일한 지 6년 됐어."]
      ],
      vs: [["How long are you married?", "How long have you been married?"]]
    },
    {
      h: "행동이 계속되면 have been -ing",
      body: "work, learn, wait, live처럼 진행되는 행동은 현재완료 진행형으로 많이 써요.",
      ex: [
        ["How long **have** you **been waiting**?", "얼마나 기다렸어?"],
        ["It**'s been raining** since we got here.", "우리가 도착한 뒤로 계속 비가 와."]
      ]
    },
    {
      h: "'한동안 안 했다'도 현재완료",
      body: "haven't + p.p. + for / since로 '~한 지 오래됐다'를 말해요.",
      ex: [
        ["I **haven't seen** Mina for ages.", "미나 못 본 지 엄청 오래됐어."],
        ["We **haven't had** a vacation since 2023.", "우리 2023년 이후로 휴가를 못 갔어."]
      ]
    }
  ],
  traps: [
    "know, be, have(소유), like는 진행형이 안 돼요: How long have you known ~? (✗ been knowing)",
    "'얼마나 머물 거야?'처럼 앞으로의 기간은 How long are you staying?이에요. 헷갈리지 마세요."
  ],
  next: [9, 12],
  exercises: [
    {
      id: "11.1",
      instr: "How long 질문을 현재완료(진행형)로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "Mina is in Paris. How long ___ (she / be) there?", a: ["has she been"] },
        { n: 2, q: "You know Daniel. How long ___ (you / know) him?", a: ["have you known"] },
        { n: 3, q: "Jun is learning Chinese. How long ___ (he / learn) it?", a: ["has he been learning"] },
        { n: 4, q: "You have a dog. How long ___ (you / have) it?", a: ["have you had"] },
        { n: 5, q: "It's snowing. How long ___ (it / snow)?", a: ["has it been snowing"] },
        { n: 6, q: "They're married. How long ___ (they / be) married?", a: ["have they been"] }
      ]
    },
    {
      id: "11.2",
      instr: "괄호의 단어로 현재형 또는 현재완료(진행형) 중 알맞게 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I ___ (know) her very well. We met at university.", a: ["know"] },
        { n: 2, q: "I ___ (know) her since university.", a: ["'ve known / have known"] },
        { n: 3, q: "Jun ___ (work) at a startup now.", a: ["works / 's working / is working"] },
        { n: 4, q: "He ___ (work) there for two years.", a: ["'s worked / has worked / 's been working / has been working"] },
        { n: 5, q: "I ___ (not / see) my cousins for ages.", a: ["haven't seen / have not seen"] },
        { n: 6, q: "We ___ (live) in this apartment since 2021.", a: ["'ve lived / have lived / 've been living / have been living"] },
        { n: 7, q: "How long ___ (you / wait)? Sorry I'm late!", a: ["have you been waiting"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "How long ___ in this company?", o: ["are you working", "have you been working", "do you work"], a: 1, why: "지금까지의 기간은 현재완료 진행형이에요." },
    { t: "mc", q: "I ___ Jun for ten years.", o: ["know", "have known", "have been knowing"], a: 1, why: "know는 상태동사라 have known이에요." },
    { t: "mc", q: "How long ___ married?", o: ["are they", "have they been", "do they"], a: 1, why: "결혼한 지 얼마나 됐는지는 have been married예요." },
    { t: "order", ko: "그 고양이 키운 지 얼마나 됐어?", w: ["How", "long", "have", "you", "had", "that", "cat?"] },
    { t: "order", ko: "미나 못 본 지 엄청 오래됐어.", w: ["I", "haven't", "seen", "Mina", "for", "ages."] },
    { t: "order", ko: "디자이너로 일한 지 6년 됐어.", w: ["I've", "been", "a", "designer", "for", "six", "years."] },
    { t: "spot", s: "How long are you living here?", bad: [2, 4], fix: "How long have you been living here?", why: "기간을 물으면 현재완료 진행형이에요." },
    { t: "spot", s: "I know him since 2018.", bad: [1], fix: "I've known him since 2018.", why: "since와 함께라면 현재완료예요." },
    { t: "write", ko: "얼마나 기다렸어?", a: ["How long have you been waiting / How long have you waited"] },
    { t: "write", ko: "우리 알고 지낸 지 10년 됐어.", a: ["We've known each other for ten years / We have known each other for ten years / We've known each other for 10 years / We have known each other for 10 years"] },
    { t: "write", ko: "서울에 산 지 얼마나 됐어?", a: ["How long have you lived in Seoul / How long have you been living in Seoul / How long have you been in Seoul"] }
  ]
};
