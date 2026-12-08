window.UNITS = window.UNITS || {};
window.UNITS[201] = {
  num: 201,
  hook: "지금 잠깐 벌어지는 일은 진행형, 늘 그런 일은 단순형. 섞여 나와도 이 기준 하나로 골라요",
  timeline: "contrast",
  form: {
    head: ["질문", "현재진행 am / is / are -ing", "현재 단순 do / does"],
    rows: [
      ["언제 일어나나?", "지금, 요즘 (일시적)", "늘, 보통, 습관"],
      ["변화 중인가?", "점점 바뀌는 중: It's getting colder.", "변하지 않는 사실: Water boils at 100°C."],
      ["상태동사?", "보통 안 씀 (know, want, like …)", "know, want, like, believe, need"],
      ["신호 단어", "now, at the moment, these days", "always, usually, every day, never"]
    ],
    note: "think / have / see는 뜻에 따라 둘 다 가능: I'm having lunch. / I have a car.",
    modes: {
      "긍정": ["I **usually walk** to work, but today I**'m taking** a taxi.", "She **works** in Busan, but she**'s staying** in Seoul this week.", "I **think** you're right. / I**'m thinking** about it."],
      "부정": ["I **don't** usually **drink** coffee, but I**'m drinking** one now.", "He **isn't working** today. He **doesn't work** on Fridays.", "I **don't know** what he**'s doing**."],
      "의문": ["What **are** you **doing**? / What **do** you **do**?", "**Do** you **like** it here?", "Why **is** the baby **crying**?"]
    }
  },
  points: [
    {
      h: "What do you do? vs What are you doing?",
      body: "do는 직업·습관, are you doing은 지금 하는 일이에요.",
      ex: [
        ["\"What **do** you **do**?\" \"I**'m** a nurse.\"", "\"무슨 일 하세요?\" \"간호사예요.\""],
        ["\"What **are** you **doing**?\" \"I**'m looking** for my keys.\"", "\"뭐 해?\" \"열쇠 찾는 중이야.\""]
      ]
    },
    {
      h: "평소 vs 이번만",
      body: "평소 습관과 이번에만 다른 일이 한 문장에 같이 나오는 게 복습 문제의 단골이에요.",
      ex: [
        ["I normally **go** to bed at 11, but this week I**'m staying** up late to study.", "평소엔 11시에 자는데 이번 주는 공부하느라 늦게까지 깨어 있어."],
        ["Prices **are going up** every month.", "물가가 매달 오르고 있어. (변화 중)"]
      ],
      vs: [["I'm knowing the answer.", "I know the answer."]]
    }
  ],
  traps: ["always + 진행형은 '맨날 ~한다' 짜증: You're always losing your keys!", "상태동사(know, belong, need)는 진행형으로 거의 안 써요."],
  next: [1, 2, 3, 4],
  exercises: [
    {
      id: "R1.1",
      instr: "라디오 인터뷰예요. 현재 단순 또는 현재진행으로 넣으세요.\n진행자 Jun이 카페 사장 Mina를 인터뷰하고 있어요.",
      items: [
        { n: 1, ex: true, q: "JUN: Mina, you ___ (run) a café in Jeonju, right?", a: ["run"] },
        { n: 2, q: "MINA: That's right. We ___ (open) at seven every morning.", a: ["open"] },
        { n: 3, q: "JUN: And what ___ you ___ (do) these days? I hear it's something new.", a: ["are", "doing"] },
        { n: 4, q: "MINA: Well, at the moment we ___ (test) a new menu with local fruit.", a: ["'re testing / are testing"] },
        { n: 5, q: "MINA: Customers ___ (love) it so far.", a: ["love"] },
        { n: 6, q: "JUN: More and more young people ___ (visit) Jeonju these days.", a: ["are visiting / 're visiting"] },
        { n: 7, q: "MINA: Yes, the city ___ (change) fast. I ___ (not / know) what it'll look like in ten years.", a: ["is changing / 's changing", "don't know / do not know"] },
        { n: 8, q: "JUN: Thanks, Mina. Listeners, she ___ (always / give) free coffee to students on Mondays!", a: ["always gives"] }
      ]
    },
    {
      id: "R1.2",
      instr: "틀린 곳이 있으면 고쳐 문장 전체를 쓰세요. 맞으면 OK.",
      items: [
        { n: 1, ex: true, q: "I'm not understanding this word. → ___", a: ["I don't understand this word / I do not understand this word"] },
        { n: 2, q: "Look! It snows. → ___", a: ["Look! It's snowing / Look! It is snowing"] },
        { n: 3, q: "My brother is living with us until he finds an apartment. → ___", a: ["OK"] },
        { n: 4, q: "How often are you going to the gym? → ___", a: ["How often do you go to the gym"] },
        { n: 5, q: "This bag is belonging to my sister. → ___", a: ["This bag belongs to my sister"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "\"Where's Jun?\" \"He ___ a shower.\"", o: ["has", "is having", "haves"], a: 1, why: "지금 하는 중이라 진행형이에요." },
    { t: "mc", q: "I ___ what you mean.", o: ["am seeing", "see", "am see"], a: 1, why: "이해한다는 뜻의 see는 상태동사라 단순형이에요." },
    { t: "mc", q: "She usually ___ the bus, but today she's driving.", o: ["takes", "is taking", "take"], a: 0, why: "평소 습관은 현재 단순이에요." },
    { t: "order", ko: "평소엔 걸어서 출근하는데 오늘은 택시 타고 있어.", w: ["I", "usually", "walk", "to", "work,", "but", "today", "I'm", "taking", "a", "taxi."] },
    { t: "order", ko: "점점 추워지고 있어.", w: ["It's", "getting", "colder", "and", "colder."] },
    { t: "spot", s: "I'm wanting a new phone.", bad: [0, 1], fix: "I want a new phone.", why: "want는 상태동사라 진행형으로 쓰지 않아요." },
    { t: "spot", s: "Listen! Somebody sings next door.", bad: [2], fix: "Listen! Somebody is singing next door.", why: "지금 들리는 일은 진행형이에요." },
    { t: "write", ko: "무슨 일 하세요?", a: ["What do you do / What do you do for a living"] },
    { t: "write", ko: "요즘 뭐 읽고 있어?", a: ["What are you reading these days / What are you reading at the moment / What are you reading now"] }
  ]
};
