import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const MODUL_9_CHARS = ["感", "覚", "志", "能", "愛"];
const BLANK_PATTERN = /[（(][　\s]+[）)]/;

interface DetailItem {
  question?: string;
  type?: string;
  studentAnswer?: unknown;
  correctAnswer?: unknown;
  isCorrect?: boolean;
  rubricScore?: number;
  groupingRaw?: number;
  groupingMax?: number;
  [key: string]: unknown;
}

function normalizeQuestion(q: string): string {
  return q.replace(/^[\.\s]+/, "").replace(/\s+/g, " ").trim();
}

function isModelDQuestion(question: string, dbFillSet: Set<string>): boolean {
  const norm = normalizeQuestion(question);
  if (dbFillSet.has(norm)) return true;
  if (/^j?ukugo\s+mana/i.test(norm)) return false;
  return BLANK_PATTERN.test(question);
}

function calcScore(raw: number, max: number): number {
  return Math.min(100, Math.max(0, Math.round((raw / max) * 100)));
}

export function computeRecoveryForAttempt(
  attempt: {
    id: number;
    scoreModelC: number | null;
    rawModelC: number | null;
    maxModelC: number | null;
    details: string | null;
  },
  dbFillSet: Set<string>
): {
  source: "details" | "fallback";
  scoreModelC: number;
  rawModelC: number;
  maxModelC: number;
  scoreModelD: number;
  rawModelD: number;
  maxModelD: number;
  details: string | null;
} {
  // Priority 1: Exact recovery from stored student answers in `details`
  if (attempt.details) {
    try {
      const parsed: DetailItem[] = JSON.parse(attempt.details);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const multipleIndices: number[] = [];
        const modelCIndices: number[] = [];
        const modelDIndices: number[] = [];

        parsed.forEach((item, idx) => {
          if (item && item.type === "multiple") {
            multipleIndices.push(idx);
            if (item.question && isModelDQuestion(item.question, dbFillSet)) {
              modelDIndices.push(idx);
            } else {
              modelCIndices.push(idx);
            }
          }
        });

        // If all 10 were saved as "multiple" without matching text (rare), split second half
        if (multipleIndices.length === 10 && modelDIndices.length === 0) {
          modelCIndices.length = 0;
          modelCIndices.push(...multipleIndices.slice(0, 5));
          modelDIndices.push(...multipleIndices.slice(5, 10));
        }

        if (modelCIndices.length > 0 && modelDIndices.length > 0) {
          const updatedDetails = parsed.map((item, idx) =>
            modelDIndices.includes(idx) ? { ...item, type: "fill" } : item
          );

          const rawModelC = modelCIndices.filter((i) => Boolean(parsed[i]?.isCorrect)).length;
          const maxModelC = modelCIndices.length;
          const scoreModelC = calcScore(rawModelC, maxModelC);

          const rawModelD = modelDIndices.filter((i) => Boolean(parsed[i]?.isCorrect)).length;
          const maxModelD = modelDIndices.length;
          const scoreModelD = calcScore(rawModelD, maxModelD);

          return {
            source: "details",
            scoreModelC,
            rawModelC,
            maxModelC,
            scoreModelD,
            rawModelD,
            maxModelD,
            details: JSON.stringify(updatedDetails),
          };
        }
      }
    } catch {
      // Fall through to numeric split fallback
    }
  }

  // Priority 2: Fallback split when `details` is missing/unparseable
  const totalMax = attempt.maxModelC && attempt.maxModelC > 0 ? Math.round(attempt.maxModelC) : 10;
  const maxModelC = Math.ceil(totalMax / 2);
  const maxModelD = Math.max(1, totalMax - maxModelC);
  const totalRaw =
    attempt.rawModelC !== null
      ? Math.round(attempt.rawModelC)
      : Math.round(((attempt.scoreModelC ?? 0) / 100) * totalMax);

  const rawModelC = Math.min(maxModelC, Math.ceil(totalRaw / 2));
  const rawModelD = Math.min(maxModelD, Math.max(0, totalRaw - rawModelC));

  return {
    source: "fallback",
    scoreModelC: calcScore(rawModelC, maxModelC),
    rawModelC,
    maxModelC,
    scoreModelD: calcScore(rawModelD, maxModelD),
    rawModelD,
    maxModelD,
    details: attempt.details,
  };
}

function summarizeByUserKanji(
  attempts: Array<{ userId: number; kanjiId: number; totalScore: number }>
): Map<string, { maxScore: number; avgScore: number; count: number }> {
  const grouped = new Map<string, number[]>();
  for (const a of attempts) {
    const key = `${a.userId}_${a.kanjiId}`;
    const list = grouped.get(key) || [];
    list.push(a.totalScore);
    grouped.set(key, list);
  }
  const result = new Map<string, { maxScore: number; avgScore: number; count: number }>();
  for (const [key, scores] of grouped.entries()) {
    const maxScore = Math.max(...scores);
    const avgScore = Math.round(scores.reduce((s, v) => s + v, 0) / scores.length);
    result.set(key, { maxScore, avgScore, count: scores.length });
  }
  return result;
}

