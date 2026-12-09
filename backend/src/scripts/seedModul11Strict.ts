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
    "character": "推",
    "romaji": "SUI / o(su)",
    "meaning": "menduga, menyimpulkan, mendorong",
    "bushuu": "扌",
    "onyomi": "スイ",
    "kunyomi": "お・す",
    "baseMeaning": "menduga, menyimpulkan, merekomendasikan"
  },
  {
    "character": "管",
    "romaji": "KAN / kuda",
    "meaning": "mengurus, mengawasi, pipa",
    "bushuu": "竹",
    "onyomi": "カン",
    "kunyomi": "くだ",
    "baseMeaning": "mengurus, mengawasi, mengelola, pipa"
  },
  {
    "character": "処",
    "romaji": "SHO",
    "meaning": "menangani, mengurus",
    "bushuu": "几",
    "onyomi": "ショ",
    "kunyomi": "-",
    "baseMeaning": "menangani, mengurus, mengelola, tempat"
  },
  {
    "character": "了",
    "romaji": "RYOU",
    "meaning": "selesai, tuntas",
    "bushuu": "亅",
    "onyomi": "リョウ",
    "kunyomi": "-",
    "baseMeaning": "selesai, tuntas, memahami dengan lengkap"
  },
  {
    "character": "誤",
    "romaji": "GO / ayama(ru)",
    "meaning": "salah, keliru",
    "bushuu": "言",
    "onyomi": "ゴ",
    "kunyomi": "あやま・る",
    "baseMeaning": "salah, keliru, melakukan kesalahan"
  },
  {
    "character": "除",
    "romaji": "JO, JI / nozo(ku)",
    "meaning": "menghilangkan, menyingkirkan",
    "bushuu": "阝",
    "onyomi": "ジョ、ジ",
    "kunyomi": "のぞ・く",
    "baseMeaning": "menghilangkan, menyingkirkan, mengecualikan"
  },
  {
    "character": "凍",
    "romaji": "TOU / koo(ru)",
    "meaning": "membeku",
    "bushuu": "冫",
    "onyomi": "トウ",
    "kunyomi": "こお・る、こご・える",
    "baseMeaning": "membeku, dingin membeku"
  },
  {
    "character": "概",
    "romaji": "GAI",
    "meaning": "garis besar, gambaran umum",
    "bushuu": "木",
    "onyomi": "ガイ",
    "kunyomi": "-",
    "baseMeaning": "garis besar, gambaran umum, pada umumnya"
  },
  {
    "character": "仮",
    "romaji": "KA, KE / kari",
    "meaning": "sementara, dugaan",
    "bushuu": "亻",
    "onyomi": "カ、ケ",
    "kunyomi": "かり",
    "baseMeaning": "sementara, tidak tetap, dugaan"
  },
  {
    "character": "典",
    "romaji": "TEN",
    "meaning": "kitab, sumber tertulis, kaidah",
    "bushuu": "八",
    "onyomi": "テン",
    "kunyomi": "-",
    "baseMeaning": "kitab, sumber rujukan tertulis, aturan baku"
  },
  {
    "character": "依",
    "romaji": "I, E",
    "meaning": "bergantung, bersandar",
    "bushuu": "亻",
    "onyomi": "イ、エ",
    "kunyomi": "-",
    "baseMeaning": "bergantung, bersandar, berpedoman pada"
  },
  {
    "character": "準",
    "romaji": "JUN",
    "meaning": "mengikuti patokan, standar",
    "bushuu": "氵",
    "onyomi": "ジュン",
    "kunyomi": "-",
    "baseMeaning": "mengikuti patokan, menyesuaikan, standar"
  }
];

