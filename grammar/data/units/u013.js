window.UNITS = window.UNITS || {};
window.UNITS[13] = {
  num: 13,
  hook: "지금과 이어지면 현재완료, 지금과 끊긴 과거면 과거형",
  timeline: "pp-vs-past",
  form: {
    head: ["현재완료 · I have done", "과거형 · I did"],
    rows: [
      ["결과가 지금 남아 있음", "끝난 과거의 사실"],
      ["I've lost my key. (지금 없음)", "I lost my key, but I found it. (지금은 있음)"],
      ["Have you seen my phone?", "Did you see the game last night?"]
    ],
    note: "새 소식은 현재완료로 꺼내고, 자세한 이야기(언제, 어떻게)는 과거형으로 이어가요",
    modes: {
      "긍정": ["I**'ve broken** my phone. I can't call anyone.", "I **broke** my phone last year.", "Jun**'s gone** home. He isn't here."],
      "부정": ["I **haven't broken** anything.", "I **didn't break** it. It was already broken.", "Jun **hasn't gone** home yet."],
      "의문": ["**Have** you **broken** something?", "How **did** you **break** it?", "**Has** Jun **gone** home?"]
    }
  },
  points: [
    {
      h: "지금도 그런가?",
      body: "결과가 지금까지 남아 있으면 현재완료, 지금은 아니면 과거형이에요.",
      ex: [
        ["Mina **has cut** her hair. It looks great.", "미나 머리 잘랐어. 잘 어울려. (지금 짧음)"],
        ["Mina **cut** her hair short last year, but it's long again now.", "미나 작년에 머리 짧게 잘랐는데 지금은 다시 길어."]
      ],
      vs: [["I've lost my wallet, but I found it later.", "I lost my wallet, but I found it later."]]
    },
    {
      h: "소식은 현재완료, 자세한 내용은 과거형",
      body: "뉴스나 근황을 처음 꺼낼 땐 현재완료, 그다음 '언제, 어디서, 어떻게'는 과거형이에요.",
      ex: [
        ["I**'ve been** to the new mall. I **went** there on Saturday.", "새로 생긴 몰 가 봤어. 토요일에 갔어."],
        ["Jun **has had** an accident! — Oh no, how **did** it **happen**?", "준이 사고 났대! — 어머, 어쩌다가?"],
        ["Our team **has won** the final! We **scored** in the last minute.", "우리 팀이 결승에서 이겼어! 마지막 1분에 골을 넣었어."]
      ]
    },
    {
      h: "When ...?은 언제나 과거형",
      body: "'언제'는 끝난 시점을 묻는 거라 현재완료와 같이 쓰지 않아요.",
      ex: [
        ["**When did** you **get** back from Japan?", "일본에서 언제 돌아왔어?"],
        ["What time **did** the meeting **finish**?", "회의 몇 시에 끝났어?"]
      ],
      vs: [["When have you arrived?", "When did you arrive?"]]
    }
  ],
  traps: [
    "말하는 사람이 '지금'과 연결해서 보는지가 기준이에요. 같은 사건도 둘 다 가능할 수 있어요.",
    "돌아가신 분, 끝난 시대의 일은 과거형이에요: Einstein discovered ... (✗ has discovered)."
  ],
  next: [7, 14],
  exercises: [
    {
      id: "13.1",
      instr: "현재완료 또는 과거형으로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I can't open the door. I ___ (lose) my key.", a: ["'ve lost / have lost"] },
        { n: 2, q: "I ___ (lose) my key yesterday, but luckily I found it.", a: ["lost"] },
        { n: 3, q: "Look! Somebody ___ (break) the window.", a: ["has broken / 's broken"] },
        { n: 4, q: "'Where's Jun?' 'He ___ (go) out. He'll be back soon.'", a: ["'s gone / has gone"] },
        { n: 5, q: "When ___ (you / move) to Busan?", a: ["did you move"] },
        { n: 6, q: "I ___ (finish) the report. Do you want to read it?", a: ["'ve finished / have finished"] },
        { n: 7, q: "Shakespeare ___ (write) Hamlet.", a: ["wrote"] },
        { n: 8, q: "'Have you heard? The café downstairs ___ (close).' 'Really? When ___ (it / close)?'", a: ["has closed / 's closed", "did it close"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "I ___ my wallet. Can you lend me some money?", o: ["lost", "have lost", "was losing"], a: 1, why: "지갑이 지금도 없어서 현재완료예요." },
    { t: "mc", q: "When ___ the movie start?", o: ["has", "did", "have"], a: 1, why: "When은 과거형과 써요." },
    { t: "mc", q: "Our team has won! We ___ 3-1.", o: ["have won", "won", "win"], a: 1, why: "소식 다음의 자세한 내용은 과거형이에요." },
    { t: "order", ko: "일본에서 언제 돌아왔어?", w: ["When", "did", "you", "get", "back", "from", "Japan?"] },
    { t: "order", ko: "미나 머리 잘랐어. 잘 어울려.", w: ["Mina", "has", "cut", "her", "hair.", "It", "looks", "great."] },
    { t: "order", ko: "준이 사고 났대! 어쩌다가?", w: ["Jun", "has", "had", "an", "accident!", "How", "did", "it", "happen?"] },
    { t: "spot", s: "When have you arrived in Seoul?", bad: [1, 3], fix: "When did you arrive in Seoul?", why: "When과는 과거형을 써요." },
    { t: "spot", s: "Steve Jobs has started Apple in 1976.", bad: [2, 3], fix: "Steve Jobs started Apple in 1976.", why: "끝난 과거(1976)는 과거형이에요." },
    { t: "write", ko: "나 폰 망가뜨렸어. 아무한테도 전화를 못 해.", a: ["I've broken my phone. I can't call anyone / I have broken my phone. I can't call anyone / I've broken my phone and I can't call anyone / I've broken my phone. I can't call anybody"] },
    { t: "write", ko: "그거 어떻게 망가뜨렸어?", a: ["How did you break it"] },
    { t: "write", ko: "회의 몇 시에 끝났어?", a: ["What time did the meeting finish / What time did the meeting end / When did the meeting finish / When did the meeting end"] }
  ]
};
