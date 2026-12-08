window.UNITS = window.UNITS || {};
window.UNITS[14] = {
  num: 14,
  hook: "시간 표현이 정해 줘요. 끝난 기간이면 과거형, 아직 안 끝난 기간이면 현재완료",
  timeline: "pp-vs-past",
  form: {
    head: ["과거형과 함께", "현재완료와 함께"],
    rows: [
      ["yesterday · last week · in 2020", "today · this week · this year"],
      ["two days ago · when I was a kid", "recently · lately · so far · ever · never"],
      ["this morning (지금이 오후일 때)", "this morning (지금도 오전일 때)"]
    ],
    note: "this morning, today는 그 기간이 끝났는지에 따라 둘 다 가능해요",
    modes: {
      "긍정": ["I **saw** Mina yesterday.", "I**'ve seen** Mina twice this week.", "I **drank** a lot of coffee last week."],
      "부정": ["I **didn't see** Mina yesterday.", "I **haven't seen** Mina this week.", "I **haven't drunk** any coffee today."],
      "의문": ["**Did** you **see** Mina yesterday?", "**Have** you **seen** Mina this week?", "How much coffee **have** you **drunk** today?"]
    }
  },
  points: [
    {
      h: "끝난 기간 → 과거형",
      body: "yesterday, last ~, ago, in + 연도처럼 이미 끝난 시간에는 과거형이에요.",
      ex: [
        ["I **watched** three episodes last night.", "어젯밤에 세 편 봤어."],
        ["We **went** to Japan in 2023.", "우리 2023년에 일본 갔어."]
      ],
      vs: [["I've watched three episodes last night.", "I watched three episodes last night."]]
    },
    {
      h: "안 끝난 기간 → 현재완료",
      body: "today, this week, so far, recently처럼 지금도 이어지는 시간에는 현재완료예요.",
      ex: [
        ["I**'ve watched** three episodes today. I should stop.", "오늘 벌써 세 편 봤어. 그만 봐야지."],
        ["We **haven't had** much rain so far this month.", "이번 달은 아직 비가 별로 안 왔어."],
        ["**Have** you **done** anything fun recently?", "요즘 재밌는 거 했어?"]
      ]
    },
    {
      h: "지금 몇 시냐에 따라",
      body: "this morning을 오전에 말하면 현재완료, 오후에 말하면 과거형이 자연스러워요.",
      ex: [
        ["(10 a.m.) I**'ve had** three coffees this morning.", "(오전 10시) 오늘 아침에 벌써 커피 세 잔 마셨어."],
        ["(3 p.m.) I **had** three coffees this morning.", "(오후 3시) 오늘 아침에 커피 세 잔 마셨어."]
      ]
    }
  ],
  traps: [
    "I've lived here for 5 years (지금도 삶) vs I lived there for 5 years (지금은 안 삶).",
    "ago, last, yesterday가 보이면 현재완료는 무조건 탈락이에요."
  ],
  next: [13, 15],
  exercises: [
    {
      id: "14.1",
      instr: "시간 표현을 보고 과거형 또는 현재완료로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I ___ (see) a great movie last weekend.", a: ["saw"] },
        { n: 2, q: "I ___ (not / see) any good movies this year.", a: ["haven't seen / have not seen"] },
        { n: 3, q: "We ___ (have) a lot of snow last winter.", a: ["had"] },
        { n: 4, q: "We ___ (not / have) any snow so far this winter.", a: ["haven't had / have not had"] },
        { n: 5, q: "Jun ___ (call) me three times today. Something must be wrong.", a: ["'s called / has called"] },
        { n: 6, q: "Jun ___ (call) me three times yesterday.", a: ["called"] },
        { n: 7, q: "I ___ (live) in Daegu for ten years. Then I moved to Seoul.", a: ["lived"] },
        { n: 8, q: "I ___ (live) in Seoul for five years. I love it here.", a: ["'ve lived / have lived / 've been living / have been living"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ two meetings this morning. (지금 오전 11시)", o: ["had", "have had", "have"], a: 1, why: "아직 오전이라 '오늘 아침'이 안 끝났어요." },
    { t: "mc", q: "She ___ in London for three years. Now she lives in Seoul.", o: ["has lived", "lived", "has been living"], a: 1, why: "지금은 안 사는 끝난 기간이라 과거형이에요." },
    { t: "mc", q: "Have you done anything fun ___ ?", o: ["last weekend", "recently", "yesterday"], a: 1, why: "현재완료와 어울리는 건 recently예요." },
    { t: "order", ko: "오늘 벌써 세 편 봤어.", w: ["I've", "watched", "three", "episodes", "today."] },
    { t: "order", ko: "우리 2023년에 일본 갔어.", w: ["We", "went", "to", "Japan", "in", "2023."] },
    { t: "order", ko: "이번 달은 아직 비가 별로 안 왔어.", w: ["We", "haven't", "had", "much", "rain", "this", "month."] },
    { t: "spot", s: "I have finished the project last Friday.", bad: [1, 2], fix: "I finished the project last Friday.", why: "last Friday는 끝난 시간이라 과거형이에요." },
    { t: "spot", s: "I didn't see Jun this week. Is he OK?", bad: [1, 2], fix: "I haven't seen Jun this week. Is he OK?", why: "this week는 아직 진행 중이라 현재완료가 자연스러워요." },
    { t: "write", ko: "요즘 재밌는 거 했어?", a: ["Have you done anything fun recently / Have you done anything fun lately / Have you done anything interesting recently / Have you done anything interesting lately"] },
    { t: "write", ko: "어젯밤에 세 편 봤어.", a: ["I watched three episodes last night / I watched 3 episodes last night"] },
    { t: "write", ko: "올해는 아직 휴가를 못 갔어.", a: ["I haven't had a vacation this year / I haven't had a holiday this year / I have not had a vacation this year / I have not had a holiday this year / I haven't been on vacation this year / I haven't been on holiday this year / I haven't taken a vacation this year / I haven't taken a holiday this year / I haven't had a vacation yet this year / I haven't had a holiday yet this year"] }
  ]
};
