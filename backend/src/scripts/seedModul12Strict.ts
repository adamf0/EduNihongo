import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface UnsurData {
  jokugo: string;
  arti: string;
}

interface JukugoData {
  word: string;
  reading: string;
  meaning: string;
  unsur: UnsurData[];
  penjelasan: string;
}

interface CategoryData {
  name: string;
  jukugos: JukugoData[];
}

interface QuizData {
  type: "unscramble" | "grouping" | "multiple" | "fill";
  question: string;
  words?: string;
  correctOrder?: string;
  options?: string;
  correctAnswer?: string | null;
  groups?: string;
  explanation: string;
}

interface ExampleSentenceData {
  japanese: string;
  romaji: string;
  translation: string;
}

interface KanjiData {
  id: number;
  character: string;
  romaji: string;
  meaning: string;
  baseMeaning: string;
  bushuu: string;
  onyomi: string;
  kunyomi: string;
  examples: ExampleSentenceData[];
  reflections: string[];
  categories: CategoryData[];
  quizzes: QuizData[];
  crossLinks: Array<[string, string, string]>;
}

// -------------------------------------------------------------
// CONSTITUENT KANJIS TO ENSURE (moduleId: null)
// -------------------------------------------------------------
const CONSTITUENTS_TO_ENSURE = [
  {
    "character": "私",
    "romaji": "SHI / watashi, watakushi",
    "meaning": "pribadi, milik sendiri, saya",
    "bushuu": "禾",
    "onyomi": "シ",
    "kunyomi": "わたし、わたくし",
    "baseMeaning": "pribadi, milik sendiri, urusan perseorangan"
  },
  {
    "character": "宝",
    "romaji": "HOU / takara",
    "meaning": "benda berharga, pusaka, harta karun",
    "bushuu": "宀",
    "onyomi": "ホウ",
    "kunyomi": "たから",
    "baseMeaning": "benda berharga, pusaka, kekayaan bernilai tinggi"
  },
  {
    "character": "政",
    "romaji": "SEI, SHOU / matsurigoto",
    "meaning": "pemerintahan, pengelolaan, politik",
    "bushuu": "攵",
    "onyomi": "セイ、ショウ",
    "kunyomi": "まつりごと",
    "baseMeaning": "pemerintahan, pengelolaan urusan negara, kebijakan"
  },
  {
    "character": "源",
    "romaji": "GEN / minamoto",
    "meaning": "sumber, asal",
    "bushuu": "氵",
    "onyomi": "ゲン",
    "kunyomi": "みなもと",
    "baseMeaning": "sumber, asal mula, mata air"
  },
  {
    "character": "借",
    "romaji": "SHAKU / ka(riru)",
    "meaning": "meminjam",
    "bushuu": "亻",
    "onyomi": "シャク",
    "kunyomi": "か・りる",
    "baseMeaning": "meminjam, menyewa, berutang"
  },
  {
    "character": "未",
    "romaji": "MI / ima(da)",
    "meaning": "belum",
    "bushuu": "木",
    "onyomi": "ミ",
    "kunyomi": "いま・だ、ま・だ",
    "baseMeaning": "belum terjadi, belum selesai"
  },
  {
    "character": "皆",
    "romaji": "KAI / mina, minna",
    "meaning": "semua, seluruh",
    "bushuu": "白",
    "onyomi": "カイ",
    "kunyomi": "みな、みんな",
    "baseMeaning": "semua, seluruhnya, setiap orang"
  },
  {
    "character": "救",
    "romaji": "KYUU / suku(u)",
    "meaning": "menolong, menyelamatkan",
    "bushuu": "攵",
    "onyomi": "キュウ",
    "kunyomi": "すく・う",
    "baseMeaning": "menolong, menyelamatkan dari bahaya atau kesulitan"
  },
  {
    "character": "燃",
    "romaji": "NEN / mo(eru), mo(yasu)",
    "meaning": "membakar, terbakar",
    "bushuu": "火",
    "onyomi": "ネン",
    "kunyomi": "も・える、も・やす、も・す",
    "baseMeaning": "membakar, pembakaran, menyala"
  },
  {
    "character": "浪",
    "romaji": "ROU",
    "meaning": "gelombang, sembarangan, boros",
    "bushuu": "氵",
    "onyomi": "ロウ",
    "kunyomi": "-",
    "baseMeaning": "ombak, mengembara tanpa arah, pengeluaran sembarangan"
  },
  {
    "character": "花",
    "romaji": "KA / hana",
    "meaning": "bunga",
    "bushuu": "艹",
    "onyomi": "カ",
    "kunyomi": "はな",
    "baseMeaning": "bunga, kembang"
  },
  {
    "character": "米",
    "romaji": "BEI, MAI / kome",
    "meaning": "beras",
    "bushuu": "米",
    "onyomi": "ベイ、マイ",
    "kunyomi": "こめ",
    "baseMeaning": "beras, padi"
  },
  {
    "character": "昇",
    "romaji": "SHOU / nobo(ru)",
    "meaning": "naik, meningkat",
    "bushuu": "日",
    "onyomi": "ショウ",
    "kunyomi": "のぼ・る",
    "baseMeaning": "naik ke atas, meningkat, terbit"
  },
  {
    "character": "油",
    "romaji": "YU / abura",
    "meaning": "minyak, bahan bakar",
    "bushuu": "氵",
    "onyomi": "ユ",
    "kunyomi": "あぶら",
    "baseMeaning": "minyak, bahan bakar cair"
  },
  {
    "character": "支",
    "romaji": "SHI / sasa(eru)",
    "meaning": "menopang, mengeluarkan, cabang",
    "bushuu": "支",
    "onyomi": "シ",
    "kunyomi": "ささ・える",
    "baseMeaning": "menopang, menyokong, membayarkan, cabang"
  }
];

