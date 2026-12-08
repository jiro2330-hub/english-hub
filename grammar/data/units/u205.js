window.UNITS = window.UNITS || {};
window.UNITS[205] = {
  num: 205,
  hook: "'~한 지 얼마나 됐다'는 현재가 아니라 현재완료. for는 기간, since는 시작점",
  timeline: "since",
  form: {
    head: ["한국어", "✗ 흔한 실수", "○ 영어"],
    rows: [
      ["여기 산 지 5년 됐어", "I live here for five years.", "I've lived here for five years."],
      ["언제부터 알았어?", "How long do you know him?", "How long have you known him?"],
      ["작년부터 일하고 있어", "I'm working here since last year.", "I've been working here since last year."],
      ["마지막으로 본 지 오래됐어", "I didn't see her for ages.", "I haven't seen her for ages."]
    ],
    note: "It's been 3 years since … / It's 3 years since … 도 자주 써요",
    modes: {
      "긍정": ["I**'ve lived** here **for** five years.", "She**'s been** a teacher **since** 2018.", "It**'s been** a long time **since** we met."],
      "부정": ["I **haven't seen** him **for** months.", "It **hasn't rained since** March.", "We **haven't spoken since** the party."],
      "의문": ["How long **have** you **been** married?", "How long **have** you **had** that car?", "How long **is** it **since** you **left** school?"]
    }
  },
  points: [
    {
      h: "현재형으로 쓰면 틀려요",
      body: "지금까지 이어진 기간을 말할 땐 현재완료예요. 현재형은 앞으로의 기간처럼 들려요.",
      ex: [
        ["I**'m** here **for** a week. (앞으로 일주일 있을 예정)", "나 일주일 동안 여기 있어."],
        ["I**'ve been** here **for** a week. (와서 일주일 됐음)", "여기 온 지 일주일 됐어."]
      ],
      vs: [["How long are you married?", "How long have you been married?"]]
    },
    {
      h: "for vs since",
      body: "for + 기간 길이(two years), since + 시작 시점(2020, Monday, I was a kid).",
      ex: [
        ["I've worked here **for** six months.", "여기서 6개월 일했어."],
        ["I've worked here **since** June.", "6월부터 여기서 일하고 있어."]
      ],
      vs: [["since three years", "for three years"]]
    }
  ],
  traps: ["How long ago …? 는 과거형: How long ago did you move? (몇 년 전에?)", "Unit 11, 12"],
  next: [11, 12],
  exercises: [
    {
      id: "R5.1",
      instr: "for 또는 since를 넣고, 괄호의 동사를 알맞게 바꾸세요.",
      items: [
        { n: 1, ex: true, q: "I ___ (know) Jun ___ we were at school.", a: ["'ve known / have known", "since"] },
        { n: 2, q: "Mina ___ (work) at this hospital ___ ten years.", a: ["'s worked / has worked / 's been working / has been working", "for"] },
        { n: 3, q: "We ___ (not / see) each other ___ last Christmas.", a: ["haven't seen / have not seen", "since"] },
        { n: 4, q: "How long ___ you ___ (have) your dog?", a: ["have", "had"] },
        { n: 5, q: "It ___ (be) three years ___ I quit smoking.", a: ["'s been / has been / is", "since"] },
        { n: 6, q: "They ___ (be) married ___ twenty years.", a: ["'ve been / have been", "for"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ here since 2019.", o: ["live", "lived", "have lived"], a: 2, why: "지금까지 이어진 기간은 현재완료예요." },
    { t: "mc", q: "I've been waiting ___ two hours.", o: ["since", "for", "from"], a: 1, why: "기간 길이는 for예요." },
    { t: "mc", q: "How long ___ married?", o: ["are you", "have you been", "were you"], a: 1, why: "지금까지의 기간은 have you been이에요." },
    { t: "order", ko: "여기 산 지 5년 됐어.", w: ["I've", "lived", "here", "for", "five", "years."] },
    { t: "order", ko: "우리 만난 지 오래됐다.", w: ["It's", "been", "a", "long", "time", "since", "we", "met."] },
    { t: "spot", s: "I know her since we were kids.", bad: [1], fix: "I've known her since we were kids.", why: "지금까지 이어진 관계는 현재완료예요." },
    { t: "spot", s: "We have lived here since five years.", bad: [4], fix: "We have lived here for five years.", why: "기간 길이는 for예요." },
    { t: "write", ko: "그 차 산 지 얼마나 됐어?", a: ["How long have you had that car / How long have you had the car"] },
    { t: "write", ko: "몇 달째 그를 못 봤어.", a: ["I haven't seen him for months / I have not seen him for months / I haven't seen him in months"] }
  ]
};
