import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient(); 

interface QuestionSeed {
  moduleNumber: number;
  section: "A" | "B" | "C" | "D";
  type: "unscramble" | "multiple" | "fill";
  questionNumber: number;
  question: string;
  options?: string[];
  correctAnswer: string;
  words?: string[];
  correctOrder?: string[];
  explanation?: string;
}

const sectionA: QuestionSeed[] = [
  {
    "moduleNumber": 7,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 1,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "この町の文化を",
      "知りたいと",
      "もっと",
      "思っています"
    ],
    "correctOrder": [
      "この町の文化を",
      "もっと",
      "知りたいと",
      "思っています"
    ],
    "correctAnswer": "この町の文化をもっと知りたいと思っています。"
  },
  {
    "moduleNumber": 7,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 2,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "来月",
      "予定です",
      "新しい辞書が",
      "発売される"
    ],
    "correctOrder": [
      "新しい辞書が",
      "来月",
      "発売される",
      "予定です"
    ],
    "correctAnswer": "新しい辞書が来月発売される予定です。"
  },
  {
    "moduleNumber": 7,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 3,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "学校で",
      "金曜日です",
      "来週の",
      "写真を展示するのは"
    ],
    "correctOrder": [
      "学校で",
      "写真を展示するのは",
      "来週の",
      "金曜日です"
    ],
    "correctAnswer": "学校で写真を展示するのは来週の金曜日です。"
  },
  {
    "moduleNumber": 7,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 4,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "完成したかどうか",
      "先生に",
      "聞きます",
      "資料が"
    ],
    "correctOrder": [
      "資料が",
      "完成したかどうか",
      "先生に",
      "聞きます"
    ],
    "correctAnswer": "資料が完成したかどうか先生に聞きます。"
  },
  {
    "moduleNumber": 7,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 5,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "店長は",
      "増加して",
      "喜んでいます",
      "売上が"
    ],
    "correctOrder": [
      "売上が",
      "増加して",
      "店長は",
      "喜んでいます"
    ],
    "correctAnswer": "売上が増加して店長は喜んでいます。"
  },
  {
    "moduleNumber": 8,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 1,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "ほうがいいです",
      "確認した",
      "もう一度",
      "会議の時間を"
    ],
    "correctOrder": [
      "会議の時間を",
      "もう一度",
      "確認した",
      "ほうがいいです"
    ],
    "correctAnswer": "会議の時間をもう一度確認したほうがいいです。"
  },
  {
    "moduleNumber": 8,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 2,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "練習しています",
      "毎日",
      "読めるように",
      "日本の標識を"
    ],
    "correctOrder": [
      "日本の標識を",
      "読めるように",
      "毎日",
      "練習しています"
    ],
    "correctAnswer": "日本の標識を読めるように毎日練習しています。"
  },
  {
    "moduleNumber": 8,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 3,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "聞きます",
      "友だちに",
      "いいかどうか",
      "この店の評判が"
    ],
    "correctOrder": [
      "この店の評判が",
      "いいかどうか",
      "友だちに",
      "聞きます"
    ],
    "correctAnswer": "この店の評判がいいかどうか友だちに聞きます。"
  },
  {
    "moduleNumber": 8,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 4,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "母に",
      "診断の結果を",
      "電話しました",
      "聞いた後で"
    ],
    "correctOrder": [
      "診断の結果を",
      "聞いた後で",
      "母に",
      "電話しました"
    ],
    "correctAnswer": "診断の結果を聞いた後で母に電話しました。"
  },
  {
    "moduleNumber": 8,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 5,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "この本の感想を",
      "来週",
      "予定です",
      "発表する"
    ],
    "correctOrder": [
      "来週",
      "この本の感想を",
      "発表する",
      "予定です"
    ],
    "correctAnswer": "来週この本の感想を発表する予定です。"
  },
  {
    "moduleNumber": 9,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 1,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "友だちへの感謝の手紙を",
      "書こうと",
      "思っています",
      "朝から"
    ],
    "correctOrder": [
      "朝から",
      "友だちへの感謝の手紙を",
      "書こうと",
      "思っています"
    ],
    "correctAnswer": "朝から友だちへの感謝の手紙を書こうと思っています。"
  },
  {
    "moduleNumber": 9,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 2,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "問題があれば",
      "相談してください",
      "聴覚に",
      "専門の先生に"
    ],
    "correctOrder": [
      "聴覚に",
      "問題があれば",
      "専門の先生に",
      "相談してください"
    ],
    "correctAnswer": "聴覚に問題があれば専門の先生に相談してください。"
  },
  {
    "moduleNumber": 9,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 3,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "受ける",
      "第一志望の大学を",
      "つもりです",
      "来年"
    ],
    "correctOrder": [
      "来年",
      "第一志望の大学を",
      "受ける",
      "つもりです"
    ],
    "correctAnswer": "来年第一志望の大学を受けるつもりです。"
  },
  {
    "moduleNumber": 9,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 4,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "覚えるのは",
      "この機械の機能を",
      "大変です",
      "全部"
    ],
    "correctOrder": [
      "この機械の機能を",
      "全部",
      "覚えるのは",
      "大変です"
    ],
    "correctAnswer": "この機械の機能を全部覚えるのは大変です。"
  },
  {
    "moduleNumber": 9,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 5,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "来てから",
      "日本に",
      "この雑誌を愛読するようになったのは",
      "です"
    ],
    "correctOrder": [
      "この雑誌を愛読するようになったのは",
      "日本に",
      "来てから",
      "です"
    ],
    "correctAnswer": "この雑誌を愛読するようになったのは日本に来てからです。"
  },
  {
    "moduleNumber": 10,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 1,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "傘の忘れ物が",
      "聞きます",
      "あるかどうか",
      "駅の係員に"
    ],
    "correctOrder": [
      "駅の係員に",
      "傘の忘れ物が",
      "あるかどうか",
      "聞きます"
    ],
    "correctAnswer": "駅の係員に傘の忘れ物があるかどうか聞きます。"
  },
  {
    "moduleNumber": 10,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 2,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "来週",
      "新しい制服を",
      "予定です",
      "受け取る"
    ],
    "correctOrder": [
      "新しい制服を",
      "来週",
      "受け取る",
      "予定です"
    ],
    "correctAnswer": "新しい制服を来週受け取る予定です。"
  },
  {
    "moduleNumber": 10,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 3,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "団長に",
      "練習の態度を",
      "褒められました",
      "昨日"
    ],
    "correctOrder": [
      "団長に",
      "昨日",
      "練習の態度を",
      "褒められました"
    ],
    "correctAnswer": "団長に昨日練習の態度を褒められました。"
  },
  {
    "moduleNumber": 10,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 4,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "読みました",
      "記事を",
      "ニュース番組を",
      "見た後で"
    ],
    "correctOrder": [
      "ニュース番組を",
      "見た後で",
      "記事を",
      "読みました"
    ],
    "correctAnswer": "ニュース番組を見た後で記事を読みました。"
  },
  {
    "moduleNumber": 10,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 5,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "みんなで",
      "協力してください",
      "重い荷物は",
      "一人で持たずに"
    ],
    "correctOrder": [
      "重い荷物は",
      "一人で持たずに",
      "みんなで",
      "協力してください"
    ],
    "correctAnswer": "重い荷物は一人で持たずにみんなで協力してください。"
  },
  {
    "moduleNumber": 11,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 1,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "整理するのは",
      "使わない本を",
      "日曜日です",
      "休みの"
    ],
    "correctOrder": [
      "使わない本を",
      "整理するのは",
      "休みの",
      "日曜日です"
    ],
    "correctAnswer": "使わない本を整理するのは休みの日曜日です。"
  },
  {
    "moduleNumber": 11,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 2,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "聞きます",
      "学生に",
      "理解できたかどうか",
      "話の内容を"
    ],
    "correctOrder": [
      "話の内容を",
      "理解できたかどうか",
      "学生に",
      "聞きます"
    ],
    "correctAnswer": "話の内容を理解できたかどうか学生に聞きます。"
  },
  {
    "moduleNumber": 11,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 3,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "なくさないように",
      "家で",
      "保管しています",
      "大事な証書を"
    ],
    "correctOrder": [
      "大事な証書を",
      "なくさないように",
      "家で",
      "保管しています"
    ],
    "correctAnswer": "大事な証書をなくさないように家で保管しています。"
  },
  {
    "moduleNumber": 11,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 4,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "昨日",
      "駅の前で",
      "感想を書きます",
      "聞きましたので",
      "市長の演説を"
    ],
    "correctOrder": [
      "昨日",
      "駅の前で",
      "市長の演説を",
      "聞きましたので",
      "感想を書きます"
    ],
    "correctAnswer": "昨日駅の前で市長の演説を聞きましたので感想を書きます。"
  },
  {
    "moduleNumber": 11,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 5,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "来年",
      "作るつもりです",
      "活動の拠点を",
      "この町に"
    ],
    "correctOrder": [
      "来年",
      "この町に",
      "活動の拠点を",
      "作るつもりです"
    ],
    "correctAnswer": "来年この町に活動の拠点を作るつもりです。"
  },
  {
    "moduleNumber": 12,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 1,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "来た日に",
      "日本へ",
      "盗まれました",
      "財布を"
    ],
    "correctOrder": [
      "日本へ",
      "来た日に",
      "財布を",
      "盗まれました"
    ],
    "correctAnswer": "日本へ来た日に財布を盗まれました。"
  },
  {
    "moduleNumber": 12,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 2,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "つもりです",
      "借りたお金を",
      "来月",
      "返済する"
    ],
    "correctOrder": [
      "来月",
      "借りたお金を",
      "返済する",
      "つもりです"
    ],
    "correctAnswer": "来月借りたお金を返済するつもりです。"
  },
  {
    "moduleNumber": 12,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 3,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "会社の人に",
      "確認します",
      "出張の旅費を",
      "払ったかどうか"
    ],
    "correctOrder": [
      "出張の旅費を",
      "払ったかどうか",
      "会社の人に",
      "確認します"
    ],
    "correctAnswer": "出張の旅費を払ったかどうか会社の人に確認します。"
  },
  {
    "moduleNumber": 12,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 4,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "あした",
      "思っています",
      "動物園へ行こうと",
      "子供と"
    ],
    "correctOrder": [
      "あした",
      "子供と",
      "動物園へ行こうと",
      "思っています"
    ],
    "correctAnswer": "あした子供と動物園へ行こうと思っています。"
  },
  {
    "moduleNumber": 12,
    "section": "A",
    "type": "unscramble",
    "questionNumber": 5,
    "question": "Susunlah potongan kata berikut menjadi satu kalimat yang benar.",
    "words": [
      "給料が",
      "上がって",
      "とても喜んでいます",
      "兄は"
    ],
    "correctOrder": [
      "給料が",
      "上がって",
      "兄は",
      "とても喜んでいます"
    ],
    "correctAnswer": "給料が上がって兄はとても喜んでいます。"
  }
];