// -------------------------------------------------------------
// MODUL 12 DATA (財 ・ 済 ・ 費 ・ 供 ・ 給)
// -------------------------------------------------------------
const MODUL_12_DATA: KanjiData[] = [
  {
    "id": 3278,
    "character": "財",
    "romaji": "ZAI, SAI",
    "meaning": "Harta atau kekayaan",
    "baseMeaning": "Menunjukkan uang, harta, atau benda bernilai yang dimiliki",
    "bushuu": "貝",
    "onyomi": "ザイ・サイ",
    "kunyomi": "-",
    "examples": [
      {
        "japanese": "この町の財政がよくなったかどうか、調べます。",
        "romaji": "Kono machi no zaisei ga yoku natta ka dō ka, shirabemasu.",
        "translation": "Saya akan memeriksa apakah keuangan kota ini sudah membaik atau belum."
      },
      {
        "japanese": "来月、この財団で働く予定です。",
        "romaji": "Raigetsu, kono zaidan de hataraku yotei desu.",
        "translation": "Bulan depan, saya berencana bekerja di yayasan ini."
      },
      {
        "japanese": "旅行の前に、新しい財布を買っておきます。",
        "romaji": "Ryokō no mae ni, atarashii saifu o katte okimasu.",
        "translation": "Sebelum bepergian, saya akan membeli dompet baru terlebih dahulu."
      },
      {
        "japanese": "財源がなければ、新しい図書館は作れません。",
        "romaji": "Zaigen ga nakereba, atarashii toshokan wa tsukuremasen.",
        "translation": "Jika tidak ada sumber dana, perpustakaan baru tidak dapat dibangun."
      },
      {
        "japanese": "父は家財を整理するのが上手です。",
        "romaji": "Chichi wa kazai o seiri suru no ga jōzu desu.",
        "translation": "Ayah pandai merapikan barang-barang rumah tangga."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 財 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 財務、財団、dan 財布?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antara jukugo yang mengandung kanji 財?"
    ],
    "crossLinks": [
      [
        "財布",
        "wadah uang harian & keseluruhan aset",
        "財産"
      ],
      [
        "家財",
        "harta rumah tangga & harta perseorangan",
        "私財"
      ],
      [
        "財産",
        "aset umum & benda bernilai tinggi",
        "財宝"
      ],
      [
        "財政",
        "keuangan negara & sumber pembiayaannya",
        "財源"
      ],
      [
        "財務",
        "urusan keuangan lembaga & pengelolaan kekayaan",
        "理財"
      ],
      [
        "借財",
        "uang pinjaman & pengeluaran boros",
        "散財"
      ]
    ],
    "categories": [
      {
        "name": "1. Harta",
        "jukugos": [
          {
            "word": "財布",
            "reading": "さいふ",
            "meaning": "dompet",
            "unsur": [
              {
                "jokugo": "財",
                "arti": "harta, uang"
              },
              {
                "jokugo": "布",
                "arti": "kantong"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 財 dan 布 menjadi 財布, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kantong atau wadah kecil untuk menyimpan uang.”"
          },
          {
            "word": "財産",
            "reading": "ざいさん",
            "meaning": "harta kekayaan",
            "unsur": [
              {
                "jokugo": "財",
                "arti": "harta, kekayaan"
              },
              {
                "jokugo": "産",
                "arti": "hasil, sesuatu yang dihasilkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 財 dan 産 menjadi 財産, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “harta atau aset yang dimiliki seseorang maupun suatu lembaga.”"
          },
          {
            "word": "家財",
            "reading": "かざい",
            "meaning": "barang rumah tangga",
            "unsur": [
              {
                "jokugo": "家",
                "arti": "rumah, rumah tangga"
              },
              {
                "jokugo": "財",
                "arti": "harta, barang bernilai"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 家 dan 財 menjadi 家財, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “barang dan perlengkapan yang dimiliki serta digunakan dalam rumah tangga.”"
          },
          {
            "word": "私財",
            "reading": "しざい",
            "meaning": "harta pribadi",
            "unsur": [
              {
                "jokugo": "私",
                "arti": "pribadi, milik sendiri"
              },
              {
                "jokugo": "財",
                "arti": "harta, kekayaan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 私 dan 財 menjadi 私財, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “harta yang dimiliki secara pribadi.”"
          },
          {
            "word": "財宝",
            "reading": "ざいほう",
            "meaning": "harta karun",
            "unsur": [
              {
                "jokugo": "財",
                "arti": "harta, kekayaan"
              },
              {
                "jokugo": "宝",
                "arti": "benda berharga, pusaka"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 財 dan 宝 menjadi 財宝, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “harta berupa benda-benda yang bernilai tinggi.”"
          }
        ]
      },
      {
        "name": "2. Keuangan",
        "jukugos": [
          {
            "word": "財政",
            "reading": "ざいせい",
            "meaning": "keuangan",
            "unsur": [
              {
                "jokugo": "財",
                "arti": "keuangan, kekayaan"
              },
              {
                "jokugo": "政",
                "arti": "pemerintahan, pengelolaan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 財 dan 政 menjadi 財政, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pengelolaan pendapatan dan pengeluaran keuangan negara atau pemerintah daerah.”"
          },
          {
            "word": "財源",
            "reading": "ざいげん",
            "meaning": "sumber dana",
            "unsur": [
              {
                "jokugo": "財",
                "arti": "keuangan, dana"
              },
              {
                "jokugo": "源",
                "arti": "sumber, asal"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 財 dan 源 menjadi 財源, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sumber dana yang digunakan untuk membiayai suatu kegiatan atau pengeluaran.”"
          },
          {
            "word": "財務",
            "reading": "ざいむ",
            "meaning": "urusan keuangan",
            "unsur": [
              {
                "jokugo": "財",
                "arti": "keuangan, dana"
              },
              {
                "jokugo": "務",
                "arti": "urusan, pekerjaan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 財 dan 務 menjadi 財務, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “urusan pengelolaan keuangan dalam suatu organisasi atau lembaga.”"
          },
          {
            "word": "借財",
            "reading": "しゃくざい",
            "meaning": "utang",
            "unsur": [
              {
                "jokugo": "借",
                "arti": "meminjam"
              },
              {
                "jokugo": "財",
                "arti": "uang, harta"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 借 dan 財 menjadi 借財, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “uang yang dipinjam dan menjadi kewajiban untuk dikembalikan.”"
          },
          {
            "word": "散財",
            "reading": "さんざい",
            "meaning": "pemborosan uang",
            "unsur": [
              {
                "jokugo": "散",
                "arti": "menyebarkan, menghamburkan"
              },
              {
                "jokugo": "財",
                "arti": "uang, harta"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 散 dan 財 menjadi 散財, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pengeluaran uang dalam jumlah besar atau secara boros.”"
          },
          {
            "word": "理財",
            "reading": "りざい",
            "meaning": "pengelolaan keuangan",
            "unsur": [
              {
                "jokugo": "理",
                "arti": "mengatur, mengelola"
              },
              {
                "jokugo": "財",
                "arti": "uang, kekayaan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 理 dan 財 menjadi 理財, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pengelolaan uang atau kekayaan agar dapat digunakan dengan baik.”"
          }
        ]
      },
      {
        "name": "3. Organisasi",
        "jukugos": [
          {
            "word": "財団",
            "reading": "ざいだん",
            "meaning": "yayasan",
            "unsur": [
              {
                "jokugo": "財",
                "arti": "harta, dana"
              },
              {
                "jokugo": "団",
                "arti": "kumpulan, badan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 財 dan 団 menjadi 財団, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “badan atau yayasan yang dibentuk berdasarkan harta atau dana untuk menjalankan tujuan tertentu.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"読んで\", \"財務の資料を\", \"おきます\", \"あした\"]",
        "correctOrder": "[\"あした\", \"財務の資料を\", \"読んで\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: あした財務の資料を読んでおきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"働く\", \"財団で\", \"つもりです\", \"来月から\"]",
        "correctOrder": "[\"来月から\", \"財団で\", \"働く\", \"つもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来月から財団で働くつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"部屋を\", \"掃除します\", \"家財を\", \"運んだ後で\"]",
        "correctOrder": "[\"家財を\", \"運んだ後で\", \"部屋を\", \"掃除します\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 家財を運んだ後で部屋を掃除します。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"私財の一部を\", \"寄付するように\", \"しています\", \"毎月\"]",
        "correctOrder": "[\"毎月\", \"私財の一部を\", \"寄付するように\", \"しています\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 毎月私財の一部を寄付するようにしています。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"ください\", \"調べて\", \"何か\", \"この会社の財源が\"]",
        "correctOrder": "[\"この会社の財源が\", \"何か\", \"調べて\", \"ください\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: この会社の財源が何か調べてください。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"家財\", \"散財\", \"財産\", \"財務\", \"財政\", \"財団\", \"財宝\", \"財源\", \"借財\", \"私財\", \"財布\"]",
        "groups": "[{\"name\": \"1. Harta\", \"category\": \"1. Harta\", \"correctWords\": [\"財布\", \"財産\", \"家財\", \"私財\", \"財宝\"], \"items\": [\"財布\", \"財産\", \"家財\", \"私財\", \"財宝\"], \"1. Harta\": [\"財布\", \"財産\", \"家財\", \"私財\", \"財宝\"]}, {\"name\": \"2. Keuangan\", \"category\": \"2. Keuangan\", \"correctWords\": [\"財政\", \"財源\", \"財務\", \"借財\", \"散財\"], \"items\": [\"財政\", \"財源\", \"財務\", \"借財\", \"散財\"], \"2. Keuangan\": [\"財政\", \"財源\", \"財務\", \"借財\", \"散財\"]}, {\"name\": \"3. Organisasi\", \"category\": \"3. Organisasi\", \"correctWords\": [\"財団\"], \"items\": [\"財団\"], \"3. Organisasi\": [\"財団\"]}]",
        "explanation": "Kunci Jawaban:\n1. Harta: 財布・財産・家財・私財・財宝\n2. Keuangan: 財政・財源・財務・借財・散財\n3. Organisasi: 財団"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “dompet untuk menyimpan uang”?",
        "options": "[\"家財\", \"財布\", \"財政\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 財布"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “harta yang dimiliki secara pribadi”?",
        "options": "[\"財源\", \"財団\", \"私財\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 私財"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “sumber dana untuk membiayai kegiatan”?",
        "options": "[\"財源\", \"財宝\", \"財務\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 財源"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “uang yang dipinjam dan harus dikembalikan”?",
        "options": "[\"散財\", \"借財\", \"家財\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 借財"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “yayasan yang dibentuk berdasarkan harta atau dana”?",
        "options": "[\"財団\", \"財布\", \"理財\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 財団"
      },
      {
        "type": "fill",
        "question": "使わない（　　　）を売った後で、引っ越します。",
        "options": "[\"財源\", \"財務\", \"家財\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 家財"
      },
      {
        "type": "fill",
        "question": "会社の（　　　）について調べるのは、大変です。",
        "options": "[\"財務\", \"財布\", \"借財\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 財務"
      },
      {
        "type": "fill",
        "question": "父は（　　　）の方法を勉強しようと思っています。",
        "options": "[\"財宝\", \"理財\", \"財団\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 理財"
      },
      {
        "type": "fill",
        "question": "毎週買い物で（　　　）しなければ、もっと貯金できるでしょう。",
        "options": "[\"財政\", \"家財\", \"散財\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 散財"
      },
      {
        "type": "fill",
        "question": "金や宝石などの（　　　）が、海の底で発見されました。",
        "options": "[\"私財\", \"財宝\", \"財源\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 財宝"
      }
    ]
  },
  {
    "id": 3279,
    "character": "済",
    "romaji": "SAI / su(mu), su(masu)",
    "meaning": "Menyelesaikan atau menolong",
    "baseMeaning": "Menunjukkan penyelesaian urusan atau pembayaran, serta pertolongan kepada pihak yang membutuhkan",
    "bushuu": "氵",
    "onyomi": "サイ",
    "kunyomi": "す・む、す・ます",
    "examples": [
      {
        "japanese": "来年までに、車のローンを完済するつもりです。",
        "romaji": "Rainen made ni, kuruma no rōn o kansai suru tsumori desu.",
        "translation": "Sebelum tahun depan, saya bermaksud melunasi cicilan mobil."
      },
      {
        "japanese": "決済の方法が、入口に書いてあります。",
        "romaji": "Kessai no hōhō ga, iriguchi ni kaite arimasu.",
        "translation": "Cara pembayaran tertulis di pintu masuk."
      },
      {
        "japanese": "経済のニュースを見た後で、父と話します。",
        "romaji": "Keizai no nyūsu o mita ato de, chichi to hanashimasu.",
        "translation": "Setelah menonton berita ekonomi, saya berbicara dengan ayah."
      },
      {
        "japanese": "返済が遅れたので、銀行に電話しました。",
        "romaji": "Hensai ga okureta node, ginkō ni denwa shimashita.",
        "translation": "Karena pembayaran cicilan terlambat, saya menelepon bank."
      },
      {
        "japanese": "返済が遅れたので、銀行に電話しました。",
        "romaji": "Hensai ga okureta node, ginkō ni denwa shimashita.",
        "translation": "Karena pembayaran cicilan terlambat, saya menelepon bank."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 済 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 経済、決済、dan 共済?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antara jukugo yang mengandung kanji 済?"
    ],
    "crossLinks": [
      [
        "返済",
        "pengembalian pinjaman & pelunasan hingga tuntas",
        "完済"
      ],
      [
        "完済",
        "pelunasan penuh & pelunasan seluruh jumlah",
        "皆済"
      ],
      [
        "決済",
        "penyelesaian transaksi & pemenuhan kewajiban utang",
        "弁済"
      ],
      [
        "完済",
        "sudah lunas vs belum terselesaikan",
        "未済"
      ],
      [
        "救済",
        "pertolongan kesulitan & usaha saling membantu",
        "共済"
      ]
    ],
    "categories": [
      {
        "name": "1. Ekonomi",
        "jukugos": [
          {
            "word": "経済",
            "reading": "けいざい",
            "meaning": "ekonomi",
            "unsur": [
              {
                "jokugo": "経",
                "arti": "mengatur, mengelola"
              },
              {
                "jokugo": "済",
                "arti": "menolong, menyelamatkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 経 dan 済 dalam 経済 berkaitan dengan ungkapan 経世済民, yaitu mengatur kehidupan masyarakat dan menolong rakyat. Dalam pemakaian sekarang, 経済 membentuk makna “kegiatan produksi, distribusi, dan konsumsi untuk memenuhi kebutuhan hidup.”"
          }
        ]
      },
      {
        "name": "2. Pembayaran",
        "jukugos": [
          {
            "word": "返済",
            "reading": "へんさい",
            "meaning": "Pelunasan",
            "unsur": [
              {
                "jokugo": "返",
                "arti": "mengembalikan"
              },
              {
                "jokugo": "済",
                "arti": "menyelesaikan pembayaran"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 返 dan 済 menjadi 返済, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pembayaran kembali uang yang dipinjam, baik secara bertahap maupun sekaligus.”"
          },
          {
            "word": "完済",
            "reading": "かんさい",
            "meaning": "pelunasan utang",
            "unsur": [
              {
                "jokugo": "完",
                "arti": "selesai seluruhnya"
              },
              {
                "jokugo": "済",
                "arti": "menyelesaikan pembayaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 完 dan 済 menjadi 完済, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pembayaran utang sampai seluruh kewajibannya selesai.”"
          },
          {
            "word": "決済",
            "reading": "けっさい",
            "meaning": "penyelesaian pembayaran",
            "unsur": [
              {
                "jokugo": "決",
                "arti": "menuntaskan, menetapkan"
              },
              {
                "jokugo": "済",
                "arti": "menyelesaikan pembayaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 決 dan 済 menjadi 決済, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penyelesaian kewajiban pembayaran dalam suatu transaksi.”"
          },
          {
            "word": "未済",
            "reading": "みさい",
            "meaning": "belum dibayar",
            "unsur": [
              {
                "jokugo": "未",
                "arti": "belum"
              },
              {
                "jokugo": "済",
                "arti": "selesai, terselesaikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 未 dan 済 menjadi 未済, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kewajiban pembayaran atau urusan yang belum diselesaikan.”"
          },
          {
            "word": "弁済",
            "reading": "べんさい",
            "meaning": "pembayaran utang",
            "unsur": [
              {
                "jokugo": "弁",
                "arti": "menunaikan, membereskan"
              },
              {
                "jokugo": "済",
                "arti": "menyelesaikan pembayaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 弁 dan 済 menjadi 弁済, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pemenuhan kewajiban kepada pihak yang berhak, misalnya dengan membayar utang.”"
          },
          {
            "word": "皆済",
            "reading": "かいさい",
            "meaning": "pelunasan seluruh utang",
            "unsur": [
              {
                "jokugo": "皆",
                "arti": "semua, seluruh"
              },
              {
                "jokugo": "済",
                "arti": "menyelesaikan pembayaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 皆 dan 済 menjadi 皆済, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pelunasan seluruh jumlah yang wajib dibayarkan.”"
          }
        ]
      },
      {
        "name": "3. Bantuan",
        "jukugos": [
          {
            "word": "救済",
            "reading": "きゅうさい",
            "meaning": "pertolongan",
            "unsur": [
              {
                "jokugo": "救",
                "arti": "menolong, menyelamatkan"
              },
              {
                "jokugo": "済",
                "arti": "menolong, membebaskan dari kesulitan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 救 dan 済 menjadi 救済, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pertolongan untuk membebaskan seseorang dari kesulitan atau penderitaan.”"
          },
          {
            "word": "共済",
            "reading": "きょうさい",
            "meaning": "saling membantu",
            "unsur": [
              {
                "jokugo": "共",
                "arti": "bersama, saling"
              },
              {
                "jokugo": "済",
                "arti": "menolong"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 共 dan 済 menjadi 共済, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “usaha saling membantu dalam menghadapi kesulitan atau risiko.”"
          }
        ]
      },
      {
        "name": "4. Penyelesaian",
        "jukugos": [
          {
            "word": "内済",
            "reading": "ないさい",
            "meaning": "penyelesaian damai",
            "unsur": [
              {
                "jokugo": "内",
                "arti": "di dalam, secara internal"
              },
              {
                "jokugo": "済",
                "arti": "menyelesaikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 内 dan 済 menjadi 内済, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penyelesaian perselisihan secara damai di antara pihak yang bersangkutan tanpa membawanya ke pengadilan.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"大きく\", \"書いてあります\", \"決済の方法が\", \"入口に\"]",
        "correctOrder": "[\"決済の方法が\", \"入口に\", \"大きく\", \"書いてあります\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 決済の方法が入口に大きく書いてあります。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"来年\", \"予定です\", \"完済する\", \"借金を\"]",
        "correctOrder": "[\"来年\", \"借金を\", \"完済する\", \"予定です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来年借金を完済する予定です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"毎月\", \"返済するのを\", \"ください\", \"忘れないで\"]",
        "correctOrder": "[\"毎月\", \"返済するのを\", \"忘れないで\", \"ください\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 毎月返済するのを忘れないでください。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"聞いて\", \"とても\", \"驚きました\", \"経済のニュースを\"]",
        "correctOrder": "[\"経済のニュースを\", \"聞いて\", \"とても\", \"驚きました\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 経済のニュースを聞いてとても驚きました。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"あるかどうか\", \"確認します\", \"名簿で\", \"未済の会費が\"]",
        "correctOrder": "[\"未済の会費が\", \"あるかどうか\", \"名簿で\", \"確認します\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 未済の会費があるかどうか名簿で確認します。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"共済\", \"救済\", \"内済\", \"弁済\", \"経済\", \"皆済\", \"返済\", \"決済\", \"未済\", \"完済\"]",
        "groups": "[{\"name\": \"1. Ekonomi\", \"category\": \"1. Ekonomi\", \"correctWords\": [\"経済\"], \"items\": [\"経済\"], \"1. Ekonomi\": [\"経済\"]}, {\"name\": \"2. Pembayaran\", \"category\": \"2. Pembayaran\", \"correctWords\": [\"返済\", \"完済\", \"決済\", \"未済\", \"弁済\", \"皆済\"], \"items\": [\"返済\", \"完済\", \"決済\", \"未済\", \"弁済\", \"皆済\"], \"2. Pembayaran\": [\"返済\", \"完済\", \"決済\", \"未済\", \"弁済\", \"皆済\"]}, {\"name\": \"3. Bantuan\", \"category\": \"3. Bantuan\", \"correctWords\": [\"救済\", \"共済\"], \"items\": [\"救済\", \"共済\"], \"3. Bantuan\": [\"救済\", \"共済\"]}, {\"name\": \"4. Penyelesaian\", \"category\": \"4. Penyelesaian\", \"correctWords\": [\"内済\"], \"items\": [\"内済\"], \"4. Penyelesaian\": [\"内済\"]}]",
        "explanation": "Kunci Jawaban:\n1. Ekonomi: 経済\n2. Pembayaran: 返済・完済・決済・未済・弁済・皆済\n3. Bantuan: 救済・共済\n4. Penyelesaian: 内済"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “melunasi seluruh utang hingga tidak ada sisanya”?",
        "options": "[\"共済\", \"未済\", \"完済\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 完済"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “pertolongan bagi orang yang mengalami kesulitan”?",
        "options": "[\"救済\", \"決済\", \"内済\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 救済"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “kewajiban pembayaran yang belum diselesaikan”?",
        "options": "[\"皆済\", \"未済\", \"経済\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 未済"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “penyelesaian perselisihan secara damai tanpa pengadilan”?",
        "options": "[\"返済\", \"完済\", \"内済\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 内済"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “usaha saling membantu ketika menghadapi kesulitan”?",
        "options": "[\"弁済\", \"共済\", \"決済\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 共済"
      },
      {
        "type": "fill",
        "question": "銀行から借りたお金は、毎月少しずつ（　　　）するつもりです。",
        "options": "[\"返済\", \"救済\", \"内済\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 返済"
      },
      {
        "type": "fill",
        "question": "カードで（　　　）できるかどうか、店の人に聞きます。",
        "options": "[\"共済\", \"未済\", \"決済\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 決済"
      },
      {
        "type": "fill",
        "question": "今夜、外国の（　　　）について調べておきます。",
        "options": "[\"経済\", \"皆済\", \"弁済\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 経済"
      },
      {
        "type": "fill",
        "question": "借金を（　　　）して、家族も安心しました。",
        "options": "[\"救済\", \"皆済\", \"未済\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 皆済"
      },
      {
        "type": "fill",
        "question": "借りたお金を約束どおりに（　　　）した後で、書類を受け取りました。",
        "options": "[\"経済\", \"共済\", \"弁済\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 弁済"
      }
    ]
  },
  {
    "id": 3280,
    "character": "費",
    "romaji": "HI / tsui(yasu), tsui(eru)",
    "meaning": "Mengeluarkan atau menghabiskan",
    "baseMeaning": "Menunjukkan penggunaan uang, barang, waktu, atau tenaga, serta biaya yang diperlukan",
    "bushuu": "貝",
    "onyomi": "ヒ",
    "kunyomi": "つい・やす、つい・える",
    "examples": [
      {
        "japanese": "留学の前に、一年間の学費を調べておきます。",
        "romaji": "Ryūgaku no mae ni, ichinenkan no gakuhi o shirabete okimasu.",
        "translation": "Sebelum studi ke luar negeri, saya akan mencari tahu biaya kuliah selama satu tahun terlebih dahulu."
      },
      {
        "japanese": "来月から、食費を少し減らすつもりです。",
        "romaji": "Raigetsu kara, shokuhi o sukoshi herasu tsumori desu.",
        "translation": "Mulai bulan depan, saya bermaksud sedikit mengurangi biaya makan."
      },
      {
        "japanese": "旅費が高くて、今年は旅行に行けません。",
        "romaji": "Ryohi ga takakute, kotoshi wa ryokō ni ikemasen.",
        "translation": "Karena biaya perjalanan mahal, tahun ini saya tidak bisa pergi berwisata."
      },
      {
        "japanese": "燃費がよければ、この車を買いたいです。",
        "romaji": "Nenpi ga yokereba, kono kuruma o kaitai desu.",
        "translation": "Jika efisiensi bahan bakarnya bagus, saya ingin membeli mobil ini."
      },
      {
        "japanese": "毎晩、出費をノートに書くようにしています。",
        "romaji": "Maiban, shuppi o nōto ni kaku yō ni shite imasu.",
        "translation": "Setiap malam, saya membiasakan diri mencatat pengeluaran di buku catatan."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 費 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 交通費、学費、dan 食費?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antara jukugo yang mengandung kanji 費?"
    ],
    "crossLinks": [
      [
        "費用",
        "biaya umum & pengeluaran riil kegiatan",
        "出費"
      ],
      [
        "学費",
        "biaya pendidikan & biaya kebutuhan makan",
        "食費"
      ],
      [
        "旅費",
        "biaya perjalanan & iuran perkumpulan",
        "会費"
      ],
      [
        "経費",
        "biaya operasional & biaya nyata dikeluarkan",
        "実費"
      ],
      [
        "工費",
        "biaya pembangunan utama & biaya kecil lain-lain",
        "雑費"
      ],
      [
        "自費",
        "tanggungan sendiri & dana pribadi",
        "私費"
      ],
      [
        "私費",
        "dana pribadi vs dana publik",
        "公費"
      ],
      [
        "公費",
        "dana publik & keuangan negara",
        "国費"
      ],
      [
        "消費",
        "pemakaian wajar vs pemakaian boros",
        "浪費"
      ],
      [
        "消費",
        "konsumsi umum & pemakaian bahan bakar",
        "燃費"
      ]
    ],
    "categories": [
      {
        "name": "1. Biaya",
        "jukugos": [
          {
            "word": "費用",
            "reading": "ひよう",
            "meaning": "Biaya",
            "unsur": [
              {
                "jokugo": "費",
                "arti": "biaya, pengeluaran"
              },
              {
                "jokugo": "用",
                "arti": "keperluan, penggunaan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 費 dan 用 menjadi 費用, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “uang yang diperlukan untuk melakukan atau memperoleh sesuatu.”"
          },
          {
            "word": "学費",
            "reading": "がくひ",
            "meaning": "Biaya kuliah",
            "unsur": [
              {
                "jokugo": "学",
                "arti": "belajar, pendidikan"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 学 dan 費 menjadi 学費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “biaya yang diperlukan untuk mengikuti pendidikan, termasuk perkuliahan.”"
          },
          {
            "word": "食費",
            "reading": "しょくひ",
            "meaning": "biaya makanan",
            "unsur": [
              {
                "jokugo": "食",
                "arti": "makan, makanan"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 食 dan 費 menjadi 食費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “uang yang dikeluarkan untuk kebutuhan makan.”"
          },
          {
            "word": "旅費",
            "reading": "りょひ",
            "meaning": "biaya perjalanan",
            "unsur": [
              {
                "jokugo": "旅",
                "arti": "perjalanan"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 旅 dan 費 menjadi 旅費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “uang yang diperlukan untuk melakukan perjalanan.”"
          },
          {
            "word": "会費",
            "reading": "かいひ",
            "meaning": "biaya keanggotaan",
            "unsur": [
              {
                "jokugo": "会",
                "arti": "perkumpulan, keanggotaan"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 会 dan 費 menjadi 会費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “uang yang dibayarkan oleh anggota untuk keperluan suatu perkumpulan.”"
          },
          {
            "word": "出費",
            "reading": "しゅっぴ",
            "meaning": "pengeluaran",
            "unsur": [
              {
                "jokugo": "出",
                "arti": "keluar, mengeluarkan"
              },
              {
                "jokugo": "費",
                "arti": "biaya, uang yang digunakan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 出 dan 費 menjadi 出費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “uang yang dikeluarkan untuk suatu keperluan.”"
          },
          {
            "word": "経費",
            "reading": "けいひ",
            "meaning": "pengeluaran",
            "unsur": [
              {
                "jokugo": "経",
                "arti": "menjalankan, mengelola"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 経 dan 費 menjadi 経費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “biaya yang diperlukan untuk menjalankan pekerjaan atau kegiatan.”"
          },
          {
            "word": "実費",
            "reading": "じっぴ",
            "meaning": "biaya sebenarnya",
            "unsur": [
              {
                "jokugo": "実",
                "arti": "nyata, sebenarnya"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 実 dan 費 menjadi 実費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “biaya yang benar-benar dikeluarkan untuk suatu keperluan.”"
          },
          {
            "word": "工費",
            "reading": "こうひ",
            "meaning": "biaya konstruksi",
            "unsur": [
              {
                "jokugo": "工",
                "arti": "pekerjaan, pembangunan"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 工 dan 費 menjadi 工費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “biaya yang diperlukan untuk melaksanakan pekerjaan pembangunan.”"
          },
          {
            "word": "雑費",
            "reading": "ざっぴ",
            "meaning": "biaya lain-lain",
            "unsur": [
              {
                "jokugo": "雑",
                "arti": "bermacam-macam, lain-lain"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 雑 dan 費 menjadi 雑費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “berbagai biaya kecil yang tidak termasuk dalam kelompok biaya utama.”"
          }
        ]
      },
      {
        "name": "2. Sumber Biaya",
        "jukugos": [
          {
            "word": "自費",
            "reading": "じひ",
            "meaning": "biaya sendiri",
            "unsur": [
              {
                "jokugo": "自",
                "arti": "diri sendiri"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 自 dan 費 menjadi 自費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “biaya yang ditanggung sendiri oleh orang yang bersangkutan.”"
          },
          {
            "word": "私費",
            "reading": "しひ",
            "meaning": "pengeluaran pribadi",
            "unsur": [
              {
                "jokugo": "私",
                "arti": "pribadi"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 私 dan 費 menjadi 私費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “biaya yang dibayar dari uang pribadi, bukan dari dana publik.”"
          },
          {
            "word": "公費",
            "reading": "こうひ",
            "meaning": "dana publik",
            "unsur": [
              {
                "jokugo": "公",
                "arti": "umum, publik"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 公 dan 費 menjadi 公費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “biaya yang ditanggung dengan dana pemerintah atau dana publik.”"
          },
          {
            "word": "国費",
            "reading": "こくひ",
            "meaning": "pengeluaran nasional",
            "unsur": [
              {
                "jokugo": "国",
                "arti": "negara"
              },
              {
                "jokugo": "費",
                "arti": "biaya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 国 dan 費 menjadi 国費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “biaya yang ditanggung dari keuangan negara.”"
          }
        ]
      },
      {
        "name": "3. Penggunaan",
        "jukugos": [
          {
            "word": "消費",
            "reading": "しょうひ",
            "meaning": "konsumsi",
            "unsur": [
              {
                "jokugo": "消",
                "arti": "menghabiskan, menggunakan hingga berkurang"
              },
              {
                "jokugo": "費",
                "arti": "menggunakan, mengeluarkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 消 dan 費 menjadi 消費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penggunaan barang, tenaga, atau sumber daya untuk memenuhi kebutuhan.”"
          },
          {
            "word": "燃費",
            "reading": "ねんぴ",
            "meaning": "efisiensi bahan bakar",
            "unsur": [
              {
                "jokugo": "燃",
                "arti": "membakar, pembakaran"
              },
              {
                "jokugo": "費",
                "arti": "pemakaian, penggunaan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 燃 dan 費 menjadi 燃費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tingkat pemakaian bahan bakar oleh kendaraan atau mesin, misalnya dibandingkan dengan jarak tempuh.”"
          },
          {
            "word": "浪費",
            "reading": "ろうひ",
            "meaning": "limbah",
            "unsur": [
              {
                "jokugo": "浪",
                "arti": "sembarangan, berlebihan"
              },
              {
                "jokugo": "費",
                "arti": "menghabiskan, menggunakan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 浪 dan 費 menjadi 浪費, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penggunaan uang, waktu, atau tenaga secara boros dan tidak bermanfaat.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"おきます\", \"用意して\", \"学費を\", \"入学の前に\"]",
        "correctOrder": "[\"入学の前に\", \"学費を\", \"用意して\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 入学の前に学費を用意しておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"つもりです\", \"計算する\", \"来週\", \"旅行の費用を\"]",
        "correctOrder": "[\"来週\", \"旅行の費用を\", \"計算する\", \"つもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来週旅行の費用を計算するつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"会費を\", \"書きます\", \"払った後で\", \"名前を\"]",
        "correctOrder": "[\"会費を\", \"払った後で\", \"名前を\", \"書きます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 会費を払った後で名前を書きます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"友だちと\", \"安ければ\", \"旅行したいです\", \"旅費が\"]",
        "correctOrder": "[\"旅費が\", \"安ければ\", \"友だちと\", \"旅行したいです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 旅費が安ければ友だちと旅行したいです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"記録するように\", \"しています\", \"食費を\", \"毎週\"]",
        "correctOrder": "[\"毎週\", \"食費を\", \"記録するように\", \"しています\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 毎週食費を記録するようにしています。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"会費\", \"旅費\", \"学費\", \"食費\", \"費用\", \"浪費\", \"自費\", \"工費\", \"燃費\", \"消費\", \"公費\"]",
        "groups": "[{\"name\": \"1. Biaya\", \"category\": \"1. Biaya\", \"correctWords\": [\"費用\", \"学費\", \"食費\", \"旅費\", \"会費\", \"工費\"], \"items\": [\"費用\", \"学費\", \"食費\", \"旅費\", \"会費\", \"工費\"], \"1. Biaya\": [\"費用\", \"学費\", \"食費\", \"旅費\", \"会費\", \"工費\"]}, {\"name\": \"2. Sumber Biaya\", \"category\": \"2. Sumber Biaya\", \"correctWords\": [\"自費\", \"公費\"], \"items\": [\"自費\", \"公費\"], \"2. Sumber Biaya\": [\"自費\", \"公費\"]}, {\"name\": \"3. Penggunaan\", \"category\": \"3. Penggunaan\", \"correctWords\": [\"消費\", \"燃費\", \"浪費\"], \"items\": [\"消費\", \"燃費\", \"浪費\"], \"3. Penggunaan\": [\"消費\", \"燃費\", \"浪費\"]}]",
        "explanation": "Kunci Jawaban:\n1. Biaya: 費用・学費・食費・旅費・会費・工費\n2. Sumber Biaya: 自費・公費\n3. Penggunaan: 消費・燃費・浪費"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “biaya untuk mengikuti pendidikan”?",
        "options": "[\"学費\", \"旅費\", \"工費\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 学費"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “biaya untuk kebutuhan makan”?",
        "options": "[\"会費\", \"雑費\", \"食費\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 食費"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “biaya yang ditanggung dengan uang sendiri”?",
        "options": "[\"国費\", \"自費\", \"公費\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 自費"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “biaya yang benar-benar dikeluarkan”?",
        "options": "[\"実費\", \"学費\", \"旅費\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 実費"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “tingkat penggunaan bahan bakar oleh kendaraan”?",
        "options": "[\"工費\", \"会費\", \"燃費\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 燃費"
      },
      {
        "type": "fill",
        "question": "旅行の（　　　）がいくらかかるか、調べてください。",
        "options": "[\"消費\", \"費用\", \"浪費\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 費用"
      },
      {
        "type": "fill",
        "question": "毎月、このクラブの（　　　）を払うようにしています。",
        "options": "[\"会費\", \"工費\", \"燃費\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 会費"
      },
      {
        "type": "fill",
        "question": "橋を作るための（　　　）が高くて、工事を始められません。",
        "options": "[\"旅費\", \"食費\", \"工費\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 工費"
      },
      {
        "type": "fill",
        "question": "この調査は、個人のお金ではなく、市の（　　　）で行う予定です。",
        "options": "[\"私費\", \"公費\", \"自費\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 公費"
      },
      {
        "type": "fill",
        "question": "ホテル代とは別に、電車やバスの（　　　）も用意しておきます。",
        "options": "[\"旅費\", \"国費\", \"学費\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 旅費"
      }
    ]
  },
  {
    "id": 3282,
    "character": "供",
    "romaji": "KYOU, KU / sona(eru), tomo",
    "meaning": "Menyediakan atau memberikan",
    "baseMeaning": "Menunjukkan pemberian atau penyediaan sesuatu, serta mempersembahkan, menyertai, dan memberikan keterangan",
    "bushuu": "亻",
    "onyomi": "キョウ・ク",
    "kunyomi": "そな・える、とも",
    "examples": [
      {
        "japanese": "私は毎朝、子供に早く起こされます。",
        "romaji": "Watashi wa maiasa, kodomo ni hayaku okosaremasu.",
        "translation": "Setiap pagi saya dibangunkan lebih awal oleh anak."
      },
      {
        "japanese": "会議で提供する資料は、コピーしてあります。",
        "romaji": "Kaigi de teikyō suru shiryō wa, kopī shite arimasu.",
        "translation": "Materi yang akan disediakan dalam rapat sudah difotokopi."
      },
      {
        "japanese": "水の供給がいつ始まるか、市役所に聞きます。",
        "romaji": "Mizu no kyōkyū ga itsu hajimaru ka, shiyakusho ni kikimasu.",
        "translation": "Saya bertanya ke balai kota kapan pasokan air akan dimulai."
      },
      {
        "japanese": "お寺へ行く前に、供花を用意しておきます。",
        "romaji": "Otera e iku mae ni, kyōka o yōi shite okimasu.",
        "translation": "Sebelum pergi ke kuil, saya akan menyiapkan bunga persembahan terlebih dahulu."
      },
      {
        "japanese": "供述の内容を忘れないように、メモを取りました。",
        "romaji": "Kyōjutsu no naiyō o wasurenai yō ni, memo o torimashita.",
        "translation": "Agar tidak melupakan isi keterangan, saya membuat catatan."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 供 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 供給、供述、dan 供米?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antara jukugo yang mengandung kanji 供?"
    ],
    "crossLinks": [
      [
        "提供",
        "menawarkan layanan & memasok kebutuhan",
        "供給"
      ],
      [
        "供給",
        "pasokan sumber daya & pemberian manfaat",
        "供与"
      ],
      [
        "供物",
        "benda persembahan & persembahan bunga",
        "供花"
      ],
      [
        "供物",
        "benda persembahan & persembahan beras",
        "供米"
      ],
      [
        "自供",
        "pengakuan pribadi & keterangan resmi pemeriksaan",
        "供述"
      ]
    ],
    "categories": [
      {
        "name": "1. Anak",
        "jukugos": [
          {
            "word": "子供",
            "reading": "こども",
            "meaning": "Anak",
            "unsur": [
              {
                "jokugo": "子",
                "arti": "anak"
              },
              {
                "jokugo": "供",
                "arti": "penulisan untuk akhiran ども"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 子 dan 供 menjadi 子供, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “anak”. Kanji 子 menyatakan makna utama, sedangkan 供 digunakan untuk menuliskan akhiran ども dan tidak membawa makna “menyediakan” dalam kata ini."
          }
        ]
      },
      {
        "name": "2. Penyediaan",
        "jukugos": [
          {
            "word": "提供",
            "reading": "ていきょう",
            "meaning": "menawarkan",
            "unsur": [
              {
                "jokugo": "提",
                "arti": "mengajukan, menyerahkan"
              },
              {
                "jokugo": "供",
                "arti": "menyediakan, menyerahkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 提 dan 供 menjadi 提供, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan menyediakan atau menawarkan barang, jasa, maupun informasi agar dapat digunakan pihak lain.”"
          },
          {
            "word": "供給",
            "reading": "きょうきゅう",
            "meaning": "memasok",
            "unsur": [
              {
                "jokugo": "供",
                "arti": "menyediakan, menyerahkan"
              },
              {
                "jokugo": "給",
                "arti": "memberikan, mencukupi"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 供 dan 給 menjadi 供給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penyediaan barang atau sumber daya untuk memenuhi kebutuhan.”"
          },
          {
            "word": "供与",
            "reading": "きょうよ",
            "meaning": "sumbangan",
            "unsur": [
              {
                "jokugo": "供",
                "arti": "menyediakan, menyerahkan"
              },
              {
                "jokugo": "与",
                "arti": "memberikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 供 dan 与 menjadi 供与, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pemberian barang, dana, atau manfaat kepada pihak lain.”"
          }
        ]
      },
      {
        "name": "3. Persembahan",
        "jukugos": [
          {
            "word": "供物",
            "reading": "くもつ",
            "meaning": "Persembahan",
            "unsur": [
              {
                "jokugo": "供",
                "arti": "mempersembahkan"
              },
              {
                "jokugo": "物",
                "arti": "benda, barang"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 供 dan 物 menjadi 供物, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “benda atau makanan yang dipersembahkan dalam kegiatan keagamaan.”"
          },
          {
            "word": "供花",
            "reading": "きょうか",
            "meaning": "persembahan bunga",
            "unsur": [
              {
                "jokugo": "供",
                "arti": "mempersembahkan"
              },
              {
                "jokugo": "花",
                "arti": "bunga"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 供 dan 花 menjadi 供花, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “bunga yang dipersembahkan dalam kegiatan keagamaan atau untuk menghormati orang yang meninggal.”"
          },
          {
            "word": "供米",
            "reading": "くまい",
            "meaning": "Nasi dipersembahkan kepada dewa",
            "unsur": [
              {
                "jokugo": "供",
                "arti": "mempersembahkan"
              },
              {
                "jokugo": "米",
                "arti": "beras"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 供 dan 米 menjadi 供米, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “beras yang dipersembahkan kepada dewa atau Buddha.”"
          }
        ]
      },
      {
        "name": "4. Keterangan",
        "jukugos": [
          {
            "word": "自供",
            "reading": "じきょう",
            "meaning": "pengakuan",
            "unsur": [
              {
                "jokugo": "自",
                "arti": "diri sendiri"
              },
              {
                "jokugo": "供",
                "arti": "menyampaikan keterangan, mengaku"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 自 dan 供 menjadi 自供, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pengakuan seseorang tentang perbuatan yang dilakukannya dalam suatu pemeriksaan.”"
          },
          {
            "word": "供述",
            "reading": "きょうじゅつ",
            "meaning": "keterangan",
            "unsur": [
              {
                "jokugo": "供",
                "arti": "menyampaikan keterangan"
              },
              {
                "jokugo": "述",
                "arti": "menuturkan, menyatakan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 供 dan 述 menjadi 供述, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keterangan tentang fakta yang disampaikan seseorang dalam pemeriksaan atau persidangan.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"用意して\", \"供物を\", \"おきます\", \"出かける前に\"]",
        "correctOrder": "[\"出かける前に\", \"供物を\", \"用意して\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 出かける前に供物を用意しておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"この町に\", \"来月\", \"予定です\", \"水を供給する\"]",
        "correctOrder": "[\"来月\", \"この町に\", \"水を供給する\", \"予定です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来月この町に水を供給する予定です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"破られました\", \"私は\", \"大切な本を\", \"子供に\"]",
        "correctOrder": "[\"私は\", \"子供に\", \"大切な本を\", \"破られました\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 私は子供に大切な本を破られました。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"です\", \"大変\", \"供述の記録を\", \"読むのは\"]",
        "correctOrder": "[\"供述の記録を\", \"読むのは\", \"大変\", \"です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 供述の記録を読むのは大変です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"しています\", \"確かめるように\", \"提供する資料を\", \"毎回\"]",
        "correctOrder": "[\"毎回\", \"提供する資料を\", \"確かめるように\", \"しています\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 毎回提供する資料を確かめるようにしています。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"供与\", \"供物\", \"子供\", \"供花\", \"自供\", \"提供\", \"供給\", \"供述\", \"供米\"]",
        "groups": "[{\"name\": \"1. Anak\", \"category\": \"1. Anak\", \"correctWords\": [\"子供\"], \"items\": [\"子供\"], \"1. Anak\": [\"子供\"]}, {\"name\": \"2. Penyediaan\", \"category\": \"2. Penyediaan\", \"correctWords\": [\"提供\", \"供給\", \"供与\"], \"items\": [\"提供\", \"供給\", \"供与\"], \"2. Penyediaan\": [\"提供\", \"供給\", \"供与\"]}, {\"name\": \"3. Persembahan\", \"category\": \"3. Persembahan\", \"correctWords\": [\"供物\", \"供花\", \"供米\"], \"items\": [\"供物\", \"供花\", \"供米\"], \"3. Persembahan\": [\"供物\", \"供花\", \"供米\"]}, {\"name\": \"4. Keterangan\", \"category\": \"4. Keterangan\", \"correctWords\": [\"自供\", \"供述\"], \"items\": [\"自供\", \"供述\"], \"4. Keterangan\": [\"自供\", \"供述\"]}]",
        "explanation": "Kunci Jawaban:\n1. Anak: 子供\n2. Penyediaan: 提供・供給・供与\n3. Persembahan: 供物・供花・供米\n4. Keterangan: 自供・供述"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “beras yang dipersembahkan kepada dewa atau Buddha”?",
        "options": "[\"供花\", \"供米\", \"自供\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 供米"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “bunga yang diserahkan sebagai persembahan”?",
        "options": "[\"供花\", \"供物\", \"供給\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 供花"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “barang atau makanan yang digunakan sebagai persembahan”?",
        "options": "[\"供述\", \"子供\", \"供物\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 供物"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “pengakuan seseorang tentang perbuatannya dalam pemeriksaan”?",
        "options": "[\"自供\", \"供与\", \"供給\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 自供"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “keterangan tentang fakta dalam pemeriksaan atau persidangan”?",
        "options": "[\"提供\", \"供述\", \"供米\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 供述"
      },
      {
        "type": "fill",
        "question": "この店では、来週からお客さんに無料でお茶を（　　　）する予定です。",
        "options": "[\"自供\", \"供米\", \"提供\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 提供"
      },
      {
        "type": "fill",
        "question": "水の（　　　）がいつ始まるか、確認してください。",
        "options": "[\"供花\", \"供給\", \"供述\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 供給"
      },
      {
        "type": "fill",
        "question": "図書館への土地の（　　　）について、新聞に書いてあります。",
        "options": "[\"供与\", \"供物\", \"自供\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 供与"
      },
      {
        "type": "fill",
        "question": "私は（　　　）に買ったばかりの眼鏡を壊されました。",
        "options": "[\"供米\", \"子供\", \"供給\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 子供"
      },
      {
        "type": "fill",
        "question": "お寺へ行く前に、お供えする（　　　）を用意しておきます。",
        "options": "[\"提供\", \"供述\", \"供物\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 供物"
      }
    ]
  },
  {
    "id": 3283,
    "character": "給",
    "romaji": "KYUU",
    "meaning": "Memberikan atau mencukupi",
    "baseMeaning": "Menunjukkan pemberian sesuatu untuk memenuhi kebutuhan, termasuk pembayaran upah",
    "bushuu": "糸",
    "onyomi": "キュウ",
    "kunyomi": "-",
    "examples": [
      {
        "japanese": "給料をもらった後で、母にプレゼントを買います。",
        "romaji": "Kyūryō o moratta ato de, haha ni purezento o kaimasu.",
        "translation": "Setelah menerima gaji, saya membelikan hadiah untuk ibu."
      },
      {
        "japanese": "来週、有給休暇を取る予定です。",
        "romaji": "Raishū, yūkyū kyūka o toru yotei desu.",
        "translation": "Minggu depan, saya berencana mengambil cuti berbayar."
      },
      {
        "japanese": "出発する前に、車に給油したほうがいいです。",
        "romaji": "Shuppatsu suru mae ni, kuruma ni kyūyu shita hō ga ii desu.",
        "translation": "Sebelum berangkat, sebaiknya mengisi bahan bakar mobil terlebih dahulu."
      },
      {
        "japanese": "時給が上がって、うれしいです。",
        "romaji": "Jikyū ga agatte, ureshii desu.",
        "translation": "Saya senang karena upah per jam naik."
      },
      {
        "japanese": "給食を残さずに食べるのは、大切です。",
        "romaji": "Kyūshoku o nokosazu ni taberu no wa, taisetsu desu.",
        "translation": "Menghabiskan makanan sekolah tanpa tersisa adalah hal yang penting."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 給 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 給料、月給、dan 時給?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antara jukugo yang mengandung kanji 給?"
    ],
    "crossLinks": [
      [
        "給料",
        "imbalan kerja & gaji beserta tunjangan",
        "給与"
      ],
      [
        "月給",
        "gaji bulanan & upah harian",
        "日給"
      ],
      [
        "日給",
        "upah harian & upah per jam",
        "時給"
      ],
      [
        "有給",
        "disertai bayaran vs tanpa upah",
        "無給"
      ],
      [
        "昇給",
        "kenaikan gaji vs pemotongan gaji",
        "減給"
      ],
      [
        "昇給",
        "kenaikan gaji & tingkat gaji tinggi",
        "高給"
      ],
      [
        "給食",
        "penyediaan makanan & pasokan air",
        "給水"
      ],
      [
        "給水",
        "pasokan air & pengisian bahan bakar",
        "給油"
      ],
      [
        "供給",
        "pemasokan pihak lain vs pemenuhan mandiri",
        "自給"
      ],
      [
        "支給",
        "pemberian organisasi vs penerimaan tunjangan",
        "受給"
      ],
      [
        "給付",
        "pemberian hak tunjangan & pembagian jatah",
        "配給"
      ]
    ],
    "categories": [
      {
        "name": "1. Gaji",
        "jukugos": [
          {
            "word": "給料",
            "reading": "きゅうりょう",
            "meaning": "gaji",
            "unsur": [
              {
                "jokugo": "給",
                "arti": "memberikan, membayar"
              },
              {
                "jokugo": "料",
                "arti": "imbalan, bayaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 給 dan 料 menjadi 給料, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “uang yang dibayarkan sebagai imbalan atas pekerjaan.”"
          },
          {
            "word": "給与",
            "reading": "きゅうよ",
            "meaning": "gaji",
            "unsur": [
              {
                "jokugo": "給",
                "arti": "memberikan"
              },
              {
                "jokugo": "与",
                "arti": "memberikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 給 dan 与 menjadi 給与, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “imbalan yang diberikan oleh pemberi kerja kepada pekerja, biasanya berupa gaji dan tunjangan.”"
          },
          {
            "word": "月給",
            "reading": "げっきゅう",
            "meaning": "gaji bulanan",
            "unsur": [
              {
                "jokugo": "月",
                "arti": "bulan"
              },
              {
                "jokugo": "給",
                "arti": "gaji, bayaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 月 dan 給 menjadi 月給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “gaji yang dihitung atau dibayarkan setiap bulan.”"
          },
          {
            "word": "日給",
            "reading": "にっきゅう",
            "meaning": "upah harian",
            "unsur": [
              {
                "jokugo": "日",
                "arti": "hari"
              },
              {
                "jokugo": "給",
                "arti": "upah, bayaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 日 dan 給 menjadi 日給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “upah yang dihitung berdasarkan jumlah hari bekerja.”"
          },
          {
            "word": "時給",
            "reading": "じきゅう",
            "meaning": "upah per jam",
            "unsur": [
              {
                "jokugo": "時",
                "arti": "waktu, jam"
              },
              {
                "jokugo": "給",
                "arti": "upah, bayaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 時 dan 給 menjadi 時給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “upah yang dihitung berdasarkan jumlah jam bekerja.”"
          },
          {
            "word": "有給",
            "reading": "ゆうきゅう",
            "meaning": "dibayar",
            "unsur": [
              {
                "jokugo": "有",
                "arti": "ada, memiliki"
              },
              {
                "jokugo": "給",
                "arti": "bayaran, upah"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 有 dan 給 menjadi 有給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan memperoleh bayaran; dalam 有給休暇, cuti tetap disertai pembayaran gaji.”"
          },
          {
            "word": "無給",
            "reading": "むきゅう",
            "meaning": "tanpa upah",
            "unsur": [
              {
                "jokugo": "無",
                "arti": "tidak ada, tanpa"
              },
              {
                "jokugo": "給",
                "arti": "bayaran, upah"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 無 dan 給 menjadi 無給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan bekerja atau menjalankan tugas tanpa memperoleh upah.”"
          },
          {
            "word": "昇給",
            "reading": "しょうきゅう",
            "meaning": "kenaikan gaji",
            "unsur": [
              {
                "jokugo": "昇",
                "arti": "naik, meningkat"
              },
              {
                "jokugo": "給",
                "arti": "gaji, bayaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 昇 dan 給 menjadi 昇給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kenaikan jumlah gaji yang diterima seorang pekerja.”"
          },
          {
            "word": "高給",
            "reading": "こうきゅう",
            "meaning": "Gaji tinggi",
            "unsur": [
              {
                "jokugo": "高",
                "arti": "tinggi"
              },
              {
                "jokugo": "給",
                "arti": "gaji, bayaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 高 dan 給 menjadi 高給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “gaji dengan jumlah yang tinggi.”"
          },
          {
            "word": "減給",
            "reading": "げんきゅう",
            "meaning": "Pemotongan gaji",
            "unsur": [
              {
                "jokugo": "減",
                "arti": "mengurangi"
              },
              {
                "jokugo": "給",
                "arti": "gaji, bayaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 減 dan 給 menjadi 減給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pengurangan jumlah gaji yang diterima seorang pekerja.”"
          }
        ]
      },
      {
        "name": "2. Penyediaan",
        "jukugos": [
          {
            "word": "給食",
            "reading": "きゅうしょく",
            "meaning": "Makanan sekolah",
            "unsur": [
              {
                "jokugo": "給",
                "arti": "menyediakan, memberikan"
              },
              {
                "jokugo": "食",
                "arti": "makanan, makan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 給 dan 食 menjadi 給食, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penyediaan makanan bagi suatu kelompok, misalnya makanan untuk siswa di sekolah.”"
          },
          {
            "word": "給水",
            "reading": "きゅうすい",
            "meaning": "pasokan air",
            "unsur": [
              {
                "jokugo": "給",
                "arti": "menyediakan, memasok"
              },
              {
                "jokugo": "水",
                "arti": "air"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 給 dan 水 menjadi 給水, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penyediaan atau penyaluran air untuk memenuhi kebutuhan.”"
          },
          {
            "word": "給油",
            "reading": "きゅうゆ",
            "meaning": "pengisian bahan bakar",
            "unsur": [
              {
                "jokugo": "給",
                "arti": "memasok, mengisi"
              },
              {
                "jokugo": "油",
                "arti": "minyak, bahan bakar"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 給 dan 油 menjadi 給油, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pengisian bahan bakar atau minyak pada kendaraan maupun mesin.”"
          },
          {
            "word": "供給",
            "reading": "きょうきゅう",
            "meaning": "memasok",
            "unsur": [
              {
                "jokugo": "供",
                "arti": "menyediakan, menyerahkan"
              },
              {
                "jokugo": "給",
                "arti": "memberikan, mencukupi"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 供 dan 給 menjadi 供給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penyediaan barang atau sumber daya untuk memenuhi kebutuhan.”"
          },
          {
            "word": "自給",
            "reading": "じきゅう",
            "meaning": "swasembada",
            "unsur": [
              {
                "jokugo": "自",
                "arti": "diri sendiri"
              },
              {
                "jokugo": "給",
                "arti": "menyediakan, mencukupi"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 自 dan 給 menjadi 自給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pemenuhan kebutuhan dengan hasil atau kemampuan sendiri.”"
          }
        ]
      },
      {
        "name": "3. Pemberian",
        "jukugos": [
          {
            "word": "支給",
            "reading": "しきゅう",
            "meaning": "pemberian",
            "unsur": [
              {
                "jokugo": "支",
                "arti": "mengeluarkan, membayarkan"
              },
              {
                "jokugo": "給",
                "arti": "memberikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 支 dan 給 menjadi 支給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pemberian uang atau barang oleh organisasi kepada pihak yang berhak.”"
          },
          {
            "word": "受給",
            "reading": "じゅきゅう",
            "meaning": "penerimaan tunjangan",
            "unsur": [
              {
                "jokugo": "受",
                "arti": "menerima"
              },
              {
                "jokugo": "給",
                "arti": "pemberian, tunjangan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 受 dan 給 menjadi 受給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penerimaan uang atau tunjangan dari pihak yang memberikan.”"
          },
          {
            "word": "給付",
            "reading": "きゅうふ",
            "meaning": "tunjangan",
            "unsur": [
              {
                "jokugo": "給",
                "arti": "memberikan"
              },
              {
                "jokugo": "付",
                "arti": "menyerahkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 給 dan 付 menjadi 給付, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pemberian uang atau barang yang menjadi hak penerima berdasarkan ketentuan tertentu.”"
          },
          {
            "word": "配給",
            "reading": "はいきゅう",
            "meaning": "pembagian jatah",
            "unsur": [
              {
                "jokugo": "配",
                "arti": "membagikan, menyalurkan"
              },
              {
                "jokugo": "給",
                "arti": "memberikan, memasok"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 配 dan 給 menjadi 配給, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pembagian barang atau bahan kebutuhan menurut jatah yang ditetapkan.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"おきます\", \"調べて\", \"仕事の前に\", \"給水の場所を\"]",
        "correctOrder": "[\"仕事の前に\", \"給水の場所を\", \"調べて\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 仕事の前に給水の場所を調べておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"来月から\", \"貯金する\", \"つもりです\", \"月給の一部を\"]",
        "correctOrder": "[\"来月から\", \"月給の一部を\", \"貯金する\", \"つもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来月から月給の一部を貯金するつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"給食を\", \"片づけます\", \"みんなで\", \"食べた後で\"]",
        "correctOrder": "[\"給食を\", \"食べた後で\", \"みんなで\", \"片づけます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 給食を食べた後でみんなで片づけます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"喜んでいます\", \"家族も\", \"昇給して\", \"とても\"]",
        "correctOrder": "[\"昇給して\", \"家族も\", \"とても\", \"喜んでいます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 昇給して家族もとても喜んでいます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"聞きます\", \"会社の人に\", \"手当が支給されるか\", \"いつ\"]",
        "correctOrder": "[\"いつ\", \"手当が支給されるか\", \"会社の人に\", \"聞きます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: いつ手当が支給されるか会社の人に聞きます。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"昇給\", \"給食\", \"給料\", \"月給\", \"自給\", \"受給\", \"給水\", \"時給\", \"支給\"]",
        "groups": "[{\"name\": \"1. Gaji\", \"category\": \"1. Gaji\", \"correctWords\": [\"給料\", \"月給\", \"時給\", \"昇給\"], \"items\": [\"給料\", \"月給\", \"時給\", \"昇給\"], \"1. Gaji\": [\"給料\", \"月給\", \"時給\", \"昇給\"]}, {\"name\": \"2. Penyediaan\", \"category\": \"2. Penyediaan\", \"correctWords\": [\"給食\", \"給水\", \"自給\"], \"items\": [\"給食\", \"給水\", \"自給\"], \"2. Penyediaan\": [\"給食\", \"給水\", \"自給\"]}, {\"name\": \"3. Pemberian\", \"category\": \"3. Pemberian\", \"correctWords\": [\"支給\", \"受給\"], \"items\": [\"支給\", \"受給\"], \"3. Pemberian\": [\"支給\", \"受給\"]}]",
        "explanation": "Kunci Jawaban:\n1. Gaji: 給料・月給・時給・昇給\n2. Penyediaan: 給食・給水・自給\n3. Pemberian: 支給・受給"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “upah yang dihitung berdasarkan jam kerja”?",
        "options": "[\"月給\", \"日給\", \"時給\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 時給"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “pekerjaan yang tidak disertai upah”?",
        "options": "[\"有給\", \"無給\", \"高給\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 無給"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “kenaikan jumlah gaji pekerja”?",
        "options": "[\"昇給\", \"減給\", \"配給\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 昇給"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “penyediaan air untuk memenuhi kebutuhan”?",
        "options": "[\"給油\", \"給食\", \"給水\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 給水"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “pemenuhan kebutuhan dengan hasil sendiri”?",
        "options": "[\"自給\", \"支給\", \"受給\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 自給"
      },
      {
        "type": "fill",
        "question": "一か月にもらえる（　　　）がいくらか、確認したほうがいいです。",
        "options": "[\"月給\", \"日給\", \"時給\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 月給"
      },
      {
        "type": "fill",
        "question": "毎月の（　　　）をもらった後で、家賃を払います。",
        "options": "[\"給水\", \"配給\", \"給料\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 給料"
      },
      {
        "type": "fill",
        "question": "高速道路に入る前に、車に（　　　）しておきます。",
        "options": "[\"給付\", \"給油\", \"支給\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 給油"
      },
      {
        "type": "fill",
        "question": "市から（　　　）された毛布が、避難所に置いてあります。",
        "options": "[\"支給\", \"昇給\", \"減給\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 支給"
      },
      {
        "type": "fill",
        "question": "学校の（　　　）をみんなで食べるのは、楽しいです。",
        "options": "[\"給与\", \"給食\", \"受給\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 給食"
      }
    ]
  }
];

// =============================================================
// MAIN SEED FUNCTION
// =============================================================
async function seedModul12() {
  console.log("=============================================================");
  console.log("🚀 MEMULAI SEEDING STRICT MODUL 12 (財・済・費・供・給)");
  console.log("=============================================================\n");

  // 1. Pastikan Modul 12 (ID 566) memiliki judul dan tujuan pembelajaran yang tepat
  await prisma.module.upsert({
    where: { id: 566 },
    update: {
      title: "MODUL 12: EKONOMI DAN KONSUMSI",
      tujuanPembelajaran:
        "Mahasiswa mampu:\n- Memahami konsep ekonomi dan konsumsi\n- Mengidentifikasi hubungan makna antar-kanji ekonomi\n- Menganalisis pembentukan jukugo ekonomi\n- Menyusun semantic graph ekonomi\n- Menggunakan jukugo dalam konteks kehidupan modern"
    },
    create: {
      id: 566,
      title: "MODUL 12: EKONOMI DAN KONSUMSI",
      tujuanPembelajaran:
        "Mahasiswa mampu:\n- Memahami konsep ekonomi dan konsumsi\n- Mengidentifikasi hubungan makna antar-kanji ekonomi\n- Menganalisis pembentukan jukugo ekonomi\n- Menyusun semantic graph ekonomi\n- Menggunakan jukugo dalam konteks kehidupan modern"
    }
  });
  console.log("✅ Modul 566: MODUL 12: EKONOMI DAN KONSUMSI siap.");

  // 2. Registrasi seluruh Kanji Tunggal Penyusun yang belum ada di DB (moduleId: null)
  console.log("\n📦 Menyelaraskan kanji penyusun (constituent kanjis) ke database...");
  for (const c of CONSTITUENTS_TO_ENSURE) {
    const existing = await prisma.kanji.findFirst({
      where: { character: c.character }
    });
    if (!existing) {
      await prisma.kanji.create({
        data: {
          character: c.character,
          romaji: c.romaji,
          meaning: c.meaning,
          baseMeaning: c.baseMeaning,
          bushuu: c.bushuu,
          onyomi: c.onyomi,
          kunyomi: c.kunyomi,
          moduleId: null
        }
      });
      console.log(`  + Kanji penyusun '${c.character}' berhasil dibuat.`);
    } else {
      console.log(`  ✓ Kanji penyusun '${c.character}' sudah ada di DB.`);
    }
  }

  // 3. Pastikan UserModuleProgress untuk seluruh user terdaftar di Modul 566
  const allUsers = await prisma.user.findMany({ select: { id: true } });
  for (const u of allUsers) {
    const existingUMP = await prisma.userModuleProgress.findUnique({
      where: {
        userId_moduleId: {
          userId: u.id,
          moduleId: 566
        }
      }
    });
    if (!existingUMP) {
      await prisma.userModuleProgress.create({
        data: {
          userId: u.id,
          moduleId: 566,
          isCompleted: false,
          isLocked: false,
          progressPercent: 0
        }
      });
    }
  }

  // 4. Proses Seeding Kanji Modul 12 secara sekuensial (財・済・費・供・給)
  console.log("\n📚 Memulai pemrosesan 5 Kanji Utama Modul 12...");

  const ORDER_CANONICAL = ["財", "済", "費", "供", "給"];

  for (const char of ORDER_CANONICAL) {
    const data = MODUL_12_DATA.find((k) => k.character === char)!;
    console.log(`\n-------------------------------------------------------------`);
    console.log(`▶ Memproses Kanji [ ${char} ]...`);

    let kanji = await prisma.kanji.findFirst({
      where: { character: char }
    });

    if (kanji) {
      kanji = await prisma.kanji.update({
        where: { id: kanji.id },
        data: {
          romaji: data.romaji,
          meaning: data.meaning,
          baseMeaning: data.baseMeaning,
          bushuu: data.bushuu,
          onyomi: data.onyomi,
          kunyomi: data.kunyomi,
          moduleId: 566
        }
      });
    } else {
      kanji = await prisma.kanji.create({
        data: {
          id: data.id,
          character: data.character,
          romaji: data.romaji,
          meaning: data.meaning,
          baseMeaning: data.baseMeaning,
          bushuu: data.bushuu,
          onyomi: data.onyomi,
          kunyomi: data.kunyomi,
          moduleId: 566
        }
      });
    }

    const kanjiId = kanji.id;
    console.log(`  ✓ Data dasar kanji '${char}' tersimpan (ID: ${kanjiId}, moduleId: 566)`);

    for (const u of allUsers) {
      const existingUKP = await prisma.userKanjiProgress.findUnique({
        where: {
          userId_kanjiId: {
            userId: u.id,
            kanjiId: kanjiId
          }
        }
      });
      if (!existingUKP) {
        await prisma.userKanjiProgress.create({
          data: {
            userId: u.id,
            kanjiId: kanjiId,
            masteryPercent: 0,
            writingPercent: 0,
            readingPercent: 0,
            quizPercent: 0,
            status: "LEARNING"
          }
        });
      }
    }

    // Bersihkan relasi lama kanji ini (idempotent re-seed)
    await prisma.exampleSentence.deleteMany({ where: { kanjiId } });
    await prisma.masterRefleksi.deleteMany({ where: { kanjiId } });
    await prisma.quiz.deleteMany({ where: { kanjiId } });
    await prisma.kanjiGraphEdge.deleteMany({ where: { kanjiId } });

    const existingJukugos = await prisma.jukugo.findMany({
      where: { kanjiId },
      select: { id: true }
    });
    const jukugoIds = existingJukugos.map((j) => j.id);

    if (jukugoIds.length > 0) {
      await prisma.kategoriKanji.deleteMany({
        where: { jokugoId: { in: jukugoIds } }
      });
    }

    const existingSRs = await prisma.semanticRelation.findMany({
      where: { kanjiId },
      select: { id: true }
    });
    const srIds = existingSRs.map((sr) => sr.id);

    if (srIds.length > 0) {
      await prisma.semanticRelationNode.deleteMany({
        where: { semanticId: { in: srIds } }
      });
      await prisma.semanticRelation.deleteMany({
        where: { id: { in: srIds } }
      });
    }

    await prisma.jukugo.deleteMany({ where: { kanjiId } });

    // Simpan Latihan Membaca (ExampleSentence)
    for (const ex of data.examples) {
      await prisma.exampleSentence.create({
        data: {
          kanjiId,
          japanese: ex.japanese,
          romaji: ex.romaji,
          translation: ex.translation,
          isReading: true
        }
      });
    }
    console.log(`  ✓ ${data.examples.length} Latihan membaca kalimat (ExampleSentence) tersimpan.`);

    // Simpan Pertanyaan Refleksi (MasterRefleksi)
    for (const q of data.reflections) {
      await prisma.masterRefleksi.create({
        data: {
          kanjiId,
          question: q
        }
      });
    }
    console.log(`  ✓ ${data.reflections.length} Pertanyaan refleksi tersimpan.`);

    // Simpan MasterCategory, Jukugo, KategoriKanji, SemanticRelation, SemanticRelationNode
    let totalJukugoSaved = 0;
    for (const cat of data.categories) {
      const masterCat = await prisma.masterCategory.upsert({
        where: { name: cat.name },
        update: {},
        create: {
          name: cat.name,
          description: `Kategori ${cat.name} untuk kanji ${char}`
        }
      });

      for (const jk of cat.jukugos) {
        const createdJukugo = await prisma.jukugo.create({
          data: {
            kanjiId,
            word: jk.word,
            reading: jk.reading,
            meaning: jk.meaning
          }
        });

        await prisma.kategoriKanji.create({
          data: {
            categoryId: masterCat.id,
            jokugoId: createdJukugo.id
          }
        });

        const createdSR = await prisma.semanticRelation.create({
          data: {
            kanjiId,
            jukugoId: createdJukugo.id,
            penjelasan: jk.penjelasan
          }
        });

        for (const un of jk.unsur) {
          await prisma.semanticRelationNode.create({
            data: {
              semanticId: createdSR.id,
              jokugo: un.jokugo,
              arti: un.arti
            }
          });
        }

        totalJukugoSaved++;
      }
    }
    console.log(`  ✓ ${totalJukugoSaved} Jukugo di ${data.categories.length} kategori Semantic Graph tersimpan.`);

    // Simpan Cross-Link Graph Edges (KanjiGraphEdge)
    for (let i = 0; i < data.crossLinks.length; i++) {
      const [source, predicate, target] = data.crossLinks[i];
      const edgeId = `cross-${kanjiId}-${i + 1}-${source}-${target}`;
      await prisma.kanjiGraphEdge.create({
        data: {
          id: edgeId,
          kanjiId,
          source,
          target,
          predicate
        }
      });
    }
    console.log(`  ✓ ${data.crossLinks.length} Cross-link Graph Edges tersimpan.`);

    // Simpan 16 Kuis Evaluasi (Quiz: 5 unscramble, 1 grouping, 5 multiple, 5 fill)
    for (const q of data.quizzes) {
      await prisma.quiz.create({
        data: {
          kanjiId,
          type: q.type,
          question: q.question,
          words: q.words ?? null,
          correctOrder: q.correctOrder ?? null,
          options: q.options ?? null,
          correctAnswer: q.correctAnswer ?? null,
          groups: q.groups ?? null,
          explanation: q.explanation
        }
      });
    }
    console.log(`  ✓ ${data.quizzes.length} Kuis evaluasi (5 susun kata, 1 kelompok kata, 5 makna [multiple], 5 kalimat [fill]) tersimpan.`);
  }

  // 5. Validasi hasil akhir dari database
  console.log("\n=============================================================");
  console.log("🔍 VALIDASI HASIL DATABASE MODUL 12");
  console.log("=============================================================");

  const mod12 = await prisma.module.findUnique({
    where: { id: 566 },
    include: {
      kanjis: {
        include: {
          jukugos: true,
          examples: true,
          masterRefleksi: true,
          quizzes: true,
          graphEdges: true,
          semanticRelations: { include: { nodes: true } }
        },
        orderBy: { id: "asc" }
      }
    }
  });

  if (!mod12) {
    throw new Error("Modul 566 tidak ditemukan di DB!");
  }

  console.log(`Modul ID: ${mod12.id} | Judul: ${mod12.title}`);
  console.log("Urutan Kanji Tersimpan di Database:");
  mod12.kanjis.forEach((k, index) => {
    const qCounts: Record<string, number> = {};
    k.quizzes.forEach((q) => { qCounts[q.type] = (qCounts[q.type] || 0) + 1; });
    const badSR = k.semanticRelations.filter((sr) => sr.nodes.length < 2).length;
    console.log(
      `  [${index + 1}] Kanji: ${k.character} (ID: ${k.id}) -> ` +
        `Jukugo: ${k.jukugos.length}, Membaca: ${k.examples.length}, Refleksi: ${k.masterRefleksi.length}, ` +
        `Kuis: ${JSON.stringify(qCounts)}, Edges: ${k.graphEdges.length}, SemanticRel: ${k.semanticRelations.length} (broken=${badSR})`
    );
  });

  const actualOrder = mod12.kanjis.map((k) => k.character).join("・");
  const expectedOrder = "財・済・費・供・給";
  if (actualOrder === expectedOrder) {
    console.log(`\n🎉 URUTAN KANJI TEPAT & SEMPURNA: ${actualOrder}`);
  } else {
    console.warn(`\n⚠️ URUTAN KANJI ID: Aktual=${actualOrder}, Kanonik=${expectedOrder}`);
  }

  console.log("\n=== SEEDING MODUL 12 SELESAI DENGAN SUKSES ===");
}

seedModul12()
  .catch((err) => {
    console.error("❌ Gagal saat melakukan seeding Modul 12:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