async function runRecovery() {
  const isDryRun = process.argv.includes("--dry-run");
  console.log("=============================================================");
  console.log(`🛠️  RECOVERY INCIDENT MODUL 9 MODEL D ${isDryRun ? "(DRY-RUN)" : "(APPLY)"}`);
  console.log("=============================================================\n");

  const modul9Where = {
    kanji: {
      OR: [{ moduleId: 563 }, { character: { in: MODUL_9_CHARS } }],
    },
  };

  // Snapshot before: all Modul 9 attempts to assert NILAI MAX & RATA-RATA never change
  const allBefore = await prisma.quizAttempt.findMany({
    where: modul9Where,
    select: { userId: true, kanjiId: true, totalScore: true },
  });
  const summaryBefore = summarizeByUserKanji(allBefore);

  // Fetch affected Modul 9 attempts where Model D is missing
  const affected = await prisma.quizAttempt.findMany({
    where: {
      ...modul9Where,
      scoreModelD: null,
    },
    include: {
      user: { select: { name: true, email: true } },
      kanji: {
        select: {
          id: true,
          character: true,
          quizzes: { where: { type: "fill" }, select: { question: true } },
        },
      },
    },
    orderBy: [{ kanjiId: "asc" }, { userId: "asc" }, { attemptNumber: "asc" }],
  });

  console.log(`Total Modul 9 QuizAttempt: ${allBefore.length}`);
  console.log(`Affected (scoreModelD IS NULL): ${affected.length}\n`);

  if (affected.length === 0) {
    console.log("✅ Tidak ada QuizAttempt Modul 9 yang perlu di-recovery.");
    return;
  }

  let updatedFromDetails = 0;
  let updatedFromFallback = 0;

  for (const att of affected) {
    const dbFillSet = new Set(
      (att.kanji.quizzes || []).map((q) => normalizeQuestion(q.question))
    );
    const rec = computeRecoveryForAttempt(att, dbFillSet);

    if (rec.source === "details") updatedFromDetails++;
    else updatedFromFallback++;

    console.log(
      `  [Attempt #${att.id}] ${att.user?.name || att.userId} | Kanji ${att.kanji.character} (#${att.attemptNumber}) | ` +
        `totalScore=${att.totalScore}% (tetap) | ` +
        `C: ${att.scoreModelC}% (${att.rawModelC}/${att.maxModelC}) -> ${rec.scoreModelC}% (${rec.rawModelC}/${rec.maxModelC}) | ` +
        `D: - -> ${rec.scoreModelD}% (${rec.rawModelD}/${rec.maxModelD}) [${rec.source}]`
    );

    if (!isDryRun) {
      // Only update Model C, Model D, and re-tagged details; totalScore/isBestAttempt/interpretation stay untouched
      await prisma.quizAttempt.update({
        where: { id: att.id },
        data: {
          scoreModelC: rec.scoreModelC,
          rawModelC: rec.rawModelC,
          maxModelC: rec.maxModelC,
          scoreModelD: rec.scoreModelD,
          rawModelD: rec.rawModelD,
          maxModelD: rec.maxModelD,
          details: rec.details,
        },
      });
    }
  }

  console.log(`\nRingkasan: ${updatedFromDetails} dari details asli, ${updatedFromFallback} dari fallback split.`);

  if (!isDryRun) {
    // Verify NILAI MAX & RATA-RATA did not change for any student-kanji pair
    const allAfter = await prisma.quizAttempt.findMany({
      where: modul9Where,
      select: { userId: true, kanjiId: true, totalScore: true, scoreModelD: true },
    });
    const summaryAfter = summarizeByUserKanji(allAfter);

    for (const [key, before] of summaryBefore.entries()) {
      const after = summaryAfter.get(key);
      if (!after || before.maxScore !== after.maxScore || before.avgScore !== after.avgScore) {
        throw new Error(
          `Invariant violated for ${key}: before=${JSON.stringify(before)}, after=${JSON.stringify(after)}`
        );
      }
    }

    const remainingNull = allAfter.filter((a) => a.scoreModelD === null).length;
    if (remainingNull > 0) {
      throw new Error(`Masih ada ${remainingNull} attempt Modul 9 dengan scoreModelD = null!`);
    }

    console.log("✅ Verifikasi lulus: NILAI MAX & RATA-RATA seluruh mahasiswa 100% tidak berubah, dan 0 Model D tersisa null.");
  }
}

if (require.main === module) {
  runRecovery()
    .catch((err) => {
      console.error("❌ Recovery gagal:", err);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
