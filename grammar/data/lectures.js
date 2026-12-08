// 폴더의 Grammar in Use 강의 영상(40개)과 앱 유닛의 연결표.
// 강의 파일명은 다른 판(2판)의 유닛 번호를 쓰고 있어서, 파일명의 주제를 기준으로 이 앱(3판, 145유닛)의 유닛에 맞췄다.
// file: "grammar in use/mp4/" 안의 변환된 MP4, orig: 강의 원래 제목(파일명), units: 이 앱 기준 유닛 범위
window.LECTURES = [
  { no: 1,  file: "L01.mp4", orig: "Unit 1~4 Present Simple · Continuous", units: [1, 4] },
  { no: 2,  file: "L02.mp4", orig: "Unit 5~6 감각동사 · Simple Past · Past Continuous", units: [4, 6] },
  { no: 3,  file: "L03.mp4", orig: "Unit 7~8 Present Perfect Introduction", units: [7, 8] },
  { no: 4,  file: "L04.mp4", orig: "Unit 9~10 Present Perfect Continuous", units: [9, 10] },
  { no: 5,  file: "L05.mp4", orig: "Unit 11~13 Have p.p Questions · comparison with past", units: [11, 14] },
  { no: 6,  file: "L06.mp4", orig: "Unit 14~15 Past Perfect · Past Perfect Continuous", units: [15, 16] },
  { no: 7,  file: "L07.mp4", orig: "Unit 16~17 Have & Have got · Used to", units: [17, 18] },
  { no: 8,  file: "L08.mp4", orig: "Unit 18~22 Future", units: [19, 23] },
  { no: 9,  file: "L09.mp4", orig: "Unit 23 Will be ~ing & Will have p.p", units: [24, 24] },
  { no: 10, file: "L10.mp4", orig: "Unit 24 When/If ~ Have p.p", units: [25, 25] },
  { no: 11, file: "L11.mp4", orig: "Unit 25~27 Modals – Can/Could · Must · May", units: [26, 30] },
  { no: 12, file: "L12.mp4", orig: "Unit 28~31 Modals – obligation · Subjunctive", units: [31, 34] },
  { no: 13, file: "L13.mp4", orig: "Unit 32~34 Modal Review · Requests, Offers, Permission", units: [35, 37] },
  { no: 14, file: "L14.mp4", orig: "Unit 35~37 Conditionals", units: [38, 40] },
  { no: 15, file: "L15.mp4", orig: "Unit 38 Wish", units: [41, 41] },
  { no: 16, file: "L16.mp4", orig: "Unit 39~41 Passive (1)", units: [42, 43] },
  { no: 17, file: "L17.mp4", orig: "Unit 42~43 Passive (2)", units: [44, 46] },
  { no: 18, file: "L18.mp4", orig: "Unit 44~45 Reported Speech", units: [47, 48] },
  { no: 19, file: "L19.mp4", orig: "Unit 46~49 Questions · Auxiliary Verbs", units: [49, 52] },
  { no: 20, file: "L20.mp4", orig: "Unit 50~52 ~ing and the infinitives (1)", units: [53, 55] },
  { no: 21, file: "L21.mp4", orig: "Unit 53~55 ~ing and the infinitives (2)", units: [56, 58] },
  { no: 22, file: "L22.mp4", orig: "Unit 56~60 Prefer and would rather · ~ing cases", units: [59, 63] },
  { no: 23, file: "L23.mp4", orig: "Unit 61~63 To ~ cases", units: [64, 66] },
  { no: 24, file: "L24.mp4", orig: "Unit 64~65 ~ing phrases", units: [67, 68] },
  { no: 25, file: "L25.mp4", orig: "Unit 66~68 Nouns · A and some", units: [69, 71] },
  { no: 26, file: "L26.mp4", orig: "Unit 69~73 The", units: [72, 76] },
  { no: 27, file: "L27.mp4", orig: "Unit 74~78 The or without the", units: [77, 81] },
  { no: 28, file: "L28.mp4", orig: "Unit 79~81 Pronouns and determiners", units: [82, 84] },
  { no: 29, file: "L29.mp4", orig: "Unit 82~88 Determiners", units: [85, 91] },
  { no: 30, file: "L30.mp4", orig: "Unit 89~93 Relative Clauses", units: [92, 96] },
  { no: 31, file: "L31.mp4", orig: "Unit 94 ~ing and ~ed phrases", units: [97, 97] },
  { no: 32, file: "L32.mp4", orig: "Unit 95~98 Adjectives and adverbs", units: [98, 101] },
  { no: 33, file: "L33.mp4", orig: "Unit 99~100 So, such, enough, too", units: [102, 104] },
  { no: 34, file: "L34.mp4", orig: "Unit 101~104 Comparison · Superlatives", units: [105, 108] },
  { no: 35, file: "L35.mp4", orig: "Unit 105~108 Word Order", units: [109, 112] },
  { no: 36, file: "L36.mp4", orig: "Unit 109~111 Conjunctions", units: [113, 115] },
  { no: 37, file: "L37.mp4", orig: "Unit 112~116 As · Time conjunctions & prepositions", units: [116, 120] },
  { no: 38, file: "L38.mp4", orig: "Unit 117~121 Prepositions – Time and Places", units: [121, 125] },
  { no: 39, file: "L39.mp4", orig: "Unit 122~124 Prepositions – movement, other uses", units: [126, 128] },
  { no: 40, file: "L40.mp4", orig: "Unit 125~133 Prepositional phrases · Phrasal Verbs", units: [129, 145] }
];
window.LECTURE_DIR = "../../★ 영어 학습 프로그램/grammar in use/mp4/";