// -------------------------------------------------------------
// MODUL 11 DATA (理 ・ 解 ・ 証 ・ 説 ・ 拠)
// -------------------------------------------------------------
const MODUL_11_DATA: KanjiData[] = [
  {
    "id": 3272,
    "character": "理",
    "romaji": "RI",
    "meaning": "Prinsip atau keteraturan",
    "baseMeaning": "Menunjukkan dasar pemikiran, jalan pikiran, atau kegiatan mengatur sesuatu agar teratur",
    "bushuu": "王",
    "onyomi": "リ",
    "kunyomi": "-",
    "examples": [
      {
        "japanese": "来週の旅行の前に、カメラを修理しておきます。",
        "romaji": "Raishū no ryokō no mae ni, kamera o shūri shite okimasu.",
        "translation": "Sebelum perjalanan minggu depan, saya akan memperbaiki kamera terlebih dahulu."
      },
      {
        "japanese": "母が教えたとおりに、台所で魚を調理します。",
        "romaji": "Haha ga oshieta tōri ni, daidokoro de sakana o chōri shimasu.",
        "translation": "Sesuai yang diajarkan ibu, saya memasak ikan di dapur."
      },
      {
        "japanese": "説明を聞いても理解できなければ、先生に質問してください。",
        "romaji": "Setsumei o kiite mo rikai dekinakereba, sensei ni shitsumon shite kudasai.",
        "translation": "Jika setelah mendengar penjelasan masih belum bisa memahami, silakan bertanya kepada guru."
      },
      {
        "japanese": "毎朝、仕事を始める前に、机の上を整理するようにしています。",
        "romaji": "Maiasa, shigoto o hajimeru mae ni, tsukue no ue o seiri suru yō ni shite imasu.",
        "translation": "Setiap pagi, sebelum memulai pekerjaan, saya membiasakan diri merapikan atas meja."
      },
      {
        "japanese": "あしたの授業で、休んだ理由を先生に話すつもりです。",
        "romaji": "Ashita no jugyō de, yasunda riyū o sensei ni hanasu tsumori desu.",
        "translation": "Pada pelajaran besok, saya bermaksud menyampaikan alasan ketidakhadiran kepada guru."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 理 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 理論、理解、dan 理想?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antara jukugo yang mengandung kanji 理?"
    ],
    "crossLinks": [
      [
        "理論",
        "susunan gagasan & kaidah penalaran",
        "論理"
      ],
      [
        "理由",
        "alasan umum & kewajaran akal sehat",
        "道理"
      ],
      [
        "合理",
        "sesuai nalar vs tidak masuk akal",
        "無理"
      ],
      [
        "理解",
        "memahami langsung & menyimpulkan dari petunjuk",
        "推理"
      ],
      [
        "整理",
        "menata rapi & mengawasi pengelolaan",
        "管理"
      ],
      [
        "処理",
        "menangani proses & memperbaiki kerusakan",
        "修理"
      ],
      [
        "料理",
        "pengolahan hidangan & penyiapan bahan",
        "調理"
      ]
    ],
    "categories": [
      {
        "name": "1. Prinsip",
        "jukugos": [
          {
            "word": "理由",
            "reading": "りゆう",
            "meaning": "alasan",
            "unsur": [
              {
                "jokugo": "理",
                "arti": "alasan, prinsip"
              },
              {
                "jokugo": "由",
                "arti": "sebab, asal mula"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 理 dan 由 menjadi 理由, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “alasan atau sebab yang mendasari terjadinya sesuatu atau dilakukannya suatu tindakan.”"
          },
          {
            "word": "理論",
            "reading": "りろん",
            "meaning": "teori",
            "unsur": [
              {
                "jokugo": "理",
                "arti": "prinsip, penalaran"
              },
              {
                "jokugo": "論",
                "arti": "uraian, pembahasan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 理 dan 論 menjadi 理論, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “susunan gagasan dan prinsip yang menjelaskan suatu hal secara teratur dan masuk akal.”"
          },
          {
            "word": "論理",
            "reading": "ろんり",
            "meaning": "logika",
            "unsur": [
              {
                "jokugo": "論",
                "arti": "penalaran, pembahasan"
              },
              {
                "jokugo": "理",
                "arti": "prinsip, keteraturan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 論 dan 理 menjadi 論理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “aturan atau susunan penalaran yang menghubungkan gagasan sehingga menghasilkan kesimpulan yang masuk akal.”"
          },
          {
            "word": "原理",
            "reading": "げんり",
            "meaning": "prinsip",
            "unsur": [
              {
                "jokugo": "原",
                "arti": "asal, dasar"
              },
              {
                "jokugo": "理",
                "arti": "prinsip, kaidah"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 原 dan 理 menjadi 原理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “prinsip dasar yang menjadi landasan untuk memahami atau menjelaskan suatu gejala maupun cara kerja sesuatu.”"
          },
          {
            "word": "道理",
            "reading": "どうり",
            "meaning": "alasan",
            "unsur": [
              {
                "jokugo": "道",
                "arti": "jalan, cara yang benar"
              },
              {
                "jokugo": "理",
                "arti": "alasan, prinsip"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 道 dan 理 menjadi 道理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “alasan atau prinsip yang sesuai dengan akal sehat dan kewajaran.”"
          },
          {
            "word": "合理",
            "reading": "ごうり",
            "meaning": "rasionalitas",
            "unsur": [
              {
                "jokugo": "合",
                "arti": "sesuai, cocok"
              },
              {
                "jokugo": "理",
                "arti": "alasan, prinsip"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 合 dan 理 menjadi 合理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kesesuaian dengan akal sehat atau prinsip yang dapat diterima melalui penalaran.”"
          },
          {
            "word": "無理",
            "reading": "むり",
            "meaning": "Mustahil",
            "unsur": [
              {
                "jokugo": "無",
                "arti": "tidak ada, tanpa"
              },
              {
                "jokugo": "理",
                "arti": "alasan, kewajaran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 無 dan 理 menjadi 無理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan yang tidak sesuai dengan kewajaran atau kemampuan sehingga sulit atau tidak mungkin dilakukan.”"
          }
        ]
      },
      {
        "name": "2. Pemikiran",
        "jukugos": [
          {
            "word": "理解",
            "reading": "りかい",
            "meaning": "memahami",
            "unsur": [
              {
                "jokugo": "理",
                "arti": "prinsip, jalan pikiran"
              },
              {
                "jokugo": "解",
                "arti": "memahami, menguraikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 理 dan 解 menjadi 理解, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pemahaman terhadap isi, maksud, atau hubungan dalam suatu hal melalui penalaran.”"
          },
          {
            "word": "推理",
            "reading": "すいり",
            "meaning": "Pemikiran",
            "unsur": [
              {
                "jokugo": "推",
                "arti": "menduga, menyimpulkan"
              },
              {
                "jokugo": "理",
                "arti": "penalaran, prinsip"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 推 dan 理 menjadi 推理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan menarik kesimpulan mengenai sesuatu yang belum diketahui berdasarkan petunjuk atau fakta yang tersedia.”"
          },
          {
            "word": "理想",
            "reading": "りそう",
            "meaning": "ideal",
            "unsur": [
              {
                "jokugo": "理",
                "arti": "prinsip, akal"
              },
              {
                "jokugo": "想",
                "arti": "gagasan, bayangan dalam pikiran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 理 dan 想 menjadi 理想, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “gambaran tentang keadaan terbaik atau paling sempurna yang diharapkan terwujud.”"
          }
        ]
      },
      {
        "name": "3. Pengaturan",
        "jukugos": [
          {
            "word": "整理",
            "reading": "せいり",
            "meaning": "mengatur",
            "unsur": [
              {
                "jokugo": "整",
                "arti": "merapikan, menata"
              },
              {
                "jokugo": "理",
                "arti": "mengatur, menertibkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 整 dan 理 menjadi 整理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan memilah dan menata benda atau informasi agar teratur dan mudah digunakan.”"
          },
          {
            "word": "管理",
            "reading": "かんり",
            "meaning": "pengelolaan",
            "unsur": [
              {
                "jokugo": "管",
                "arti": "mengurus, mengawasi"
              },
              {
                "jokugo": "理",
                "arti": "mengatur, menata"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 管 dan 理 menjadi 管理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan mengatur dan mengawasi sesuatu agar tetap berjalan atau berada dalam keadaan yang semestinya.”"
          },
          {
            "word": "処理",
            "reading": "しょり",
            "meaning": "proses",
            "unsur": [
              {
                "jokugo": "処",
                "arti": "menangani, mengurus"
              },
              {
                "jokugo": "理",
                "arti": "mengatur, menyelesaikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 処 dan 理 menjadi 処理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “proses menangani pekerjaan, persoalan, bahan, atau informasi menurut cara tertentu.”"
          },
          {
            "word": "修理",
            "reading": "しゅうり",
            "meaning": "memperbaiki",
            "unsur": [
              {
                "jokugo": "修",
                "arti": "memperbaiki, membenahi"
              },
              {
                "jokugo": "理",
                "arti": "menata, membuat teratur"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 修 dan 理 menjadi 修理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan memperbaiki bagian yang rusak agar benda dapat digunakan kembali.”"
          }
        ]
      },
      {
        "name": "4. Memasak",
        "jukugos": [
          {
            "word": "料理",
            "reading": "りょうり",
            "meaning": "memasak",
            "unsur": [
              {
                "jokugo": "料",
                "arti": "bahan, bahan makanan"
              },
              {
                "jokugo": "理",
                "arti": "mengolah, menata"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 料 dan 理 menjadi 料理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan mengolah bahan makanan menjadi hidangan, serta hidangan yang dihasilkan dari kegiatan tersebut.”"
          },
          {
            "word": "調理",
            "reading": "ちょうり",
            "meaning": "memasak",
            "unsur": [
              {
                "jokugo": "調",
                "arti": "menyesuaikan, menyiapkan"
              },
              {
                "jokugo": "理",
                "arti": "mengolah, mengatur"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 調 dan 理 menjadi 調理, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan menyiapkan dan mengolah bahan makanan agar menjadi hidangan yang dapat dimakan.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"調べて\", \"この理論を\", \"あしたの授業までに\", \"おきます\"]",
        "correctOrder": "[\"あしたの授業までに\", \"この理論を\", \"調べて\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: あしたの授業までにこの理論を調べておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"図書館の本を\", \"管理する\", \"予定です\", \"来月から\"]",
        "correctOrder": "[\"来月から\", \"図書館の本を\", \"管理する\", \"予定です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来月から図書館の本を管理する予定です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"留学の理由を\", \"話します\", \"先生に\", \"父と相談した後で\"]",
        "correctOrder": "[\"父と相談した後で\", \"留学の理由を\", \"先生に\", \"話します\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 父と相談した後で留学の理由を先生に話します。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"続けられます\", \"無理をしないで\", \"少し休めば\", \"仕事を\"]",
        "correctOrder": "[\"無理をしないで\", \"少し休めば\", \"仕事を\", \"続けられます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 無理をしないで少し休めば仕事を続けられます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"近づけるように\", \"早く寝ています\", \"理想の生活に\", \"毎日\"]",
        "correctOrder": "[\"毎日\", \"理想の生活に\", \"近づけるように\", \"早く寝ています\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 毎日理想の生活に近づけるように早く寝ています。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"整理\", \"推理\", \"料理\", \"管理\", \"理由\", \"理論\", \"調理\", \"原理\", \"無理\", \"理解\", \"理想\"]",
        "groups": "[{\"name\": \"1. Prinsip\", \"category\": \"1. Prinsip\", \"correctWords\": [\"理由\", \"理論\", \"原理\", \"無理\"], \"items\": [\"理由\", \"理論\", \"原理\", \"無理\"], \"1. Prinsip\": [\"理由\", \"理論\", \"原理\", \"無理\"]}, {\"name\": \"2. Pemikiran\", \"category\": \"2. Pemikiran\", \"correctWords\": [\"理解\", \"推理\", \"理想\"], \"items\": [\"理解\", \"推理\", \"理想\"], \"2. Pemikiran\": [\"理解\", \"推理\", \"理想\"]}, {\"name\": \"3. Pengaturan\", \"category\": \"3. Pengaturan\", \"correctWords\": [\"整理\", \"管理\"], \"items\": [\"整理\", \"管理\"], \"3. Pengaturan\": [\"整理\", \"管理\"]}, {\"name\": \"4. Memasak\", \"category\": \"4. Memasak\", \"correctWords\": [\"料理\", \"調理\"], \"items\": [\"料理\", \"調理\"], \"4. Memasak\": [\"料理\", \"調理\"]}]",
        "explanation": "Kunci Jawaban:\n1. Prinsip: 理由・理論・原理・無理\n2. Pemikiran: 理解・推理・理想\n3. Pengaturan: 整理・管理\n4. Memasak: 料理・調理"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “alasan yang mendasari suatu kejadian atau tindakan”?",
        "options": "[\"原理\", \"理由\", \"管理\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 理由"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “prinsip dasar yang menjelaskan suatu gejala atau cara kerja”?",
        "options": "[\"推理\", \"原理\", \"料理\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 原理"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “memilah dan menata benda atau informasi agar teratur”?",
        "options": "[\"整理\", \"調理\", \"理論\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 整理"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “mengatur dan mengawasi sesuatu agar tetap dalam keadaan yang semestinya”?",
        "options": "[\"管理\", \"道理\", \"修理\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 管理"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “mengolah bahan makanan atau hidangan yang dihasilkan”?",
        "options": "[\"無理\", \"料理\", \"論理\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 料理"
      },
      {
        "type": "fill",
        "question": "古い時計を（　　　）してから、祖父に返すつもりです。",
        "options": "[\"理想\", \"修理\", \"合理\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 修理"
      },
      {
        "type": "fill",
        "question": "パソコンで写真を（　　　）した後で、友だちに送ります。",
        "options": "[\"原理\", \"処理\", \"料理\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 処理"
      },
      {
        "type": "fill",
        "question": "友だちの気持ちを（　　　）できるように、よく話を聞いています。",
        "options": "[\"整理\", \"管理\", \"理解\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 理解"
      },
      {
        "type": "fill",
        "question": "分からないことを説明する新しい（　　　）を、発表の前に調べておきます。",
        "options": "[\"理論\", \"理由\", \"修理\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 理論"
      },
      {
        "type": "fill",
        "question": "残った手がかりから答えを（　　　）すれば、犯人が分かるかもしれません。",
        "options": "[\"調理\", \"管理\", \"推理\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 推理"
      }
    ]
  },
  {
    "id": 3273,
    "character": "解",
    "romaji": "KAI, GE / to(ku), to(kasu), to(keru)",
    "meaning": "Mengurai atau memahami",
    "baseMeaning": "Menunjukkan kegiatan memisahkan atau melepaskan sesuatu, serta menjelaskan atau memahami suatu persoalan",
    "bushuu": "角",
    "onyomi": "カイ・ゲ",
    "kunyomi": "と・く、と・かす、と・ける",
    "examples": [
      {
        "japanese": "来週の会議で、新しい計画を図解する予定です。",
        "romaji": "Raishū no kaigi de, atarashii keikaku o zukai suru yotei desu.",
        "translation": "Pada rapat minggu depan, saya berencana menjelaskan rencana baru dengan ilustrasi bagan."
      },
      {
        "japanese": "先生の説明を聞いた後で、問題の正解を確かめます。",
        "romaji": "Sensei no setsumei o kiita ato de, mondai no seikai o tashikamemasu.",
        "translation": "Setelah mendengar penjelasan guru, saya memeriksa jawaban yang benar dari soal."
      },
      {
        "japanese": "みんなで話し合えば、この問題を解決できるでしょう。",
        "romaji": "Minna de hanashiaeba, kono mondai o kaiketsu dekiru deshō.",
        "translation": "Jika kita berdiskusi bersama, masalah ini pasti dapat diselesaikan."
      },
      {
        "japanese": "食事を作る前に、冷凍庫の肉を解凍しておきます。",
        "romaji": "Shokuji o tsukuru mae ni, reitōko no niku o kaitō shite okimasu.",
        "translation": "Sebelum memasak makanan, saya akan mencairkan daging dari freezer terlebih dahulu."
      },
      {
        "japanese": "相手を誤解しないように、最後まで話を聞いています。",
        "romaji": "Aite o gokai shinai yō ni, saigo made hanashi o kiite imasu.",
        "translation": "Agar tidak salah paham terhadap lawan bicara, saya mendengarkan pembicaraannya sampai akhir."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 解 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 理解、読解、dan 正解?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antara jukugo yang mengandung kanji 解?"
    ],
    "crossLinks": [
      [
        "理解",
        "memahami mendalam & menyatakan telah paham",
        "了解"
      ],
      [
        "理解",
        "pemahaman tepat vs pemahaman keliru",
        "誤解"
      ],
      [
        "読解",
        "memahami bacaan & tingkat kesulitan memahami",
        "難解"
      ],
      [
        "解説",
        "uraian teks & penjelasan bergambar",
        "図解"
      ],
      [
        "解答",
        "menjawab soal & jawaban yang tepat",
        "正解"
      ],
      [
        "解決",
        "penuntasan masalah & perdamaian perselisihan",
        "和解"
      ],
      [
        "解決",
        "menuntaskan persoalan & menghilangkan keadaan",
        "解消"
      ],
      [
        "分解",
        "mengurai bagian & membubarkan kelompok",
        "解散"
      ],
      [
        "解放",
        "membebaskan ikatan & mencabut pembatasan",
        "解除"
      ]
    ],
    "categories": [
      {
        "name": "1. Pemahaman",
        "jukugos": [
          {
            "word": "理解",
            "reading": "りかい",
            "meaning": "memahami",
            "unsur": [
              {
                "jokugo": "理",
                "arti": "prinsip, jalan pikiran"
              },
              {
                "jokugo": "解",
                "arti": "memahami, menguraikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 理 dan 解 menjadi 理解, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pemahaman terhadap isi, maksud, atau hubungan dalam suatu hal melalui penalaran.”"
          },
          {
            "word": "了解",
            "reading": "りょうかい",
            "meaning": "paham",
            "unsur": [
              {
                "jokugo": "了",
                "arti": "selesai, tuntas"
              },
              {
                "jokugo": "解",
                "arti": "memahami"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 了 dan 解 menjadi 了解, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan memahami isi atau maksud suatu penjelasan; dalam percakapan, kata ini juga dapat menyatakan bahwa informasi atau permintaan telah dipahami.”"
          },
          {
            "word": "誤解",
            "reading": "ごかい",
            "meaning": "salah paham",
            "unsur": [
              {
                "jokugo": "誤",
                "arti": "salah, keliru"
              },
              {
                "jokugo": "解",
                "arti": "memahami"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 誤 dan 解 menjadi 誤解, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pemahaman yang keliru terhadap maksud, perkataan, atau keadaan tertentu.”"
          },
          {
            "word": "読解",
            "reading": "どっかい",
            "meaning": "pemahaman bacaan",
            "unsur": [
              {
                "jokugo": "読",
                "arti": "membaca"
              },
              {
                "jokugo": "解",
                "arti": "memahami, menguraikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 読 dan 解 menjadi 読解, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan memahami isi dan maksud suatu teks melalui pembacaan.”"
          },
          {
            "word": "難解",
            "reading": "なんかい",
            "meaning": "sulit dimengerti",
            "unsur": [
              {
                "jokugo": "難",
                "arti": "sulit"
              },
              {
                "jokugo": "解",
                "arti": "memahami"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 難 dan 解 menjadi 難解, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan suatu isi atau persoalan yang sulit dipahami.”"
          },
          {
            "word": "見解",
            "reading": "けんかい",
            "meaning": "pendapat",
            "unsur": [
              {
                "jokugo": "見",
                "arti": "melihat, memandang"
              },
              {
                "jokugo": "解",
                "arti": "memahami, menafsirkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 見 dan 解 menjadi 見解, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pendapat atau cara memahami suatu persoalan berdasarkan sudut pandang tertentu.”"
          }
        ]
      },
      {
        "name": "2. Penjelasan dan Jawaban",
        "jukugos": [
          {
            "word": "解説",
            "reading": "かいせつ",
            "meaning": "penjelasan",
            "unsur": [
              {
                "jokugo": "解",
                "arti": "menguraikan, menjelaskan"
              },
              {
                "jokugo": "説",
                "arti": "menjelaskan, menerangkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 解 dan 説 menjadi 解説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penjelasan yang menguraikan isi, pokok persoalan, atau cara kerja sesuatu agar lebih mudah dipahami.”"
          },
          {
            "word": "図解",
            "reading": "ずかい",
            "meaning": "Ilustrasi",
            "unsur": [
              {
                "jokugo": "図",
                "arti": "gambar, bagan"
              },
              {
                "jokugo": "解",
                "arti": "menjelaskan, menguraikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 図 dan 解 menjadi 図解, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penjelasan tentang suatu hal dengan bantuan gambar atau bagan.”"
          },
          {
            "word": "解答",
            "reading": "かいとう",
            "meaning": "menjawab",
            "unsur": [
              {
                "jokugo": "解",
                "arti": "memecahkan, menyelesaikan"
              },
              {
                "jokugo": "答",
                "arti": "menjawab, jawaban"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 解 dan 答 menjadi 解答, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan menjawab pertanyaan atau menyelesaikan soal, serta jawaban yang dihasilkan.”"
          },
          {
            "word": "正解",
            "reading": "せいかい",
            "meaning": "jawaban yang benar",
            "unsur": [
              {
                "jokugo": "正",
                "arti": "benar, tepat"
              },
              {
                "jokugo": "解",
                "arti": "jawaban, penyelesaian"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 正 dan 解 menjadi 正解, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “jawaban atau penyelesaian yang benar terhadap suatu pertanyaan atau soal.”"
          }
        ]
      },
      {
        "name": "3. Penyelesaian",
        "jukugos": [
          {
            "word": "解決",
            "reading": "かいけつ",
            "meaning": "larutan",
            "unsur": [
              {
                "jokugo": "解",
                "arti": "menguraikan, memecahkan"
              },
              {
                "jokugo": "決",
                "arti": "menentukan, menuntaskan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 解 dan 決 menjadi 解決, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penyelesaian suatu masalah atau persoalan hingga ditemukan jalan keluar atau kejelasan.”"
          },
          {
            "word": "和解",
            "reading": "わかい",
            "meaning": "hunian",
            "unsur": [
              {
                "jokugo": "和",
                "arti": "damai, rukun"
              },
              {
                "jokugo": "解",
                "arti": "menguraikan, menyelesaikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 和 dan 解 menjadi 和解, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penyelesaian perselisihan dengan mencapai perdamaian atau kesepakatan antaraa pihak-pihak yang berselisih.”"
          },
          {
            "word": "解消",
            "reading": "かいしょう",
            "meaning": "terselesaikan",
            "unsur": [
              {
                "jokugo": "解",
                "arti": "menguraikan, melepaskan"
              },
              {
                "jokugo": "消",
                "arti": "menghilangkan, menghapus"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 解 dan 消 menjadi 解消, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan menghilangkan masalah atau keadaan tertentu, atau mengakhiri hubungan maupun kesepakatan yang telah ada.”"
          }
        ]
      },
      {
        "name": "4. Mengurai dan Melepas",
        "jukugos": [
          {
            "word": "分解",
            "reading": "ぶんかい",
            "meaning": "penguraian",
            "unsur": [
              {
                "jokugo": "分",
                "arti": "membagi, memisahkan"
              },
              {
                "jokugo": "解",
                "arti": "menguraikan, melepaskan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 分 dan 解 menjadi 分解, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penguraian suatu kesatuan menjadi bagian-bagian atau unsur-unsur penyusunnya.”"
          },
          {
            "word": "解放",
            "reading": "かいほう",
            "meaning": "melepaskan",
            "unsur": [
              {
                "jokugo": "解",
                "arti": "melepaskan, membebaskan"
              },
              {
                "jokugo": "放",
                "arti": "membiarkan lepas, membebaskan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 解 dan 放 menjadi 解放, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan membebaskan seseorang atau sesuatu dari ikatan, tekanan, atau pembatasan.”"
          },
          {
            "word": "解散",
            "reading": "かいさん",
            "meaning": "pembubaran",
            "unsur": [
              {
                "jokugo": "解",
                "arti": "melepaskan, membubarkan"
              },
              {
                "jokugo": "散",
                "arti": "berpencar, berpisah"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 解 dan 散 menjadi 解散, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pembubaran suatu kelompok atau pertemuan sehingga para anggotanya tidak lagi berkumpul sebagai satu kesatuan.”"
          },
          {
            "word": "解除",
            "reading": "かいじょ",
            "meaning": "Pembatalan",
            "unsur": [
              {
                "jokugo": "解",
                "arti": "melepaskan, membatalkan"
              },
              {
                "jokugo": "除",
                "arti": "menghilangkan, menyingkirkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 解 dan 除 menjadi 解除, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan mencabut atau menghapus pembatasan, larangan, kewajiban, maupun ikatan tertentu.”"
          },
          {
            "word": "解凍",
            "reading": "かいとう",
            "meaning": "pencairan",
            "unsur": [
              {
                "jokugo": "解",
                "arti": "melepaskan, menguraikan"
              },
              {
                "jokugo": "凍",
                "arti": "membeku"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 解 dan 凍 menjadi 解凍, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “proses mencairkan sesuatu yang beku sehingga tidak lagi berada dalam keadaan membeku.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"おきます\", \"この機械を\", \"出発の前に\", \"分解して\"]",
        "correctOrder": "[\"出発の前に\", \"この機械を\", \"分解して\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 出発の前にこの機械を分解しておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"予定です\", \"読解する\", \"この文章を\", \"来週の授業で\"]",
        "correctOrder": "[\"来週の授業で\", \"この文章を\", \"読解する\", \"予定です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来週の授業でこの文章を読解する予定です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"やっと\", \"解けました\", \"友だちと話した後で\", \"誤解が\"]",
        "correctOrder": "[\"友だちと話した後で\", \"誤解が\", \"やっと\", \"解けました\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 友だちと話した後で誤解がやっと解けました。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"見てください\", \"難解なら\", \"説明が\", \"図を\"]",
        "correctOrder": "[\"説明が\", \"難解なら\", \"図を\", \"見てください\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 説明が難解なら図を見てください。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"正解を\", \"しています\", \"確認するように\", \"毎晩\"]",
        "correctOrder": "[\"毎晩\", \"正解を\", \"確認するように\", \"しています\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 毎晩正解を確認するようにしています。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"誤解\", \"解説\", \"読解\", \"理解\", \"分解\", \"解凍\", \"解決\", \"和解\", \"解除\", \"図解\", \"正解\"]",
        "groups": "[{\"name\": \"1. Pemahaman\", \"category\": \"1. Pemahaman\", \"correctWords\": [\"理解\", \"誤解\", \"読解\"], \"items\": [\"理解\", \"誤解\", \"読解\"], \"1. Pemahaman\": [\"理解\", \"誤解\", \"読解\"]}, {\"name\": \"2. Penjelasan dan Jawaban\", \"category\": \"2. Penjelasan dan Jawaban\", \"correctWords\": [\"解説\", \"図解\", \"正解\"], \"items\": [\"解説\", \"図解\", \"正解\"], \"2. Penjelasan dan Jawaban\": [\"解説\", \"図解\", \"正解\"]}, {\"name\": \"3. Penyelesaian\", \"category\": \"3. Penyelesaian\", \"correctWords\": [\"解決\", \"和解\"], \"items\": [\"解決\", \"和解\"], \"3. Penyelesaian\": [\"解決\", \"和解\"]}, {\"name\": \"4. Mengurai dan Melepas\", \"category\": \"4. Mengurai dan Melepas\", \"correctWords\": [\"分解\", \"解除\", \"解凍\"], \"items\": [\"分解\", \"解除\", \"解凍\"], \"4. Mengurai dan Melepas\": [\"分解\", \"解除\", \"解凍\"]}]",
        "explanation": "Kunci Jawaban:\n1. Pemahaman: 理解・誤解・読解\n2. Penjelasan dan Jawaban: 解説・図解・正解\n3. Penyelesaian: 解決・和解\n4. Mengurai dan Melepas: 分解・解除・解凍"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “memahami isi suatu teks melalui kegiatan membaca”?",
        "options": "[\"解散\", \"図解\", \"読解\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 読解"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “menjelaskan sesuatu dengan bantuan gambar atau bagan”?",
        "options": "[\"図解\", \"和解\", \"解凍\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 図解"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “menjawab pertanyaan atau menyelesaikan soal”?",
        "options": "[\"見解\", \"解放\", \"解答\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 解答"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “menyelesaikan perselisihan dengan mencapai perdamaian”?",
        "options": "[\"和解\", \"誤解\", \"分解\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 和解"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “mencairkan bahan atau makanan yang beku”?",
        "options": "[\"解凍\", \"難解\", \"解除\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 解凍"
      },
      {
        "type": "fill",
        "question": "友だちの（　　　）を聞いた後で、自分の意見を話します。",
        "options": "[\"見解\", \"正解\", \"分解\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 見解"
      },
      {
        "type": "fill",
        "question": "初めて読む人にも分かるように、この本に短い（　　　）を付ける予定です。",
        "options": "[\"解除\", \"解説\", \"解消\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 解説"
      },
      {
        "type": "fill",
        "question": "最後の問題の（　　　）を忘れないように、ノートに書いておきます。",
        "options": "[\"正解\", \"解放\", \"和解\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 正解"
      },
      {
        "type": "fill",
        "question": "使う人が増えれば、この部屋の利用時間の制限を（　　　）するかもしれません。",
        "options": "[\"読解\", \"解除\", \"解答\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 解除"
      },
      {
        "type": "fill",
        "question": "会員が集まらなければ、来月この会を（　　　）する予定です。",
        "options": "[\"了解\", \"解凍\", \"解散\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 解散"
      }
    ]
  },
  {
    "id": 3274,
    "character": "証",
    "romaji": "SHOU",
    "meaning": "Bukti atau pembuktian",
    "baseMeaning": "Menunjukkan sesuatu yang menjadi bukti atau tindakan menunjukkan kebenaran sesuatu",
    "bushuu": "言",
    "onyomi": "ショウ",
    "kunyomi": "-",
    "examples": [
      {
        "japanese": "学校へ出す前に、証書のコピーを準備しておきます。",
        "romaji": "Gakkō e dasu mae ni, shōsho no kopī o junbi shite okimasu.",
        "translation": "Sebelum menyerahkannya ke sekolah, saya akan menyiapkan salinan sertifikat terlebih dahulu."
      },
      {
        "japanese": "証人が話したとおりに、ノートに書きます。",
        "romaji": "Shōnin ga hanashita tōri ni, nōto ni kakimasu.",
        "translation": "Saya menulis di buku catatan sesuai dengan apa yang disampaikan saksi."
      },
      {
        "japanese": "あしたの会議で、この方法の効果を実証するつもりです。",
        "romaji": "Ashita no kaigi de, kono hōhō no kōka o jisshō suru tsumori desu.",
        "translation": "Pada rapat besok, saya bermaksud membuktikan secara nyata efektivitas metode ini."
      },
      {
        "japanese": "十分な証拠がなければ、結論を出さないほうがいいです。",
        "romaji": "Jūbun na shōko ga nakereba, ketsuron o dasanai hō ga ii desu.",
        "translation": "Jika tidak ada bukti yang cukup, sebaiknya jangan mengambil kesimpulan."
      },
      {
        "japanese": "毎回、パスワードで認証してから、資料を読むようにしています。",
        "romaji": "Maikai, pasuwādo de ninshō shite kara, shiryō o yomu yō ni shite imasu.",
        "translation": "Setiap kali, saya membiasakan diri melakukan autentikasi dengan kata sandi terlebih dahulu sebelum membaca materi."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 証 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 証人、証言、dan 証書?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antara jukugo yang mengandung kanji 証?"
    ],
    "crossLinks": [
      [
        "証明",
        "pembuktian umum & pembuktian fakta nyata",
        "実証"
      ],
      [
        "立証",
        "menegakkan bukti & memeriksa kebenaran data",
        "検証"
      ],
      [
        "論証",
        "pembuktian logis vs bukti penyanggah",
        "反証"
      ],
      [
        "証拠",
        "bukti umum & bukti meyakinkan",
        "確証"
      ],
      [
        "証拠",
        "bukti dasar & bukti fisik nyata",
        "物証"
      ],
      [
        "証人",
        "orang yang bersaksi & keterangan kesaksian",
        "証言"
      ],
      [
        "証書",
        "dokumen bukti & pengesahan keaslian",
        "認証"
      ]
    ],
    "categories": [
      {
        "name": "1. Pembuktian",
        "jukugos": [
          {
            "word": "証明",
            "reading": "しょうめい",
            "meaning": "bukti",
            "unsur": [
              {
                "jokugo": "証",
                "arti": "bukti, membuktikan"
              },
              {
                "jokugo": "明",
                "arti": "jelas, memperjelas"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 証 dan 明 menjadi 証明, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan menunjukkan dengan bukti atau alasan bahwa suatu pernyataan atau keadaan benar.”"
          },
          {
            "word": "実証",
            "reading": "じっしょう",
            "meaning": "demonstrasi",
            "unsur": [
              {
                "jokugo": "実",
                "arti": "kenyataan, fakta"
              },
              {
                "jokugo": "証",
                "arti": "membuktikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 実 dan 証 menjadi 実証, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pembuktian suatu hal melalui fakta, pengalaman, pengamatan, atau percobaan nyata.”"
          },
          {
            "word": "立証",
            "reading": "りっしょう",
            "meaning": "bukti",
            "unsur": [
              {
                "jokugo": "立",
                "arti": "menegakkan, membangun"
              },
              {
                "jokugo": "証",
                "arti": "bukti, membuktikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 立 dan 証 menjadi 立証, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan menetapkan kebenaran suatu pernyataan dengan mengajukan bukti yang mendukungnya.”"
          },
          {
            "word": "検証",
            "reading": "けんしょう",
            "meaning": "verifikasi",
            "unsur": [
              {
                "jokugo": "検",
                "arti": "memeriksa, menyelidiki"
              },
              {
                "jokugo": "証",
                "arti": "bukti, membuktikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 検 dan 証 menjadi 検証, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pemeriksaan terhadap fakta, data, atau suatu pernyataan untuk memastikan kebenarannya.”"
          },
          {
            "word": "論証",
            "reading": "ろんしょう",
            "meaning": "argumen",
            "unsur": [
              {
                "jokugo": "論",
                "arti": "penalaran, pembahasan"
              },
              {
                "jokugo": "証",
                "arti": "membuktikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 論 dan 証 menjadi 論証, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pembuktian suatu pendapat melalui alasan dan langkah penalaran yang tersusun secara logis.”"
          },
          {
            "word": "反証",
            "reading": "はんしょう",
            "meaning": "pembantahan",
            "unsur": [
              {
                "jokugo": "反",
                "arti": "menentang, berlawanan"
              },
              {
                "jokugo": "証",
                "arti": "bukti, membuktikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 反 dan 証 menjadi 反証, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “bukti atau penalaran yang menunjukkan kelemahan atau ketidakbenaran suatu pernyataan.”"
          }
        ]
      },
      {
        "name": "2. Bukti",
        "jukugos": [
          {
            "word": "証拠",
            "reading": "しょうこ",
            "meaning": "bukti",
            "unsur": [
              {
                "jokugo": "証",
                "arti": "bukti, menunjukkan kebenaran"
              },
              {
                "jokugo": "拠",
                "arti": "dasar, pegangan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 証 dan 拠 menjadi 証拠, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sesuatu yang menjadi dasar untuk menunjukkan kebenaran suatu pernyataan atau kejadian.”"
          },
          {
            "word": "確証",
            "reading": "かくしょう",
            "meaning": "konfirmasi",
            "unsur": [
              {
                "jokugo": "確",
                "arti": "pasti, meyakinkan"
              },
              {
                "jokugo": "証",
                "arti": "bukti"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 確 dan 証 menjadi 確証, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “bukti yang kuat atau meyakinkan untuk mendukung kebenaran suatu hal.”"
          },
          {
            "word": "物証",
            "reading": "ぶっしょう",
            "meaning": "bukti",
            "unsur": [
              {
                "jokugo": "物",
                "arti": "benda, sesuatu yang berwujud"
              },
              {
                "jokugo": "証",
                "arti": "bukti"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 物 dan 証 menjadi 物証, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “benda atau jejak fisik yang digunakan sebagai bukti suatu kejadian.”"
          }
        ]
      },
      {
        "name": "3. Kesaksian",
        "jukugos": [
          {
            "word": "証人",
            "reading": "しょうにん",
            "meaning": "saksi",
            "unsur": [
              {
                "jokugo": "証",
                "arti": "memberikan bukti, bersaksi"
              },
              {
                "jokugo": "人",
                "arti": "orang"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 証 dan 人 menjadi 証人, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “orang yang memberikan keterangan mengenai sesuatu yang diketahui atau dialaminya sebagai kesaksian.”"
          },
          {
            "word": "証言",
            "reading": "しょうげん",
            "meaning": "kesaksian",
            "unsur": [
              {
                "jokugo": "証",
                "arti": "bersaksi, memberikan bukti"
              },
              {
                "jokugo": "言",
                "arti": "perkataan, keterangan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 証 dan 言 menjadi 証言, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keterangan yang disampaikan seseorang mengenai hal yang diketahuinya sebagai kesaksian.”"
          }
        ]
      },
      {
        "name": "4. Pengesahan",
        "jukugos": [
          {
            "word": "証書",
            "reading": "しょうしょ",
            "meaning": "sertifikat",
            "unsur": [
              {
                "jokugo": "証",
                "arti": "bukti, pengesahan"
              },
              {
                "jokugo": "書",
                "arti": "tulisan, dokumen"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 証 dan 書 menjadi 証書, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “dokumen tertulis yang membuktikan suatu hak, hubungan, atau kenyataan tertentu.”"
          },
          {
            "word": "認証",
            "reading": "にんしょう",
            "meaning": "sertifikasi",
            "unsur": [
              {
                "jokugo": "認",
                "arti": "mengakui, memastikan"
              },
              {
                "jokugo": "証",
                "arti": "bukti, pengesahan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 認 dan 証 menjadi 認証, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan memeriksa dan mengakui keaslian atau kebenaran suatu identitas, dokumen, atau hal tertentu.”"
          },
          {
            "word": "保証",
            "reading": "ほしょう",
            "meaning": "menjamin",
            "unsur": [
              {
                "jokugo": "保",
                "arti": "menjaga, menjamin"
              },
              {
                "jokugo": "証",
                "arti": "bukti, penegasan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 保 dan 証 menjadi 保証, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pernyataan atau tindakan menjamin mutu, kepastian, atau pemenuhan suatu kewajiban.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"調べて\", \"新しい証拠を\", \"おきます\", \"会議の前に\"]",
        "correctOrder": "[\"会議の前に\", \"新しい証拠を\", \"調べて\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 会議の前に新しい証拠を調べておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"検証する\", \"あした\", \"予定です\", \"先生の方法を\"]",
        "correctOrder": "[\"あした\", \"先生の方法を\", \"検証する\", \"予定です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: あした先生の方法を検証する予定です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"考えます\", \"質問を\", \"証人の話を\", \"聞いた後で\"]",
        "correctOrder": "[\"証人の話を\", \"聞いた後で\", \"質問を\", \"考えます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 証人の話を聞いた後で質問を考えます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"無料で\", \"あれば\", \"直してもらえます\", \"保証が\"]",
        "correctOrder": "[\"保証が\", \"あれば\", \"無料で\", \"直してもらえます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 保証があれば無料で直してもらえます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"確認するように\", \"しています\", \"毎回\", \"証書の日付を\"]",
        "correctOrder": "[\"毎回\", \"証書の日付を\", \"確認するように\", \"しています\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 毎回証書の日付を確認するようにしています。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"証明\", \"証拠\", \"実証\", \"証言\", \"反証\", \"検証\", \"物証\", \"保証\", \"証人\", \"認証\"]",
        "groups": "[{\"name\": \"1. Pembuktian\", \"category\": \"1. Pembuktian\", \"correctWords\": [\"証明\", \"実証\", \"検証\", \"反証\"], \"items\": [\"証明\", \"実証\", \"検証\", \"反証\"], \"1. Pembuktian\": [\"証明\", \"実証\", \"検証\", \"反証\"]}, {\"name\": \"2. Bukti\", \"category\": \"2. Bukti\", \"correctWords\": [\"証拠\", \"物証\"], \"items\": [\"証拠\", \"物証\"], \"2. Bukti\": [\"証拠\", \"物証\"]}, {\"name\": \"3. Kesaksian\", \"category\": \"3. Kesaksian\", \"correctWords\": [\"証人\", \"証言\"], \"items\": [\"証人\", \"証言\"], \"3. Kesaksian\": [\"証人\", \"証言\"]}, {\"name\": \"4. Pengesahan\", \"category\": \"4. Pengesahan\", \"correctWords\": [\"認証\", \"保証\"], \"items\": [\"認証\", \"保証\"], \"4. Pengesahan\": [\"認証\", \"保証\"]}]",
        "explanation": "Kunci Jawaban:\n1. Pembuktian: 証明・実証・検証・反証\n2. Bukti: 証拠・物証\n3. Kesaksian: 証人・証言\n4. Pengesahan: 認証・保証"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “membuktikan suatu hal melalui fakta atau percobaan nyata”?",
        "options": "[\"証人\", \"認証\", \"実証\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 実証"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “membuktikan pendapat dengan langkah penalaran yang logis”?",
        "options": "[\"物証\", \"保証\", \"論証\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 論証"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “bukti atau penalaran yang menyanggah kebenaran suatu pernyataan”?",
        "options": "[\"反証\", \"証書\", \"確証\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 反証"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “orang yang memberikan keterangan sebagai saksi”?",
        "options": "[\"立証\", \"証人\", \"証言\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 証人"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “memastikan dan mengakui keaslian atau kebenaran sesuatu”?",
        "options": "[\"証拠\", \"検証\", \"認証\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 認証"
      },
      {
        "type": "fill",
        "question": "新しい道具の安全性を（　　　）した後で、販売します。",
        "options": "[\"検証\", \"証書\", \"証言\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 検証"
      },
      {
        "type": "fill",
        "question": "答えが正しいことを、図を使って（　　　）するつもりです。",
        "options": "[\"証明\", \"証拠\", \"証人\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 証明"
      },
      {
        "type": "fill",
        "question": "この店では、買う前に一年間の（　　　）が付いているか、確かめたほうがいいです。",
        "options": "[\"論証\", \"反証\", \"保証\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 保証"
      },
      {
        "type": "fill",
        "question": "この鍵が現場にあった物だという（　　　）がなければ、結論は出せません。",
        "options": "[\"認証\", \"実証\", \"確証\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 確証"
      },
      {
        "type": "fill",
        "question": "犯人が残した服などの（　　　）をなくさないように、箱に入れておきます。",
        "options": "[\"物証\", \"証書\", \"証言\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 物証"
      }
    ]
  },
  {
    "id": 3276,
    "character": "説",
    "romaji": "SETSU, ZEI / to(ku)",
    "meaning": "Menjelaskan atau mengemukakan pendapat",
    "baseMeaning": "Menunjukkan penjelasan, penyampaian pendapat, atau cerita",
    "bushuu": "言",
    "onyomi": "セツ・ゼイ",
    "kunyomi": "と・く",
    "examples": [
      {
        "japanese": "来月、図書館で日本の伝説を調べるつもりです。",
        "romaji": "Raigetsu, toshokan de Nihon no densetsu o shiraberu tsumori desu.",
        "translation": "Bulan depan, saya bermaksud meneliti legenda Jepang di perpustakaan."
      },
      {
        "japanese": "授業の前に、この本の概説を読んでおきます。",
        "romaji": "Jugyō no mae ni, kono hon no gaisetsu o yonde okimasu.",
        "translation": "Sebelum pelajaran, saya akan membaca ringkasan garis besar buku ini terlebih dahulu."
      },
      {
        "japanese": "父の演説を聞いた後で、家族と写真を撮りました。",
        "romaji": "Chichi no enzetsu o kiita ato de, kazoku to shashin o torimashita.",
        "translation": "Setelah mendengarkan pidato ayah, saya berfoto bersama keluarga."
      },
      {
        "japanese": "友だちを説得できれば、一緒に旅行に行けます。",
        "romaji": "Tomodachi o settoku dekireba, issho ni ryokō ni ikemasu.",
        "translation": "Jika bisa membujuk teman, kami bisa pergi berwisata bersama."
      },
      {
        "japanese": "小説の内容を忘れないように、短いメモを書いています。",
        "romaji": "Shōsetsu no naiyō o wasurenai yō ni, mijikai memo o kaite imasu.",
        "translation": "Agar tidak melupakan isi novel, saya menulis catatan singkat."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 説 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 伝説、小説、dan 解説?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antara jukugo yang mengandung kanji 説?"
    ],
    "crossLinks": [
      [
        "説明",
        "penerangan jelas & penguraian mendalam",
        "解説"
      ],
      [
        "図説",
        "penjelasan bergambar & ringkasan garis besar",
        "概説"
      ],
      [
        "演説",
        "penyampaian lisan & usaha meyakinkan",
        "説得"
      ],
      [
        "力説",
        "penekanan pendapat & uraian argumentatif",
        "論説"
      ],
      [
        "学説",
        "teori ilmiah & dugaan sementara",
        "仮説"
      ],
      [
        "定説",
        "teori mapan umum vs pandangan pribadi",
        "自説"
      ],
      [
        "小説",
        "prosa fiksi & kisah warisan masyarakat",
        "伝説"
      ],
      [
        "伝説",
        "legenda & cerita tuturan rakyat",
        "説話"
      ]
    ],
    "categories": [
      {
        "name": "1. Penjelasan",
        "jukugos": [
          {
            "word": "説明",
            "reading": "せつめい",
            "meaning": "penjelasan",
            "unsur": [
              {
                "jokugo": "説",
                "arti": "menjelaskan, menerangkan"
              },
              {
                "jokugo": "明",
                "arti": "jelas, memperjelas"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 説 dan 明 menjadi 説明, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan menerangkan isi atau alasan suatu hal agar dapat dipahami dengan jelas.”"
          },
          {
            "word": "解説",
            "reading": "かいせつ",
            "meaning": "penjelasan",
            "unsur": [
              {
                "jokugo": "解",
                "arti": "menguraikan, menjelaskan"
              },
              {
                "jokugo": "説",
                "arti": "menjelaskan, menerangkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 解 dan 説 menjadi 解説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penjelasan yang menguraikan isi, pokok persoalan, atau cara kerja sesuatu agar lebih mudah dipahami.”"
          },
          {
            "word": "図説",
            "reading": "ずせつ",
            "meaning": "ilustrasi bergambar",
            "unsur": [
              {
                "jokugo": "図",
                "arti": "gambar, bagan"
              },
              {
                "jokugo": "説",
                "arti": "menjelaskan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 図 dan 説 menjadi 図説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “uraian yang menjelaskan suatu hal dengan menggunakan gambar atau bagan.”"
          },
          {
            "word": "概説",
            "reading": "がいせつ",
            "meaning": "ringkasan",
            "unsur": [
              {
                "jokugo": "概",
                "arti": "garis besar, gambaran umum"
              },
              {
                "jokugo": "説",
                "arti": "menjelaskan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 概 dan 説 menjadi 概説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penjelasan tentang pokok-pokok suatu hal secara garis besar tanpa menguraikan seluruh perinciannya.”"
          }
        ]
      },
      {
        "name": "2. Pendapat",
        "jukugos": [
          {
            "word": "演説",
            "reading": "えんぜつ",
            "meaning": "pidato",
            "unsur": [
              {
                "jokugo": "演",
                "arti": "mengembangkan, memaparkan"
              },
              {
                "jokugo": "説",
                "arti": "berbicara, menjelaskan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 演 dan 説 menjadi 演説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penyampaian gagasan atau pendapat secara lisan di hadapan orang banyak.”"
          },
          {
            "word": "説得",
            "reading": "せっとく",
            "meaning": "bujukan",
            "unsur": [
              {
                "jokugo": "説",
                "arti": "menjelaskan, membujuk"
              },
              {
                "jokugo": "得",
                "arti": "memperoleh, mendapatkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 説 dan 得 menjadi 説得, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “usaha memperoleh persetujuan atau penerimaan orang lain dengan memberikan penjelasan dan alasan.”"
          },
          {
            "word": "力説",
            "reading": "りきせつ",
            "meaning": "tekanan",
            "unsur": [
              {
                "jokugo": "力",
                "arti": "kekuatan, penekanan"
              },
              {
                "jokugo": "説",
                "arti": "menjelaskan, menyatakan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 力 dan 説 menjadi 力説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “penyampaian pendapat dengan penekanan yang kuat untuk meyakinkan pendengar atau pembaca.”"
          },
          {
            "word": "論説",
            "reading": "ろんせつ",
            "meaning": "tajuk rencana",
            "unsur": [
              {
                "jokugo": "論",
                "arti": "membahas, mengemukakan alasan"
              },
              {
                "jokugo": "説",
                "arti": "menjelaskan, menyatakan pendapat"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 論 dan 説 menjadi 論説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “uraian yang membahas suatu persoalan dan mengemukakan pendapat beserta alasannya, termasuk tulisan tajuk rencana.”"
          }
        ]
      },
      {
        "name": "3. Teori",
        "jukugos": [
          {
            "word": "学説",
            "reading": "がくせつ",
            "meaning": "teori",
            "unsur": [
              {
                "jokugo": "学",
                "arti": "ilmu, kajian"
              },
              {
                "jokugo": "説",
                "arti": "teori, pendapat"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 学 dan 説 menjadi 学説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “teori atau pendapat ilmiah mengenai suatu persoalan dalam bidang pengetahuan tertentu.”"
          },
          {
            "word": "仮説",
            "reading": "かせつ",
            "meaning": "hipotesa",
            "unsur": [
              {
                "jokugo": "仮",
                "arti": "sementara, dugaan"
              },
              {
                "jokugo": "説",
                "arti": "teori, pendapat"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 仮 dan 説 menjadi 仮説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “dugaan atau penjelasan sementara yang diajukan untuk menerangkan suatu gejala dan masih perlu diuji.”"
          },
          {
            "word": "定説",
            "reading": "ていせつ",
            "meaning": "teori yang sudah mapan",
            "unsur": [
              {
                "jokugo": "定",
                "arti": "tetap, ditetapkan"
              },
              {
                "jokugo": "説",
                "arti": "teori, pendapat"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 定 dan 説 menjadi 定説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “teori atau pendapat yang telah diterima secara luas dalam suatu bidang.”"
          },
          {
            "word": "自説",
            "reading": "じせつ",
            "meaning": "pendapat sendiri",
            "unsur": [
              {
                "jokugo": "自",
                "arti": "diri sendiri"
              },
              {
                "jokugo": "説",
                "arti": "pendapat, teori"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 自 dan 説 menjadi 自説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pendapat atau penjelasan yang dikemukakan oleh seseorang sebagai pandangannya sendiri.”"
          }
        ]
      },
      {
        "name": "4. Cerita",
        "jukugos": [
          {
            "word": "小説",
            "reading": "しょうせつ",
            "meaning": "novel",
            "unsur": [
              {
                "jokugo": "小",
                "arti": "kecil, pendek"
              },
              {
                "jokugo": "説",
                "arti": "cerita, tuturan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 小 dan 説 menjadi 小説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “karya prosa fiksi yang menceritakan tokoh dan rangkaian peristiwa; makna modernnya tidak terbatas pada cerita yang pendek.”"
          },
          {
            "word": "伝説",
            "reading": "でんせつ",
            "meaning": "legenda",
            "unsur": [
              {
                "jokugo": "伝",
                "arti": "menyampaikan, mewariskan"
              },
              {
                "jokugo": "説",
                "arti": "cerita, tuturan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 伝 dan 説 menjadi 伝説, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “cerita yang diwariskan dalam masyarakat mengenai tokoh, tempat, atau kejadian tertentu.”"
          },
          {
            "word": "説話",
            "reading": "せつわ",
            "meaning": "cerita rakyat",
            "unsur": [
              {
                "jokugo": "説",
                "arti": "menuturkan, menceritakan"
              },
              {
                "jokugo": "話",
                "arti": "cerita, tuturan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 説 dan 話 menjadi 説話, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “cerita yang dituturkan atau diwariskan, misalnya cerita rakyat, legenda, atau kisah yang mengandung ajaran.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"発表の前に\", \"この学説を\", \"おきます\", \"調べて\"]",
        "correctOrder": "[\"発表の前に\", \"この学説を\", \"調べて\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 発表の前にこの学説を調べておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"つもりです\", \"友だちに貸す\", \"来週\", \"この小説を\"]",
        "correctOrder": "[\"来週\", \"この小説を\", \"友だちに貸す\", \"つもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来週この小説を友だちに貸すつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"書きます\", \"説明したとおりに\", \"先生が\", \"名前を\"]",
        "correctOrder": "[\"先生が\", \"説明したとおりに\", \"名前を\", \"書きます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 先生が説明したとおりに名前を書きます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"説明できます\", \"もっと簡単に\", \"図説を\", \"使えば\"]",
        "correctOrder": "[\"図説を\", \"使えば\", \"もっと簡単に\", \"説明できます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 図説を使えばもっと簡単に説明できます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"新聞の論説を\", \"しています\", \"読むように\", \"毎朝\"]",
        "correctOrder": "[\"毎朝\", \"新聞の論説を\", \"読むように\", \"しています\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 毎朝新聞の論説を読むようにしています。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"小説\", \"説明\", \"伝説\", \"説話\", \"演説\", \"学説\", \"説得\", \"図説\", \"仮説\", \"定説\"]",
        "groups": "[{\"name\": \"1. Penjelasan\", \"category\": \"1. Penjelasan\", \"correctWords\": [\"説明\", \"図説\"], \"items\": [\"説明\", \"図説\"], \"1. Penjelasan\": [\"説明\", \"図説\"]}, {\"name\": \"2. Pendapat\", \"category\": \"2. Pendapat\", \"correctWords\": [\"演説\", \"説得\"], \"items\": [\"演説\", \"説得\"], \"2. Pendapat\": [\"演説\", \"説得\"]}, {\"name\": \"3. Teori\", \"category\": \"3. Teori\", \"correctWords\": [\"学説\", \"仮説\", \"定説\"], \"items\": [\"学説\", \"仮説\", \"定説\"], \"3. Teori\": [\"学説\", \"仮説\", \"定説\"]}, {\"name\": \"4. Cerita\", \"category\": \"4. Cerita\", \"correctWords\": [\"小説\", \"伝説\", \"説話\"], \"items\": [\"小説\", \"伝説\", \"説話\"], \"4. Cerita\": [\"小説\", \"伝説\", \"説話\"]}]",
        "explanation": "Kunci Jawaban:\n1. Penjelasan: 説明・図説\n2. Pendapat: 演説・説得\n3. Teori: 学説・仮説・定説\n4. Cerita: 小説・伝説・説話"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “uraian yang menggunakan gambar untuk menjelaskan sesuatu”?",
        "options": "[\"図説\", \"自説\", \"演説\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 図説"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “menyampaikan gagasan secara lisan di hadapan orang banyak”?",
        "options": "[\"定説\", \"小説\", \"演説\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 演説"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “meyakinkan orang lain dengan penjelasan dan alasan”?",
        "options": "[\"概説\", \"説得\", \"伝説\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 説得"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “penjelasan sementara yang masih perlu diuji”?",
        "options": "[\"説話\", \"論説\", \"仮説\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 仮説"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “cerita yang diwariskan dalam masyarakat tentang tokoh, tempat, atau kejadian”?",
        "options": "[\"学説\", \"伝説\", \"説明\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 伝説"
      },
      {
        "type": "fill",
        "question": "あしたの発表で、環境を守る大切さを（　　　）するつもりです。",
        "options": "[\"定説\", \"力説\", \"学説\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 力説"
      },
      {
        "type": "fill",
        "question": "学校の方針について書かれた新聞の（　　　）を読んだ後で、意見をまとめます。",
        "options": "[\"小説\", \"論説\", \"伝説\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 論説"
      },
      {
        "type": "fill",
        "question": "広く認められた（　　　）でも、新しい事実が見つかれば、変わるかもしれません。",
        "options": "[\"定説\", \"説話\", \"演説\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 定説"
      },
      {
        "type": "fill",
        "question": "この問題についての（　　　）を忘れないように、発表用のメモを書いています。",
        "options": "[\"図説\", \"自説\", \"概説\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 自説"
      },
      {
        "type": "fill",
        "question": "来週、作家が書いた新しい（　　　）を図書館で借りる予定です。",
        "options": "[\"小説\", \"説明\", \"説得\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 小説"
      }
    ]
  },
  {
    "id": 3277,
    "character": "拠",
    "romaji": "KYO, KO",
    "meaning": "Dasar atau landasan",
    "baseMeaning": "Menunjukkan sesuatu yang menjadi dasar atau pegangan, serta bertumpu atau menempati suatu tempat",
    "bushuu": "扌",
    "onyomi": "キョ・コ",
    "kunyomi": "-",
    "examples": [
      {
        "japanese": "発表の前に、この意見の根拠を確かめておきます。",
        "romaji": "Happyō no mae ni, kono iken no konkyo o tashikamete okimasu.",
        "translation": "Sebelum presentasi, saya akan memastikan dasar pendapat ini terlebih dahulu."
      },
      {
        "japanese": "来年、この町に活動の拠点を作る予定です。",
        "romaji": "Rainen, kono machi ni katsudō no kyoten o tsukuru yotei desu.",
        "translation": "Tahun depan, kami berencana membuat basis kegiatan di kota ini."
      },
      {
        "japanese": "本にある典拠を調べた後で、レポートを書きます。",
        "romaji": "Hon ni aru tenkyo o shirabeta ato de, repōto o kakimasu.",
        "translation": "Setelah memeriksa sumber rujukan yang ada di buku, saya menulis laporan."
      },
      {
        "japanese": "論拠がはっきりしなければ、もう一度考えたほうがいいです。",
        "romaji": "Ronkyo ga hakkiri shinakereba, mō ichido kangaeta hō ga ii desu.",
        "translation": "Jika landasan argumennya tidak jelas, sebaiknya dipikirkan sekali lagi."
      },
      {
        "japanese": "文章を書くときは、学校の規則に準拠するようにしています。",
        "romaji": "Bunshō o kaku toki wa, gakkō no kisoku ni junkyo suru yō ni shite imasu.",
        "translation": "Saat menulis karangan, saya membiasakan diri mengikuti aturan sekolah."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 拠 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 根拠、論拠、dan 本拠?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antara jukugo yang mengandung kanji 拠?"
    ],
    "crossLinks": [
      [
        "根拠",
        "landasan umum & bukti kebenaran",
        "証拠"
      ],
      [
        "根拠",
        "landasan pendapat & alasan argumen",
        "論拠"
      ],
      [
        "論拠",
        "alasan argumen & rujukan sumber tertulis",
        "典拠"
      ],
      [
        "依拠",
        "bersandar pada sumber & mengikuti standar",
        "準拠"
      ],
      [
        "拠点",
        "pusat kegiatan & markas utama",
        "本拠"
      ]
    ],
    "categories": [
      {
        "name": "1. Dasar",
        "jukugos": [
          {
            "word": "根拠",
            "reading": "こんきょ",
            "meaning": "dasar",
            "unsur": [
              {
                "jokugo": "根",
                "arti": "akar, dasar"
              },
              {
                "jokugo": "拠",
                "arti": "pegangan, dasar"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 根 dan 拠 menjadi 根拠, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “fakta atau alasan yang menjadi landasan suatu pendapat, penilaian, atau tindakan.”"
          },
          {
            "word": "証拠",
            "reading": "しょうこ",
            "meaning": "bukti",
            "unsur": [
              {
                "jokugo": "証",
                "arti": "bukti, menunjukkan kebenaran"
              },
              {
                "jokugo": "拠",
                "arti": "dasar, pegangan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 証 dan 拠 menjadi 証拠, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sesuatu yang menjadi dasar untuk menunjukkan kebenaran suatu pernyataan atau kejadian.”"
          },
          {
            "word": "論拠",
            "reading": "ろんきょ",
            "meaning": "argumen",
            "unsur": [
              {
                "jokugo": "論",
                "arti": "pendapat, penalaran"
              },
              {
                "jokugo": "拠",
                "arti": "dasar, pegangan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 論 dan 拠 menjadi 論拠, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “alasan atau bukti yang menjadi landasan suatu argumen atau pendapat.”"
          },
          {
            "word": "典拠",
            "reading": "てんきょ",
            "meaning": "otoritas",
            "unsur": [
              {
                "jokugo": "典",
                "arti": "kitab, sumber tertulis"
              },
              {
                "jokugo": "拠",
                "arti": "dasar, pegangan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 典 dan 拠 menjadi 典拠, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sumber tertulis atau rujukan yang dapat dipercaya sebagai dasar suatu pernyataan atau penjelasan.”"
          }
        ]
      },
      {
        "name": "2. Acuan",
        "jukugos": [
          {
            "word": "依拠",
            "reading": "いきょ",
            "meaning": "andalkan",
            "unsur": [
              {
                "jokugo": "依",
                "arti": "bergantung, bersandar"
              },
              {
                "jokugo": "拠",
                "arti": "dasar, pegangan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 依 dan 拠 menjadi 依拠, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan menjadikan suatu sumber, pandangan, atau hal tertentu sebagai dasar atau pegangan.”"
          },
          {
            "word": "準拠",
            "reading": "じゅんきょ",
            "meaning": "sesuai",
            "unsur": [
              {
                "jokugo": "準",
                "arti": "mengikuti patokan, menyesuaikan"
              },
              {
                "jokugo": "拠",
                "arti": "dasar, pegangan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 準 dan 拠 menjadi 準拠, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan mengikuti atau menggunakan aturan dan standar tertentu sebagai dasar pelaksanaan.”"
          }
        ]
      },
      {
        "name": "3. Tempat",
        "jukugos": [
          {
            "word": "拠点",
            "reading": "きょてん",
            "meaning": "basis",
            "unsur": [
              {
                "jokugo": "拠",
                "arti": "dasar, tempat bertumpu"
              },
              {
                "jokugo": "点",
                "arti": "titik, tempat"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 拠 dan 点 menjadi 拠点, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tempat yang menjadi pusat atau dasar pelaksanaan suatu kegiatan.”"
          },
          {
            "word": "本拠",
            "reading": "ほんきょ",
            "meaning": "markas besar",
            "unsur": [
              {
                "jokugo": "本",
                "arti": "utama, pokok"
              },
              {
                "jokugo": "拠",
                "arti": "tempat bertumpu, basis"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 本 dan 拠 menjadi 本拠, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tempat utama yang menjadi pusat kegiatan suatu organisasi atau kelompok.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"説明の根拠を\", \"授業の前に\", \"おきます\", \"調べて\"]",
        "correctOrder": "[\"授業の前に\", \"説明の根拠を\", \"調べて\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 授業の前に説明の根拠を調べておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"予定です\", \"引っ越す\", \"大阪の拠点へ\", \"来月\"]",
        "correctOrder": "[\"来月\", \"大阪の拠点へ\", \"引っ越す\", \"予定です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来月大阪の拠点へ引っ越す予定です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"説明を\", \"直します\", \"典拠を\", \"確認した後で\"]",
        "correctOrder": "[\"典拠を\", \"確認した後で\", \"説明を\", \"直します\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 典拠を確認した後で説明を直します。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"もっと詳しく\", \"説明できます\", \"証拠が\", \"見つかれば\"]",
        "correctOrder": "[\"証拠が\", \"見つかれば\", \"もっと詳しく\", \"説明できます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 証拠が見つかればもっと詳しく説明できます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"学校の規則に\", \"毎回\", \"しています\", \"準拠するように\"]",
        "correctOrder": "[\"毎回\", \"学校の規則に\", \"準拠するように\", \"しています\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 毎回学校の規則に準拠するようにしています。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"典拠\", \"拠点\", \"依拠\", \"本拠\", \"論拠\", \"証拠\", \"根拠\", \"準拠\"]",
        "groups": "[{\"name\": \"1. Dasar\", \"category\": \"1. Dasar\", \"correctWords\": [\"根拠\", \"証拠\", \"論拠\", \"典拠\"], \"items\": [\"根拠\", \"証拠\", \"論拠\", \"典拠\"], \"1. Dasar\": [\"根拠\", \"証拠\", \"論拠\", \"典拠\"]}, {\"name\": \"2. Acuan\", \"category\": \"2. Acuan\", \"correctWords\": [\"依拠\", \"準拠\"], \"items\": [\"依拠\", \"準拠\"], \"2. Acuan\": [\"依拠\", \"準拠\"]}, {\"name\": \"3. Tempat\", \"category\": \"3. Tempat\", \"correctWords\": [\"拠点\", \"本拠\"], \"items\": [\"拠点\", \"本拠\"], \"3. Tempat\": [\"拠点\", \"本拠\"]}]",
        "explanation": "Kunci Jawaban:\n1. Dasar: 根拠・証拠・論拠・典拠\n2. Acuan: 依拠・準拠\n3. Tempat: 拠点・本拠"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “fakta atau alasan yang menjadi landasan suatu pendapat atau penilaian”?",
        "options": "[\"根拠\", \"依拠\", \"本拠\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 根拠"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “sumber tertulis yang dapat dipercaya sebagai dasar suatu pernyataan”?",
        "options": "[\"拠点\", \"典拠\", \"準拠\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 典拠"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “mengikuti aturan atau standar tertentu sebagai dasar pelaksanaan”?",
        "options": "[\"準拠\", \"証拠\", \"論拠\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 準拠"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “tempat yang menjadi pusat pelaksanaan suatu kegiatan”?",
        "options": "[\"根拠\", \"依拠\", \"拠点\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 拠点"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “menjadikan suatu sumber atau pandangan sebagai pegangan”?",
        "options": "[\"典拠\", \"依拠\", \"本拠\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 依拠"
      },
      {
        "type": "fill",
        "question": "新しい事務所へ行く前に、協会の（　　　）の住所を調べておきます。",
        "options": "[\"根拠\", \"典拠\", \"本拠\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 本拠"
      },
      {
        "type": "fill",
        "question": "犯人が残した（　　　）が見つかれば、事件を解決できるかもしれません。",
        "options": "[\"拠点\", \"依拠\", \"証拠\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 証拠"
      },
      {
        "type": "fill",
        "question": "自分の意見の（　　　）を説明した後で、相手の質問に答えます。",
        "options": "[\"論拠\", \"準拠\", \"本拠\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 論拠"
      },
      {
        "type": "fill",
        "question": "来月、この本に（　　　）して、日本の昔の生活を紹介する予定です。",
        "options": "[\"依拠\", \"証拠\", \"拠点\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 依拠"
      },
      {
        "type": "fill",
        "question": "発表では、意見の（　　　）が分かるように、調査の結果も見せます。",
        "options": "[\"準拠\", \"本拠\", \"根拠\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 根拠"
      }
    ]
  }
];

// =============================================================
// MAIN SEED FUNCTION
// =============================================================
async function seedModul11() {
  console.log("=============================================================");
  console.log("🚀 MEMULAI SEEDING STRICT MODUL 11 (理・解・証・説・拠)");
  console.log("=============================================================\n");

  // 1. Pastikan Modul 11 (ID 565) memiliki judul dan tujuan pembelajaran yang tepat
  await prisma.module.upsert({
    where: { id: 565 },
    update: {
      title: "MODUL 11: LOGIKA DAN ARGUMENTASI",
      tujuanPembelajaran:
        "Mahasiswa mampu:\n- Memahami konsep logika dan argumentasi\n- Menjelaskan hubungan makna antar-kanji logika\n- Menganalisis pembentukan jukugo argumentatif\n- Menyusun semantic graph logika\n- Menggunakan jukugo dalam konteks akademik"
    },
    create: {
      id: 565,
      title: "MODUL 11: LOGIKA DAN ARGUMENTASI",
      tujuanPembelajaran:
        "Mahasiswa mampu:\n- Memahami konsep logika dan argumentasi\n- Menjelaskan hubungan makna antar-kanji logika\n- Menganalisis pembentukan jukugo argumentatif\n- Menyusun semantic graph logika\n- Menggunakan jukugo dalam konteks akademik"
    }
  });
  console.log("✅ Modul 565: MODUL 11: LOGIKA DAN ARGUMENTASI siap.");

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

  // 3. Pastikan UserModuleProgress untuk seluruh user terdaftar di Modul 565
  const allUsers = await prisma.user.findMany({ select: { id: true } });
  for (const u of allUsers) {
    const existingUMP = await prisma.userModuleProgress.findUnique({
      where: {
        userId_moduleId: {
          userId: u.id,
          moduleId: 565
        }
      }
    });
    if (!existingUMP) {
      await prisma.userModuleProgress.create({
        data: {
          userId: u.id,
          moduleId: 565,
          isCompleted: false,
          isLocked: false,
          progressPercent: 0
        }
      });
    }
  }

  // 4. Proses Seeding Kanji Modul 11 secara sekuensial (理・解・証・説・拠)
  console.log("\n📚 Memulai pemrosesan 5 Kanji Utama Modul 11...");

  const ORDER_CANONICAL = ["理", "解", "証", "説", "拠"];

  for (const char of ORDER_CANONICAL) {
    const data = MODUL_11_DATA.find((k) => k.character === char)!;
    console.log(`\n-------------------------------------------------------------`);
    console.log(`▶ Memproses Kanji [ ${char} ]...`);

    // 4a. Cari atau buat kanji utama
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
          moduleId: 565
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
          moduleId: 565
        }
      });
    }

    const kanjiId = kanji.id;
    console.log(`  ✓ Data dasar kanji '${char}' tersimpan (ID: ${kanjiId}, moduleId: 565)`);

    // 4b. Pastikan UserKanjiProgress untuk setiap user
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

    // 4c. Bersihkan relasi lama kanji ini (idempotent re-seed)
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

    // 4d. Simpan Latihan Membaca (ExampleSentence)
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

    // 4e. Simpan Pertanyaan Refleksi (MasterRefleksi)
    for (const q of data.reflections) {
      await prisma.masterRefleksi.create({
        data: {
          kanjiId,
          question: q
        }
      });
    }
    console.log(`  ✓ ${data.reflections.length} Pertanyaan refleksi tersimpan.`);

    // 4f. Simpan MasterCategory, Jukugo, KategoriKanji, SemanticRelation, SemanticRelationNode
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

    // 4g. Simpan Cross-Link Graph Edges (KanjiGraphEdge)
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

    // 4h. Simpan 16 Kuis Evaluasi (Quiz: 5 unscramble, 1 grouping, 5 multiple, 5 fill)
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
  console.log("🔍 VALIDASI HASIL DATABASE MODUL 11");
  console.log("=============================================================");

  const mod11 = await prisma.module.findUnique({
    where: { id: 565 },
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

  if (!mod11) {
    throw new Error("Modul 565 tidak ditemukan di DB!");
  }

  console.log(`Modul ID: ${mod11.id} | Judul: ${mod11.title}`);
  console.log("Urutan Kanji Tersimpan di Database:");
  mod11.kanjis.forEach((k, index) => {
    const qCounts: Record<string, number> = {};
    k.quizzes.forEach((q) => { qCounts[q.type] = (qCounts[q.type] || 0) + 1; });
    const badSR = k.semanticRelations.filter((sr) => sr.nodes.length < 2).length;
    console.log(
      `  [${index + 1}] Kanji: ${k.character} (ID: ${k.id}) -> ` +
        `Jukugo: ${k.jukugos.length}, Membaca: ${k.examples.length}, Refleksi: ${k.masterRefleksi.length}, ` +
        `Kuis: ${JSON.stringify(qCounts)}, Edges: ${k.graphEdges.length}, SemanticRel: ${k.semanticRelations.length} (broken=${badSR})`
    );
  });

  const actualOrder = mod11.kanjis.map((k) => k.character).join("・");
  const expectedOrder = "理・解・証・説・拠";
  if (actualOrder === expectedOrder) {
    console.log(`\n🎉 URUTAN KANJI TEPAT & SEMPURNA: ${actualOrder}`);
  } else {
    console.warn(`\n⚠️ URUTAN KANJI ID: Aktual=${actualOrder}, Kanonik=${expectedOrder}`);
  }

  console.log("\n=== SEEDING MODUL 11 SELESAI DENGAN SUKSES ===");
}

seedModul11()
  .catch((err) => {
    console.error("❌ Gagal saat melakukan seeding Modul 11:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
