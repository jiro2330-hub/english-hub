window.UNITS = window.UNITS || {};
window.UNITS[10] = {
  num: 10,
  hook: "과정을 말하면 have been doing, 결과를 말하면 have done",
  timeline: "perfect-cont",
  form: {
    head: ["have been + -ing (과정)", "have + p.p. (결과)"],
    rows: [
      ["얼마나 오래 했나 (how long)", "얼마나 해냈나 (how much · how many)"],
      ["I've been painting the room.", "I've painted the room."],
      ["She's been writing emails all morning.", "She's written ten emails this morning."]
    ],
    note: "끝났는지가 중요하면 have done, 계속했다는 과정이 중요하면 have been doing",
    modes: {
      "긍정": ["I**'ve been reading** this book all week.", "I**'ve read** 200 pages.", "She**'s been cleaning** since 9."],
      "부정": ["I **haven't been reading** much lately.", "I **haven't read** the last chapter.", "She **hasn't cleaned** the bathroom yet."],
      "의문": ["How long **have** you **been reading**?", "How many pages **have** you **read**?", "**Has** she **cleaned** the kitchen?"]
    }
  },
  points: [
    {
      h: "과정 vs 결과",
      body: "같은 행동이라도 '하고 있었다(과정)'인지 '다 했다(결과)'인지에 따라 모양이 달라져요.",
      ex: [
        ["I**'ve been fixing** my bike. That's why my hands are dirty.", "자전거를 고치고 있었어. 그래서 손이 더러워. (과정)"],
        ["I**'ve fixed** my bike. Now it works perfectly.", "자전거 다 고쳤어. 이제 잘 굴러가. (결과)"]
      ]
    },
    {
      h: "how long vs how much / how many",
      body: "기간을 물으면 진행형, 양이나 횟수를 물으면 완료형이에요.",
      ex: [
        ["How long **have** you **been watching** this series?", "이 시리즈 본 지 얼마나 됐어?"],
        ["How many episodes **have** you **watched**?", "몇 화까지 봤어?"],
        ["She**'s been texting** all evening. She**'s sent** about 100 messages.", "그녀는 저녁 내내 문자 중이야. 메시지를 100개쯤 보냈어."]
      ],
      vs: [["I've been drinking three coffees today.", "I've drunk three coffees today."]]
    },
    {
      h: "상태동사는 언제나 완료형",
      body: "know, have(소유), be, like 같은 상태는 기간이 있어도 진행형을 쓰지 않아요.",
      ex: [
        ["I**'ve had** this laptop for five years.", "이 노트북 5년째 쓰고 있어."],
        ["We**'ve known** each other since high school.", "우리 고등학교 때부터 알고 지냈어."]
      ]
    }
  ],
  traps: [
    "숫자(몇 개, 몇 번)가 나오면 대부분 have done이에요.",
    "live, work는 둘 다 가능해요: I've lived / I've been living here for two years."
  ],
  next: [9, 11],
  exercises: [
    {
      id: "10.1",
      instr: "현재완료 진행형 또는 현재완료로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "My hands are covered in paint. I ___ (paint) the fence.", a: ["'ve been painting / have been painting"] },
        { n: 2, q: "The fence looks great now. I ___ (paint) it.", a: ["'ve painted / have painted"] },
        { n: 3, q: "How long ___ (you / learn) Japanese?", a: ["have you been learning"] },
        { n: 4, q: "How many words ___ (you / learn) this week?", a: ["have you learned / have you learnt"] },
        { n: 5, q: "Jun ___ (play) games all day. He ___ (not / do) his homework.", a: ["'s been playing / has been playing", "hasn't done / has not done"] },
        { n: 6, q: "I ___ (read) this novel for a week, and I ___ (read) only half of it.", a: ["'ve been reading / have been reading", "'ve read / have read"] },
        { n: 7, q: "We ___ (know) each other for ten years.", a: ["'ve known / have known"] },
        { n: 8, q: "She ___ (write) emails since 9. She ___ (send) 30 of them.", a: ["'s been writing / has been writing", "'s sent / has sent"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ five job applications this week.", o: ["have been sending", "have sent", "am sending"], a: 1, why: "몇 개를 해냈는지(결과·숫자)는 현재완료예요." },
    { t: "mc", q: "You're covered in flour! ___ ?", o: ["Have you baked", "Have you been baking", "Did you bake"], a: 1, why: "흔적의 원인이 된 과정이라 현재완료 진행형이에요." },
    { t: "mc", q: "I ___ this phone for three years.", o: ["have been having", "have had", "am having"], a: 1, why: "have(소유)는 상태라 have had예요." },
    { t: "order", ko: "몇 화까지 봤어?", w: ["How", "many", "episodes", "have", "you", "watched?"] },
    { t: "order", ko: "이 시리즈 본 지 얼마나 됐어?", w: ["How", "long", "have", "you", "been", "watching", "this", "series?"] },
    { t: "order", ko: "자전거 다 고쳤어.", w: ["I've", "fixed", "my", "bike."] },
    { t: "spot", s: "I've been drinking four coffees today.", bad: [1, 2], fix: "I've drunk four coffees today.", why: "개수(four)가 나오면 결과라 I've drunk예요." },
    { t: "spot", s: "We've been knowing each other since 2015.", bad: [1, 2], fix: "We've known each other since 2015.", why: "know는 진행형을 안 써요." },
    { t: "write", ko: "오늘 이메일 20통 보냈어.", a: ["I've sent 20 emails today / I have sent 20 emails today / I've sent twenty emails today / I have sent twenty emails today"] },
    { t: "write", ko: "아침 내내 이메일 쓰고 있었어.", a: ["I've been writing emails all morning / I have been writing emails all morning"] },
    { t: "write", ko: "이 노트북 5년째 쓰고 있어.", a: ["I've had this laptop for five years / I have had this laptop for five years / I've had this laptop for 5 years / I have had this laptop for 5 years / I've been using this laptop for five years / I have been using this laptop for five years / I've been using this laptop for 5 years"] }
  ]
};