// Basic Grammar in Use (미국판) 강의 40개 — "basic grammar in use/mp4/"의 변환된 MP4.
// units: 앱 기준 번호(1000 + 교재 유닛). 강의 노트(hwp)의 [Unit] 표기를 기준으로 맞췄다.
window.LECTURES_BASIC = [
  [1, "Unit 1~2 am/is/are", 1, 2], [2, "Unit 3~4 Present continuous", 3, 4], [3, "Unit 5~7 Simple present", 5, 7],
  [4, "Unit 8 I am doing and I do", 8, 8], [5, "Unit 9~10 have / have got · was/were", 9, 10], [6, "Unit 11~14 Simple past · Past continuous", 11, 14],
  [7, "Unit 15~16 used to · Have you ever", 15, 16], [8, "Unit 16~21 Present perfect", 17, 21], [9, "Unit 16~17 Present perfect (continuous) review", 16, 17],
  [10, "Unit 22~25 Passive · Verb forms", 22, 25], [11, "Unit 26 Future (1)", 26, 26], [12, "Unit 26~29 Future (2) · will", 27, 29],
  [13, "Unit 30~32 Modals · might", 30, 30], [14, "Unit 31~34 can/could · must · have to", 31, 34], [15, "Unit 35~36 would like · would rather", 35, 36],
  [16, "Unit 37~39 Imperatives · There is/are", 37, 39], [17, "Unit 40~42 It · Auxiliary verbs · Tag questions", 40, 42], [18, "Unit 43~44 too/either · Negatives", 43, 44],
  [19, "Unit 45~46 Negatives & Questions practice", 45, 46], [20, "Unit 47~50 Questions", 47, 50], [21, "Unit 51 Reported speech · Connectors", 51, 51],
  [22, "Unit 52~53 -ing and to", 52, 53], [23, "Unit 54~55 want you to · to (purpose)", 54, 55], [24, "Unit 56~57 go · get", 56, 57],
  [25, "Unit 58~59 do and make · have", 58, 59], [26, "Unit 60~65 Pronouns and possessives", 60, 65], [27, "Unit 66~69 a/an · Countable/uncountable", 66, 69],
  [28, "Unit 70~71 a/an and the · the", 70, 71], [29, "Unit 72~74 go to work · the (names)", 72, 74], [30, "Unit 75~80 this/that · one · some/any · no/none", 75, 80],
  [31, "Unit 81~83 every/all · both/either/neither", 81, 83], [32, "Unit 84~88 Quantifiers · Adjectives · Adverbs", 84, 88], [33, "Unit 89~91 Comparatives · Superlatives", 89, 91],
  [34, "Unit 92~95 enough/too · Word order", 92, 95], [35, "Unit 96~99 still/yet · Prepositions of time", 96, 99], [36, "Unit 100~102 before/after/during/while · Places", 100, 102],
  [37, "Unit 103~105 Prepositions of place and movement", 103, 105], [38, "Unit 106~110 Prepositions · Phrasal verbs", 106, 110], [39, "Unit 111~113 and/but/so · When · If", 111, 113],
  [40, "Unit 114~116 If I had · Relative clauses", 114, 116]
].map(([no, orig, a, b]) => ({ no, file: "B" + String(no).padStart(2, "0") + ".mp4", dir: "../../★ 영어 학습 프로그램/basic grammar in use/mp4/", orig, units: [1000 + a, 1000 + b] }));
