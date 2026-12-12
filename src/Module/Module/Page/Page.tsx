import React, { useState, useEffect } from "react";
import Layout from "../../Common/Component/Organism/Layout";
import { useNavigate } from "react-router-dom";
import { api } from "../../Common/Utility/api";
import { CheckCircle2, Lock, BookOpen, ChevronRight, Info, X, FileText, Calendar, Award, Sparkles } from "lucide-react";
import { LmsModuleModal } from "../Component/Molecules/LmsModuleModal";

export const sortModuleKanjis = (kanjis: any[], moduleId?: number | string) => {
  if (!Array.isArray(kanjis) || kanjis.length <= 1) return kanjis || [];
  const isModul4 =
    moduleId === 558 ||
    moduleId === "558" ||
    (typeof moduleId === "string" && /modul\s*4|dunia\s*kerja/i.test(moduleId)) ||
    kanjis.some((k: any) => k.character === "職" || k.character === "商");

  if (isModul4) {
    const order = ["職", "業", "商", "務", "術"];
    return [...kanjis].sort((a: any, b: any) => {
      const idxA = a.character ? order.indexOf(a.character) : -1;
      const idxB = b.character ? order.indexOf(b.character) : -1;
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return (a.id || 0) - (b.id || 0);
    });
  }

  const isModul5 =
    moduleId === 559 ||
    moduleId === "559" ||
    (typeof moduleId === "string" && /modul\s*5|komunikasi/i.test(moduleId)) ||
    kanjis.some((k: any) => k.character === "議" || k.character === "論" || k.character === "談");

  if (isModul5) {
    const order = ["議", "論", "談", "討", "意"];
    return [...kanjis].sort((a: any, b: any) => {
      const idxA = a.character ? order.indexOf(a.character) : -1;
      const idxB = b.character ? order.indexOf(b.character) : -1;
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return (a.id || 0) - (b.id || 0);
    });
  }

  const isModul6 =
    moduleId === 560 ||
    moduleId === "560" ||
    (typeof moduleId === "string" && /modul\s*6|waktu\s*dan\s*pengalaman/i.test(moduleId)) ||
    kanjis.some((k: any) => k.character === "経" || k.character === "歴" || k.character === "始");

  if (isModul6) {
    const order = ["経", "始", "歴", "史", "期"];
    return [...kanjis].sort((a: any, b: any) => {
      const idxA = a.character ? order.indexOf(a.character) : -1;
      const idxB = b.character ? order.indexOf(b.character) : -1;
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return (a.id || 0) - (b.id || 0);
    });
  }

  const isModul7 =
    moduleId === 561 ||
    moduleId === "561" ||
    (typeof moduleId === "string" && /modul\s*7|perubahan|perkembangan/i.test(moduleId)) ||
    kanjis.some((k: any) => k.character === "化" || k.character === "発" || k.character === "展" || k.character === "成" || k.character === "増");

  if (isModul7) {
    const order = ["化", "発", "展", "成", "増"];
    return [...kanjis].sort((a: any, b: any) => {
      const idxA = a.character ? order.indexOf(a.character) : -1;
      const idxB = b.character ? order.indexOf(b.character) : -1;
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return (a.id || 0) - (b.id || 0);
    });
  }

  const isModul8 =
    moduleId === 562 ||
    moduleId === "562" ||
    (typeof moduleId === "string" && /modul\s*8|berpikir|penalaran/i.test(moduleId)) ||
    kanjis.some((k: any) => k.character === "認" || k.character === "識" || k.character === "判" || k.character === "断" || k.character === "想");

  if (isModul8) {
    const order = ["認", "識", "判", "断", "想"];
    return [...kanjis].sort((a: any, b: any) => {
      const idxA = a.character ? order.indexOf(a.character) : -1;
      const idxB = b.character ? order.indexOf(b.character) : -1;
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return (a.id || 0) - (b.id || 0);
    });
  }

  const isModul9 =
    moduleId === 563 ||
    moduleId === "563" ||
    (typeof moduleId === "string" && /modul\s*9|perasaan|kesadaran|potensi/i.test(moduleId)) ||
    kanjis.some((k: any) => k.character === "感" || k.character === "覚" || k.character === "志" || k.character === "能" || k.character === "愛");

  if (isModul9) {
    const order = ["感", "覚", "志", "能", "愛"];
    return [...kanjis].sort((a: any, b: any) => {
      const idxA = a.character ? order.indexOf(a.character) : -1;
      const idxB = b.character ? order.indexOf(b.character) : -1;
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return (a.id || 0) - (b.id || 0);
    });
  }

  const isModul10 =
    moduleId === 564 ||
    moduleId === "564" ||
    (typeof moduleId === "string" && /modul\s*10|masyarakat|organisasi/i.test(moduleId)) ||
    kanjis.some((k: any) => k.character === "係" || k.character === "制" || k.character === "団" || k.character === "組" || k.character === "協");

  if (isModul10) {
    const order = ["係", "制", "団", "組", "協"];
    return [...kanjis].sort((a: any, b: any) => {
      const idxA = a.character ? order.indexOf(a.character) : -1;
      const idxB = b.character ? order.indexOf(b.character) : -1;
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return (a.id || 0) - (b.id || 0);
    });
  }

  const isModul11 =
    moduleId === 565 ||
    moduleId === "565" ||
    (typeof moduleId === "string" && /modul\s*11|logika|argumentasi/i.test(moduleId)) ||
    kanjis.some((k: any) => k.character === "理" || k.character === "解" || k.character === "証" || k.character === "説" || k.character === "拠");

  if (isModul11) {
    const order = ["理", "解", "証", "説", "拠"];
    return [...kanjis].sort((a: any, b: any) => {
      const idxA = a.character ? order.indexOf(a.character) : -1;
      const idxB = b.character ? order.indexOf(b.character) : -1;
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return (a.id || 0) - (b.id || 0);
    });
  }

  const isModul12 =
    moduleId === 566 ||
    moduleId === "566" ||
    (typeof moduleId === "string" && /modul\s*12|ekonomi|konsumsi/i.test(moduleId)) ||
    kanjis.some((k: any) => k.character === "財" || k.character === "済" || k.character === "費" || k.character === "供" || k.character === "給");

  if (isModul12) {
    const order = ["財", "済", "費", "供", "給"];
    return [...kanjis].sort((a: any, b: any) => {
      const idxA = a.character ? order.indexOf(a.character) : -1;
      const idxB = b.character ? order.indexOf(b.character) : -1;
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return (a.id || 0) - (b.id || 0);
    });
  }

  return kanjis;
};

