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
    "character": "官",
    "romaji": "KAN",
    "meaning": "pejabat, pemerintahan",
    "bushuu": "宀",
    "onyomi": "カン",
    "kunyomi": "-",
    "baseMeaning": "pejabat, pegawai pemerintah, lembaga negara"
  },
  {
    "character": "帽",
    "romaji": "BOU",
    "meaning": "topi, penutup kepala",
    "bushuu": "巾",
    "onyomi": "ボウ",
    "kunyomi": "-",
    "baseMeaning": "topi, penutup kepala"
  },
  {
    "character": "改",
    "romaji": "KAI / arata(meru)",
    "meaning": "mengubah, memperbarui",
    "bushuu": "攵",
    "onyomi": "カイ",
    "kunyomi": "あらた・める、あらた・まる",
    "baseMeaning": "mengubah, memperbaiki, memperbarui"
  },
  {
    "character": "新",
    "romaji": "SHIN / atara(shii)",
    "meaning": "baru",
    "bushuu": "斤",
    "onyomi": "シン",
    "kunyomi": "あたら・しい、あら・た、にい",
    "baseMeaning": "baru, segar, terkini"
  },
  {
    "character": "旧",
    "romaji": "KYUU / furu(i)",
    "meaning": "lama, terdahulu",
    "bushuu": "日",
    "onyomi": "キュウ",
    "kunyomi": "ふる・い、もと",
    "baseMeaning": "lama, masa lalu, sebelumnya"
  },
  {
    "character": "曲",
    "romaji": "KYOKU / ma(garu)",
    "meaning": "lagu, melengkung",
    "bushuu": "曰",
    "onyomi": "キョク",
    "kunyomi": "ま・がる、ま・げる",
    "baseMeaning": "lagu, komposisi musik, membengkokkan"
  },
  {
    "character": "楽",
    "romaji": "GAKU, RAKU / tano(shii)",
    "meaning": "musik, menyenangkan, nyaman",
    "bushuu": "木",
    "onyomi": "ガク、ラク",
    "kunyomi": "たの・しい、たの・しむ",
    "baseMeaning": "musik, kesenangan, kenyamanan"
  },
  {
    "character": "止",
    "romaji": "SHI / to(maru)",
    "meaning": "berhenti, menghentikan",
    "bushuu": "止",
    "onyomi": "シ",
    "kunyomi": "と・まる、と・める",
    "baseMeaning": "berhenti, menghentikan, menahan"
  },
  {
    "character": "球",
    "romaji": "KYUU / tama",
    "meaning": "bola, bulatan",
    "bushuu": "王",
    "onyomi": "キュウ",
    "kunyomi": "たま",
    "baseMeaning": "bola, benda berbentuk bulat"
  },
  {
    "character": "留",
    "romaji": "RYUU, RU / to(meru)",
    "meaning": "menahan, tinggal, tetap berada",
    "bushuu": "田",
    "onyomi": "リュウ、ル",
    "kunyomi": "と・める、と・まる",
    "baseMeaning": "menahan, menetap, tetap berada di tempat"
  },
  {
    "character": "税",
    "romaji": "ZEI",
    "meaning": "pajak",
    "bushuu": "禾",
    "onyomi": "ゼイ",
    "kunyomi": "-",
    "baseMeaning": "pajak, pungutan negara"
  },
  {
    "character": "約",
    "romaji": "YAKU",
    "meaning": "janji, ketentuan, kira-kira",
    "bushuu": "糸",
    "onyomi": "ヤク",
    "kunyomi": "-",
    "baseMeaning": "mengikat janji, perjanjian, ketentuan"
  },
  {
    "character": "紐",
    "romaji": "CHUU / himo",
    "meaning": "tali, pita",
    "bushuu": "糸",
    "onyomi": "チュウ",
    "kunyomi": "ひも",
    "baseMeaning": "tali, benang pengikat"
  },
  {
    "character": "船",
    "romaji": "SEN / fune",
    "meaning": "kapal, perahu",
    "bushuu": "舟",
    "onyomi": "セン",
    "kunyomi": "ふね、ふな",
    "baseMeaning": "kapal, perahu"
  },
  {
    "character": "規",
    "romaji": "KI",
    "meaning": "aturan, standar, patokan",
    "bushuu": "見",
    "onyomi": "キ",
    "kunyomi": "-",
    "baseMeaning": "aturan, patokan, standar"
  }
];

