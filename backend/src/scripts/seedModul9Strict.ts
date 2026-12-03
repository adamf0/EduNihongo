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
    character: "万",
    romaji: "MAN, BAN / yorozu",
    meaning: "sepuluh ribu, banyak, segala",
    bushuu: "一",
    onyomi: "マン、バン",
    kunyomi: "よろず",
    baseMeaning: "sepuluh ribu, segala macam, banyak hal"
  },
  {
    character: "五",
    romaji: "GO / itsu(tsu)",
    meaning: "lima",
    bushuu: "二",
    onyomi: "ゴ",
    kunyomi: "いつ、いつ・つ",
    baseMeaning: "lima, bilangan lima"
  },
  {
    character: "可",
    romaji: "KA",
    meaning: "boleh, dapat, mungkin",
    bushuu: "口",
    onyomi: "カ",
    kunyomi: "-",
    baseMeaning: "dapat, boleh, memungkinkan"
  },
  {
    character: "性",
    romaji: "SEI, SHOU",
    meaning: "sifat, karakteristik, gender",
    bushuu: "忄",
    onyomi: "セイ、ショウ",
    kunyomi: "-",
    baseMeaning: "sifat alamiah, karakteristik, hakikat"
  },
  {
    character: "才",
    romaji: "SAI",
    meaning: "bakat, kecakapan, usia",
    bushuu: "手",
    onyomi: "サイ",
    kunyomi: "-",
    baseMeaning: "bakat, kepandaian, kecakapan"
  },
  {
    character: "敬",
    romaji: "KEI / uyama(u)",
    meaning: "hormat, menghormati",
    bushuu: "攴",
    onyomi: "ケイ",
    kunyomi: "うやま・う",
    baseMeaning: "menghormati, rasa hormat yang mendalam"
  },
  {
    character: "激",
    romaji: "GEKI / hage(shii)",
    meaning: "hebat, kuat, intens, menggugah",
    bushuu: "氵",
    onyomi: "ゲキ",
    kunyomi: "は・げしい",
    baseMeaning: "kuat, hebat, menggugah emosi"
  },
  {
    character: "願",
    romaji: "GAN / nega(u)",
    meaning: "memohon, berharap, keinginan",
    bushuu: "頁",
    onyomi: "ガン",
    kunyomi: "ねが・う",
    baseMeaning: "memohon, mengajukan keinginan, berdoa"
  }
];

