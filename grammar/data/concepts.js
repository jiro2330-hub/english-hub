// 문법 개념 지도: 같은 개념이 기초(ess)·중급(int)·고급(adv) 어디에 있는지 묶음
// 범위 표기: [from, to] 또는 숫자 하나
window.CONCEPTS = [
  { id: "present", ko: "현재 시제", en: "Present tenses", d: "be동사, 현재형(습관·사실), 현재진행(지금·요즘), 상태동사", ess: [[1001, 1009]], int: [[1, 4]], adv: [[2001, 2002]] },
  { id: "past", ko: "과거 시제·used to", en: "Past tenses", d: "과거형, 과거진행, used to / would, have got", ess: [[1010, 1015]], int: [[5, 6], [17, 18]], adv: [2004, 2016] },
  { id: "perfect", ko: "완료 시제", en: "Perfect tenses", d: "현재완료 vs 과거, for/since/ago, 완료진행, 과거완료", ess: [[1016, 1021]], int: [[7, 16]], adv: [2003, [2005, 2008]] },
  { id: "future", ko: "미래 표현", en: "The future", d: "will / going to / 현재진행·현재형 미래, will be -ing, will have p.p.", ess: [[1026, 1029]], int: [[19, 25]], adv: [[2009, 2014]] },
  { id: "modals", ko: "조동사", en: "Modals", d: "can/could, must/have to, should, might, 추측(must have p.p.)", ess: [[1030, 1037]], int: [[26, 37]], adv: [[2015, 2020]] },
  { id: "if", ko: "가정법·조건문", en: "Conditionals and wish", d: "if 현실/상상/과거 상상, wish, unless, in case", ess: [[1113, 1114]], int: [[38, 41], [114, 115]], adv: [[2083, 2086]] },
  { id: "passive", ko: "수동태", en: "Passive", d: "be + p.p. 모든 시제, have something done, It is said that", ess: [[1022, 1025]], int: [[42, 46]], adv: [[2022, 2025]] },
  { id: "reported", ko: "간접화법", en: "Reported speech", d: "say/tell, 시제 이동, 보고 동사 패턴, 가정법 현재", ess: [1051], int: [[47, 48]], adv: [[2032, 2039]] },
  { id: "questions", ko: "의문문·짧은 대답", en: "Questions and auxiliaries", d: "의문문 어순, 주어 질문, 간접 의문, 부가의문문, So do I", ess: [[1041, 1050]], int: [[49, 52]], adv: [[2026, 2027]] },
  { id: "verbs", ko: "동사 패턴 (-ing / to)", en: "Verb patterns", d: "-ing vs to, want you to, let/make + 원형, 목적의 to", ess: [[1052, 1059]], int: [[53, 68]], adv: [[2028, 2031]] },
  { id: "there-it", ko: "there·it·연결동사", en: "There, it and linking verbs", d: "there is/are, 가주어 it, seem/look/get + 형용사", ess: [[1038, 1040]], int: [84], adv: [2021, [2095, 2097]] },
  { id: "nouns", ko: "명사·관사", en: "Nouns and articles", d: "셀 수 있는/없는 명사, a/an/the, 지명, 복합명사, 수일치", ess: [[1066, 1074]], int: [[69, 81]], adv: [[2040, 2047]] },
  { id: "determiners", ko: "대명사·한정사·수량", en: "Pronouns, determiners and quantifiers", d: "I/me/my/mine, some/any/no, much/many, all/every/each, both/either", ess: [[1060, 1065], [1075, 1085]], int: [[82, 83], [85, 91]], adv: [[2048, 2052], [2060, 2065]] },
  { id: "relative", ko: "관계사절·분사구", en: "Relative and participle clauses", d: "who/that/which, whose/where, 비제한 관계절, -ing/-ed 구, 분사구문", ess: [[1115, 1116]], int: [[92, 97]], adv: [[2053, 2059]] },
  { id: "adj-adv", ko: "형용사·부사", en: "Adjectives and adverbs", d: "-ing/-ed 형용사, -ly 부사, enough/too, so/such, 정도·논평 부사", ess: [[1086, 1087], [1092, 1093]], int: [[98, 104], 112], adv: [[2066, 2071], [2076, 2078]] },
  { id: "comparison", ko: "비교", en: "Comparison", d: "비교급·최상급, as … as, the 비교급 the 비교급", ess: [[1088, 1091]], int: [[105, 108]], adv: [[2072, 2073]] },
  { id: "word-order", ko: "어순", en: "Word order", d: "동사 + 목적어, 장소 → 시간, 빈도부사 위치, still/yet/already", ess: [[1094, 1097]], int: [[109, 111]], adv: [[2074, 2075]] },
  { id: "clauses", ko: "접속사·부사절", en: "Conjunctions and adverbial clauses", d: "because/so, although/despite, when/while/until, as/like, 연결부사", ess: [[1111, 1112]], int: [113, [116, 120]], adv: [[2079, 2082], 2087] },
  { id: "prepositions", ko: "전치사", en: "Prepositions", d: "시간·장소 at/on/in, 이동, by, 동사·명사·형용사 + 전치사", ess: [[1098, 1108]], int: [[121, 136]], adv: [[2088, 2093]] },
  { id: "phrasal", ko: "구동사", en: "Phrasal verbs", d: "구동사 의미와 어순 (turn it off / look after it)", ess: [[1109, 1110]], int: [[137, 145]], adv: [2094] },
  { id: "focus", ko: "강조·도치", en: "Focus and inversion", d: "It is … that, What … is, Never have I …, So am I", ess: [], int: [], adv: [[2098, 2100]] }
];