// -------------------------------------------------------------
// MODUL 10 DATA (係 ・ 制 ・ 団 ・ 組 ・ 協)
// -------------------------------------------------------------
const MODUL_10_DATA: KanjiData[] = [
  {
    "id": 3266,
    "character": "係",
    "romaji": "KEI / kaka(ru), kakari",
    "meaning": "Hubungan atau tanggung jawab",
    "baseMeaning": "Menunjukkan keterkaitan atau tugas yang menjadi tanggung jawab seseorang",
    "bushuu": "亻",
    "onyomi": "ケイ",
    "kunyomi": "かか・る、かかり",
    "examples": [
      {
        "japanese": "入口の係員に聞いたほうがいいです。",
        "romaji": "Iriguchi no kakariin ni kiita hō ga ii desu.",
        "translation": "Sebaiknya bertanya kepada petugas di pintu masuk."
      },
      {
        "japanese": "あしたの午前中、市役所で係官と書類について話す予定です。",
        "romaji": "Ashita no gozenchū, shiyakusho de kakarikan to shorui ni tsuite hanasu yotei desu.",
        "translation": "Besok pagi, saya berencana berbicara dengan pejabat yang bertugas di balai kota mengenai dokumen."
      },
      {
        "japanese": "来週、会社で係長に会う前に、名前を調べておきます。",
        "romaji": "Raishū, kaisha de kakarichō ni au mae ni, namae o shirabete okimasu.",
        "translation": "Minggu depan, sebelum bertemu kepala bagian di perusahaan, saya akan mencari tahu namanya terlebih dahulu."
      },
      {
        "japanese": "毎日少しずつ話して、二人の関係がよくなれば、安心です。",
        "romaji": "Mainichi sukoshi zutsu hanashite, futari no kankei ga yokunareba, anshin desu.",
        "translation": "Dengan berbicara sedikit demi sedikit setiap hari, jika hubungan keduanya membaik, saya akan merasa lega."
      },
      {
        "japanese": "数学の授業で計算する前に、教科書の係数を確かめておきます。",
        "romaji": "Sūgaku no jugyō de keisan suru mae ni, kyōkasho no keisū o tashikamete okimasu.",
        "translation": "Sebelum menghitung di kelas matematika, saya akan memeriksa koefisien di buku pelajaran terlebih dahulu."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 係 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 係員、係長、dan 係官?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antar jukugo yang mengandung kanji 係?"
    ],
    "crossLinks": [
      [
        "係員",
        "petugas layanan & pejabat pemerintah",
        "係官"
      ],
      [
        "係員",
        "anggota pelaksana & pemimpin bagian",
        "係長"
      ],
      [
        "関係",
        "keterkaitan umum & hubungan kerja teratur",
        "連係"
      ],
      [
        "係留",
        "penambatan umum & penambatan khusus kapal",
        "係船"
      ],
      [
        "関係",
        "keterkaitan antar pihak & sengketa perkara",
        "係争"
      ]
    ],
    "categories": [
      {
        "name": "1. Petugas",
        "jukugos": [
          {
            "word": "係員",
            "reading": "かかりいん",
            "meaning": "petugas",
            "unsur": [
              {
                "jokugo": "係",
                "arti": "tugas yang ditangani"
              },
              {
                "jokugo": "員",
                "arti": "anggota, petugas"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 係 dan 員 menjadi 係員, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “orang yang ditugasi menangani suatu urusan atau memberikan pelayanan.”"
          },
          {
            "word": "係官",
            "reading": "かかりかん",
            "meaning": "pejabat yang bertugas",
            "unsur": [
              {
                "jokugo": "係",
                "arti": "tugas yang ditangani"
              },
              {
                "jokugo": "官",
                "arti": "pejabat, pegawai pemerintah"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 係 dan 官 menjadi 係官, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pejabat atau pegawai pemerintah yang menangani suatu urusan tertentu.”"
          },
          {
            "word": "係長",
            "reading": "かかりちょう",
            "meaning": "kepala bagian",
            "unsur": [
              {
                "jokugo": "係",
                "arti": "bagian yang menangani urusan tertentu"
              },
              {
                "jokugo": "長",
                "arti": "kepala, pemimpin"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 係 dan 長 menjadi 係長, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pemimpin unit kerja yang disebut 係 dalam suatu organisasi.”"
          }
        ]
      },
      {
        "name": "2. Hubungan",
        "jukugos": [
          {
            "word": "関係",
            "reading": "かんけい",
            "meaning": "hubungan",
            "unsur": [
              {
                "jokugo": "関",
                "arti": "berkaitan, berhubungan"
              },
              {
                "jokugo": "係",
                "arti": "berkaitan, terhubung"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 関 dan 係 menjadi 関係, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “hubungan atau keterkaitan antara dua pihak atau lebih.”"
          },
          {
            "word": "連係",
            "reading": "れんけい",
            "meaning": "keterkaitan",
            "unsur": [
              {
                "jokugo": "連",
                "arti": "menghubungkan"
              },
              {
                "jokugo": "係",
                "arti": "terhubung, berkaitan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 連 dan 係 menjadi 連係, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “hubungan yang membuat beberapa bagian atau tindakan saling terhubung dan bekerja secara teratur.”"
          }
        ]
      },
      {
        "name": "3. Mengikat",
        "jukugos": [
          {
            "word": "係留",
            "reading": "けいりゅう",
            "meaning": "penambatan",
            "unsur": [
              {
                "jokugo": "係",
                "arti": "mengikat, menambatkan"
              },
              {
                "jokugo": "留",
                "arti": "menahan, tetap berada"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 係 dan 留 menjadi 係留, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan menambatkan kapal, balon, atau benda lain agar tidak bergerak bebas.”"
          },
          {
            "word": "係船",
            "reading": "けいせん",
            "meaning": "penambatan kapal",
            "unsur": [
              {
                "jokugo": "係",
                "arti": "mengikat, menambatkan"
              },
              {
                "jokugo": "船",
                "arti": "kapal"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 係 dan 船 menjadi 係船, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan menambatkan kapal pada dermaga atau tempat tambat.”"
          }
        ]
      },
      {
        "name": "4. Sengketa",
        "jukugos": [
          {
            "word": "係争",
            "reading": "けいそう",
            "meaning": "sengketa",
            "unsur": [
              {
                "jokugo": "係",
                "arti": "berkaitan, terlibat"
              },
              {
                "jokugo": "争",
                "arti": "berselisih, memperebutkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 係 dan 争 menjadi 係争, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan berselisih mengenai suatu perkara, terutama ketika perkara tersebut sedang dipersoalkan secara hukum.”"
          }
        ]
      },
      {
        "name": "5. Perhitungan",
        "jukugos": [
          {
            "word": "係数",
            "reading": "けいすう",
            "meaning": "koefisien",
            "unsur": [
              {
                "jokugo": "係",
                "arti": "berkaitan, menyertai"
              },
              {
                "jokugo": "数",
                "arti": "bilangan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 係 dan 数 menjadi 係数, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “bilangan pengali yang menyertai suatu variabel atau besaran.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"おきます\", \"係員に\", \"地図を\", \"見せて\"]",
        "correctOrder": "[\"係員に\", \"地図を\", \"見せて\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 係員に地図を見せておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"来れば\", \"午後三時に\", \"始められます\", \"説明を\", \"係官が\"]",
        "correctOrder": "[\"午後三時に\", \"係官が\", \"来れば\", \"説明を\", \"始められます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 午後三時に係官が来れば、説明を始められます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"係長に\", \"つもりです\", \"電話する\", \"これから\"]",
        "correctOrder": "[\"これから\", \"係長に\", \"電話する\", \"つもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: これから、係長に電話するつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"資料を\", \"おきます\", \"関係する\", \"読んで\"]",
        "correctOrder": "[\"関係する\", \"資料を\", \"読んで\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 関係する資料を読んでおきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"見た後で\", \"書きます\", \"係数を\", \"答えを\"]",
        "correctOrder": "[\"係数を\", \"見た後で\", \"答えを\", \"書きます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 係数を見た後で、答えを書きます。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"係官\", \"係争\", \"係船\", \"係数\", \"係長\", \"係員\", \"係留\", \"連係\", \"関係\"]",
        "groups": "[{\"name\": \"1. Petugas\", \"category\": \"1. Petugas\", \"correctWords\": [\"係員\", \"係官\", \"係長\"], \"items\": [\"係員\", \"係官\", \"係長\"], \"1. Petugas\": [\"係員\", \"係官\", \"係長\"]}, {\"name\": \"2. Hubungan\", \"category\": \"2. Hubungan\", \"correctWords\": [\"関係\", \"連係\"], \"items\": [\"関係\", \"連係\"], \"2. Hubungan\": [\"関係\", \"連係\"]}, {\"name\": \"3. Mengikat\", \"category\": \"3. Mengikat\", \"correctWords\": [\"係留\", \"係船\"], \"items\": [\"係留\", \"係船\"], \"3. Mengikat\": [\"係留\", \"係船\"]}, {\"name\": \"4. Sengketa\", \"category\": \"4. Sengketa\", \"correctWords\": [\"係争\"], \"items\": [\"係争\"], \"4. Sengketa\": [\"係争\"]}, {\"name\": \"5. Perhitungan\", \"category\": \"5. Perhitungan\", \"correctWords\": [\"係数\"], \"items\": [\"係数\"], \"5. Perhitungan\": [\"係数\"]}]",
        "explanation": "Kunci Jawaban:\n1. Petugas: 係員・係官・係長\n2. Hubungan: 関係・連係\n3. Mengikat: 係留・係船\n4. Sengketa: 係争\n5. Perhitungan: 係数"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “orang yang bertugas menangani pekerjaan atau memberikan layanan tertentu”?",
        "options": "[\"係員\", \"関係\", \"係数\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 係員"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “pegawai pemerintah yang bertugas menangani suatu urusan”?",
        "options": "[\"連係\", \"係官\", \"係留\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 係官"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “hubungan atau keterkaitan antara orang maupun hal”?",
        "options": "[\"係長\", \"係船\", \"関係\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 関係"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “menambatkan kapal pada tempat tambat”?",
        "options": "[\"係船\", \"係数\", \"係員\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 係船"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “bilangan pengali yang menyertai variabel dalam perhitungan”?",
        "options": "[\"係争\", \"係数\", \"係長\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 係数"
      },
      {
        "type": "fill",
        "question": "切符がなければ、駅の（　　　）に相談してください。",
        "options": "[\"係員\", \"係数\", \"係船\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 係員"
      },
      {
        "type": "fill",
        "question": "（　　　）が言ったとおりに、書類を出します。",
        "options": "[\"係留\", \"係数\", \"係官\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 係官"
      },
      {
        "type": "fill",
        "question": "いつか（　　　）になるつもりです。",
        "options": "[\"連係\", \"係長\", \"係船\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 係長"
      },
      {
        "type": "fill",
        "question": "仕事の（　　　）で、来月大阪へ行く予定です。",
        "options": "[\"関係\", \"係留\", \"係数\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 関係"
      },
      {
        "type": "fill",
        "question": "船を（　　　）した後で、荷物を下ろします。",
        "options": "[\"係数\", \"係官\", \"係留\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 係留"
      }
    ]
  },
  {
    "id": 3267,
    "character": "制",
    "romaji": "SEI",
    "meaning": "Mengatur atau membatasi",
    "baseMeaning": "Menunjukkan pengaturan, pembatasan, atau penetapan suatu sistem dan ketentuan",
    "bushuu": "刂",
    "onyomi": "セイ",
    "kunyomi": "-",
    "examples": [
      {
        "japanese": "来年、日本へ留学する前に、インターネットで学校の制度を調べておきます。",
        "romaji": "Rainen, Nihon e ryūgaku suru mae ni, intānetto de gakkō no seido o shirabete okimasu.",
        "translation": "Tahun depan, sebelum belajar di luar negeri ke Jepang, saya akan mencari tahu sistem sekolah lewat internet terlebih dahulu."
      },
      {
        "japanese": "来月の日曜日、母と駅前の店で新しい制服を買うつもりです。",
        "romaji": "Raigetsu no nichiyōbi, haha to ekimae no mise de atarashii seifuku o kau tsumori desu.",
        "translation": "Hari Minggu bulan depan, saya berencana membeli seragam baru bersama ibu di toko depan stasiun."
      },
      {
        "japanese": "きょうの会議で時間の制限がなければ、新しい計画についてゆっくり話せます。",
        "romaji": "Kyō no kaigi de jikan no seigen ga nakereba, atarashii keikaku ni tsuite yukkuri hanasemasu.",
        "translation": "Jika tidak ada batasan waktu pada rapat hari ini, kita dapat berbicara santai mengenai rencana baru."
      },
      {
        "japanese": "来週の説明会で、先生に新しい学制について詳しく聞く予定です。",
        "romaji": "Raishū no setsumeikai de, sensei ni atarashii gakusei ni tsuite kuwashiku kiku yotei desu.",
        "translation": "Pada sesi penjelasan minggu depan, saya berencana bertanya secara rinci kepada guru mengenai sistem pendidikan baru."
      },
      {
        "japanese": "夏休みに、大学の友だちと町の生活について短い映画を制作するつもりです。",
        "romaji": "Natsuyasumi ni, daigaku no tomodachi to machi no seikatsu ni tsuite mijikai eiga o seisaku suru tsumori desu.",
        "translation": "Saat liburan musim panas, saya berencana memproduksi film pendek tentang kehidupan kota bersama teman kuliah."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 制 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 制度、制限、dan 制約?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antar jukugo yang mengandung kanji 制?"
    ],
    "crossLinks": [
      [
        "制度",
        "tata aturan bidang & tatanan menyeluruh",
        "体制"
      ],
      [
        "法制",
        "sistem hukum & penetapan ketentuan resmi",
        "制定"
      ],
      [
        "税制",
        "aturan pajak & aturan pendidikan",
        "学制"
      ],
      [
        "新制",
        "sistem baru vs sistem terdahulu",
        "旧制"
      ],
      [
        "制限",
        "pembatasan jumlah/waktu & ketentuan pengikat",
        "制約"
      ],
      [
        "規制",
        "pengaturan aturan & pemaksaan kepatuhan",
        "強制"
      ],
      [
        "制止",
        "menghentikan perbuatan & pengereman gerak",
        "制動"
      ],
      [
        "統制",
        "kendali organisasi vs kendali diri sendiri",
        "自制"
      ],
      [
        "制服",
        "pakaian seragam & topi seragam",
        "制帽"
      ]
    ],
    "categories": [
      {
        "name": "1. Aturan",
        "jukugos": [
          {
            "word": "制度",
            "reading": "せいど",
            "meaning": "sistem",
            "unsur": [
              {
                "jokugo": "制",
                "arti": "aturan, tata cara"
              },
              {
                "jokugo": "度",
                "arti": "ketentuan, ukuran"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 制 dan 度 menjadi 制度, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “seperangkat aturan atau tata cara yang ditetapkan untuk mengatur suatu bidang kehidupan.”"
          },
          {
            "word": "体制",
            "reading": "たいせい",
            "meaning": "sistem",
            "unsur": [
              {
                "jokugo": "体",
                "arti": "keseluruhan, susunan"
              },
              {
                "jokugo": "制",
                "arti": "sistem, tatanan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 体 dan 制 menjadi 体制, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “susunan atau tatanan menyeluruh yang menjadi dasar berjalannya organisasi, pemerintahan, atau kegiatan.”"
          },
          {
            "word": "税制",
            "reading": "ぜいせい",
            "meaning": "sistem perpajakan",
            "unsur": [
              {
                "jokugo": "税",
                "arti": "pajak"
              },
              {
                "jokugo": "制",
                "arti": "sistem, aturan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 税 dan 制 menjadi 税制, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sistem atau ketentuan yang mengatur pemungutan pajak.”"
          },
          {
            "word": "法制",
            "reading": "ほうせい",
            "meaning": "perundang-undangan",
            "unsur": [
              {
                "jokugo": "法",
                "arti": "hukum"
              },
              {
                "jokugo": "制",
                "arti": "sistem, aturan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 法 dan 制 menjadi 法制, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tata hukum atau sistem peraturan perundang-undangan.”"
          },
          {
            "word": "職制",
            "reading": "しょくせい",
            "meaning": "sistem jabatan",
            "unsur": [
              {
                "jokugo": "職",
                "arti": "jabatan, pekerjaan"
              },
              {
                "jokugo": "制",
                "arti": "sistem, aturan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 職 dan 制 menjadi 職制, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “aturan mengenai pembagian jabatan, wewenang, dan tugas dalam organisasi.”"
          },
          {
            "word": "制定",
            "reading": "せいてい",
            "meaning": "penetapan",
            "unsur": [
              {
                "jokugo": "制",
                "arti": "menetapkan aturan"
              },
              {
                "jokugo": "定",
                "arti": "menentukan, menetapkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 制 dan 定 menjadi 制定, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan menetapkan hukum, aturan, atau ketentuan resmi.”"
          },
          {
            "word": "学制",
            "reading": "がくせい",
            "meaning": "sistem pendidikan",
            "unsur": [
              {
                "jokugo": "学",
                "arti": "belajar, pendidikan"
              },
              {
                "jokugo": "制",
                "arti": "sistem, aturan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 学 dan 制 menjadi 学制, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sistem yang mengatur penyelenggaraan sekolah atau pendidikan.”"
          },
          {
            "word": "新制",
            "reading": "しんせい",
            "meaning": "sistem baru",
            "unsur": [
              {
                "jokugo": "新",
                "arti": "baru"
              },
              {
                "jokugo": "制",
                "arti": "sistem, ketentuan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 新 dan 制 menjadi 新制, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sistem atau ketentuan yang baru, sering digunakan untuk membedakannya dari sistem sebelumnya.”"
          },
          {
            "word": "旧制",
            "reading": "きゅうせい",
            "meaning": "sistem lama",
            "unsur": [
              {
                "jokugo": "旧",
                "arti": "lama, terdahulu"
              },
              {
                "jokugo": "制",
                "arti": "sistem, ketentuan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 旧 dan 制 menjadi 旧制, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sistem yang berlaku pada masa sebelumnya.”"
          }
        ]
      },
      {
        "name": "2. Pembatasan",
        "jukugos": [
          {
            "word": "制限",
            "reading": "せいげん",
            "meaning": "pembatasan",
            "unsur": [
              {
                "jokugo": "制",
                "arti": "membatasi"
              },
              {
                "jokugo": "限",
                "arti": "batas"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 制 dan 限 menjadi 制限, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan menetapkan batas jumlah, waktu, ruang, atau kegiatan.”"
          },
          {
            "word": "制約",
            "reading": "せいやく",
            "meaning": "kendala",
            "unsur": [
              {
                "jokugo": "制",
                "arti": "membatasi"
              },
              {
                "jokugo": "約",
                "arti": "mengikat, ketentuan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 制 dan 約 menjadi 制約, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “ketentuan atau keadaan yang membatasi kebebasan bertindak.”"
          },
          {
            "word": "規制",
            "reading": "きせい",
            "meaning": "pengaturan",
            "unsur": [
              {
                "jokugo": "規",
                "arti": "aturan, patokan"
              },
              {
                "jokugo": "制",
                "arti": "mengendalikan, membatasi"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 規 dan 制 menjadi 規制, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pengaturan atau pembatasan kegiatan berdasarkan ketentuan tertentu.”"
          },
          {
            "word": "強制",
            "reading": "きょうせい",
            "meaning": "pemaksaan",
            "unsur": [
              {
                "jokugo": "強",
                "arti": "kuat, memaksa"
              },
              {
                "jokugo": "制",
                "arti": "mengendalikan, membuat patuh"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 強 dan 制 menjadi 強制, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan memaksa seseorang melakukan sesuatu tanpa memberikan kebebasan memilih.”"
          },
          {
            "word": "制止",
            "reading": "せいし",
            "meaning": "penghentian",
            "unsur": [
              {
                "jokugo": "制",
                "arti": "menahan, mengendalikan"
              },
              {
                "jokugo": "止",
                "arti": "berhenti, menghentikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 制 dan 止 menjadi 制止, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan menghentikan atau mencegah suatu gerakan maupun perbuatan.”"
          },
          {
            "word": "制動",
            "reading": "せいどう",
            "meaning": "pengereman",
            "unsur": [
              {
                "jokugo": "制",
                "arti": "mengendalikan, Menahan"
              },
              {
                "jokugo": "動",
                "arti": "Gerakan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 制 dan 動 menjadi 制動, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan mengurangi atau menghentikan gerakan, misalnya melalui pengereman kendaraan.”"
          },
          {
            "word": "統制",
            "reading": "とうせい",
            "meaning": "kontrol",
            "unsur": [
              {
                "jokugo": "統",
                "arti": "menyatukan, mengatur secara menyeluruh"
              },
              {
                "jokugo": "制",
                "arti": "mengendalikan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 統 dan 制 menjadi 統制, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pengendalian berbagai bagian menurut satu kebijakan atau aturan yang terpadu.”"
          }
        ]
      },
      {
        "name": "3. Kontrol Diri",
        "jukugos": [
          {
            "word": "自制",
            "reading": "じせい",
            "meaning": "pengendalian diri",
            "unsur": [
              {
                "jokugo": "自",
                "arti": "diri sendiri"
              },
              {
                "jokugo": "制",
                "arti": "mengendalikan, menahan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 自 dan 制 menjadi 自制, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan menahan perasaan, keinginan, atau perilaku sendiri agar tidak berlebihan.”"
          }
        ]
      },
      {
        "name": "4. Seragam",
        "jukugos": [
          {
            "word": "制服",
            "reading": "せいふく",
            "meaning": "seragam",
            "unsur": [
              {
                "jokugo": "制",
                "arti": "ditetapkan menurut aturan"
              },
              {
                "jokugo": "服",
                "arti": "pakaian"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 制 dan 服 menjadi 制服, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pakaian dengan bentuk yang ditetapkan untuk anggota sekolah atau organisasi.”"
          },
          {
            "word": "制帽",
            "reading": "せいぼう",
            "meaning": "topi seragam",
            "unsur": [
              {
                "jokugo": "制",
                "arti": "ditetapkan menurut aturan"
              },
              {
                "jokugo": "帽",
                "arti": "topi"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 制 dan 帽 menjadi 制帽, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “topi dengan bentuk yang ditentukan sebagai bagian dari seragam.”"
          }
        ]
      },
      {
        "name": "5. Pembuatan",
        "jukugos": [
          {
            "word": "制作",
            "reading": "せいさく",
            "meaning": "produksi karya",
            "unsur": [
              {
                "jokugo": "制",
                "arti": "membuat, menghasilkan"
              },
              {
                "jokugo": "作",
                "arti": "membuat, berkarya"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 制 dan 作 menjadi 制作, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan membuat karya seperti lukisan, film, video, atau program.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"おきます\", \"弟の制服を\", \"今晩\", \"洗って\"]",
        "correctOrder": "[\"今晩\", \"弟の制服を\", \"洗って\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 今晩、弟の制服を洗っておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"予定です\", \"この制度を\", \"来年から\", \"新しい学校で\", \"使う\"]",
        "correctOrder": "[\"来年から\", \"新しい学校で\", \"この制度を\", \"使う\", \"予定です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来年から、新しい学校でこの制度を使う予定です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"制作します\", \"写真を\", \"見たとおりに\", \"ポスターを\"]",
        "correctOrder": "[\"写真を\", \"見たとおりに\", \"ポスターを\", \"制作します\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 写真を見たとおりに、ポスターを制作します。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"して\", \"なくさないように\", \"制帽を\", \"ください\"]",
        "correctOrder": "[\"制帽を\", \"なくさないように\", \"して\", \"ください\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 制帽をなくさないようにしてください。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"入れません\", \"人数の制限が\", \"全員で\", \"あれば\"]",
        "correctOrder": "[\"人数の制限が\", \"あれば\", \"全員で\", \"入れません\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 人数の制限があれば、全員で入れません。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"制度\", \"制帽\", \"強制\", \"自制\", \"規制\", \"制作\", \"体制\", \"制服\", \"税制\", \"制限\", \"学制\"]",
        "groups": "[{\"name\": \"1. Aturan\", \"category\": \"1. Aturan\", \"correctWords\": [\"制度\", \"体制\", \"税制\", \"学制\"], \"items\": [\"制度\", \"体制\", \"税制\", \"学制\"], \"1. Aturan\": [\"制度\", \"体制\", \"税制\", \"学制\"]}, {\"name\": \"2. Pembatasan\", \"category\": \"2. Pembatasan\", \"correctWords\": [\"制限\", \"規制\", \"強制\"], \"items\": [\"制限\", \"規制\", \"強制\"], \"2. Pembatasan\": [\"制限\", \"規制\", \"強制\"]}, {\"name\": \"3. Kontrol Diri\", \"category\": \"3. Kontrol Diri\", \"correctWords\": [\"自制\"], \"items\": [\"自制\"], \"3. Kontrol Diri\": [\"自制\"]}, {\"name\": \"4. Seragam\", \"category\": \"4. Seragam\", \"correctWords\": [\"制服\", \"制帽\"], \"items\": [\"制服\", \"制帽\"], \"4. Seragam\": [\"制服\", \"制帽\"]}, {\"name\": \"5. Pembuatan\", \"category\": \"5. Pembuatan\", \"correctWords\": [\"制作\"], \"items\": [\"制作\"], \"5. Pembuatan\": [\"制作\"]}]",
        "explanation": "Kunci Jawaban:\n1. Aturan: 制度・体制・税制・学制\n2. Pembatasan: 制限・規制・強制\n3. Kontrol Diri: 自制\n4. Seragam: 制服・制帽\n5. Pembuatan: 制作"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “pakaian dengan bentuk yang ditetapkan oleh sekolah atau organisasi”?",
        "options": "[\"制限\", \"制服\", \"制作\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 制服"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “menetapkan batas jumlah atau waktu”?",
        "options": "[\"自制\", \"税制\", \"制限\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 制限"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “sistem yang mengatur perpajakan”?",
        "options": "[\"税制\", \"制帽\", \"制動\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 税制"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “mengendalikan perasaan atau tindakan diri sendiri”?",
        "options": "[\"学制\", \"自制\", \"制定\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 自制"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “membuat karya seperti lukisan atau film”?",
        "options": "[\"体制\", \"制約\", \"制作\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 制作"
      },
      {
        "type": "fill",
        "question": "交通の（　　　）があれば、この道は通れません。",
        "options": "[\"制服\", \"規制\", \"制作\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 規制"
      },
      {
        "type": "fill",
        "question": "入学式の前に、（　　　）を準備しておきます。",
        "options": "[\"制服\", \"制動\", \"自制\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 制服"
      },
      {
        "type": "fill",
        "question": "学生を助ける（　　　）を作る予定です。",
        "options": "[\"制帽\", \"制動\", \"制度\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 制度"
      },
      {
        "type": "fill",
        "question": "怒っても（　　　）するようにしています。",
        "options": "[\"税制\", \"自制\", \"学制\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 自制"
      },
      {
        "type": "fill",
        "question": "来週、クラスの紹介ビデオを（　　　）する予定です。",
        "options": "[\"制作\", \"制限\", \"強制\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 制作"
      }
    ]
  },
  {
    "id": 3269,
    "character": "団",
    "romaji": "DAN, TON",
    "meaning": "Kelompok atau kumpulan",
    "baseMeaning": "Menunjukkan orang atau benda yang berkumpul menjadi satu kesatuan. Kanji ini juga memiliki makna bulat",
    "bushuu": "囗",
    "onyomi": "ダン・トン",
    "kunyomi": "-",
    "examples": [
      {
        "japanese": "あした、団長とホールで話した後で、みんなで歌の練習をします。",
        "romaji": "Ashita, danchō to hōru de hanashita ato de, minna de uta no renshū o shimasu.",
        "translation": "Besok, setelah berbicara dengan pemimpin kelompok di aula, kami semua akan berlatih bernyanyi."
      },
      {
        "japanese": "弟は来年の春、この楽団に入団して、町のコンサートに出る予定です。",
        "romaji": "Otōto wa rainen no haru, kono gakudan ni nyūdan shite, machi no konsāto ni deru yotei desu.",
        "translation": "Adik laki-laki saya berencana bergabung dengan grup musik ini pada musim semi tahun depan dan tampil di konser kota."
      },
      {
        "japanese": "毎朝、大学へ出かける前に、自分の部屋の布団を片づけておきます。",
        "romaji": "Maiasa, daigaku e dekakeru mae ni, jibun no heya no futon o katazukete okimasu.",
        "translation": "Setiap pagi, sebelum berangkat ke kampus, saya merapikan futon di kamar saya terlebih dahulu."
      },
      {
        "japanese": "日曜日の午後、駅前の店へ行けば、温かい団子が買えます。",
        "romaji": "Nichiyōbi no gogo, ekimae no mise e ikeba, atatakai dango ga kaemasu.",
        "translation": "Pada Minggu sore, jika pergi ke toko depan stasiun, kita dapat membeli dango yang hangat."
      },
      {
        "japanese": "団員は毎回、練習に行く前に、忘れ物をしないようにかばんの中を確かめています。",
        "romaji": "Dan'in wa maikai, renshū ni iku mae ni, wasuremono o shinai yō ni kaban no naka o tashikamete imasu.",
        "translation": "Para anggota setiap kali memeriksa isi tas sebelum pergi latihan agar tidak ada barang yang tertinggal."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 団 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 集団、球団、dan 結団?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antar jukugo yang mengandung kanji 団?"
    ],
    "crossLinks": [
      [
        "団体",
        "organisasi formal & kumpulan orang",
        "集団"
      ],
      [
        "集団",
        "kumpulan bersama & satu kesatuan",
        "一団"
      ],
      [
        "楽団",
        "kelompok musik & tim olahraga bola",
        "球団"
      ],
      [
        "団員",
        "anggota kelompok & pemimpin kelompok",
        "団長"
      ],
      [
        "団結",
        "persatuan anggota & pembentukan kelompok",
        "結団"
      ],
      [
        "入団",
        "masuk anggota vs keluar dari kelompok",
        "退団"
      ],
      [
        "団体",
        "organisasi serikat & perundingan bersama",
        "団交"
      ]
    ],
    "categories": [
      {
        "name": "1. Kelompok dan organisasi",
        "jukugos": [
          {
            "word": "団体",
            "reading": "だんたい",
            "meaning": "kelompok",
            "unsur": [
              {
                "jokugo": "団",
                "arti": "kelompok, kumpulan"
              },
              {
                "jokugo": "体",
                "arti": "kesatuan, badan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 団 dan 体 menjadi 団体, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sekumpulan orang yang membentuk suatu kesatuan untuk tujuan atau kegiatan tertentu.”"
          },
          {
            "word": "集団",
            "reading": "しゅうだん",
            "meaning": "kelompok",
            "unsur": [
              {
                "jokugo": "集",
                "arti": "berkumpul"
              },
              {
                "jokugo": "団",
                "arti": "kelompok"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 集 dan 団 menjadi 集団, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sekumpulan orang atau makhluk yang berkumpul dan dipandang sebagai satu kelompok.”"
          },
          {
            "word": "一団",
            "reading": "いちだん",
            "meaning": "kelompok",
            "unsur": [
              {
                "jokugo": "一",
                "arti": "satu"
              },
              {
                "jokugo": "団",
                "arti": "kelompok, kumpulan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 一 dan 団 menjadi, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “satu kumpulan orang atau benda yang dipandang sebagai satu kesatuan.”"
          },
          {
            "word": "楽団",
            "reading": "がくだん",
            "meaning": "kelompok musik",
            "unsur": [
              {
                "jokugo": "楽",
                "arti": "musik"
              },
              {
                "jokugo": "団",
                "arti": "kelompok"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 楽 dan 団 menjadi 楽団, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kelompok pemain musik yang tampil atau bermain bersama.”"
          },
          {
            "word": "球団",
            "reading": "きゅうだん",
            "meaning": "tim olahraga",
            "unsur": [
              {
                "jokugo": "球",
                "arti": "bola"
              },
              {
                "jokugo": "団",
                "arti": "kelompok"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 球 dan 団 menjadi 球団, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “organisasi tim olahraga bola, terutama tim bisbol profesional dalam penggunaan umum bahasa Jepang.”"
          },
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
            "penjelasan": "Hubungan makna antara kanji 財 dan 団 menjadi 財団, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “badan atau organisasi yang dibentuk dengan kekayaan yang diperuntukkan bagi tujuan tertentu.”"
          }
        ]
      },
      {
        "name": "2. Anggota dan kegiatan kelompok",
        "jukugos": [
          {
            "word": "団員",
            "reading": "だんいん",
            "meaning": "anggota",
            "unsur": [
              {
                "jokugo": "団",
                "arti": "kelompok"
              },
              {
                "jokugo": "員",
                "arti": "anggota"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 団 dan 員 menjadi 団員, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “orang yang menjadi anggota suatu kelompok.”"
          },
          {
            "word": "団長",
            "reading": "だんちょう",
            "meaning": "pemimpin kelompok",
            "unsur": [
              {
                "jokugo": "団",
                "arti": "kelompok"
              },
              {
                "jokugo": "長",
                "arti": "kepala, pemimpin"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 団 dan 長 menjadi 団長, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “orang yang memimpin suatu kelompok.”"
          },
          {
            "word": "団結",
            "reading": "だんけつ",
            "meaning": "persatuan",
            "unsur": [
              {
                "jokugo": "団",
                "arti": "kelompok, menjadi satu"
              },
              {
                "jokugo": "結",
                "arti": "mengikat, menyatukan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 団 dan 結 menjadi 団結, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan anggota kelompok bersatu untuk mencapai tujuan bersama.”"
          },
          {
            "word": "結団",
            "reading": "けつだん",
            "meaning": "pembentukan kelompok",
            "unsur": [
              {
                "jokugo": "結",
                "arti": "membentuk, menyatukan"
              },
              {
                "jokugo": "団",
                "arti": "kelompok"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 結 dan 団 menjadi 結団, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan membentuk suatu kelompok untuk menjalankan tujuan tertentu.”"
          },
          {
            "word": "入団",
            "reading": "にゅうだん",
            "meaning": "bergabung dengan kelompok",
            "unsur": [
              {
                "jokugo": "入",
                "arti": "masuk"
              },
              {
                "jokugo": "団",
                "arti": "kelompok"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 入 dan 団 menjadi 入団, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan masuk atau menjadi anggota suatu kelompok.”"
          },
          {
            "word": "退団",
            "reading": "たいだん",
            "meaning": "keluar dari kelompok",
            "unsur": [
              {
                "jokugo": "退",
                "arti": "mundur, meninggalkan"
              },
              {
                "jokugo": "団",
                "arti": "kelompok"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 退 dan 団 menjadi 退団, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan berhenti menjadi anggota suatu kelompok.”"
          },
          {
            "word": "団交",
            "reading": "だんこう",
            "meaning": "perundingan bersama",
            "unsur": [
              {
                "jokugo": "団",
                "arti": "kelompok, organisasi"
              },
              {
                "jokugo": "交",
                "arti": "berhubungan, saling berinteraksi"
              }
            ],
            "penjelasan": "Hubungan makna unsur 団 dan 交 dalam 団交 dipahami melalui makna kata secara keseluruhan, yaitu “perundingan antara serikat pekerja dan pihak pemberi kerja mengenai syarat kerja atau persoalan ketenagakerjaan.”"
          }
        ]
      },
      {
        "name": "3. Makanan",
        "jukugos": [
          {
            "word": "団子",
            "reading": "だんご",
            "meaning": "dango",
            "unsur": [
              {
                "jokugo": "団",
                "arti": "bulat, gumpalan"
              },
              {
                "jokugo": "子",
                "arti": "unsur pembentuk nama benda kecil dalam kata ini"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 団 dan 子 menjadi 団子, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “makanan dari adonan tepung yang dibentuk menjadi bulatan kecil.”"
          }
        ]
      },
      {
        "name": "4. Alas Tidur",
        "jukugos": [
          {
            "word": "布団",
            "reading": "ふとん",
            "meaning": "kasur Jepang",
            "unsur": [
              {
                "jokugo": "布",
                "arti": "kain"
              },
              {
                "jokugo": "団",
                "arti": "unsur penulisan dalam kata 布団"
              }
            ],
            "penjelasan": "Hubungan makna unsur 布 dan 団 dalam 布団 dipahami melalui makna kata secara keseluruhan, yaitu “perlengkapan tidur Jepang berupa alas atau penutup tidur berisi bahan pengisi.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"出発します\", \"団長が\", \"来た後で\", \"バスで\"]",
        "correctOrder": "[\"団長が\", \"来た後で\", \"バスで\", \"出発します\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 団長が来た後で、バスで出発します。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"お茶を\", \"団子を\", \"飲みます\", \"食べないで\"]",
        "correctOrder": "[\"団子を\", \"食べないで\", \"お茶を\", \"飲みます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 団子を食べないで、お茶を飲みます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"買う\", \"来月\", \"布団を\", \"予定です\"]",
        "correctOrder": "[\"来月\", \"布団を\", \"買う\", \"予定です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来月、布団を買う予定です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"歌う\", \"この楽団で\", \"つもりです\", \"友だちと\"]",
        "correctOrder": "[\"この楽団で\", \"友だちと\", \"歌う\", \"つもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: この楽団で友だちと歌うつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"海へ\", \"集まれば\", \"出かけられます\", \"団員が\"]",
        "correctOrder": "[\"団員が\", \"集まれば\", \"海へ\", \"出かけられます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 団員が集まれば、海へ出かけられます。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"集団\", \"団子\", \"布団\", \"団員\", \"退団\", \"球団\", \"団結\", \"団体\", \"入団\", \"団長\", \"楽団\"]",
        "groups": "[{\"name\": \"1. Kelompok dan organisasi\", \"category\": \"1. Kelompok dan organisasi\", \"correctWords\": [\"団体\", \"集団\", \"楽団\", \"球団\"], \"items\": [\"団体\", \"集団\", \"楽団\", \"球団\"], \"1. Kelompok dan organisasi\": [\"団体\", \"集団\", \"楽団\", \"球団\"]}, {\"name\": \"2. Anggota dan kegiatan kelompok\", \"category\": \"2. Anggota dan kegiatan kelompok\", \"correctWords\": [\"団員\", \"団長\", \"団結\", \"入団\", \"退団\"], \"items\": [\"団員\", \"団長\", \"団結\", \"入団\", \"退団\"], \"2. Anggota dan kegiatan kelompok\": [\"団員\", \"団長\", \"団結\", \"入団\", \"退団\"]}, {\"name\": \"3. Makanan\", \"category\": \"3. Makanan\", \"correctWords\": [\"団子\"], \"items\": [\"団子\"], \"3. Makanan\": [\"団子\"]}, {\"name\": \"4. Alas Tidur\", \"category\": \"4. Alas Tidur\", \"correctWords\": [\"布団\"], \"items\": [\"布団\"], \"4. Alas Tidur\": [\"布団\"]}]",
        "explanation": "Kunci Jawaban:\n1. Kelompok dan organisasi: 団体・集団・楽団・球団\n2. Anggota dan kegiatan kelompok: 団員・団長・団結・入団・退団\n3. Makanan: 団子\n4. Alas Tidur: 布団"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “kelompok orang yang memainkan musik bersama”?",
        "options": "[\"楽団\", \"団子\", \"布団\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 楽団"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “orang yang menjadi anggota suatu kelompok”?",
        "options": "[\"退団\", \"団員\", \"団結\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 団員"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “orang yang memimpin suatu kelompok”?",
        "options": "[\"集団\", \"団体\", \"団長\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 団長"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “masuk menjadi anggota suatu kelompok”?",
        "options": "[\"入団\", \"退団\", \"団子\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 入団"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “berhenti menjadi anggota suatu kelompok”?",
        "options": "[\"団員\", \"退団\", \"団結\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 退団"
      },
      {
        "type": "fill",
        "question": "（　　　）が足りなければ、歌の練習はできません。",
        "options": "[\"布団\", \"団子\", \"団員\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 団員"
      },
      {
        "type": "fill",
        "question": "（　　　）を干した後で、部屋を掃除します。",
        "options": "[\"布団\", \"球団\", \"団長\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 布団"
      },
      {
        "type": "fill",
        "question": "みんなで（　　　）すれば、勝てるでしょう。",
        "options": "[\"布団\", \"団結\", \"団子\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 団結"
      },
      {
        "type": "fill",
        "question": "来月、（　　　）の演奏を聞く予定です。",
        "options": "[\"団子\", \"布団\", \"楽団\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 楽団"
      },
      {
        "type": "fill",
        "question": "選手は今の（　　　）を退団する予定です。",
        "options": "[\"球団\", \"団子\", \"布団\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 球団"
      }
    ]
  },
  {
    "id": 3270,
    "character": "組",
    "romaji": "SO / ku(mu), kumi",
    "meaning": "Menyusun atau membentuk kelompok",
    "baseMeaning": "Menunjukkan penyusunan beberapa unsur menjadi satu kesatuan atau kelompok",
    "bushuu": "糸",
    "onyomi": "ソ",
    "kunyomi": "く・む、くみ",
    "examples": [
      {
        "japanese": "毎晩、家族と居間でこの番組を見た後で、自分の部屋で寝ます。",
        "romaji": "Maiban, kazoku to ima de kono bangumi o mita ato de, jibun no heya de nemasu.",
        "translation": "Setiap malam, setelah menonton program ini bersama keluarga di ruang keluarga, saya tidur di kamar sendiri."
      },
      {
        "japanese": "あしたの授業で、先生が教えたとおりに、赤い糸で組紐を作ります。",
        "romaji": "Ashita no jugyō de, sensei ga oshieta tōri ni, akai ito de kumihimo o tsukurimasu.",
        "translation": "Pada pelajaran besok, saya akan membuat tali anyaman dari benang merah sesuai yang diajarkan guru."
      },
      {
        "japanese": "来週の月曜日、会社の会議室で組合の人に会う予定です。",
        "romaji": "Raishū no getsuyōbi, kaisha no kaigishitsu de kumiai no hito ni au yotei desu.",
        "translation": "Senin minggu depan, saya berencana bertemu anggota perkumpulan/serikat di ruang rapat perusahaan."
      },
      {
        "japanese": "来月の発表で間違えないように、この組織の名前を覚えておきます。",
        "romaji": "Raigetsu no happyō de machigaenai yō ni, kono soshiki no namae o oboete okimasu.",
        "translation": "Agar tidak salah pada presentasi bulan depan, saya menghafal nama organisasi ini terlebih dahulu."
      },
      {
        "japanese": "あしたの夜、家でゆっくりこの組曲を聞くつもりです。",
        "romaji": "Ashita no yoru, ie de yukkuri kono kumikyoku o kiku tsumori desu.",
        "translation": "Besok malam, saya berencana mendengarkan suita musik ini dengan santai di rumah."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 組 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 番組、組合、dan 労組?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antar jukugo yang mengandung kanji 組?"
    ],
    "crossLinks": [
      [
        "組織",
        "susunan organisasi & perkumpulan anggota",
        "組合"
      ],
      [
        "組合",
        "perkumpulan umum & serikat buruh",
        "労組"
      ],
      [
        "組織",
        "struktur organisasi & perubahan susunan",
        "改組"
      ],
      [
        "番組",
        "susunan acara & rangkaian lagu",
        "組曲"
      ],
      [
        "組曲",
        "rangkaian karya & komposisi unsur",
        "組成"
      ]
    ],
    "categories": [
      {
        "name": "1. Organisasi",
        "jukugos": [
          {
            "word": "組織",
            "reading": "そしき",
            "meaning": "organisasi",
            "unsur": [
              {
                "jokugo": "組",
                "arti": "menyusun, menggabungkan"
              },
              {
                "jokugo": "織",
                "arti": "menenun, menyusun jalinan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 組 dan 織 menjadi 組織, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kesatuan yang tersusun dari bagian atau orang dengan hubungan dan fungsi tertentu.”"
          },
          {
            "word": "組合",
            "reading": "くみあい",
            "meaning": "perkumpulan",
            "unsur": [
              {
                "jokugo": "組",
                "arti": "menggabungkan, membentuk kelompok"
              },
              {
                "jokugo": "合",
                "arti": "bergabung, menjadi satu"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 組 dan 合 menjadi 組合, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perkumpulan yang dibentuk oleh orang-orang dengan kepentingan atau tujuan bersama.”"
          },
          {
            "word": "労組",
            "reading": "ろうそ",
            "meaning": "serikat buruh",
            "unsur": [
              {
                "jokugo": "労",
                "arti": "mewakili 労働, kerja atau pekerja"
              },
              {
                "jokugo": "組",
                "arti": "mewakili 組合, perkumpulan"
              }
            ],
            "penjelasan": "Hubungan makna unsur 労 dan 組 dalam 労組 dipahami melalui makna kata secara keseluruhan, yaitu “organisasi pekerja yang memperjuangkan kepentingan bersama.”"
          },
          {
            "word": "改組",
            "reading": "かいそ",
            "meaning": "reorganisasi",
            "unsur": [
              {
                "jokugo": "改",
                "arti": "mengubah, memperbarui"
              },
              {
                "jokugo": "組",
                "arti": "susunan organisasi"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 改 dan 組 menjadi 改組, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan mengubah susunan atau bentuk suatu organisasi.”"
          }
        ]
      },
      {
        "name": "2. Susunan",
        "jukugos": [
          {
            "word": "番組",
            "reading": "ばんぐみ",
            "meaning": "program",
            "unsur": [
              {
                "jokugo": "番",
                "arti": "urutan, giliran"
              },
              {
                "jokugo": "組",
                "arti": "susunan, kelompok"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 番 dan 組 menjadi 番組, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “susunan acara atau program yang disiarkan melalui televisi atau radio.”"
          },
          {
            "word": "組曲",
            "reading": "くみきょく",
            "meaning": "suita",
            "unsur": [
              {
                "jokugo": "組",
                "arti": "kumpulan yang dirangkai"
              },
              {
                "jokugo": "曲",
                "arti": "lagu, komposisi musik"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 組 dan 曲 menjadi 組曲, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “karya musik yang tersusun atas beberapa bagian atau lagu yang menjadi satu rangkaian.”"
          },
          {
            "word": "組成",
            "reading": "そせい",
            "meaning": "komposisi",
            "unsur": [
              {
                "jokugo": "組",
                "arti": "menyusun, menggabungkan"
              },
              {
                "jokugo": "成",
                "arti": "membentuk, menjadi"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 組 dan 成 menjadi 組成, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “susunan unsur atau bagian yang membentuk suatu keseluruhan.”"
          }
        ]
      },
      {
        "name": "3. Anyaman",
        "jukugos": [
          {
            "word": "組紐",
            "reading": "くみひも",
            "meaning": "tali anyaman",
            "unsur": [
              {
                "jokugo": "組",
                "arti": "menganyam, menyilangkan"
              },
              {
                "jokugo": "紐",
                "arti": "tali"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 組 dan 紐 menjadi 組紐, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tali yang dibuat dengan menganyam atau menyilangkan beberapa helai benang.”"
          }
        ]
      },
      {
        "name": "4. Kegiatan",
        "jukugos": [
          {
            "word": "取組",
            "reading": "とりくみ",
            "meaning": "upaya",
            "unsur": [
              {
                "jokugo": "取",
                "arti": "mengambil, menangani"
              },
              {
                "jokugo": "組",
                "arti": "menghadapi, bergulat dengan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 取 dan 組 menjadi 取組, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “upaya untuk mengerjakan suatu tugas atau menghadapi suatu persoalan dengan sungguh-sungguh.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"日本語を\", \"終わった後で\", \"勉強します\", \"番組が\"]",
        "correctOrder": "[\"番組が\", \"終わった後で\", \"日本語を\", \"勉強します\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 番組が終わった後で、日本語を勉強します。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"買って\", \"赤い組紐を\", \"おきます\", \"二本\"]",
        "correctOrder": "[\"赤い組紐を\", \"二本\", \"買って\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 赤い組紐を二本買っておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"組合に\", \"来月から\", \"つもりです\", \"入る\"]",
        "correctOrder": "[\"来月から\", \"組合に\", \"入る\", \"つもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 来月から組合に入るつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"予定です\", \"この組曲を\", \"ピアノで\", \"弾く\"]",
        "correctOrder": "[\"この組曲を\", \"ピアノで\", \"弾く\", \"予定です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: この組曲をピアノで弾く予定です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"仕事も\", \"会社の組織が\", \"変わります\", \"変われば\"]",
        "correctOrder": "[\"会社の組織が\", \"変われば\", \"仕事も\", \"変わります\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 会社の組織が変われば、仕事も変わります。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"取組\", \"組紐\", \"組成\", \"改組\", \"組織\", \"組曲\", \"組合\", \"番組\", \"労組\"]",
        "groups": "[{\"name\": \"1. Organisasi\", \"category\": \"1. Organisasi\", \"correctWords\": [\"組織\", \"組合\", \"労組\", \"改組\"], \"items\": [\"組織\", \"組合\", \"労組\", \"改組\"], \"1. Organisasi\": [\"組織\", \"組合\", \"労組\", \"改組\"]}, {\"name\": \"2. Susunan\", \"category\": \"2. Susunan\", \"correctWords\": [\"番組\", \"組曲\", \"組成\"], \"items\": [\"番組\", \"組曲\", \"組成\"], \"2. Susunan\": [\"番組\", \"組曲\", \"組成\"]}, {\"name\": \"3. Anyaman\", \"category\": \"3. Anyaman\", \"correctWords\": [\"組紐\"], \"items\": [\"組紐\"], \"3. Anyaman\": [\"組紐\"]}, {\"name\": \"4. Kegiatan\", \"category\": \"4. Kegiatan\", \"correctWords\": [\"取組\"], \"items\": [\"取組\"], \"4. Kegiatan\": [\"取組\"]}]",
        "explanation": "Kunci Jawaban:\n1. Organisasi: 組織・組合・労組・改組\n2. Susunan: 番組・組曲・組成\n3. Anyaman: 組紐\n4. Kegiatan: 取組"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “kesatuan orang atau bagian yang tersusun dengan tujuan dan peran tertentu”?",
        "options": "[\"番組\", \"組曲\", \"組織\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 組織"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “acara yang disiarkan melalui televisi atau radio”?",
        "options": "[\"番組\", \"組紐\", \"労組\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 番組"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “karya musik yang terdiri atas beberapa bagian atau lagu”?",
        "options": "[\"改組\", \"組曲\", \"組合\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 組曲"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “tali yang dibuat dengan menganyam beberapa helai benang”?",
        "options": "[\"取組\", \"組成\", \"組紐\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 組紐"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “mengubah susunan suatu organisasi”?",
        "options": "[\"改組\", \"番組\", \"組曲\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 改組"
      },
      {
        "type": "fill",
        "question": "会議の前に、この（　　　）の名前を確かめておきます。",
        "options": "[\"組紐\", \"組曲\", \"組織\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 組織"
      },
      {
        "type": "fill",
        "question": "料理の（　　　）を見たとおりに、スープを作ります。",
        "options": "[\"労組\", \"番組\", \"組成\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 番組"
      },
      {
        "type": "fill",
        "question": "この（　　　）は切らないで、箱に入れてください。",
        "options": "[\"組紐\", \"組織\", \"組合\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 組紐"
      },
      {
        "type": "fill",
        "question": "仕事の問題があれば、（　　　）に相談します。",
        "options": "[\"組曲\", \"組紐\", \"労組\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 労組"
      },
      {
        "type": "fill",
        "question": "あしたの授業で、水の（　　　）を調べる予定です。",
        "options": "[\"番組\", \"組成\", \"組紐\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 組成"
      }
    ]
  },
  {
    "id": 3271,
    "character": "協",
    "romaji": "KYOU",
    "meaning": "Bekerja sama",
    "baseMeaning": "Menunjukkan kegiatan menyatukan tenaga atau menyesuaikan pendapat untuk mencapai tujuan bersama",
    "bushuu": "十",
    "onyomi": "キョウ",
    "kunyomi": "-",
    "examples": [
      {
        "japanese": "文化祭の準備で、みんなで協力すれば、教室の飾り付けが早く終わります。",
        "romaji": "Bunkasai no junbi de, minna de kyōryoku sureba, kyōshitsu no kazaritsuke ga hayaku owarimasu.",
        "translation": "Dalam persiapan festival budaya, jika semua bekerja sama, dekorasi kelas akan cepat selesai."
      },
      {
        "japanese": "来週、手紙を送る前に、インターネットで協会の住所を調べておきます。",
        "romaji": "Raishū, tegami o okuru mae ni, intānetto de kyōkai no jūsho o shirabete okimasu.",
        "translation": "Minggu depan, sebelum mengirim surat, saya akan mencari tahu alamat asosiasi lewat internet terlebih dahulu."
      },
      {
        "japanese": "金曜日の午後、会社の会議で来年の新しい計画を協議する予定です。",
        "romaji": "Kinyōbi no gogo, kaisha no kaigi de rainen no atarashii keikaku o kyōgi suru yotei desu.",
        "translation": "Jumat sore, dalam rapat perusahaan kami berencana mendiskusikan rencana baru untuk tahun depan."
      },
      {
        "japanese": "来月、二つの会社が協定を結んだ後で、新しい仕事を始めます。",
        "romaji": "Raigetsu, futatsu no kaisha ga kyōtei o musunda ato de, atarashii shigoto o hajimemasu.",
        "translation": "Bulan depan, setelah kedua perusahaan menandatangani perjanjian, mereka akan memulai pekerjaan baru."
      },
      {
        "japanese": "大学のグループ活動では、友だちの意見を聞いて、協調するようにしています。",
        "romaji": "Daigaku no gurūpu katsudō de wa, tomodachi no iken o kiite, kyōchō suru yō ni shite imasu.",
        "translation": "Dalam kegiatan kelompok di kampus, saya berusaha mendengarkan pendapat teman dan bekerja secara selaras."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 協 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 協会、協議、dan 協力?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antar jukugo yang mengandung kanji 協?"
    ],
    "crossLinks": [
      [
        "協力",
        "saling bantu tenaga & bersatu tujuan sama",
        "協同"
      ],
      [
        "協同",
        "kerja bersama & kolaborasi pembagian peran",
        "協働"
      ],
      [
        "協働",
        "kolaborasi peran & kerja sama usaha",
        "協業"
      ],
      [
        "協力",
        "bantuan langsung & dukungan kegiatan",
        "協賛"
      ],
      [
        "協調",
        "penyesuaian diri & hidup rukun selaras",
        "協和"
      ],
      [
        "協議",
        "perundingan bersama & penetapan kesepakatan",
        "協定"
      ],
      [
        "協定",
        "kesepakatan resmi & perjanjian pengatur",
        "協約"
      ],
      [
        "協約",
        "perjanjian pihak & kesepakatan antarnegara",
        "協商"
      ]
    ],
    "categories": [
      {
        "name": "1. Kerja sama",
        "jukugos": [
          {
            "word": "協力",
            "reading": "きょうりょく",
            "meaning": "kerja sama",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "bersama, menyatukan"
              },
              {
                "jokugo": "力",
                "arti": "tenaga, kekuatan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 力 menjadi 協力, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan saling membantu dengan menyatukan tenaga untuk mencapai tujuan.”"
          },
          {
            "word": "協同",
            "reading": "きょうどう",
            "meaning": "kerja sama",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "bekerja bersama"
              },
              {
                "jokugo": "同",
                "arti": "sama, bersama"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 同 menjadi 協同, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan beberapa pihak yang bersatu dan bekerja untuk tujuan yang sama.”"
          },
          {
            "word": "協働",
            "reading": "きょうどう",
            "meaning": "kolaborasi",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "bekerja bersama"
              },
              {
                "jokugo": "働",
                "arti": "bekerja"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 働 menjadi 協働, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan bekerja bersama dengan membagikan peran dan memberikan sumbangan masing-masing untuk tujuan bersama.”"
          },
          {
            "word": "協業",
            "reading": "きょうぎょう",
            "meaning": "kolaborasi usaha",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "bekerja bersama"
              },
              {
                "jokugo": "業",
                "arti": "pekerjaan, usaha"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 業 menjadi 協業, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kerja sama dalam pelaksanaan pekerjaan atau kegiatan usaha.”"
          },
          {
            "word": "協賛",
            "reading": "きょうさん",
            "meaning": "dukungan kegiatan",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "bersama, membantu"
              },
              {
                "jokugo": "賛",
                "arti": "menyetujui, mendukung"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 賛 menjadi 協賛, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “dukungan terhadap tujuan suatu kegiatan beserta bantuan untuk pelaksanaannya.”"
          }
        ]
      },
      {
        "name": "2. Keselarasan",
        "jukugos": [
          {
            "word": "協調",
            "reading": "きょうちょう",
            "meaning": "kerja sama yang selaras",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "menyesuaikan, menyatukan"
              },
              {
                "jokugo": "調",
                "arti": "menyelaraskan, mengatur"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 調 menjadi 協調, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sikap atau tindakan menyesuaikan diri dengan pihak lain agar dapat bekerja sama secara harmonis.”"
          },
          {
            "word": "協和",
            "reading": "きょうわ",
            "meaning": "keselarasan",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "selaras, sesuai"
              },
              {
                "jokugo": "和",
                "arti": "harmoni, rukun"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 和 menjadi 協和, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan beberapa pihak hidup atau bekerja secara rukun dan selaras.”"
          }
        ]
      },
      {
        "name": "3. Perundingan dan kesepakatan",
        "jukugos": [
          {
            "word": "協議",
            "reading": "きょうぎ",
            "meaning": "diskusi",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "bersama, menyatukan pendapat"
              },
              {
                "jokugo": "議",
                "arti": "membahas, merundingkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 議 menjadi 協議, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pembicaraan bersama untuk mempertimbangkan persoalan dan mencari keputusan.”"
          },
          {
            "word": "協定",
            "reading": "きょうてい",
            "meaning": "perjanjian",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "bersama, berdasarkan persetujuan"
              },
              {
                "jokugo": "定",
                "arti": "menetapkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 定 menjadi 協定, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kesepakatan yang ditetapkan bersama oleh beberapa pihak.”"
          },
          {
            "word": "協約",
            "reading": "きょうやく",
            "meaning": "perjanjian",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "bersama, berdasarkan persetujuan"
              },
              {
                "jokugo": "約",
                "arti": "janji, perjanjian"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 約 menjadi 協約, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perjanjian yang dibuat bersama untuk mengatur hubungan atau tindakan pihak-pihak yang terlibat.”"
          },
          {
            "word": "協商",
            "reading": "きょうしょう",
            "meaning": "kesepakatan antarnegara",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "berunding bersama"
              },
              {
                "jokugo": "商",
                "arti": "membicarakan, merundingkan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 商 menjadi 協商, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kesepakatan untuk menyesuaikan kepentingan dan membangun hubungan baik, terutama antara dua negara atau lebih.”"
          }
        ]
      },
      {
        "name": "4. Organisasi bersama",
        "jukugos": [
          {
            "word": "協会",
            "reading": "きょうかい",
            "meaning": "asosiasi",
            "unsur": [
              {
                "jokugo": "協",
                "arti": "bekerja bersama"
              },
              {
                "jokugo": "会",
                "arti": "perkumpulan"
              }
            ],
            "penjelasan": "Hubungan makna antara kanji 協 dan 会 menjadi 協会, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “organisasi yang dibentuk oleh orang atau pihak dengan tujuan yang sama dan dijalankan melalui kerja sama.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"協力するように\", \"机を運ぶときは\", \"してください\", \"二人で\"]",
        "correctOrder": "[\"机を運ぶときは\", \"二人で\", \"協力するように\", \"してください\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 机を運ぶときは、二人で協力するようにしてください。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"行く\", \"あしたの午後\", \"協会へ\", \"予定です\"]",
        "correctOrder": "[\"あしたの午後\", \"協会へ\", \"行く\", \"予定です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: あしたの午後、協会へ行く予定です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"結果を\", \"協議した後で\", \"知らせます\", \"みんなに\"]",
        "correctOrder": "[\"協議した後で\", \"結果を\", \"みんなに\", \"知らせます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 協議した後で、結果をみんなに知らせます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"読んで\", \"今夜\", \"協定の内容を\", \"おきます\"]",
        "correctOrder": "[\"今夜\", \"協定の内容を\", \"読んで\", \"おきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 今夜、協定の内容を読んでおきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"つもりです\", \"周りの人と\", \"仕事を続ける\", \"協調して\"]",
        "correctOrder": "[\"周りの人と\", \"協調して\", \"仕事を続ける\", \"つもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 周りの人と協調して仕事を続けるつもりです。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"協議\", \"協力\", \"協調\", \"協同\", \"協会\", \"協約\", \"協定\", \"協和\", \"協働\", \"協賛\"]",
        "groups": "[{\"name\": \"1. Kerja sama\", \"category\": \"1. Kerja sama\", \"correctWords\": [\"協力\", \"協同\", \"協働\", \"協賛\"], \"items\": [\"協力\", \"協同\", \"協働\", \"協賛\"], \"1. Kerja sama\": [\"協力\", \"協同\", \"協働\", \"協賛\"]}, {\"name\": \"2. Keselarasan\", \"category\": \"2. Keselarasan\", \"correctWords\": [\"協調\", \"協和\"], \"items\": [\"協調\", \"協和\"], \"2. Keselarasan\": [\"協調\", \"協和\"]}, {\"name\": \"3. Perundingan dan kesepakatan\", \"category\": \"3. Perundingan dan kesepakatan\", \"correctWords\": [\"協議\", \"協定\", \"協約\"], \"items\": [\"協議\", \"協定\", \"協約\"], \"3. Perundingan dan kesepakatan\": [\"協議\", \"協定\", \"協約\"]}, {\"name\": \"4. Organisasi bersama\", \"category\": \"4. Organisasi bersama\", \"correctWords\": [\"協会\"], \"items\": [\"協会\"], \"4. Organisasi bersama\": [\"協会\"]}]",
        "explanation": "Kunci Jawaban:\n1. Kerja sama: 協力・協同・協働・協賛\n2. Keselarasan: 協調・協和\n3. Perundingan dan kesepakatan: 協議・協定・協約\n4. Organisasi bersama: 協会"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “menyatukan tenaga dan saling membantu”?",
        "options": "[\"協力\", \"協会\", \"協商\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 協力"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “membahas persoalan bersama untuk mencari keputusan”?",
        "options": "[\"協和\", \"協議\", \"協賛\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 協議"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “perkumpulan yang dibentuk untuk tujuan bersama”?",
        "options": "[\"協定\", \"協約\", \"協会\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 協会"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “mendukung tujuan dan pelaksanaan suatu kegiatan”?",
        "options": "[\"協賛\", \"協和\", \"協議\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 協賛"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “menyesuaikan diri dengan pihak lain agar dapat bekerja secara selaras”?",
        "options": "[\"協会\", \"協調\", \"協商\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 協調"
      },
      {
        "type": "fill",
        "question": "一人で運ばないで、二人で（　　　）してください。",
        "options": "[\"協会\", \"協力\", \"協和\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 協力"
      },
      {
        "type": "fill",
        "question": "スポーツの（　　　）に手紙を送る予定です。",
        "options": "[\"協議\", \"協定\", \"協会\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 協会"
      },
      {
        "type": "fill",
        "question": "両社で（　　　）した後で、場所を決めます。",
        "options": "[\"協議\", \"協会\", \"協和\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 協議"
      },
      {
        "type": "fill",
        "question": "両国は旅行について（　　　）を結ぶ予定です。",
        "options": "[\"協力\", \"協定\", \"協会\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 協定"
      },
      {
        "type": "fill",
        "question": "この会社は町のお祭りに（　　　）する予定です。",
        "options": "[\"協会\", \"協和\", \"協賛\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 協賛"
      }
    ]
  }
];

// =============================================================
// MAIN SEED FUNCTION
// =============================================================
async function seedModul10() {
  console.log("=============================================================");
  console.log("🚀 MEMULAI SEEDING STRICT MODUL 10 (係・制・団・組・協)");
  console.log("=============================================================\n");

  // 1. Pastikan Modul 10 memiliki judul dan tujuan pembelajaran yang tepat
  await prisma.module.upsert({
    where: { id: 564 },
    update: {
      title: "MODUL 10: MASYARAKAT DAN ORGANISASI",
      tujuanPembelajaran:
        "Mahasiswa mampu:\n- Memahami konsep masyarakat dan organisasi\n- Mengidentifikasi hubungan makna antar-kanji sosial\n- Menganalisis pembentukan jukugo sosial\n- Menyusun semantic graph sosial\n- Menggunakan jukugo dalam konteks kemasyarakatan"
    },
    create: {
      id: 564,
      title: "MODUL 10: MASYARAKAT DAN ORGANISASI",
      tujuanPembelajaran:
        "Mahasiswa mampu:\n- Memahami konsep masyarakat dan organisasi\n- Mengidentifikasi hubungan makna antar-kanji sosial\n- Menganalisis pembentukan jukugo sosial\n- Menyusun semantic graph sosial\n- Menggunakan jukugo dalam konteks kemasyarakatan"
    }
  });
  console.log("✅ Modul 564: MODUL 10: MASYARAKAT DAN ORGANISASI siap.");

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

  // 3. Pastikan UserModuleProgress untuk seluruh user terdaftar di Modul 564
  const allUsers = await prisma.user.findMany({ select: { id: true } });
  for (const u of allUsers) {
    const existingUMP = await prisma.userModuleProgress.findUnique({
      where: {
        userId_moduleId: {
          userId: u.id,
          moduleId: 564
        }
      }
    });
    if (!existingUMP) {
      await prisma.userModuleProgress.create({
        data: {
          userId: u.id,
          moduleId: 564,
          isCompleted: false,
          isLocked: false,
          progressPercent: 0
        }
      });
    }
  }

  // 4. Proses Seeding Kanji Modul 10 secara sekuensial (係・制・団・組・協)
  console.log("\n📚 Memulai pemrosesan 5 Kanji Utama Modul 10...");

  const ORDER_CANONICAL = ["係", "制", "団", "組", "協"];

  for (const char of ORDER_CANONICAL) {
    const data = MODUL_10_DATA.find((k) => k.character === char)!;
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
          moduleId: 564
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
          moduleId: 564
        }
      });
    }

    const kanjiId = kanji.id;
    console.log(`  ✓ Data dasar kanji '${char}' tersimpan (ID: ${kanjiId}, moduleId: 564)`);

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

    // 4c. Bersihkan relasi lama kanji ini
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
  console.log("🔍 VALIDASI HASIL DATABASE MODUL 10");
  console.log("=============================================================");

  const mod10 = await prisma.module.findUnique({
    where: { id: 564 },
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

  if (!mod10) {
    throw new Error("Modul 564 tidak ditemukan di DB!");
  }

  console.log(`Modul ID: ${mod10.id} | Judul: ${mod10.title}`);
  console.log("Urutan Kanji Tersimpan di Database:");
  mod10.kanjis.forEach((k, index) => {
    const qCounts: Record<string, number> = {};
    k.quizzes.forEach((q) => { qCounts[q.type] = (qCounts[q.type] || 0) + 1; });
    const badSR = k.semanticRelations.filter((sr) => sr.nodes.length < 2).length;
    console.log(
      `  [${index + 1}] Kanji: ${k.character} (ID: ${k.id}) -> ` +
        `Jukugo: ${k.jukugos.length}, Membaca: ${k.examples.length}, Refleksi: ${k.masterRefleksi.length}, ` +
        `Kuis: ${JSON.stringify(qCounts)}, Edges: ${k.graphEdges.length}, SemanticRel: ${k.semanticRelations.length} (broken=${badSR})`
    );
  });

  const actualOrder = mod10.kanjis.map((k) => k.character).join("・");
  const expectedOrder = "係・制・団・組・協";
  if (actualOrder === expectedOrder) {
    console.log(`\n🎉 URUTAN KANJI TEPAT & SEMPURNA: ${actualOrder}`);
  } else {
    console.warn(`\n⚠️ URUTAN KANJI ID: Aktual=${actualOrder}, Kanonik=${expectedOrder}`);
  }

  console.log("\n=== SEEDING MODUL 10 SELESAI DENGAN SUKSES ===");
}

seedModul10()
  .catch((err) => {
    console.error("❌ Gagal saat melakukan seeding Modul 10:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