// -------------------------------------------------------------
// MODUL 9 DATA (感 ・ 覚 ・ 志 ・ 能 ・ 愛)
// -------------------------------------------------------------
const MODUL_9_DATA: KanjiData[] = [
  {
    "id": 3260,
    "character": "感",
    "romaji": "KAN",
    "meaning": "Merasakan, perasaan",
    "baseMeaning": "Menunjukkan perasaan atau tanggapan yang muncul ketika seseorang menerima suatu kesan atau rangsangan",
    "bushuu": "心",
    "onyomi": "カン",
    "kunyomi": "-",
    "examples": [
      {
        "japanese": "発表の前に、この本の感想をノートに書いておきます。",
        "romaji": "Happyō no mae ni, kono hon no kansō o nōto ni kaite okimasu.",
        "translation": "Sebelum presentasi, saya akan menuliskan kesan tentang buku ini di buku catatan terlebih dahulu."
      },
      {
        "japanese": "お世話になった先生に、感謝の気持ちを伝えるつもりです。",
        "romaji": "Osewa ni natta sensei ni, kansha no kimochi o tsutaeru tsumori desu.",
        "translation": "Saya berencana untuk menyampaikan rasa terima kasih kepada guru yang telah banyak membantu saya."
      },
      {
        "japanese": "友だちの意見に共感したら、自分の考えも話したほうがいいです。",
        "romaji": "Tomodachi no iken ni kyōkan shitara, jibun no kangae mo hanashita hō ga ii desu.",
        "translation": "Jika berempati dengan pendapat teman, sebaiknya kamu juga menyampaikan pemikiranmu sendiri."
      },
      {
        "japanese": "この映画を見れば、きっと感動するでしょう。",
        "romaji": "Kono eiga o mireba, kitto kandō suru deshō.",
        "translation": "Jika menonton film ini, kamu pasti akan terkesan/tersentuh."
      },
      {
        "japanese": "自分の感情を言葉で伝えられるように、毎日日記を書いています。",
        "romaji": "Jibun no kanjō o kotoba de tsutaerareru yō ni, mainichi nikki o kaite imasu.",
        "translation": "Saya menulis buku harian setiap hari agar dapat menyampaikan perasaan saya dengan kata-kata."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 感 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 感情、感心、dan 感覚?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antar jukugo yang mengandung kanji 感?"
    ],
    "crossLinks": [
      [
        "感情",
        "keadaan emosi batin & ketergerakan hati",
        "感動"
      ],
      [
        "感動",
        "tersentuh mendalam vs kekaguman budi",
        "感心"
      ],
      [
        "感激",
        "terharu tergugah & rasa terima kasih mendalam",
        "感謝"
      ],
      [
        "共感",
        "empati perasaan & kesamaan pendapat",
        "同感"
      ],
      [
        "共感",
        "merasakan bersama vs antipati penolakan",
        "反感"
      ],
      [
        "予感",
        "firasat masa depan & intuisi langsung",
        "直感"
      ],
      [
        "感想",
        "kesan pemikiran & impresi positif",
        "好感"
      ],
      [
        "感覚",
        "persepsi indra batin & sensasi fisik tubuh",
        "体感"
      ]
    ],
    "categories": [
      {
        "name": "1. Perasaan",
        "jukugos": [
          {
            "word": "感情",
            "reading": "かんじょう",
            "meaning": "emosi",
            "unsur": [
              {
                "jokugo": "感",
                "arti": "merasakan"
              },
              {
                "jokugo": "情",
                "arti": "perasaan, keadaan hati"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 感 dan 情 menjadi 感情, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan perasaan yang muncul dalam diri seseorang, seperti senang, sedih, marah, atau takut.”"
          },
          {
            "word": "感動",
            "reading": "かんどう",
            "meaning": "terkesan",
            "unsur": [
              {
                "jokugo": "感",
                "arti": "merasakan"
              },
              {
                "jokugo": "動",
                "arti": "bergerak, menggerakkan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 感 dan 動 menjadi 感動, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan yang tersentuh atau tergerak oleh sesuatu.”"
          },
          {
            "word": "感激",
            "reading": "かんげき",
            "meaning": "terkesan",
            "unsur": [
              {
                "jokugo": "感",
                "arti": "merasakan"
              },
              {
                "jokugo": "激",
                "arti": "kuat, hebat, menggugah"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 感 dan 激 menjadi 感激, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan yang tergugah dengan kuat, misalnya karena menerima kebaikan atau mengalami peristiwa yang sangat menyentuh hati.”"
          },
          {
            "word": "感心",
            "reading": "かんしん",
            "meaning": "terkesan",
            "unsur": [
              {
                "jokugo": "感",
                "arti": "merasakan, terkesan"
              },
              {
                "jokugo": "心",
                "arti": "hati, pikiran"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 感 dan 心 menjadi 感心, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan kagum atau terkesan terhadap tindakan, kemampuan, atau sifat yang dinilai baik.”"
          },
          {
            "word": "感謝",
            "reading": "かんしゃ",
            "meaning": "terima kasih",
            "unsur": [
              {
                "jokugo": "感",
                "arti": "merasakan"
              },
              {
                "jokugo": "謝",
                "arti": "berterima kasih"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 感 dan 謝 menjadi 感謝, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan menghargai kebaikan atau bantuan yang diterima dan rasa terima kasih atas kebaikan tersebut.”"
          },
          {
            "word": "共感",
            "reading": "きょうかん",
            "meaning": "empati",
            "unsur": [
              {
                "jokugo": "共",
                "arti": "bersama, berbagi"
              },
              {
                "jokugo": "感",
                "arti": "merasakan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 共 dan 感 menjadi 共感, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kemampuan memahami dan ikut merasakan perasaan atau pemikiran orang lain.”"
          },
          {
            "word": "同感",
            "reading": "どうかん",
            "meaning": "saya setuju dengan anda",
            "unsur": [
              {
                "jokugo": "同",
                "arti": "sama"
              },
              {
                "jokugo": "感",
                "arti": "perasaan, tanggapan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 同 dan 感 menjadi 同感, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan atau pendapat yang sama dengan orang lain.”"
          },
          {
            "word": "反感",
            "reading": "はんかん",
            "meaning": "antipasti",
            "unsur": [
              {
                "jokugo": "反",
                "arti": "berlawanan, menentang"
              },
              {
                "jokugo": "感",
                "arti": "perasaan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 反 dan 感 menjadi 反感, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan tidak suka atau menentang seseorang, pendapat, atau tindakan.”"
          }
        ]
      },
      {
        "name": "2. Kesan dan Pengalaman",
        "jukugos": [
          {
            "word": "感想",
            "reading": "かんそう",
            "meaning": "pikiran",
            "unsur": [
              {
                "jokugo": "感",
                "arti": "merasakan"
              },
              {
                "jokugo": "想",
                "arti": "memikirkan, membayangkan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 感 dan 想 menjadi 感想, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pikiran atau kesan yang muncul setelah mengalami sesuatu, misalnya membaca buku atau menonton film.”"
          },
          {
            "word": "好感",
            "reading": "こうかん",
            "meaning": "kesan positif",
            "unsur": [
              {
                "jokugo": "好",
                "arti": "baik, menyukai"
              },
              {
                "jokugo": "感",
                "arti": "perasaan, kesan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 好 dan 感 menjadi 好感, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kesan baik atau perasaan suka terhadap seseorang maupun sesuatu.”"
          },
          {
            "word": "実感",
            "reading": "じっかん",
            "meaning": "perasaan nyata",
            "unsur": [
              {
                "jokugo": "実",
                "arti": "nyata, sebenarnya"
              },
              {
                "jokugo": "感",
                "arti": "merasakan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 実 dan 感 menjadi 実感, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan bahwa sesuatu benar-benar nyata karena dialami atau dirasakan sendiri.”"
          }
        ]
      },
      {
        "name": "3. Firasat dan Intuisi",
        "jukugos": [
          {
            "word": "予感",
            "reading": "よかん",
            "meaning": "firasat",
            "unsur": [
              {
                "jokugo": "予",
                "arti": "sebelumnya, terlebih dahulu"
              },
              {
                "jokugo": "感",
                "arti": "merasakan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 予 dan 感 menjadi 予感, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan bahwa sesuatu akan terjadi sebelum peristiwa tersebut benar-benar terjadi.”"
          },
          {
            "word": "直感",
            "reading": "ちょっかん",
            "meaning": "intuisi",
            "unsur": [
              {
                "jokugo": "直",
                "arti": "langsung"
              },
              {
                "jokugo": "感",
                "arti": "merasakan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 直 dan 感 menjadi 直感, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “pemahaman atau perasaan yang muncul secara langsung tanpa melalui pertimbangan panjang.”"
          }
        ]
      },
      {
        "name": "4. Panca Indra",
        "jukugos": [
          {
            "word": "感覚",
            "reading": "かんかく",
            "meaning": "sensasi",
            "unsur": [
              {
                "jokugo": "感",
                "arti": "merasakan"
              },
              {
                "jokugo": "覚",
                "arti": "menyadari, menangkap melalui indra"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 感 dan 覚 menjadi 感覚, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kemampuan menerima dan merasakan rangsangan melalui indra.”"
          },
          {
            "word": "五感",
            "reading": "ごかん",
            "meaning": "panca indra",
            "unsur": [
              {
                "jokugo": "五",
                "arti": "lima"
              },
              {
                "jokugo": "感",
                "arti": "indra, kemampuan merasakan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 五 dan 感 menjadi 五感, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “lima kemampuan pengindraan, yaitu penglihatan, pendengaran, penciuman, pengecapan, dan perabaan.”"
          },
          {
            "word": "体感",
            "reading": "たいかん",
            "meaning": "sensasi yang dirasakan",
            "unsur": [
              {
                "jokugo": "体",
                "arti": "tubuh"
              },
              {
                "jokugo": "感",
                "arti": "merasakan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 体 dan 感 menjadi 体感, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “sensasi yang dirasakan secara langsung melalui tubuh, misalnya rasa panas, dingin, atau gerakan.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"書いておきます\", \"授業の前に\", \"映画の感想を\"]",
        "correctOrder": "[\"授業の前に\", \"映画の感想を\", \"書いておきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 授業の前に、映画の感想を書いておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"つもりです\", \"感謝の手紙を\", \"先生に\", \"書く\"]",
        "correctOrder": "[\"先生に\", \"感謝の手紙を\", \"書く\", \"つもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 先生に感謝の手紙を書くつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"話したほうがいいです\", \"自分の感情を\", \"落ち着いてから\"]",
        "correctOrder": "[\"落ち着いてから\", \"自分の感情を\", \"話したほうがいいです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 落ち着いてから、自分の感情を話したほうがいいです"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"この話を\", \"感激するでしょう\", \"聞けば\", \"きっと\"]",
        "correctOrder": "[\"この話を\", \"聞けば\", \"きっと\", \"感激するでしょう\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: この話を聞けば、きっと感激するでしょう。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"共感しました\", \"友だちの気持ちに\", \"話を聞いた後で\"]",
        "correctOrder": "[\"話を聞いた後で\", \"友だちの気持ちに\", \"共感しました\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 話を聞いた後で、友だちの気持ちに共感しました。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"直感\", \"感謝\", \"五感\", \"感想\", \"共感\", \"体感\", \"予感\", \"感激\", \"実感\", \"感情\", \"好感\"]",
        "groups": "[{\"name\": \"1. Perasaan\", \"category\": \"1. Perasaan\", \"correctWords\": [\"感謝\", \"共感\", \"感激\", \"感情\"], \"items\": [\"感謝\", \"共感\", \"感激\", \"感情\"], \"1. Perasaan\": [\"感謝\", \"共感\", \"感激\", \"感情\"]}, {\"name\": \"2. Kesan dan Pengalaman\", \"category\": \"2. Kesan dan Pengalaman\", \"correctWords\": [\"感想\", \"実感\", \"好感\"], \"items\": [\"感想\", \"実感\", \"好感\"], \"2. Kesan dan Pengalaman\": [\"感想\", \"実感\", \"好感\"]}, {\"name\": \"3. Firasat dan Intuisi\", \"category\": \"3. Firasat dan Intuisi\", \"correctWords\": [\"直感\", \"予感\"], \"items\": [\"直感\", \"予感\"], \"3. Firasat dan Intuisi\": [\"直感\", \"予感\"]}, {\"name\": \"4. Panca Indra\", \"category\": \"4. Panca Indra\", \"correctWords\": [\"五感\", \"体感\"], \"items\": [\"五感\", \"体感\"], \"4. Panca Indra\": [\"五感\", \"体感\"]}]",
        "explanation": "Kunci Jawaban:\n1. Perasaan: 感謝・共感・感激・感情\n2. Kesan dan Pengalaman: 感想・実感・好感\n3. Firasat dan Intuisi: 直感・予感\n4. Panca Indra: 五感・体感"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “perasaan yang sangat tergugah karena mengalami sesuatu yang menyentuh hati”?",
        "options": "[\"感覚\", \"感激\", \"予感\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 感激"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “memahami dan ikut merasakan perasaan orang lain”?",
        "options": "[\"反感\", \"感謝\", \"共感\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 共感"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “kesan atau pikiran setelah membaca buku atau menonton film”?",
        "options": "[\"感想\", \"五感\", \"感情\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 感想"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “perasaan bahwa sesuatu akan terjadi sebelum peristiwa itu terjadi”?",
        "options": "[\"実感\", \"予感\", \"好感\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 予感"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “lima kemampuan pengindraan manusia”?",
        "options": "[\"感動\", \"直感\", \"五感\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 五感"
      },
      {
        "type": "multiple",
        "question": "発表の前に、この本の（　　　）をノートに書いておきます。",
        "options": "[\"感想\", \"予感\", \"五感\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 感想"
      },
      {
        "type": "multiple",
        "question": "お世話になった先生に、（　　　）の気持ちを伝えるつもりです。",
        "options": "[\"反感\", \"感謝\", \"感覚\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 感謝"
      },
      {
        "type": "multiple",
        "question": "友だちの意見に（　　　）した後で、自分の考えを話しました。",
        "options": "[\"体感\", \"感情\", \"共感\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 共感"
      },
      {
        "type": "multiple",
        "question": "この映画を見れば、きっと（　　　）するでしょう。",
        "options": "[\"感動\", \"五感\", \"感想\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 感動"
      },
      {
        "type": "multiple",
        "question": "自分の（　　　）を言葉で伝えられるように、毎日日記を書いています。",
        "options": "[\"感謝\", \"感情\", \"直感\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 感情"
      }
    ]
  },
  {
    "id": 3261,
    "character": "覚",
    "romaji": "KAKU / obo(eru), sa(masu), sa(meru)",
    "meaning": "Mengingat atau menyadari",
    "baseMeaning": "Menunjukkan kegiatan mengingat, menyadari sesuatu, atau terbangun dari tidur",
    "bushuu": "見",
    "onyomi": "カク",
    "kunyomi": "おぼ・える、さ・ます、さ・める",
    "examples": [
      {
        "japanese": "授業の前に、五つの感覚について調べておきます。",
        "romaji": "Jugyō no mae ni, itsutsu no kankaku ni tsuite shirabete okimasu.",
        "translation": "Sebelum pelajaran, saya akan mencari tahu tentang panca indra terlebih dahulu."
      },
      {
        "japanese": "自分の責任を自覚して、最後まで頑張るつもりです。",
        "romaji": "Jibun no sekinin o jikaku shite, saigo made ganbaru tsumori desu.",
        "translation": "Saya menyadari tanggung jawab saya sendiri dan berencana untuk berjuang sampai akhir."
      },
      {
        "japanese": "留学する前に、家族と離れて暮らす覚悟をしたほうがいいです。",
        "romaji": "Ryūgaku suru mae ni, kazoku to hanarete kurasu kakugo o shita hō ga ii desu.",
        "translation": "Sebelum belajar di luar negeri, sebaiknya kamu memantapkan tekad untuk hidup terpisah dari keluarga."
      },
      {
        "japanese": "問題が発覚した後で、先生に報告しました。",
        "romaji": "Mondai ga hakkaku shita ato de, sensei ni hōkoku shimashita.",
        "translation": "Setelah masalah itu terungkap, saya melaporkannya kepada guru."
      },
      {
        "japanese": "風邪が治れば、味覚も元に戻るでしょう。",
        "romaji": "Kaze ga naoreba, mikaku mo moto ni modoru deshō.",
        "translation": "Jika flu sudah sembuh, indra perasa pasti akan kembali normal."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 覚 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 感覚、聴覚、dan 知覚?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antar jukugo yang mengandung kanji 覚?"
    ],
    "crossLinks": [
      [
        "感覚",
        "sensasi indrawi & pengenalan persepsi",
        "知覚"
      ],
      [
        "視覚",
        "penglihatan mata & pendengaran telinga",
        "聴覚"
      ],
      [
        "知覚",
        "persepsi umum & kepekaan rasa lidah",
        "味覚"
      ],
      [
        "自覚",
        "kesadaran diri vs kelalaian terlena",
        "不覚"
      ],
      [
        "自覚",
        "kesadaran tanggung jawab & ketetapan tekad",
        "覚悟"
      ],
      [
        "不覚",
        "kelalaian tertutup & keterbukaan masalah",
        "発覚"
      ]
    ],
    "categories": [
      {
        "name": "1. Pengindraan",
        "jukugos": [
          {
            "word": "感覚",
            "reading": "かんかく",
            "meaning": "sensasi",
            "unsur": [
              {
                "jokugo": "感",
                "arti": "merasakan"
              },
              {
                "jokugo": "覚",
                "arti": "menyadari, menangkap melalui indra"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 感 dan 覚 menjadi 感覚, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kemampuan menerima dan merasakan rangsangan melalui indra.”"
          },
          {
            "word": "知覚",
            "reading": "ちかく",
            "meaning": "persepsi",
            "unsur": [
              {
                "jokugo": "知",
                "arti": "mengetahui"
              },
              {
                "jokugo": "覚",
                "arti": "merasakan, menyadari"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 知 dan 覚 menjadi 知覚, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “proses mengetahui atau mengenali sesuatu melalui rangsangan yang diterima oleh indra.”"
          },
          {
            "word": "視覚",
            "reading": "しかく",
            "meaning": "penglihatan",
            "unsur": [
              {
                "jokugo": "視",
                "arti": "melihat"
              },
              {
                "jokugo": "覚",
                "arti": "kemampuan merasakan melalui indra"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 視 dan 覚 menjadi 視覚, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kemampuan menangkap rangsangan melalui mata, seperti warna, bentuk, dan gerakan.”"
          },
          {
            "word": "聴覚",
            "reading": "ちょうかく",
            "meaning": "pendengaran",
            "unsur": [
              {
                "jokugo": "聴",
                "arti": "mendengar, mendengarkan"
              },
              {
                "jokugo": "覚",
                "arti": "kemampuan merasakan melalui indra"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 聴 dan 覚 menjadi 聴覚, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kemampuan menangkap suara melalui telinga.”"
          },
          {
            "word": "味覚",
            "reading": "みかく",
            "meaning": "indra perasa",
            "unsur": [
              {
                "jokugo": "味",
                "arti": "rasa"
              },
              {
                "jokugo": "覚",
                "arti": "kemampuan merasakan melalui indra"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 味 dan 覚 menjadi 味覚, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kemampuan mengenali rasa melalui lidah, seperti manis, asin, asam, pahit, dan umami.”"
          }
        ]
      },
      {
        "name": "2. Kesadaran dan Kesiapan Diri",
        "jukugos": [
          {
            "word": "自覚",
            "reading": "じかく",
            "meaning": "kesadaran",
            "unsur": [
              {
                "jokugo": "自",
                "arti": "diri sendiri"
              },
              {
                "jokugo": "覚",
                "arti": "menyadari"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 自 dan 覚 menjadi 自覚, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kesadaran seseorang terhadap keadaan, kedudukan, tanggung jawab, atau tindakannya sendiri.”"
          },
          {
            "word": "不覚",
            "reading": "ふかく",
            "meaning": "kelalaian",
            "unsur": [
              {
                "jokugo": "不",
                "arti": "tidak"
              },
              {
                "jokugo": "覚",
                "arti": "menyadari, memperhatikan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 不 dan 覚 menjadi 不覚, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan tidak menyadari atau kurang memperhatikan sesuatu sehingga terjadi kelalaian.”"
          },
          {
            "word": "覚悟",
            "reading": "かくご",
            "meaning": "tekad",
            "unsur": [
              {
                "jokugo": "覚",
                "arti": "menyadari"
              },
              {
                "jokugo": "悟",
                "arti": "memahami dengan jelas"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 覚 dan 悟 menjadi 覚悟, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kesiapan dan ketetapan hati untuk menghadapi suatu keadaan beserta akibatnya.”"
          }
        ]
      },
      {
        "name": "3. Terungkap",
        "jukugos": [
          {
            "word": "発覚",
            "reading": "はっかく",
            "meaning": "penemuan",
            "unsur": [
              {
                "jokugo": "発",
                "arti": "muncul, keluar"
              },
              {
                "jokugo": "覚",
                "arti": "menjadi diketahui, disadari"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 発 dan 覚 menjadi 発覚, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “terungkapnya sesuatu yang sebelumnya tidak diketahui, misalnya kesalahan atau masalah yang tersembunyi.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"メモしておきます\", \"味覚の変化を\", \"病院へ行く前に\"]",
        "correctOrder": "[\"病院へ行く前に\", \"味覚の変化を\", \"メモしておきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 病院へ行く前に、味覚の変化をメモしておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"最後まで\", \"つもりです\", \"自分の弱点を自覚して\", \"頑張る\"]",
        "correctOrder": "[\"自分の弱点を自覚して\", \"最後まで\", \"頑張る\", \"つもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 自分の弱点を自覚して、最後まで頑張るつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"したほうがいいです\", \"十分な準備と覚悟を\", \"留学する前に\"]",
        "correctOrder": "[\"留学する前に\", \"十分な準備と覚悟を\", \"したほうがいいです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 留学する前に、十分な準備と覚悟をしたほうがいいです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"原因を\", \"調べました\", \"ミスが発覚した後で\"]",
        "correctOrder": "[\"ミスが発覚した後で\", \"原因を\", \"調べました\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: ミスが発覚した後で、原因を調べました。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"体の感覚を\", \"毎朝\", \"意識するようにしています\", \"体操をしながら\"]",
        "correctOrder": "[\"毎朝\", \"体操をしながら\", \"体の感覚を\", \"意識するようにしています\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 毎朝、体操をしながら体の感覚を意識するようにしています。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"覚悟\", \"味覚\", \"発覚\", \"自覚\", \"視覚\", \"不覚\", \"感覚\", \"聴覚\", \"知覚\"]",
        "groups": "[{\"name\": \"1. Pengindraan\", \"category\": \"1. Pengindraan\", \"correctWords\": [\"味覚\", \"視覚\", \"感覚\", \"聴覚\", \"知覚\"], \"items\": [\"味覚\", \"視覚\", \"感覚\", \"聴覚\", \"知覚\"], \"1. Pengindraan\": [\"味覚\", \"視覚\", \"感覚\", \"聴覚\", \"知覚\"]}, {\"name\": \"2. Kesadaran dan Kesiapan Diri\", \"category\": \"2. Kesadaran dan Kesiapan Diri\", \"correctWords\": [\"覚悟\", \"自覚\", \"不覚\"], \"items\": [\"覚悟\", \"自覚\", \"不覚\"], \"2. Kesadaran dan Kesiapan Diri\": [\"覚悟\", \"自覚\", \"不覚\"]}, {\"name\": \"3. Terungkap\", \"category\": \"3. Terungkap\", \"correctWords\": [\"発覚\"], \"items\": [\"発覚\"], \"3. Terungkap\": [\"発覚\"]}]",
        "explanation": "Kunci Jawaban:\n1. Pengindraan: 味覚・視覚・感覚・聴覚・知覚\n2. Kesadaran dan Kesiapan Diri: 覚悟・自覚・不覚\n3. Terungkap: 発覚"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “kemampuan mengenali warna dan bentuk melalui mata”?",
        "options": "[\"聴覚\", \"味覚\", \"視覚\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 視覚"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “kemampuan menangkap suara melalui telinga”?",
        "options": "[\"聴覚\", \"自覚\", \"味覚\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 聴覚"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “kemampuan mengenali rasa makanan melalui lidah”?",
        "options": "[\"視覚\", \"味覚\", \"発覚\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 味覚"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “kesadaran terhadap keadaan atau tanggung jawab diri sendiri”?",
        "options": "[\"不覚\", \"聴覚\", \"自覚\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 自覚"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang berhubungan dengan makna “kesiapan dan ketetapan hati untuk menghadapi sesuatu beserta akibatnya”?",
        "options": "[\"覚悟\", \"味覚\", \"視覚\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 覚悟"
      },
      {
        "type": "multiple",
        "question": "何も見なければ、（　　　）だけで色は分かりません。",
        "options": "[\"視覚\", \"聴覚\", \"味覚\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 聴覚"
      },
      {
        "type": "multiple",
        "question": "料理を勉強するなら、（　　　）も大切にしたほうがいいです。",
        "options": "[\"味覚\", \"発覚\", \"覚悟\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 味覚"
      },
      {
        "type": "multiple",
        "question": "自分の間違いを（　　　）した後で、謝りました。",
        "options": "[\"自覚\", \"不覚\", \"視覚\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 自覚"
      },
      {
        "type": "multiple",
        "question": "問題が（　　　）すれば、店の営業は止まるでしょう。",
        "options": "[\"感覚\", \"発覚\", \"覚悟\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 発覚"
      },
      {
        "type": "multiple",
        "question": "一人で生活するなら、（　　　）を決めたほうがいいです。",
        "options": "[\"知覚\", \"聴覚\", \"覚悟\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 覚悟"
      }
    ]
  },
  {
    "id": 3263,
    "character": "志",
    "romaji": "SHI / kokorozashi, kokorozasu",
    "meaning": "Niat atau cita-cita",
    "baseMeaning": "Menunjukkan keinginan atau tujuan yang ingin dicapai seseorang",
    "bushuu": "心",
    "onyomi": "シ",
    "kunyomi": "こころざ・す、こころざし",
    "examples": [
      {
        "japanese": "面接の前に、志望する大学について調べておきます。",
        "romaji": "Mensetsu no mae ni, shibō suru daigaku ni tsuite shirabete okimasu.",
        "translation": "Sebelum wawancara, saya akan mencari tahu tentang universitas yang saya inginkan terlebih dahulu."
      },
      {
        "japanese": "卒業したら、海外でのボランティア活動に志願するつもりです。",
        "romaji": "Sotsugyō shitara, kaigai de no borantia katsudō ni shigan suru tsumori desu.",
        "translation": "Setelah lulus, saya berencana untuk mengajukan diri sebagai sukarelawan di luar negeri."
      },
      {
        "japanese": "仕事を選ぶときは、自分の意志を大切にしたほうがいいです。",
        "romaji": "Shigoto o erabu toki wa, jibun no ishi o taisetsu ni shita hō ga ii desu.",
        "translation": "Saat memilih pekerjaan, sebaiknya kamu menghargai kehendak dirimu sendiri."
      },
      {
        "japanese": "有志が集まれば、学校の周りを掃除できます。",
        "romaji": "Yūshi ga atsumareba, gakkō no mawari o sōji dekimasu.",
        "translation": "Jika para sukarelawan berkumpul, kita dapat membersihkan area sekitar sekolah."
      },
      {
        "japanese": "初志を忘れないように、目標を毎日確認しています。",
        "romaji": "Shoshi o wasurenai yō ni, mokuhyō o mainichi kakunin shite imasu.",
        "translation": "Agar tidak melupakan niat awal, saya memeriksa target setiap hari."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 志 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 有志、同志、dan 初志?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antar jukugo yang mengandung kanji 志?"
    ],
    "crossLinks": [
      [
        "意志",
        "ketetapan kehendak & pilihan masa depan",
        "志望"
      ],
      [
        "志望",
        "keinginan tujuan & pengajuan sukarela",
        "志願"
      ],
      [
        "大志",
        "cita-cita besar & penetapan tujuan hidup",
        "立志"
      ],
      [
        "初志",
        "niat mula-mula & arah orientasi tujuan",
        "志向"
      ],
      [
        "同志",
        "rekan seperjuangan cita-cita & relawan sukarela",
        "有志"
      ]
    ],
    "categories": [
      {
        "name": "1. Niat dan Tujuan",
        "jukugos": [
          {
            "word": "意志",
            "reading": "いし",
            "meaning": "kehendak",
            "unsur": [
              {
                "jokugo": "意",
                "arti": "maksud, pikiran"
              },
              {
                "jokugo": "志",
                "arti": "niat, tekad"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 意 dan 志 menjadi 意志, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kehendak atau ketetapan hati seseorang untuk melakukan sesuatu.”"
          },
          {
            "word": "志望",
            "reading": "しぼう",
            "meaning": "pilihan / keinginan",
            "unsur": [
              {
                "jokugo": "志",
                "arti": "niat, tujuan"
              },
              {
                "jokugo": "望",
                "arti": "mengharapkan, menginginkan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 志 dan 望 menjadi 志望, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keinginan untuk mencapai atau memilih suatu tujuan, misalnya universitas, jurusan, atau pekerjaan yang diharapkan.”"
          },
          {
            "word": "志願",
            "reading": "しがん",
            "meaning": "sukarelawan",
            "unsur": [
              {
                "jokugo": "志",
                "arti": "niat, kemauan"
              },
              {
                "jokugo": "願",
                "arti": "memohon, mengajukan keinginan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 志 dan 願 menjadi 志願, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan mengajukan diri atas kemauan sendiri untuk mengikuti atau melakukan sesuatu.”"
          },
          {
            "word": "大志",
            "reading": "たいし",
            "meaning": "ambisi",
            "unsur": [
              {
                "jokugo": "大",
                "arti": "besar"
              },
              {
                "jokugo": "志",
                "arti": "cita-cita, tujuan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 大 dan 志 menjadi 大志, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “cita-cita atau tujuan yang besar.”"
          },
          {
            "word": "初志",
            "reading": "しょし",
            "meaning": "niat awal",
            "unsur": [
              {
                "jokugo": "初",
                "arti": "awal, pertama"
              },
              {
                "jokugo": "志",
                "arti": "niat, tujua"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 初 dan 志 menjadi 初志, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “niat atau tujuan yang dimiliki seseorang sejak awal.”"
          },
          {
            "word": "志向",
            "reading": "しこう",
            "meaning": "orientasi",
            "unsur": [
              {
                "jokugo": "志",
                "arti": "niat, tujuan"
              },
              {
                "jokugo": "向",
                "arti": "mengarah, menuju"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 志 dan 向 menjadi 志向, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “arah keinginan atau kecenderungan seseorang menuju suatu tujuan, nilai, atau keadaan yang dianggap penting.”"
          },
          {
            "word": "立志",
            "reading": "りっし",
            "meaning": "semangat yang teguh",
            "unsur": [
              {
                "jokugo": "立",
                "arti": "mendirikan, menetapkan"
              },
              {
                "jokugo": "志",
                "arti": "cita-cita, tujuan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 立 dan 志 menjadi 立志, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tindakan menetapkan cita-cita atau tujuan hidup dan bertekad untuk mencapainya.”"
          }
        ]
      },
      {
        "name": "2. Orang",
        "jukugos": [
          {
            "word": "同志",
            "reading": "どうし",
            "meaning": "kawan",
            "unsur": [
              {
                "jokugo": "同",
                "arti": "sama"
              },
              {
                "jokugo": "志",
                "arti": "tujuan, cita-cita"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 同 dan 志 menjadi 同志, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “orang yang mempunyai cita-cita, pandangan, atau tujuan yang sama.”"
          },
          {
            "word": "有志",
            "reading": "ゆうし",
            "meaning": "sukarelawan",
            "unsur": [
              {
                "jokugo": "有",
                "arti": "ada, memiliki"
              },
              {
                "jokugo": "志",
                "arti": "niat, kemauan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 有 dan 志 menjadi 有志, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “orang yang mempunyai kemauan atau minat untuk ikut melakukan suatu kegiatan secara sukarela.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"選んでおきます\", \"二つ\", \"志望する会社を\"]",
        "correctOrder": "[\"志望する会社を\", \"二つ\", \"選んでおきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 志望する会社を二つ選んでおきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"ボランティアに\", \"志願するつもりです\", \"夏休みに\", \"海外の\"]",
        "correctOrder": "[\"夏休みに\", \"海外の\", \"ボランティアに\", \"志願するつもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 夏休みに海外のボランティアに志願するつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"自分の意志を\", \"家族と\", \"伝えたほうがいいです\", \"相談した後で\"]",
        "correctOrder": "[\"家族と\", \"相談した後で\", \"自分の意志を\", \"伝えたほうがいいです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 家族と相談した後で、自分の意志を伝えたほうがいいです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"開くことができます\", \"有志が集まれば\", \"交流会を\"]",
        "correctOrder": "[\"有志が集まれば\", \"交流会を\", \"開くことができます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 有志が集まれば、交流会を開くことができます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"忘れないように\", \"ノートを\", \"初志を\", \"毎日読んでいます\"]",
        "correctOrder": "[\"初志を\", \"忘れないように\", \"ノートを\", \"毎日読んでいます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 初志を忘れないように、ノートを毎日読んでいます。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"有志\", \"初志\", \"同志\", \"志望\", \"意志\", \"立志\", \"大志\", \"志願\", \"志向\"]",
        "groups": "[{\"name\": \"1. Niat dan Tujuan\", \"category\": \"1. Niat dan Tujuan\", \"correctWords\": [\"初志\", \"志望\", \"意志\", \"立志\", \"大志\", \"志願\", \"志向\"], \"items\": [\"初志\", \"志望\", \"意志\", \"立志\", \"大志\", \"志願\", \"志向\"], \"1. Niat dan Tujuan\": [\"初志\", \"志望\", \"意志\", \"立志\", \"大志\", \"志願\", \"志向\"]}, {\"name\": \"2. Orang\", \"category\": \"2. Orang\", \"correctWords\": [\"有志\", \"同志\"], \"items\": [\"有志\", \"同志\"], \"2. Orang\": [\"有志\", \"同志\"]}]",
        "explanation": "Kunci Jawaban:\n1. Niat dan Tujuan: 初志・志望・意志・立志・大志・志願・志向\n2. Orang: 有志・同志"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “cita-cita atau ambisi yang besar”?",
        "options": "[\"大志\", \"有志\", \"初志\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 大志"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “arah keinginan atau kecenderungan menuju sesuatu”?",
        "options": "[\"志向\", \"同志\", \"意志\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 志向"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “mengajukan diri atas kemauan sendiri untuk suatu kegiatan”?",
        "options": "[\"同志\", \"志願\", \"初志\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 志願"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “menetapkan cita-cita sebagai tujuan hidup”?",
        "options": "[\"有志\", \"立志\", \"志望\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 立志"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “orang-orang yang memiliki tujuan atau cita-cita yang sama”?",
        "options": "[\"大志\", \"志願\", \"同志\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 同志"
      },
      {
        "type": "multiple",
        "question": "（　　　）する会社を決めた後で、書類を書きました。",
        "options": "[\"志望\", \"有志\", \"同志\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 志望"
      },
      {
        "type": "multiple",
        "question": "他人に決めてもらわず、自分の（　　　）で選んだほうがいいです。",
        "options": "[\"有志\", \"意志\", \"同志\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 意志"
      },
      {
        "type": "multiple",
        "question": "この活動には、同じ目標を持つ（　　　）も参加する予定です。",
        "options": "[\"同志\", \"初志\", \"志向\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 同志"
      },
      {
        "type": "multiple",
        "question": "町の（　　　）が集まって、お祭りを開く予定です。",
        "options": "[\"大志\", \"初志\", \"有志\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 有志"
      },
      {
        "type": "multiple",
        "question": "初めの目標を思い出せば、（　　　）を忘れずに進めるでしょう。",
        "options": "[\"初志\", \"有志\", \"同志\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 初志"
      }
    ]
  },
  {
    "id": 3413,
    "character": "能",
    "romaji": "NOU",
    "meaning": "Kemampuan atau kesanggupan",
    "baseMeaning": "Menunjukkan kemampuan atau kesanggupan untuk melakukan sesuatu",
    "bushuu": "肉",
    "onyomi": "ノウ",
    "kunyomi": "-",
    "examples": [
      {
        "japanese": "新しいパソコンを買う前に、性能を調べておきます。",
        "romaji": "Atarashii pasokon o kau mae ni, seinō o shirabete okimasu.",
        "translation": "Sebelum membeli komputer baru, saya akan memeriksa kinerjanya terlebih dahulu."
      },
      {
        "japanese": "日本語の能力を高めるために、来年も勉強を続けるつもりです。",
        "romaji": "Nihongo no nōryoku o takameru tame ni, rainen mo benkyō o tsuzukeru tsumori desu.",
        "translation": "Untuk meningkatkan kemampuan bahasa Jepang, saya berencana untuk terus belajar tahun depan."
      },
      {
        "japanese": "薬を飲む前に、効能を確認したほうがいいです。",
        "romaji": "Kusuri o nomu mae ni, kōnō o kakunin shita hō ga ii desu.",
        "translation": "Sebelum minum obat, sebaiknya periksa khasiatnya terlebih dahulu."
      },
      {
        "japanese": "説明書のとおりに操作すれば、この機能を使うことができます。",
        "romaji": "Setsumeisho no tōri ni sōsa sureba, kono kinō o tsukau koto ga dekimasu.",
        "translation": "Jika dioperasikan sesuai buku petunjuk, fungsi ini dapat digunakan."
      },
      {
        "japanese": "仕事の能率が上がるように、机の上を整理しています。",
        "romaji": "Shigoto no nōritsu ga agaru yō ni, tsukue no ue o seiri shite imasu.",
        "translation": "Saya merapikan meja kerja agar efisiensi kerja meningkat."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 能 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 無能、有能、dan 知能?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antar jukugo yang mengandung kanji 能?"
    ],
    "crossLinks": [
      [
        "能力",
        "daya kemampuan & bakat alami menonjol",
        "才能"
      ],
      [
        "才能",
        "bakat pembawaan & keahlian keterampilan terasah",
        "技能"
      ],
      [
        "知能",
        "kecerdasan intelektual & kecakapan kerja",
        "有能"
      ],
      [
        "有能",
        "kompeten cakap vs ketidakmampuan kerja",
        "無能"
      ],
      [
        "機能",
        "fungsi kerja sistem & performa mutu mesin",
        "性能"
      ],
      [
        "効能",
        "khasiat manfaat & efisiensi produktivitas",
        "能率"
      ],
      [
        "万能",
        "serba bisa multi-fungsi & kepastian mungkin terwujud",
        "可能"
      ]
    ],
    "categories": [
      {
        "name": "1. Kemampuan",
        "jukugos": [
          {
            "word": "能力",
            "reading": "のうりょく",
            "meaning": "kemampuan",
            "unsur": [
              {
                "jokugo": "能",
                "arti": "mampu, memiliki kecakapan"
              },
              {
                "jokugo": "力",
                "arti": "kekuatan, daya"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 能 dan 力 menjadi 能力, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kemampuan atau daya yang dimiliki seseorang untuk melakukan suatu kegiatan atau menyelesaikan tugas.”"
          },
          {
            "word": "才能",
            "reading": "さいのう",
            "meaning": "bakat",
            "unsur": [
              {
                "jokugo": "才",
                "arti": "bakat, kecakapan"
              },
              {
                "jokugo": "能",
                "arti": "kemampuan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 才 dan 能 menjadi 才能, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “bakat atau kemampuan yang menonjol dalam bidang tertentu.”"
          },
          {
            "word": "技能",
            "reading": "ぎのう",
            "meaning": "keahlian",
            "unsur": [
              {
                "jokugo": "技",
                "arti": "teknik, keterampilan"
              },
              {
                "jokugo": "能",
                "arti": "kemampuan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 技 dan 能 menjadi 技能, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kemampuan menerapkan suatu teknik atau keterampilan yang diperoleh melalui latihan dan pengalaman.”"
          },
          {
            "word": "知能",
            "reading": "ちのう",
            "meaning": "kecerdasan",
            "unsur": [
              {
                "jokugo": "知",
                "arti": "mengetahui, memahami"
              },
              {
                "jokugo": "能",
                "arti": "kemampuan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 知 dan 能 menjadi 知能, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kemampuan berpikir, memahami, belajar, dan menyelesaikan masalah.”"
          },
          {
            "word": "有能",
            "reading": "ゆうのう",
            "meaning": "kompeten",
            "unsur": [
              {
                "jokugo": "有",
                "arti": "ada, memiliki"
              },
              {
                "jokugo": "能",
                "arti": "kemampuan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 有 dan 能 menjadi 有能, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan memiliki kemampuan yang baik untuk menjalankan suatu pekerjaan atau tugas.”"
          },
          {
            "word": "万能",
            "reading": "ばんのう",
            "meaning": "serbaguna",
            "unsur": [
              {
                "jokugo": "万",
                "arti": "segala macam, banyak hal"
              },
              {
                "jokugo": "能",
                "arti": "kemampuan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 万 dan 能 menjadi 万能, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kemampuan menangani berbagai hal atau digunakan untuk berbagai keperluan.”"
          },
          {
            "word": "本能",
            "reading": "ほんのう",
            "meaning": "naluri",
            "unsur": [
              {
                "jokugo": "本",
                "arti": "dasar, asal"
              },
              {
                "jokugo": "能",
                "arti": "kemampuan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 本 dan 能 menjadi 本能, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kecenderungan atau kemampuan bawaan yang muncul secara alami tanpa harus dipelajari terlebih dahulu.”"
          },
          {
            "word": "無能",
            "reading": "むのう",
            "meaning": "ketidakmampuan",
            "unsur": [
              {
                "jokugo": "無",
                "arti": "tidak ada, tidak memiliki"
              },
              {
                "jokugo": "能",
                "arti": "kemampuan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 無 dan 能 menjadi 無能, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan tidak memiliki kemampuan yang diperlukan untuk suatu pekerjaan atau tugas.”"
          }
        ]
      },
      {
        "name": "2. Fungsi dan Kinerja",
        "jukugos": [
          {
            "word": "機能",
            "reading": "きのう",
            "meaning": "fungsi",
            "unsur": [
              {
                "jokugo": "機",
                "arti": "mekanisme, alat"
              },
              {
                "jokugo": "能",
                "arti": "kemampuan, daya kerja"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 機 dan 能 menjadi 機能, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “fungsi atau peran yang dijalankan oleh suatu bagian, alat, organ, atau sistem.”"
          },
          {
            "word": "性能",
            "reading": "せいのう",
            "meaning": "kinerja",
            "unsur": [
              {
                "jokugo": "性",
                "arti": "sifat, karakteristik"
              },
              {
                "jokugo": "能",
                "arti": "kemampuan, daya kerja"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 性 dan 能 menjadi 性能, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kemampuan kerja yang dimiliki suatu alat, mesin, atau produk berdasarkan karakteristiknya.”"
          },
          {
            "word": "効能",
            "reading": "こうのう",
            "meaning": "kemanjuran",
            "unsur": [
              {
                "jokugo": "効",
                "arti": "efek, manfaat"
              },
              {
                "jokugo": "能",
                "arti": "kemampuan, daya kerja"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 効 dan 能 menjadi 効能, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “manfaat atau khasiat yang dapat dihasilkan oleh sesuatu, misalnya obat.”"
          },
          {
            "word": "能率",
            "reading": "のうりつ",
            "meaning": "efesiensi",
            "unsur": [
              {
                "jokugo": "能",
                "arti": "kemampuan, daya kerja"
              },
              {
                "jokugo": "率",
                "arti": "tingkat, perbandingan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 能 dan 率 menjadi 能率, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “tingkat efisiensi kerja, yaitu hubungan antara hasil yang diperoleh dan waktu atau tenaga yang digunakan.”"
          }
        ]
      },
      {
        "name": "3. Kemungkinan",
        "jukugos": [
          {
            "word": "可能",
            "reading": "かのう",
            "meaning": "mungkin",
            "unsur": [
              {
                "jokugo": "可",
                "arti": "dapat, memungkinkan"
              },
              {
                "jokugo": "能",
                "arti": "mampu, sanggup"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 可 dan 能 menjadi 可能, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keadaan yang memungkinkan suatu tindakan dilakukan atau suatu tujuan diwujudkan.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"調べておきます\", \"スマートフォンの性能を\", \"買う前に\"]",
        "correctOrder": "[\"買う前に\", \"スマートフォンの性能を\", \"調べておきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 買う前に、スマートフォンの性能を調べておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"つもりです\", \"毎日練習する\", \"日本語の能力を\", \"高めるために\"]",
        "correctOrder": "[\"日本語の能力を\", \"高めるために\", \"毎日練習する\", \"つもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 日本語の能力を高めるために、毎日練習するつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"確認したほうがいいです\", \"薬の効能を\", \"飲む前に\"]",
        "correctOrder": "[\"飲む前に\", \"薬の効能を\", \"確認したほうがいいです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 飲む前に、薬の効能を確認したほうがいいです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"予約が可能です\", \"このアプリを\", \"使えば\", \"オンラインでの\"]",
        "correctOrder": "[\"このアプリを\", \"使えば\", \"オンラインでの\", \"予約が可能です\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: このアプリを使えば、オンラインでの予約が可能です。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"技能が\", \"毎日練習しています\", \"上達するように\"]",
        "correctOrder": "[\"技能が\", \"上達するように\", \"毎日練習しています\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 技能が上達するように、毎日練習しています。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"機能\", \"無能\", \"可能\", \"才能\", \"効能\", \"有能\", \"能率\", \"能力\", \"性能\", \"技能\", \"知能\"]",
        "groups": "[{\"name\": \"1. Kemampuan\", \"category\": \"1. Kemampuan\", \"correctWords\": [\"無能\", \"才能\", \"有能\", \"能力\", \"技能\", \"知能\"], \"items\": [\"無能\", \"才能\", \"有能\", \"能力\", \"技能\", \"知能\"], \"1. Kemampuan\": [\"無能\", \"才能\", \"有能\", \"能力\", \"技能\", \"知能\"]}, {\"name\": \"2. Fungsi dan Kinerja\", \"category\": \"2. Fungsi dan Kinerja\", \"correctWords\": [\"機能\", \"効能\", \"能率\", \"性能\"], \"items\": [\"機能\", \"効能\", \"能率\", \"性能\"], \"2. Fungsi dan Kinerja\": [\"機能\", \"効能\", \"能率\", \"性能\"]}, {\"name\": \"3. Kemungkinan\", \"category\": \"3. Kemungkinan\", \"correctWords\": [\"可能\"], \"items\": [\"可能\"], \"3. Kemungkinan\": [\"可能\"]}]",
        "explanation": "Kunci Jawaban:\n1. Kemampuan: 無能・才能・有能・能力・技能・知能\n2. Fungsi dan Kinerja: 機能・効能・能率・性能\n3. Kemungkinan: 可能"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “kemampuan berpikir dan memahami sesuatu”?",
        "options": "[\"知能\", \"性能\", \"技能\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 知能"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “kemampuan atau dorongan alami yang ada sejak lahir”?",
        "options": "[\"能率\", \"才能\", \"本能\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 本能"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “khasiat atau manfaat suatu obat”?",
        "options": "[\"機能\", \"効能\", \"技能\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 効能"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “mampu digunakan untuk berbagai keperluan”?",
        "options": "[\"無能\", \"万能\", \"知能\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 万能"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “tidak memiliki kecakapan untuk menjalankan tugas tertentu”?",
        "options": "[\"可能\", \"有能\", \"無能\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 無能"
      },
      {
        "type": "multiple",
        "question": "新しい方法を使えば、作業の（　　　）が上がるでしょう。",
        "options": "[\"才能\", \"能率\", \"本能\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 能率"
      },
      {
        "type": "multiple",
        "question": "この車は（　　　）も高いし、音も静かです。",
        "options": "[\"性能\", \"知能\", \"技能\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 性能"
      },
      {
        "type": "multiple",
        "question": "作業を始める前に、必要な（　　　）を身につけたほうがいいです。",
        "options": "[\"効能\", \"技能\", \"本能\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 技能"
      },
      {
        "type": "multiple",
        "question": "水が出る（　　　）を試した後で、機械を買いました。",
        "options": "[\"機能\", \"才能\", \"本能\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 機能"
      },
      {
        "type": "multiple",
        "question": "早めに連絡すれば、日程の変更も（　　　）でしょう。",
        "options": "[\"可能\", \"万能\", \"有能\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 可能"
      }
    ]
  },
  {
    "id": 3265,
    "character": "愛",
    "romaji": "AI",
    "meaning": "Cinta atau kasih sayang",
    "baseMeaning": "Menunjukkan perasaan menyayangi, menyukai, atau menganggap seseorang maupun sesuatu berharga",
    "bushuu": "心",
    "onyomi": "アイ",
    "kunyomi": "-",
    "examples": [
      {
        "japanese": "旅行の前に、愛読している本をかばんに入れておきます。",
        "romaji": "Ryokō no mae ni, aidoku shite iru hon o kaban ni irete okimasu.",
        "translation": "Sebelum bepergian, saya memasukkan buku favorit saya ke dalam tas terlebih dahulu."
      },
      {
        "japanese": "この辞書をこれからも愛用するつもりです。",
        "romaji": "Kono jisho o kore kara mo aiyō suru tsumori desu.",
        "translation": "Saya berencana untuk terus menggunakan kamus ini ke depannya."
      },
      {
        "japanese": "卒業した後で、敬愛する先生に手紙を書きます。",
        "romaji": "Sotsugyō shita ato de, keiai suru sensei ni tegami o kakimasu.",
        "translation": "Setelah lulus, saya akan menulis surat kepada guru yang saya hormati dan sayangi."
      },
      {
        "japanese": "長く使えば、このかばんに愛着がわくでしょう。",
        "romaji": "Nagaku tsukaeba, kono kaban ni aichaku ga waku deshō.",
        "translation": "Jika digunakan lama, keterikatan pada tas ini pasti akan timbul."
      },
      {
        "japanese": "母の愛情を忘れないようにしています。",
        "romaji": "Haha no aijō o wasurenai yō ni shite imasu.",
        "translation": "Saya berusaha untuk tidak melupakan kasih sayang ibu."
      }
    ],
    "reflections": [
      "Apa makna dasar kanji 愛 yang Anda pahami?",
      "Jukugo mana yang mudah untuk diingat? Mengapa?",
      "Apa perbedaan penggunaan 恋愛、愛情、dan 愛読?",
      "Cabang semantic graph mana yang menurut Anda paling mudah dipahami?",
      "Bagaimana cara Anda mengingat hubungan makna antar jukugo yang mengandung kanji 愛?"
    ],
    "crossLinks": [
      [
        "愛情",
        "kasih sayang tulus & asmara romantis",
        "恋愛"
      ],
      [
        "恋愛",
        "asmara bersemi & cinta membara penuh gairah",
        "熱愛"
      ],
      [
        "親愛",
        "keakraban hangat & rasa hormat mendalam",
        "敬愛"
      ],
      [
        "親愛",
        "keakraban personal & persaudaraan persahabatan",
        "友愛"
      ],
      [
        "愛情",
        "kasih sayang batin & keterikatan emosional",
        "愛着"
      ],
      [
        "愛好",
        "kegemaran hobi & kebiasaan pakai barang favorit",
        "愛用"
      ],
      [
        "愛用",
        "menggunakan favorit & membaca buku kesayangan",
        "愛読"
      ],
      [
        "愛情",
        "menyayangi sesama & merawat diri sendiri",
        "自愛"
      ]
    ],
    "categories": [
      {
        "name": "1. Kasih Sayang",
        "jukugos": [
          {
            "word": "愛情",
            "reading": "あいじょう",
            "meaning": "cinta",
            "unsur": [
              {
                "jokugo": "愛",
                "arti": "cinta, kasih sayang"
              },
              {
                "jokugo": "情",
                "arti": "perasaan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 愛 dan 情 menjadi 愛情, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan cinta atau kasih sayang terhadap seseorang maupun sesuatu.”"
          },
          {
            "word": "恋愛",
            "reading": "れんあい",
            "meaning": "asmara",
            "unsur": [
              {
                "jokugo": "恋",
                "arti": "cinta romantis, kerinduan kepada seseorang"
              },
              {
                "jokugo": "愛",
                "arti": "cinta, kasih sayang"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 恋 dan 愛 menjadi 恋愛, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan cinta romantis atau hubungan asmara.”"
          },
          {
            "word": "親愛",
            "reading": "しんあい",
            "meaning": "sayang",
            "unsur": [
              {
                "jokugo": "親",
                "arti": "dekat, akrab"
              },
              {
                "jokugo": "愛",
                "arti": "cinta, kasih sayang"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 親 dan 愛 menjadi 親愛, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kasih sayang dan keakraban terhadap seseorang.”"
          },
          {
            "word": "敬愛",
            "reading": "けいあい",
            "meaning": "hormat dan cinta",
            "unsur": [
              {
                "jokugo": "敬",
                "arti": "menghormati"
              },
              {
                "jokugo": "愛",
                "arti": "mencintai, menyayangi"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 敬 dan 愛 menjadi 敬愛, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan menghormati sekaligus menyayangi seseorang, misalnya guru atau orang yang dikagumi.”"
          },
          {
            "word": "友愛",
            "reading": "ゆうあい",
            "meaning": "persaudaraan",
            "unsur": [
              {
                "jokugo": "友",
                "arti": "teman, sahabat"
              },
              {
                "jokugo": "愛",
                "arti": "cinta, kasih sayang"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 友 dan 愛 menjadi 友愛, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kasih sayang dan kepedulian dalam persahabatan atau hubungan persaudaraan antarmanusia.”"
          },
          {
            "word": "熱愛",
            "reading": "ねつあい",
            "meaning": "cinta yang penuh gairah",
            "unsur": [
              {
                "jokugo": "熱",
                "arti": "panas, kuat, bersemangat"
              },
              {
                "jokugo": "愛",
                "arti": "cinta"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 熱 dan 愛 menjadi 熱愛, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “perasaan cinta yang sangat kuat dan penuh gairah.”"
          },
          {
            "word": "愛着",
            "reading": "あいちゃく",
            "meaning": "keterikatan",
            "unsur": [
              {
                "jokugo": "愛",
                "arti": "cinta, kasih sayang"
              },
              {
                "jokugo": "着",
                "arti": "melekat"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 愛 dan 着 menjadi 愛着, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “keterikatan perasaan terhadap seseorang, benda, atau tempat.”"
          }
        ]
      },
      {
        "name": "2. Kesukaan",
        "jukugos": [
          {
            "word": "愛好",
            "reading": "あいこう",
            "meaning": "cinta",
            "unsur": [
              {
                "jokugo": "愛",
                "arti": "mencintai, menyukai"
              },
              {
                "jokugo": "好",
                "arti": "menyukai, menggemari"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 愛 dan 好 menjadi 愛好, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegemaran atau kesukaan terhadap sesuatu, misalnya musik, olahraga, atau kesenian.”"
          },
          {
            "word": "愛用",
            "reading": "あいよう",
            "meaning": "favorit",
            "unsur": [
              {
                "jokugo": "愛",
                "arti": "menyukai, menyayangi"
              },
              {
                "jokugo": "用",
                "arti": "menggunakan"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 愛 dan 用 menjadi 愛用, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kebiasaan menggunakan sesuatu karena menyukai atau merasa cocok dengannya.”"
          },
          {
            "word": "愛読",
            "reading": "あいどく",
            "meaning": "bacaan favorit",
            "unsur": [
              {
                "jokugo": "愛",
                "arti": "menyukai, menggemari"
              },
              {
                "jokugo": "読",
                "arti": "membaca"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 愛 dan 読 menjadi 愛読, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kegiatan membaca sesuatu dengan senang atau secara berulang karena menyukainya.”"
          }
        ]
      },
      {
        "name": "3. Mencintai Diri Sendiri",
        "jukugos": [
          {
            "word": "自愛",
            "reading": "じあい",
            "meaning": "mencintai diri sendiri",
            "unsur": [
              {
                "jokugo": "自",
                "arti": "diri sendiri"
              },
              {
                "jokugo": "愛",
                "arti": "mencintai, menyayangi"
              }
            ],
            "penjelasan": "Hubungan makna antar kanji 自 dan 愛 menjadi 自愛, menunjukkan bahwa gabungan kedua kanji tersebut membentuk makna “kasih sayang dan perhatian terhadap diri sendiri.”"
          }
        ]
      }
    ],
    "quizzes": [
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"入れておきます\", \"かばんに\", \"出かける前に\", \"愛読している本を\"]",
        "correctOrder": "[\"出かける前に\", \"愛読している本を\", \"かばんに\", \"入れておきます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 出かける前に、愛読している本をかばんに入れておきます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"愛用するつもりです\", \"これからも\", \"このペンを\"]",
        "correctOrder": "[\"このペンを\", \"これからも\", \"愛用するつもりです\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: このペンをこれからも愛用するつもりです。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"会いに行きます\", \"敬愛する先生に\", \"試験が終わった後で\"]",
        "correctOrder": "[\"試験が終わった後で\", \"敬愛する先生に\", \"会いに行きます\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 試験が終わった後で、敬愛する先生に会いに行きます。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"愛着がわくでしょう\", \"長く住めば\", \"この町に\"]",
        "correctOrder": "[\"長く住めば\", \"この町に\", \"愛着がわくでしょう\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 長く住めば、この町に愛着がわくでしょう。"
      },
      {
        "type": "unscramble",
        "question": "Susunlah kata-kata berikut ini menjadi kalimat yang benar.",
        "words": "[\"忘れないように\", \"両親の愛情を\", \"しています\"]",
        "correctOrder": "[\"両親の愛情を\", \"忘れないように\", \"しています\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban: 両親の愛情を忘れないようにしています。"
      },
      {
        "type": "grouping",
        "question": "Kelompokkan jukugo berikut ke dalam kategori yang tepat!",
        "words": "[\"愛読\", \"自愛\", \"恋愛\", \"愛用\", \"愛情\", \"敬愛\", \"愛好\", \"愛着\", \"友愛\", \"親愛\"]",
        "groups": "[{\"name\": \"1. Kasih Sayang\", \"category\": \"1. Kasih Sayang\", \"correctWords\": [\"恋愛\", \"愛情\", \"敬愛\", \"愛着\", \"友愛\", \"親愛\"], \"items\": [\"恋愛\", \"愛情\", \"敬愛\", \"愛着\", \"友愛\", \"親愛\"], \"1. Kasih Sayang\": [\"恋愛\", \"愛情\", \"敬愛\", \"愛着\", \"友愛\", \"親愛\"]}, {\"name\": \"2. Kesukaan\", \"category\": \"2. Kesukaan\", \"correctWords\": [\"愛読\", \"愛用\", \"愛好\"], \"items\": [\"愛読\", \"愛用\", \"愛好\"], \"2. Kesukaan\": [\"愛読\", \"愛用\", \"愛好\"]}, {\"name\": \"3. Mencintai Diri Sendiri\", \"category\": \"3. Mencintai Diri Sendiri\", \"correctWords\": [\"自愛\"], \"items\": [\"自愛\"], \"3. Mencintai Diri Sendiri\": [\"自愛\"]}]",
        "explanation": "Kunci Jawaban:\n1. Kasih Sayang: 恋愛・愛情・敬愛・愛着・友愛・親愛\n2. Kesukaan: 愛読・愛用・愛好\n3. Mencintai Diri Sendiri: 自愛"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “rasa sayang dan kedekatan dalam persahabatan”?",
        "options": "[\"友愛\", \"恋愛\", \"愛用\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 友愛"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “rasa sayang dan keakraban terhadap seseorang”?",
        "options": "[\"自愛\", \"親愛\", \"愛読\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 親愛"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “sangat menyukai suatu kegiatan atau bidang”?",
        "options": "[\"好愛\", \"愛着\", \"敬愛\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 好愛"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “cinta yang sangat kuat dan menggebu”?",
        "options": "[\"愛読\", \"友愛\", \"熱愛\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 熱愛"
      },
      {
        "type": "multiple",
        "question": "Jukugo mana yang bermakna “gemar membaca suatu buku atau bacaan”?",
        "options": "[\"愛用\", \"愛情\", \"愛読\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 愛読"
      },
      {
        "type": "multiple",
        "question": "父は毎朝、この新聞を（　　　）するようにしています。",
        "options": "[\"愛読\", \"恋愛\", \"友愛\"]",
        "correctAnswer": "0",
        "explanation": "Jawaban tepat: a. 愛読"
      },
      {
        "type": "multiple",
        "question": "（　　　）しているカメラを修理するつもりです。",
        "options": "[\"敬愛\", \"友愛\", \"愛用\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 愛用"
      },
      {
        "type": "multiple",
        "question": "古い人形でも、（　　　）があれば捨てないほうがいいです。",
        "options": "[\"愛読\", \"愛着\", \"恋愛\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 愛着"
      },
      {
        "type": "multiple",
        "question": "生徒の話を聞けば、先生の（　　　）が伝わるでしょう。",
        "options": "[\"愛好\", \"愛用\", \"愛情\"]",
        "correctAnswer": "2",
        "explanation": "Jawaban tepat: c. 愛情"
      },
      {
        "type": "multiple",
        "question": "来年、（　　　）する作家に会いに行く予定です。",
        "options": "[\"愛用\", \"敬愛\", \"愛着\"]",
        "correctAnswer": "1",
        "explanation": "Jawaban tepat: b. 敬愛"
      }
    ]
  }
];

// =============================================================
// MAIN SEED FUNCTION
// =============================================================
async function seedModul9() {
  console.log("=============================================================");
  console.log("🚀 MEMULAI SEEDING STRICT MODUL 9 (感・覚・志・能・愛)");
  console.log("=============================================================\n");

  // 1. Pastikan Modul 9 memiliki judul dan tujuan pembelajaran yang tepat
  await prisma.module.upsert({
    where: { id: 563 },
    update: {
      title: "MODUL 9: PERASAAN, KESADARAN, DAN POTENSI DIRI",
      tujuanPembelajaran:
        "Mahasiswa mampu:\n- Memahami konsep kanji perasaan, kesadaran, kehendak, dan kemampuan\n- Mengidentifikasi hubungan makna antar-kanji psikologis dan potensi diri\n- Menganalisis pembentukan jukugo yang berkaitan dengan emosi, niat, dan kapabilitas\n- Menyusun semantic graph relasi makna kanji\n- Menggunakan jukugo dalam konteks kehidupan sehari-hari dan profesional"
    },
    create: {
      id: 563,
      title: "MODUL 9: PERASAAN, KESADARAN, DAN POTENSI DIRI",
      tujuanPembelajaran:
        "Mahasiswa mampu:\n- Memahami konsep kanji perasaan, kesadaran, kehendak, dan kemampuan\n- Mengidentifikasi hubungan makna antar-kanji psikologis dan potensi diri\n- Menganalisis pembentukan jukugo yang berkaitan dengan emosi, niat, dan kapabilitas\n- Menyusun semantic graph relasi makna kanji\n- Menggunakan jukugo dalam konteks kehidupan sehari-hari dan profesional"
    }
  });
  console.log("✅ Modul 563: MODUL 9: PERASAAN, KESADARAN, DAN POTENSI DIRI siap.");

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

  // 3. Pastikan UserModuleProgress untuk seluruh user terdaftar di Modul 563
  const allUsers = await prisma.user.findMany({ select: { id: true } });
  for (const u of allUsers) {
    const existingUMP = await prisma.userModuleProgress.findUnique({
      where: {
        userId_moduleId: {
          userId: u.id,
          moduleId: 563
        }
      }
    });
    if (!existingUMP) {
      await prisma.userModuleProgress.create({
        data: {
          userId: u.id,
          moduleId: 563,
          isCompleted: false,
          isLocked: false,
          progressPercent: 0
        }
      });
    }
  }

  // 4. Proses Seeding Kanji Modul 9 secara sekuensial (感・覚・志・能・愛)
  console.log("\n📚 Memulai pemrosesan 5 Kanji Utama Modul 9...");

  const ORDER_CANONICAL = ["感", "覚", "志", "能", "愛"];

  for (const char of ORDER_CANONICAL) {
    const data = MODUL_9_DATA.find((k) => k.character === char)!;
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
          moduleId: 563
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
          moduleId: 563
        }
      });
    }

    const kanjiId = kanji.id;
    console.log(`  ✓ Data dasar kanji '${char}' tersimpan (ID: ${kanjiId}, moduleId: 563)`);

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

    // Hapus semanticRelation, semanticRelationNode, kategoriKanji, dan jukugo lama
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

    // 4h. Simpan 16 Kuis Evaluasi (Quiz)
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
    console.log(`  ✓ ${data.quizzes.length} Kuis evaluasi (5 susun kata, 1 kelompok kata, 5 makna, 5 kalimat) tersimpan.`);
  }

  // 5. Validasi hasil akhir dari database
  console.log("\n=============================================================");
  console.log("🔍 VALIDASI HASIL DATABASE MODUL 9");
  console.log("=============================================================");

  const mod9 = await prisma.module.findUnique({
    where: { id: 563 },
    include: {
      kanjis: {
        include: {
          jukugos: true,
          examples: true,
          masterRefleksi: true,
          quizzes: true,
          graphEdges: true,
          semanticRelations: true
        },
        orderBy: { id: "asc" }
      }
    }
  });

  if (!mod9) {
    throw new Error("Modul 563 tidak ditemukan di DB!");
  }

  console.log(`Modul ID: ${mod9.id} | Judul: ${mod9.title}`);
  console.log(`Urutan Kanji Tersimpan di Database:`);
  mod9.kanjis.forEach((k, index) => {
    console.log(
      `  [${index + 1}] Kanji: ${k.character} (ID: ${k.id}) -> ` +
        `Jukugo: ${k.jukugos.length}, Membaca: ${k.examples.length}, Refleksi: ${k.masterRefleksi.length}, ` +
        `Kuis: ${k.quizzes.length}, Edges: ${k.graphEdges.length}, SemanticRel: ${k.semanticRelations.length}`
    );
  });

  const actualOrder = mod9.kanjis.map((k) => k.character).join("・");
  console.log(`\nKanji Tersimpan di Database Modul 9: ${actualOrder}`);
  console.log("\n=== SEEDING MODUL 9 SELESAI DENGAN SUKSES ===");
}

seedModul9()
  .catch((err) => {
    console.error("❌ Gagal saat melakukan seeding Modul 9:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