const sectionB: QuestionSeed[] = [
  {
    "moduleNumber": 7,
    "section": "B",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 化 — 緑化",
    "options": [
      "Perbaikan",
      "Budaya",
      "Perkembangan"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 7,
    "section": "B",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 発 — 発明",
    "options": [
      "Berangkat",
      "Menyampaikan",
      "Menemukan"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 7,
    "section": "B",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 展 — 展望",
    "options": [
      "Berkembang",
      "Pandangan",
      "Menampilkan"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 7,
    "section": "B",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 成 — 賛成",
    "options": [
      "Pencapaian",
      "Persetujuan",
      "Kedewasaan"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 7,
    "section": "B",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 増 — 増設",
    "options": [
      "Penambahan",
      "Bertambah",
      "Hasil"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 8,
    "section": "B",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 認 — 公認",
    "options": [
      "Pengenalan",
      "Penyangkalan",
      "Pengakuan"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 8,
    "section": "B",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 識 — 面識",
    "options": [
      "Tanda",
      "Pengetahuan dan Wawasan",
      "Perkenalan"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 8,
    "section": "B",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 判 — 判子",
    "options": [
      "Penilaian",
      "Cap",
      "Peradilan"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 8,
    "section": "B",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 断 — 横断",
    "options": [
      "Menyeberang",
      "Izin",
      "Penilaian dan Keputusan"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 8,
    "section": "B",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 想 — 予想",
    "options": [
      "Perkiraan",
      "Ingatan",
      "Bayangan"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 9,
    "section": "B",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 感 — 五感",
    "options": [
      "Perasaan",
      "Firasat dan Intuisi",
      "Panca Indra"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 9,
    "section": "B",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 覚 — 発覚",
    "options": [
      "Pengindraan",
      "Terungkap",
      "Kesadaran dan Kesiapan Diri"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 9,
    "section": "B",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 志 — 同志",
    "options": [
      "Orang",
      "Niat dan Tujuan"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 9,
    "section": "B",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 能 — 可能",
    "options": [
      "Kemungkinan",
      "Kemampuan",
      "Fungsi dan Kinerja"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 9,
    "section": "B",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 愛 — 愛用",
    "options": [
      "Kasih Sayang",
      "Mencintai Diri Sendiri",
      "Kesukaan"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 10,
    "section": "B",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 係 — 係船",
    "options": [
      "Hubungan",
      "Petugas",
      "Mengikat"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 10,
    "section": "B",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 制 — 自制",
    "options": [
      "Aturan",
      "Kontrol Diri",
      "Seragam"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 10,
    "section": "B",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 団 — 団子",
    "options": [
      "Makanan",
      "Kelompok dan organisasi",
      "Alas Tidur"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 10,
    "section": "B",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 組 — 組紐",
    "options": [
      "Anyaman",
      "Organisasi",
      "Susunan"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 10,
    "section": "B",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 協 — 協会",
    "options": [
      "Kerja sama",
      "Keselarasan",
      "Organisasi bersama"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 11,
    "section": "B",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 理 — 料理",
    "options": [
      "Pemikiran",
      "Memasak",
      "Prinsip"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 11,
    "section": "B",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 解 — 図解",
    "options": [
      "Pemahaman",
      "Penjelasan dan Jawaban",
      "Mengurai dan Melepas"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 11,
    "section": "B",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 証 — 証人",
    "options": [
      "Kesaksian",
      "Bukti",
      "Pengesahan"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 11,
    "section": "B",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 説 — 仮説",
    "options": [
      "Cerita",
      "Pendapat",
      "Teori"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 11,
    "section": "B",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 拠 — 準拠",
    "options": [
      "Tempat",
      "Dasar",
      "Acuan"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 12,
    "section": "B",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 財 — 財団",
    "options": [
      "Harta",
      "Organisasi",
      "Keuangan"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 12,
    "section": "B",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 済 — 救済",
    "options": [
      "Bantuan",
      "Ekonomi",
      "Pembayaran"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 12,
    "section": "B",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 費 — 自費",
    "options": [
      "Sumber Biaya",
      "Penggunaan",
      "Biaya"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 12,
    "section": "B",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 供 — 供花",
    "options": [
      "Anak",
      "Keterangan",
      "Persembahan"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 12,
    "section": "B",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilih satu kelompok makna untuk jukugo berikut: Kanji 給 — 給水",
    "options": [
      "Gaji",
      "Penyediaan",
      "Pemberian"
    ],
    "correctAnswer": "1"
  }
];

const sectionC: QuestionSeed[] = [
  {
    "moduleNumber": 7,
    "section": "C",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 化学",
    "options": [
      "Budaya",
      "Evolusi",
      "Kimia"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 7,
    "section": "C",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 出発",
    "options": [
      "Keberangkatan",
      "Pengucapan",
      "Penerbitan"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 7,
    "section": "C",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 個展",
    "options": [
      "Perpanjangan",
      "Pameran tunggal",
      "Pandangan"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 7,
    "section": "C",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 成果",
    "options": [
      "Orang dewasa",
      "Persetujuan",
      "Hasil"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 7,
    "section": "C",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 増収",
    "options": [
      "Penambahan gerbong",
      "Peningkatan pendapatan",
      "Bantuan"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 8,
    "section": "C",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 否認",
    "options": [
      "Autentikasi",
      "Persetujuan",
      "Penyangkalan"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 8,
    "section": "C",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 知識",
    "options": [
      "Pengetahuan",
      "Kesadaran",
      "Tanda"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 8,
    "section": "C",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 判決",
    "options": [
      "Reputasi",
      "Putusan pengadilan",
      "Stempel pribadi"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 8,
    "section": "C",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 切断",
    "options": [
      "Pemotongan",
      "Puasa",
      "Tanpa izin"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 8,
    "section": "C",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 想像",
    "options": [
      "Asumsi",
      "Imajinasi",
      "Mengenang"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 9,
    "section": "C",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 共感",
    "options": [
      "Antipati",
      "Intuisi",
      "Empati"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 9,
    "section": "C",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 味覚",
    "options": [
      "Indra perasa",
      "Penglihatan",
      "Pendengaran"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 9,
    "section": "C",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 大志",
    "options": [
      "Kawan",
      "Orientasi",
      "Ambisi"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 9,
    "section": "C",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 才能",
    "options": [
      "Bakat",
      "Efisiensi",
      "Fungsi"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 9,
    "section": "C",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 愛着",
    "options": [
      "Asmara",
      "Keterikatan",
      "Bacaan favorit"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 10,
    "section": "C",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 係長",
    "options": [
      "Sengketa",
      "Koefisien",
      "Kepala Bagian"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 10,
    "section": "C",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 制帽",
    "options": [
      "Produksi",
      "Topi seragam",
      "Sistem baru"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 10,
    "section": "C",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 布団",
    "options": [
      "Anggota",
      "Tim",
      "Kasur"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 10,
    "section": "C",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 組織",
    "options": [
      "Organisasi",
      "Komposisi",
      "Kepang"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 10,
    "section": "C",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 協定",
    "options": [
      "Sponsor",
      "Perjanjian",
      "Asosiasi"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 11,
    "section": "C",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 原理",
    "options": [
      "Prinsip",
      "Teori",
      "Logika"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 11,
    "section": "C",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 正解",
    "options": [
      "Salah paham",
      "Jawaban yang benar",
      "Pembatalan"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 11,
    "section": "C",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 検証",
    "options": [
      "Saksi",
      "Kesaksian",
      "Verifikasi"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 11,
    "section": "C",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 説話",
    "options": [
      "Cerita rakyat",
      "Novel",
      "Pidato"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 11,
    "section": "C",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 証拠",
    "options": [
      "Basis",
      "Markas besar",
      "Bukti"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 12,
    "section": "C",
    "type": "multiple",
    "questionNumber": 1,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 財源",
    "options": [
      "Sumber dana",
      "Dompet",
      "Harta karun"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 12,
    "section": "C",
    "type": "multiple",
    "questionNumber": 2,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 経済",
    "options": [
      "Pertolongan",
      "Ekonomi",
      "Saling membantu"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 12,
    "section": "C",
    "type": "multiple",
    "questionNumber": 3,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 学費",
    "options": [
      "Biaya konstruksi",
      "Dana publik",
      "Biaya kuliah"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 12,
    "section": "C",
    "type": "multiple",
    "questionNumber": 4,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 供述",
    "options": [
      "Anak",
      "Keterangan",
      "Persembahan bunga"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 12,
    "section": "C",
    "type": "multiple",
    "questionNumber": 5,
    "question": "Pilihlah satu arti yang paling tepat untuk jukugo: 時給",
    "options": [
      "Gaji bulanan",
      "Upah harian",
      "Upah per jam"
    ],
    "correctAnswer": "2"
  }
];

const sectionD: QuestionSeed[] = [
  {
    "moduleNumber": 7,
    "section": "D",
    "type": "fill",
    "questionNumber": 1,
    "question": "来年、この地域の鉄道を（　　　）する予定です。",
    "options": [
      "緑化",
      "電化",
      "文化"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 7,
    "section": "D",
    "type": "fill",
    "questionNumber": 2,
    "question": "明日の授業までに、日本語の（　　　）を練習するつもりです。",
    "options": [
      "発音",
      "発送",
      "発車"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 7,
    "section": "D",
    "type": "fill",
    "questionNumber": 3,
    "question": "話し合いが（　　　）すれば、来週契約できるでしょう。",
    "options": [
      "個展",
      "親展",
      "進展"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 7,
    "section": "D",
    "type": "fill",
    "questionNumber": 4,
    "question": "今年は合唱のチームを（　　　）しようと思っています。",
    "options": [
      "合成",
      "結成",
      "成人"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 7,
    "section": "D",
    "type": "fill",
    "questionNumber": 5,
    "question": "去年と比べて客が（　　　）したので、店に入れない人もいました。",
    "options": [
      "倍増",
      "増結",
      "増訂"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 8,
    "section": "D",
    "type": "fill",
    "questionNumber": 1,
    "question": "会社は、本人かどうかをパスワードで（　　　）するようにしています。",
    "options": [
      "認証",
      "公認",
      "否認"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 8,
    "section": "D",
    "type": "fill",
    "questionNumber": 2,
    "question": "一度も会ったことがないので、あの方とは（　　　）がありません。",
    "options": [
      "学識",
      "標識",
      "面識"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 8,
    "section": "D",
    "type": "fill",
    "questionNumber": 3,
    "question": "この文字が何か、（　　　）できる人を探しています。",
    "options": [
      "判子",
      "判読",
      "判決"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 8,
    "section": "D",
    "type": "fill",
    "questionNumber": 4,
    "question": "昼休みに作業を（　　　）した後で、みんなで食堂へ行きます。",
    "options": [
      "中断",
      "横断",
      "断食"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 8,
    "section": "D",
    "type": "fill",
    "questionNumber": 5,
    "question": "新しい商品の（　　　）が浮かんだので、すぐにメモしました。",
    "options": [
      "回想",
      "感想",
      "発想"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 9,
    "section": "D",
    "type": "fill",
    "questionNumber": 1,
    "question": "映画を見て、深い（　　　）を覚えました。",
    "options": [
      "感謝",
      "好感",
      "感動"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 9,
    "section": "D",
    "type": "fill",
    "questionNumber": 2,
    "question": "この仕事の危険を十分に（　　　）してから、応募したほうがいいです。",
    "options": [
      "味覚",
      "自覚",
      "聴覚"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 9,
    "section": "D",
    "type": "fill",
    "questionNumber": 3,
    "question": "会場の掃除は、町の（　　　）によって行われます。",
    "options": [
      "有志",
      "初志",
      "志向"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 9,
    "section": "D",
    "type": "fill",
    "questionNumber": 4,
    "question": "この薬にどんな（　　　）があるか、医者に聞いてください。",
    "options": [
      "知能",
      "本能",
      "効能"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 9,
    "section": "D",
    "type": "fill",
    "questionNumber": 5,
    "question": "毎晩、この作家の本を（　　　）するようにしています。",
    "options": [
      "自愛",
      "愛読",
      "敬愛"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 10,
    "section": "D",
    "type": "fill",
    "questionNumber": 1,
    "question": "予定が変わったので、担当の（　　　）に連絡しました。",
    "options": [
      "係数",
      "係官",
      "係留"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 10,
    "section": "D",
    "type": "fill",
    "questionNumber": 2,
    "question": "人数の（　　　）がなければ、全員参加できるでしょう。",
    "options": [
      "制限",
      "制服",
      "制作"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 10,
    "section": "D",
    "type": "fill",
    "questionNumber": 3,
    "question": "友だちがこの（　　　）でピアノを弾くのを知っていますか。",
    "options": [
      "団子",
      "布団",
      "楽団"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 10,
    "section": "D",
    "type": "fill",
    "questionNumber": 4,
    "question": "駅前で買った（　　　）で、箱を結ぼうと思っています。",
    "options": [
      "組曲",
      "組紐",
      "組合"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 10,
    "section": "D",
    "type": "fill",
    "questionNumber": 5,
    "question": "両社で（　　　）した後で、新しい工場の場所を決めます。",
    "options": [
      "協議",
      "協会",
      "協賛"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 11,
    "section": "D",
    "type": "fill",
    "questionNumber": 1,
    "question": "機械を（　　　）している人に、使い方を聞いたほうがいいです。",
    "options": [
      "修理",
      "推理",
      "論理"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 11,
    "section": "D",
    "type": "fill",
    "questionNumber": 2,
    "question": "料理を始める前に、冷凍した魚を（　　　）するつもりです。",
    "options": [
      "読解",
      "誤解",
      "解凍"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 11,
    "section": "D",
    "type": "fill",
    "questionNumber": 3,
    "question": "店に聞いて、この時計に一年間の（　　　）が付いているのを知りました。",
    "options": [
      "証言",
      "保証",
      "物証"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 11,
    "section": "D",
    "type": "fill",
    "questionNumber": 4,
    "question": "駅までの道を（　　　）したとおりに、地図をかいてください。",
    "options": [
      "説明",
      "伝説",
      "学説"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 11,
    "section": "D",
    "type": "fill",
    "questionNumber": 5,
    "question": "会社の（　　　）がどこにあるか、地図で確認します。",
    "options": [
      "論拠",
      "典拠",
      "本拠"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 12,
    "section": "D",
    "type": "fill",
    "questionNumber": 1,
    "question": "会社の（　　　）が悪くなったので、新しい店は出せません。",
    "options": [
      "家財",
      "財宝",
      "財政"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 12,
    "section": "D",
    "type": "fill",
    "questionNumber": 2,
    "question": "ローンを（　　　）して、両親も安心しました。",
    "options": [
      "共済",
      "完済",
      "未済"
    ],
    "correctAnswer": "1"
  },
  {
    "moduleNumber": 12,
    "section": "D",
    "type": "fill",
    "questionNumber": 3,
    "question": "このクラブの（　　　）を、毎月銀行で払うようにしています。",
    "options": [
      "会費",
      "燃費",
      "工費"
    ],
    "correctAnswer": "0"
  },
  {
    "moduleNumber": 12,
    "section": "D",
    "type": "fill",
    "questionNumber": 4,
    "question": "祭りで使うテーブルは、市から（　　　）される予定です。",
    "options": [
      "自供",
      "供米",
      "提供"
    ],
    "correctAnswer": "2"
  },
  {
    "moduleNumber": 12,
    "section": "D",
    "type": "fill",
    "questionNumber": 5,
    "question": "車に（　　　）できる所が近くにあるかどうか、調べます。",
    "options": [
      "無給",
      "給油",
      "給食"
    ],
    "correctAnswer": "1"
  }
];

async function seed() {
  console.log("🚀 Memulai seeding Review Quiz (Fukushuu Modul 7 - 12)...");

  const allQuestions = [...sectionA, ...sectionB, ...sectionC, ...sectionD];
  console.log(`📋 Total pertanyaan yang disiapkan: ${allQuestions.length} butir soal`);

  if (allQuestions.length !== 120) {
    throw new Error(`Jumlah soal tidak sesuai! Ditemukan: ${allQuestions.length}, diharapkan: 120`);
  }

  const modul12 = await prisma.module.findFirst({
    where: {
      OR: [
        { id: 566 },
        { title: { contains: "Modul 12" } },
        { title: { contains: "MODUL 12" } },
      ],
    },
  });

  const peletakanSetelahModul = modul12 ? modul12.id : 566;
  console.log(`📌 Peletakan setelah modul ID/urutan: ${peletakanSetelahModul}`);

  let reviewQuiz = await prisma.reviewQuiz.findFirst({
    where: { judul: { contains: "Fukushuu Modul 7 - 12" } },
  });

  const quizMeta = {
    judul: "Fukushuu Modul 7 - 12",
    peletakanSetelahModul,
    deskripsi:
      "Evaluasi komprehensif materi Modul 7 sampai Modul 12 (復習 第7–12課) yang mencakup Menyusun Kalimat, Mengelompokkan Kata Berdasarkan Grafik Semantik, Memilih Makna Jukugo, dan Melengkapi Kalimat.",
    durasiMenit: 60,
    totalSoal: 120,
    targetScore: 60,
    isOpen: true,
  };

  if (reviewQuiz) {
    reviewQuiz = await prisma.reviewQuiz.update({
      where: { id: reviewQuiz.id },
      data: quizMeta,
    });
    console.log(`🔄 Review Quiz diperbarui (ID: ${reviewQuiz.id})`);
  } else {
    reviewQuiz = await prisma.reviewQuiz.create({
      data: quizMeta,
    });
    console.log(`✨ Review Quiz baru dibuat (ID: ${reviewQuiz.id})`);
  }

  await prisma.reviewQuizQuestion.deleteMany({
    where: { reviewQuizId: reviewQuiz.id },
  });

  console.log("⏳ Menyimpan 120 butir pertanyaan ke review_quiz_question...");
  const records = allQuestions.map((q) => ({
    reviewQuizId: reviewQuiz.id,
    moduleNumber: q.moduleNumber,
    section: q.section,
    type: q.type,
    questionNumber: q.questionNumber,
    question: q.question,
    options: q.options ? JSON.stringify(q.options) : null,
    correctAnswer: q.correctAnswer,
    words: q.words ? JSON.stringify(q.words) : null,
    correctOrder: q.correctOrder ? JSON.stringify(q.correctOrder) : null,
    explanation: q.explanation || null,
  }));

  await prisma.reviewQuizQuestion.createMany({
    data: records,
  });

  const count = await prisma.reviewQuizQuestion.count({
    where: { reviewQuizId: reviewQuiz.id },
  });

  console.log(`✅ Berhasil menyimpan ${count} pertanyaan review quiz di database!`);
}

seed()
  .catch((e) => {
    console.error("❌ Error seeding Review Quiz Modul 7-12:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