export const ModulePage: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [fetchedAtMs, setFetchedAtMs] = useState<number>(() => Date.now());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Info modal state
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [infoModalContent, setInfoModalContent] = useState({ title: "", objectives: "" });
  
  // LMS Modal state
  const [lmsModal, setLmsModal] = useState<{ isOpen: boolean; moduleId: number; moduleTitle: string } | null>(null);
  const [lmsBadgeCounts, setLmsBadgeCounts] = useState<Record<number, number>>({});

  const fetchLmsBadgeCounts = async (moduleList: any[]) => {
    if (!moduleList || moduleList.length === 0) return;
    try {
      const counts: Record<number, number> = {};
      await Promise.all(
        moduleList.map(async (mod: any) => {
          try {
            const assigns = await api.lms.assignments.list({ moduleId: mod.id });
            if (Array.isArray(assigns) && assigns.length > 0) {
              const unsubmitted = assigns.filter(
                (a: any) => !a.submissions || a.submissions.length === 0
              );
              counts[mod.id] = unsubmitted.length;
            } else {
              counts[mod.id] = 0;
            }
          } catch (e) {
            console.error(`Gagal memuat tugas LMS untuk modul ${mod.id}:`, e);
            counts[mod.id] = 0;
          }
        })
      );
      setLmsBadgeCounts(counts);
    } catch (err) {
      console.error("Gagal memuat badge LMS:", err);
    }
  };

  useEffect(() => {
    const fetchModules = async () => {
      try {
        setLoading(true);
        const result = await api.modules.get();
        setFetchedAtMs(Date.now());
        setData(result);
        if (result?.modules) {
          fetchLmsBadgeCounts(result.modules);
        }
      } catch (err: any) {
        console.error(err);
        setError(err.message || "Gagal memuat modul belajar.");
        if (err.message?.includes("Token") || err.message?.includes("Akses ditolak")) {
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchModules();
  }, [navigate]);

  if (loading) {
    return (
      <Layout>
        <div className="flex-grow flex items-center justify-center min-h-[400px]">
          <div className="text-[#c8232a] font-bold animate-pulse text-lg">Memuat kurikulum belajar...</div>
        </div>
      </Layout>
    );
  }

  if (error || !data) {
    return (
      <Layout>
        <div className="w-full px-4 md:px-6 max-w-[1200px] mx-auto py-12">
          <div className="p-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-center font-semibold max-w-md mx-auto">
            <p className="mb-4">{error || "Terjadi kesalahan koneksi"}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-6 py-2 bg-[#c8232a] text-white rounded-full text-sm font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer border-none"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  const modules = data?.modules || [];
  const storedEmail = (localStorage.getItem("musubi_email") || "").toLowerCase();
  const isExemptUser = Boolean(data?.isExempt) || storedEmail === "haruki@sato.com";
  const isMasteryLockActive =
    !isExemptUser &&
    (data?.isMasteryLockEnabled !== undefined
      ? Boolean(data.isMasteryLockEnabled)
      : data?.isLockSystemEnabled !== false);
  const isScheduleLockActive =
    !isExemptUser &&
    (data?.isScheduleLockEnabled !== undefined
      ? Boolean(data.isScheduleLockEnabled)
      : data?.isLockSystemEnabled !== false);
  const isEvaluationLockActive =
    !isExemptUser &&
    (data?.isEvaluationLockEnabled !== undefined
      ? Boolean(data.isEvaluationLockEnabled)
      : true);

  const headerSubtitle =
    isMasteryLockActive && isScheduleLockActive
      ? "Pelajari karakter Kanji Jepang secara bertahap sesuai jadwal pembukaan modul dan syarat penguasaan minimal 60% pada modul sebelumnya."
      : isMasteryLockActive
      ? "Pelajari karakter Kanji Jepang secara berurutan. Kuasai kanji pada modul sebelumnya minimal 60% untuk membuka modul berikutnya."
      : isScheduleLockActive
      ? "Pelajari karakter Kanji Jepang sesuai jadwal pembukaan masing-masing modul tanpa syarat ketuntasan 60%."
      : "Pelajari karakter Kanji Jepang secara modular. Seluruh modul dapat diakses secara bebas untuk mendukung fleksibilitas belajar Anda.";

  // Hanya tampilkan modul yang sudah memiliki materi kanji
  const displayModules = modules.filter(
    (mod: any) => mod.kanjis && mod.kanjis.length > 0
  );

  const activeOverallProgress =
    displayModules.length > 0
      ? Math.round(
          displayModules.reduce(
            (sum: number, m: any) => sum + (m.progressPercent || 0),
            0
          ) / displayModules.length
        )
      : (data?.overallProgress || 0);

  const showObjectives = (title: string, objectives: string) => {
    setInfoModalContent({ title, objectives });
    setIsInfoModalOpen(true);
  };

  return (
    <Layout>
      <div className="w-full min-h-screen text-[#191c1e] antialiased relative pb-20">
        
        {/* Custom style for background & animations */}
        <style>{`
          .seigaiha-bg {
            background-image: radial-gradient(circle at 100% 150%, #edeef0 24%, white 25%, white 28%, #edeef0 29%, #edeef0 36%, white 36%, white 40%, transparent 40%, transparent);
            background-size: 40px 20px;
          }
        `}</style>

        {/* Background Texture */}
        <div className="absolute inset-0 seigaiha-bg pointer-events-none opacity-20 z-0"></div>
        
        <div className="w-full mx-auto px-4 md:px-8 py-8 relative z-10">
          
          {/* Header Section */}
          <section className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#edeef0] pb-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#191c1e] mb-3">Alur Belajar Anda</h2>
              <p className="text-base text-[#5c403f] leading-relaxed">
                {headerSubtitle}
              </p>
            </div>
            <div className="flex flex-col items-center shrink-0 self-start md:self-end">
              <div className="w-16 h-16 rounded-full border-4 border-[#c8232a] flex items-center justify-center bg-white shadow-sm">
                <span className="text-xl font-bold text-[#c8232a]">{activeOverallProgress}%</span>
              </div>
              <span className="text-[10px] mt-1 font-bold uppercase tracking-wider text-[#c8232a]">PROGRES TOTAL</span>
            </div>
          </section>

          {/* Learning Modules Flow */}
          <div className="relative w-full max-w-3xl mx-auto flex flex-col gap-10 my-10">
            
            {/* Vertical Connector Line */}
            <div className="absolute left-6 md:left-1/2 top-8 bottom-8 w-[2px] bg-repeat-y -translate-x-1/2 z-0"
                 style={{ backgroundImage: 'linear-gradient(to bottom, #c8232a 50%, transparent 50%)', backgroundSize: '2px 16px' }}></div>

            {(() => {
              const reviewQuizzes: any[] = data?.reviewQuizzes || [];
              type TimelineItem = 
                | { type: "module"; mod: any; originalIdx: number }
                | { type: "review_quiz"; rq: any };

              const timelineItems: TimelineItem[] = [];
              const placedQuizIds = new Set<number>();

              displayModules.forEach((mod: any, idx: number) => {
                timelineItems.push({ type: "module", mod, originalIdx: idx });

                const matchingQuizzes = reviewQuizzes.filter((rq: any) => {
                  if (placedQuizIds.has(rq.id)) return false;
                  return (
                    rq.peletakanSetelahModul === mod.id ||
                    rq.peletakanSetelahModul === idx + 1
                  );
                });

                matchingQuizzes.forEach((rq: any) => {
                  timelineItems.push({ type: "review_quiz", rq });
                  placedQuizIds.add(rq.id);
                });
              });

              // Any review quiz not placed yet
              reviewQuizzes.forEach((rq: any) => {
                if (!placedQuizIds.has(rq.id)) {
                  timelineItems.push({ type: "review_quiz", rq });
                  placedQuizIds.add(rq.id);
                }
              });

              let chainEvaluationLocked = false;
              let chainEvaluationTitle = "";

              return timelineItems.map((item, timelineIdx) => {
                const isEven = timelineIdx % 2 === 0;

                const leftSideClass = isEven
                  ? "w-full md:w-[46%] flex justify-start md:justify-end order-2 md:order-1 pl-12 md:pl-0"
                  : "md:w-[46%] hidden md:block order-1";

                const rightSideClass = isEven
                  ? "md:w-[46%] hidden md:block order-3"
                  : "w-full md:w-[46%] flex justify-start order-2 md:order-3 pl-12 md:pl-0";

                if (item.type === "module") {
                  const mod = item.mod;
                  const idx = item.originalIdx;
                  const hasKanjis = mod.kanjis && mod.kanjis.length > 0;

                  if (!isExemptUser && isEvaluationLockActive && mod.isEvaluationLocked && !chainEvaluationLocked) {
                    chainEvaluationLocked = true;
                    chainEvaluationTitle = mod.evaluationLockTitle || "Fukushuu";
                  }

                  const isEvaluationLocked =
                    !isExemptUser && isEvaluationLockActive && (chainEvaluationLocked || Boolean(mod.isEvaluationLocked));
                  const evaluationLockTitle =
                    chainEvaluationTitle || mod.evaluationLockTitle || "Fukushuu";

                  const isDateLocked =
                    isScheduleLockActive &&
                    Boolean(
                      mod.isDateLocked !== undefined
                        ? mod.isDateLocked
                        : mod.openDate && new Date(mod.openDate).getTime() > fetchedAtMs
                    );
                  const isSequentialLocked =
                    isMasteryLockActive &&
                    Boolean(
                      mod.isSequentialLocked !== undefined
                        ? mod.isSequentialLocked
                        : mod.isLocked && !isDateLocked
                    );
                  const isModLocked = isDateLocked || isEvaluationLocked || isSequentialLocked;

                  const orderedKanjis = sortModuleKanjis(mod.kanjis, mod.id);
                  const targetKanji = isMasteryLockActive
                    ? (orderedKanjis.find((k: any) => !k.isLocked && !k.isCompleted)?.character 
                        || orderedKanjis.find((k: any) => !k.isLocked)?.character 
                        || orderedKanjis[0]?.character 
                        || "")
                    : (orderedKanjis.find((k: any) => !k.isCompleted)?.character 
                        || orderedKanjis[0]?.character 
                        || "");

                  return (
                    <div key={`mod-${mod.id}`} className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-0 justify-between group ${isModLocked ? 'opacity-65' : ''}`}>
                      
                      {/* Left side card or placeholder */}
                      <div className={leftSideClass}>
                        {isEven && (
                          <ModuleCard 
                            mod={mod} 
                            targetKanji={targetKanji} 
                            navigate={navigate} 
                            onShowInfo={showObjectives}
                            onShowLms={(id, title) => setLmsModal({ isOpen: true, moduleId: id, moduleTitle: title })}
                            lmsBadgeCount={lmsBadgeCounts[mod.id] || 0}
                            isMasteryLockActive={isMasteryLockActive}
                            isScheduleLockActive={isScheduleLockActive}
                            isEvaluationLocked={isEvaluationLocked}
                            evaluationLockTitle={evaluationLockTitle}
                            nowMs={fetchedAtMs}
                          />
                        )}
                      </div>

                      {/* Timeline Dot in the Center */}
                      <div className="absolute left-6 md:relative md:left-0 z-10 flex items-center justify-center w-12 h-12 rounded-full border-4 bg-white shadow-md order-1 md:order-2 shrink-0 -translate-x-1/2 md:translate-x-0 transition-colors duration-300"
                           style={{ borderColor: isModLocked || !hasKanjis ? '#e2e8f0' : (mod.isCompleted ? '#4F7942' : '#c8232a') }}>
                        {isModLocked ? (
                          <Lock className="w-4 h-4 text-slate-400" />
                        ) : mod.isCompleted && hasKanjis ? (
                          <CheckCircle2 className="w-6 h-6 fill-white text-[#4F7942] stroke-[#4F7942]" />
                        ) : (
                          <span className={`text-sm font-bold ${!hasKanjis ? 'text-slate-400' : 'text-[#c8232a]'}`}>{idx + 1}</span>
                        )}
                      </div>

                      {/* Right side card or placeholder */}
                      <div className={rightSideClass}>
                        {!isEven && (
                          <ModuleCard 
                            mod={mod} 
                            targetKanji={targetKanji} 
                            navigate={navigate} 
                            onShowInfo={showObjectives}
                            onShowLms={(id, title) => setLmsModal({ isOpen: true, moduleId: id, moduleTitle: title })}
                            lmsBadgeCount={lmsBadgeCounts[mod.id] || 0}
                            isMasteryLockActive={isMasteryLockActive}
                            isScheduleLockActive={isScheduleLockActive}
                            isEvaluationLocked={isEvaluationLocked}
                            evaluationLockTitle={evaluationLockTitle}
                            nowMs={fetchedAtMs}
                          />
                        )}
                      </div>

                    </div>
                  );
                }

                // item.type === "review_quiz"
                const rq = item.rq;
                const hasFilledThisRq = Boolean(
                  rq.bestAttempt || (rq.attempts && rq.attempts.length > 0)
                );

                let isRqLocked = Boolean(rq.isLocked);
                let rqLockReason = rq.lockReason || "";

                if (!isExemptUser && chainEvaluationLocked) {
                  isRqLocked = true;
                  if (!rqLockReason) {
                    rqLockReason = `Selesaikan evaluasi ${chainEvaluationTitle} terlebih dahulu untuk membuka evaluasi ini.`;
                  }
                }

                if (!isExemptUser && !hasFilledThisRq && !chainEvaluationLocked) {
                  chainEvaluationLocked = true;
                  chainEvaluationTitle = rq.judul || "Fukushuu";
                }

                const isPassed = Boolean(rq.bestAttempt?.isPassed);

                return (
                  <div key={`rq-${rq.id}`} className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-0 justify-between group ${isRqLocked ? 'opacity-70' : ''}`}>
                    {/* Left side card or placeholder */}
                    <div className={leftSideClass}>
                      {isEven && (
                        <ReviewQuizCard
                          rq={rq}
                          navigate={navigate}
                          isLocked={isRqLocked}
                          lockReason={rqLockReason}
                        />
                      )}
                    </div>

                    {/* Timeline Dot in the Center */}
                    <div 
                      className="absolute left-6 md:relative md:left-0 z-10 flex items-center justify-center w-12 h-12 rounded-full border-4 bg-white shadow-md order-1 md:order-2 shrink-0 -translate-x-1/2 md:translate-x-0 transition-colors duration-300"
                      style={{ 
                        borderColor: isRqLocked ? '#cbd5e1' : (isPassed ? '#4F7942' : '#8f0020') 
                      }}
                      title={isRqLocked ? "Review Quiz Terkunci" : isPassed ? "Review Quiz Selesai" : "Review Quiz Siap"}
                    >
                      {isRqLocked ? (
                        <Lock className="w-4 h-4 text-slate-400" />
                      ) : isPassed ? (
                        <Award className="w-5 h-5 text-[#4F7942]" />
                      ) : (
                        <Sparkles className="w-5 h-5 text-[#8f0020]" />
                      )}
                    </div>

                    {/* Right side card or placeholder */}
                    <div className={rightSideClass}>
                      {!isEven && (
                        <ReviewQuizCard
                          rq={rq}
                          navigate={navigate}
                          isLocked={isRqLocked}
                          lockReason={rqLockReason}
                        />
                      )}
                    </div>
                  </div>
                );
              });
            })()}

          </div>

        </div>
      </div>

      {/* ================= MODAL: TUJUAN PEMBELAJARAN ================= */}
      {isInfoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div 
            className="bg-white border border-slate-100 rounded-2xl p-6 shadow-2xl relative flex flex-col gap-3 animate-scale-up"
            style={{ width: '90%', maxWidth: '480px', minWidth: '320px', boxSizing: 'border-box' }}
          >
            <button
              onClick={() => setIsInfoModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors cursor-pointer border-none bg-transparent flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[#c8232a] border-b border-slate-100 pb-2">
              <Info className="w-5 h-5 shrink-0" />
              <h3 className="text-lg font-bold text-slate-900 pr-6">
                Tujuan Pembelajaran - {infoModalContent.title}
              </h3>
            </div>

            <div className="mt-2 text-sm text-slate-700 leading-relaxed max-h-[300px] overflow-y-auto whitespace-pre-line bg-slate-50 border border-slate-100 rounded-xl p-4 font-medium">
              {infoModalContent.objectives || "Belum ada tujuan pembelajaran yang ditetapkan."}
            </div>

            <div className="flex justify-end mt-4 pt-3 border-t border-slate-100">
              <button
                onClick={() => setIsInfoModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-[#c8232a] text-white font-bold shadow-sm hover:brightness-110 active:scale-95 transition-all cursor-pointer border-none text-sm"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      {lmsModal && lmsModal.isOpen && (
        <LmsModuleModal 
          moduleId={lmsModal.moduleId}
          moduleTitle={lmsModal.moduleTitle}
          onClose={() => {
            setLmsModal(null);
            if (data?.modules) {
              fetchLmsBadgeCounts(data.modules);
            }
          }}
        />
      )}
    </Layout>
  );
};

// Helper ModuleCard component for rendering modular cards
const ModuleCard = ({ 
  mod, 
  targetKanji, 
  navigate, 
  onShowInfo,
  onShowLms,
  lmsBadgeCount = 0,
  isMasteryLockActive = true,
  isScheduleLockActive = true,
  isEvaluationLocked,
  evaluationLockTitle,
  nowMs = 0
}: { 
  mod: any; 
  targetKanji: string; 
  navigate: any; 
  onShowInfo: (title: string, objectives: string) => void;
  onShowLms: (id: number, title: string) => void;
  lmsBadgeCount?: number;
  isMasteryLockActive?: boolean;
  isScheduleLockActive?: boolean;
  isEvaluationLocked?: boolean;
  evaluationLockTitle?: string;
  nowMs?: number;
}) => {
  const hasKanjis = mod.kanjis && mod.kanjis.length > 0;
  const isDateLocked =
    isScheduleLockActive &&
    Boolean(
      mod.isDateLocked !== undefined
        ? mod.isDateLocked
        : mod.openDate && new Date(mod.openDate).getTime() > nowMs
    );
  const isEvaluationLockedProp = Boolean(
    isEvaluationLocked !== undefined ? isEvaluationLocked : mod.isEvaluationLocked
  );
  const evaluationLockTitleProp = evaluationLockTitle || mod.evaluationLockTitle || "Fukushuu";

  const isSequentialLocked =
    isMasteryLockActive &&
    Boolean(
      mod.isSequentialLocked !== undefined
        ? mod.isSequentialLocked
        : mod.isLocked && !isDateLocked
    );
  const isModLocked = isDateLocked || isEvaluationLockedProp || isSequentialLocked;

  const formattedOpenDateShort = mod.openDate
    ? new Date(mod.openDate).toLocaleDateString("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  const formattedOpenDateFull = mod.openDate
    ? new Date(mod.openDate).toLocaleDateString("id-ID", {
        timeZone: "Asia/Jakarta",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).replace(".", ":") + " WIB"
    : "";

  return (
    <div className={`ml-4 md:ml-0 bg-white/95 backdrop-blur-xl p-5 rounded-2xl shadow-sm hover:shadow-md w-full border border-slate-100 border-l-4 transition-all duration-300 hover:-translate-y-0.5 ${isModLocked ? 'border-l-slate-300' : (!hasKanjis ? 'border-l-slate-300' : (mod.isCompleted ? 'border-l-[#4F7942]' : 'border-l-[#c8232a]'))}`}>
      
      {/* Title and Lock Status */}
      <div className="flex flex-wrap justify-between items-start gap-2 mb-3.5">
        <div className="flex items-center gap-1.5">
          <h3 className={`text-lg font-bold ${isModLocked || !hasKanjis ? 'text-slate-500' : 'text-slate-900'}`}>
            {mod.title?.replace(/^Module\s+/i, "Modul ") || mod.title}
          </h3>
          {!isModLocked && mod.tujuanPembelajaran && (
            <button
              onClick={() => onShowInfo(mod.title?.replace(/^Module\s+/i, "Modul ") || mod.title, mod.tujuanPembelajaran)}
              className="p-1 hover:bg-slate-100 rounded-full transition-colors cursor-pointer text-slate-400 hover:text-slate-600 bg-transparent border-none flex items-center justify-center"
              title="Lihat Tujuan Pembelajaran"
            >
              <Info className="w-4.5 h-4.5" />
            </button>
          )}
        </div>
        {isModLocked ? (
          isDateLocked ? (
            <span
              className="bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1.5 select-none"
              title={`Modul akan terbuka pada ${formattedOpenDateFull}`}
            >
              <Calendar className="w-3 h-3 text-amber-700" />
              <span>Buka: {formattedOpenDateShort} (WIB)</span>
            </span>
          ) : (
            <span className="bg-slate-100 text-slate-500 px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1.5 select-none">
              <Lock className="w-3 h-3" /> Terkunci
            </span>
          )
        ) : !hasKanjis ? (
          <span className="bg-slate-100 text-slate-500 px-2.5 py-0.5 rounded-full text-xs font-semibold select-none">
            Segera hadir
          </span>
        ) : mod.isCompleted ? (
          <span className="bg-[#e2f0d9] text-[#385723] px-2.5 py-0.5 rounded-full text-xs font-semibold select-none">
            Selesai
          </span>
        ) : (
          <span className="bg-[#fcebeb] text-[#8f0020] px-2.5 py-0.5 rounded-full text-xs font-semibold animate-pulse select-none">
            Aktif
          </span>
        )}
      </div>

      {/* Kanji Sub-Lessons Grid */}
      <div className="mb-4">
        <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-2">Materi Kanji</p>
        {hasKanjis ? (
          <div className="flex flex-wrap gap-2">
            {sortModuleKanjis(mod.kanjis, mod.id).map((k: any) => {
              const isKanjiCompleted = k.isCompleted;
              const isLocked = isModLocked || (isMasteryLockActive && Boolean(k.isLocked));
              const lockTitle = isDateLocked
                ? `Terkunci (Modul dijadwalkan buka pada ${formattedOpenDateShort} WIB)`
                : isEvaluationLockedProp
                  ? `Terkunci (Selesaikan evaluasi ${evaluationLockTitleProp} terlebih dahulu)`
                  : isLocked
                    ? 'Terkunci (Pelajari materi kanji sebelumnya terlebih dahulu)'
                    : isKanjiCompleted
                      ? 'Selesai (>= 60%)'
                      : 'Belum selesai';

              return (
                <div 
                  key={k.character}
                  onClick={() => !isLocked && navigate(`/latihan?char=${k.character}`)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all duration-200 select-none ${isLocked ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed' : (isKanjiCompleted ? 'bg-emerald-50/50 border-emerald-200 text-emerald-800 hover:bg-emerald-50 cursor-pointer' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#8f0020] hover:text-[#8f0020] cursor-pointer')}`}
                  title={`${k.meaning} (${lockTitle})`}
                >
                  <span className="font-serif font-bold text-base">{k.character}</span>
                  {isLocked ? (
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                  ) : isKanjiCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 fill-emerald-50" />
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-2.5 px-3 text-xs italic text-slate-400 bg-slate-50 border border-dashed border-slate-200 rounded-xl text-center font-medium select-none">
            Segera hadir
          </div>
        )}
      </div>

      {/* Module Progress Bar */}
      {!isModLocked && hasKanjis && (
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1 mr-4">
            <div className="h-2 w-full bg-[#f1f5f9] rounded-full overflow-hidden">
              <div className={`h-full rounded-full transition-all duration-500 ${mod.isCompleted ? 'bg-[#4F7942]' : 'bg-[#8f0020]'}`} style={{ width: `${mod.progressPercent}%` }}></div>
            </div>
          </div>
          <span className={`text-xs font-bold ${mod.isCompleted ? 'text-[#4F7942]' : 'text-[#8f0020]'}`}>{mod.progressPercent}%</span>
        </div>
      )}

      {/* Action Button / Locked Notice */}
      {!isModLocked ? (
        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <button 
            onClick={() => onShowLms(mod.id, mod.title)}
            className="relative flex-1 py-2.5 rounded-xl font-bold border border-slate-200 hover:border-[#8f0020] hover:text-[#8f0020] text-slate-700 bg-white transition-all active:scale-[0.98] text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-4 h-4 shrink-0" />
            Tugas & Diskusi
            {lmsBadgeCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center pointer-events-none z-10">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-red-500 text-white text-[10px] font-black shadow-md border-2 border-white leading-none">
                  {lmsBadgeCount}
                </span>
              </span>
            )}
          </button>
          
          <button 
            onClick={() => hasKanjis && targetKanji && navigate(`/latihan?char=${targetKanji}`)}
            disabled={!hasKanjis || !targetKanji}
            className={`flex-1 py-2.5 rounded-xl font-bold shadow-sm transition-all duration-200 text-xs flex items-center justify-center gap-1.5 ${!hasKanjis || !targetKanji ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed' : (mod.isCompleted ? 'bg-[#4F7942] text-white hover:brightness-105 active:scale-[0.98] cursor-pointer' : 'bg-[#8f0020] text-white hover:brightness-105 active:scale-[0.98] cursor-pointer')}`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            {!hasKanjis ? "Segera hadir" : (mod.isCompleted ? "Ulas Kembali" : "Mulai Belajar")}
            {hasKanjis && <ChevronRight className="w-4 h-4 shrink-0" />}
          </button>
        </div>
      ) : (
        <div className="mt-4 py-2.5 px-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-slate-600 select-none text-center">
          <Lock className="w-4 h-4 text-slate-400 shrink-0" />
          <span>
            {isDateLocked
              ? `Modul ini dijadwalkan akan terbuka pada tanggal ${formattedOpenDateFull}.`
              : isEvaluationLockedProp
              ? `Selesaikan evaluasi ${evaluationLockTitleProp} terlebih dahulu untuk membuka modul ini.`
              : "Kuasai seluruh kanji pada modul sebelumnya minimal 60% untuk membuka modul ini."}
          </span>
        </div>
      )}

    </div>
  );
};

// Helper ReviewQuizCard component for rendering review quiz milestone
const ReviewQuizCard = ({
  rq,
  navigate,
  isLocked,
  lockReason,
}: {
  rq: any;
  navigate: any;
  isLocked?: boolean;
  lockReason?: string;
}) => {
  const isRqLocked = isLocked !== undefined ? isLocked : Boolean(rq.isLocked);
  const isPassed = Boolean(rq.bestAttempt?.isPassed);
  const displayLockReason =
    lockReason ||
    rq.lockReason ||
    "Selesaikan materi modul sebelumnya minimal 60% untuk membuka evaluasi ini.";

  return (
    <div
      className={`ml-4 md:ml-0 bg-white/95 backdrop-blur-xl p-5 rounded-2xl shadow-sm hover:shadow-md w-full border border-slate-100 border-l-4 transition-all duration-300 hover:-translate-y-0.5 ${
        isRqLocked
          ? "border-l-slate-300"
          : isPassed
          ? "border-l-[#4F7942]"
          : "border-l-[#8f0020]"
      }`}
    >
      {/* Header Tag and Status */}
      <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
        {isRqLocked ? (
          <span className="bg-slate-100 text-slate-500 px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1.5 select-none">
            <Lock className="w-3 h-3" /> Terkunci
          </span>
        ) : isPassed ? (
          <span className="bg-[#e2f0d9] text-[#385723] px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 select-none">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Lulus ({Math.round(rq.bestAttempt.score)}%)
          </span>
        ) : rq.bestAttempt ? (
          <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 select-none">
            Nilai: {Math.round(rq.bestAttempt.score)}%
          </span>
        ) : (
          <span className="bg-[#fcebeb] text-[#8f0020] px-2.5 py-0.5 rounded-full text-xs font-bold animate-pulse select-none">
            Aktif
          </span>
        )}
      </div>

      {/* Title & Description */}
      <h3
        className={`text-lg font-bold mb-1 ${
          isRqLocked ? "text-slate-500" : "text-slate-900"
        }`}
      >
        {rq.judul}
      </h3>
      <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">
        {rq.deskripsi ||
          "Evaluasi komprehensif materi Modul 1 sampai Modul 6 (Pertemuan 7)."}
      </p>

      {/* Best Attempt Progress Bar */}
      {!isRqLocked && rq.bestAttempt && (
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1 mr-4">
            <div className="h-2 w-full bg-[#f1f5f9] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isPassed ? "bg-[#4F7942]" : "bg-[#8f0020]"
                }`}
                style={{
                  width: `${Math.min(100, Math.round(rq.bestAttempt.score))}%`,
                }}
              />
            </div>
          </div>
          <span
            className={`text-xs font-bold ${
              isPassed ? "text-[#4F7942]" : "text-[#8f0020]"
            }`}
          >
            {rq.bestAttempt.totalCorrect} / {rq.bestAttempt.totalQuestions}
          </span>
        </div>
      )}

      {/* Action Button / Lock message */}
      {!isRqLocked ? (
        <button
          onClick={() => navigate(`/review-quiz/${rq.id}`)}
          className={`w-full py-2.5 rounded-xl font-bold shadow-sm transition-all duration-200 text-xs flex items-center justify-center gap-1.5 border-none cursor-pointer ${
            isPassed
              ? "bg-[#4F7942] text-white hover:brightness-105 active:scale-[0.98]"
              : "bg-[#8f0020] text-white hover:brightness-105 active:scale-[0.98]"
          }`}
        >
          <Award className="w-4 h-4 shrink-0" />
          <span>
            {rq.bestAttempt ? "Ulas Kembali Evaluasi" : "Mulai Kerjakan Review Quiz"}
          </span>
          <ChevronRight className="w-4 h-4 shrink-0" />
        </button>
      ) : (
        <div className="mt-4 py-2.5 px-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-slate-600 select-none text-center">
          <Lock className="w-4 h-4 text-slate-400 shrink-0" />
          <span>{displayLockReason}</span>
        </div>
      )}
    </div>
  );
};

export default ModulePage;