window.UNITS = window.UNITS || {};
window.UNITS[57] = {
  num: 57,
  hook: "try, need, help는 -ing와 to로 뜻이 갈려요. 시험 단골이에요",
  timeline: { title: "try / need / help", rows: [
    { label: "try to", boxes: ["노력하다 (어려움)", "→", "I tried to open it."], hi: [0] },
    { label: "try -ing", boxes: ["시험 삼아 해 보다", "→", "Try restarting it."], hi: [0] },
    { label: "need -ing", boxes: ["~될 필요가 있다", "→", "My car needs washing."], hi: [0] }
  ] },
  form: {
    head: ["동사", "+ to", "+ -ing"],
    rows: [
      ["try", "애써 ~하려고 하다", "(해결책으로) 한번 ~해 보다"],
      ["need", "~할 필요가 있다 (I need to go)", "~될 필요가 있다 = need to be done"],
      ["help", "help (to) do: ~하는 걸 돕다", "can't help doing: ~하지 않을 수 없다"]
    ],
    note: "need -ing는 수동의 뜻: The grass needs cutting = The grass needs to be cut",
    modes: {
      "긍정": ["I **tried to** stay awake, but I fell asleep.", "**Try turning** it off and on again.", "This shirt **needs ironing**."],
      "부정": ["I **didn't try to** hurt you.", "You **don't need to** come.", "I **couldn't help laughing**."],
      "의문": ["**Have** you **tried restarting** your phone?", "**Do** you **need to** leave now?", "**Does** the car **need washing**?"]
    }
  },
  points: [
    {
      h: "try to vs try -ing",
      body: "try to는 어려운 일을 애써 하려는 것, try -ing는 문제를 해결하려고 한번 시도해 보는 거예요.",
      ex: [
        ["I **tried to open** the jar, but it was too tight.", "병뚜껑을 열려고 했는데 너무 꽉 닫혀 있었어."],
        ["If the app freezes, **try closing** it and opening it again.", "앱이 멈추면 껐다가 다시 켜 봐."],
        ["**Try adding** a little salt. It might taste better.", "소금 조금 넣어 봐. 더 맛있을 수도 있어."]
      ]
    },
    {
      h: "need to vs need -ing",
      body: "need to는 '내가 ~해야 한다', need -ing는 '그 물건이 ~될 필요가 있다'예요.",
      ex: [
        ["I **need to clean** my room.", "방 청소해야 해."],
        ["My room **needs cleaning**. (= needs to be cleaned)", "내 방은 청소 좀 해야 해."],
        ["Your hair **needs cutting**.", "너 머리 좀 잘라야겠다."]
      ],
      vs: [["My car needs to wash.", "My car needs washing. / My car needs to be washed."]]
    },
    {
      h: "help / can't help",
      body: "help (to) do는 돕는 것, can't help -ing는 '나도 모르게 ~하게 된다'예요.",
      ex: [
        ["Can you **help me find** my keys?", "열쇠 찾는 것 좀 도와줄래?"],
        ["I **couldn't help laughing** when he fell off the chair.", "걔가 의자에서 떨어졌을 때 웃음을 참을 수 없었어."],
        ["She **can't help worrying** about her kids.", "그녀는 아이들 걱정을 안 할 수가 없어."]
      ]
    }
  ],
  traps: [
    "can't help 뒤에 to를 쓰면 '도울 수 없다'로 뜻이 바뀌어요.",
    "try and do는 try to do의 구어 표현: Try and relax."
  ],
  next: [56, 58],
  exercises: [
    {
      id: "57.1",
      instr: "try to 또는 try -ing로 넣으세요.",
      items: [
        { n: 1, ex: true, q: "I ___ (sleep), but the neighbors were too loud.", a: ["tried to sleep"] },
        { n: 2, q: "Your laptop is slow? ___ (delete) some old files.", a: ["Try deleting"] },
        { n: 3, q: "Please ___ (be) on time tomorrow.", a: ["try to be"] },
        { n: 4, q: "I can't reach Mina. ___ (send) her a text instead.", a: ["Try sending"] },
        { n: 5, q: "He ___ (lift) the box, but it was too heavy.", a: ["tried to lift"] },
        { n: 6, q: "If you can't sleep, ___ (drink) some warm milk.", a: ["try drinking"] }
      ]
    },
    {
      id: "57.2",
      instr: "need to / need -ing / can't help -ing로 완성하세요.",
      items: [
        { n: 1, ex: true, q: "The windows are dirty. They need ___ (clean).", a: ["cleaning / to be cleaned"] },
        { n: 2, q: "I need ___ (call) my bank today.", a: ["to call"] },
        { n: 3, q: "This shirt needs ___ (iron).", a: ["ironing / to be ironed"] },
        { n: 4, q: "The movie was so sad. I couldn't help ___ (cry).", a: ["crying"] },
        { n: 5, q: "Do we need ___ (book) a table?", a: ["to book"] },
        { n: 6, q: "He's so funny. I can't help ___ (laugh) at his jokes.", a: ["laughing"] }
      ]
    }
  ],
  drills: [
    { t: "mc", q: "My phone won't turn on. — ___ charging it.", o: ["Try", "Try to", "Trying"], a: 0, why: "해결책으로 한번 해 보라는 건 try -ing예요." },
    { t: "mc", q: "The grass needs ___ .", o: ["to cut", "cutting", "cut"], a: 1, why: "물건이 ~될 필요는 need -ing (= to be cut)예요." },
    { t: "mc", q: "I couldn't help ___ when I saw his face.", o: ["to laugh", "laughing", "laugh"], a: 1, why: "can't help -ing = 참을 수가 없다예요." },
    { t: "order", ko: "껐다가 다시 켜 봐.", w: ["Try", "turning", "it", "off", "and", "on", "again."] },
    { t: "order", ko: "너 머리 좀 잘라야겠다.", w: ["Your", "hair", "needs", "cutting."] },
    { t: "order", ko: "열쇠 찾는 것 좀 도와줄래?", w: ["Can", "you", "help", "me", "find", "my", "keys?"] },
    { t: "spot", s: "My car needs to wash.", bad: [3, 4], fix: "My car needs washing.", why: "차가 '씻겨지는' 거라 needs washing이에요." },
    { t: "spot", s: "I couldn't help to smile.", bad: [3, 4], fix: "I couldn't help smiling.", why: "can't help 뒤에는 -ing예요." },
    { t: "write", ko: "방 청소해야 해.", a: ["I need to clean my room / I have to clean my room / My room needs cleaning / My room needs to be cleaned"] },
    { t: "write", ko: "잠을 자려고 했는데 못 잤어.", a: ["I tried to sleep, but I couldn't / I tried to sleep but I couldn't / I tried to sleep, but I couldn't sleep"] },
    { t: "write", ko: "소금 조금 넣어 봐.", a: ["Try adding a little salt / Try adding some salt / Try putting in a little salt / Try adding a bit of salt"] }
  ]
};
