import { Position } from "@xyflow/react";
import NodeHandles from "./NodeHandles";
import { Sparkles } from "lucide-react";

const getCategoryLines = (text: string): string[] => {
  const trimmed = text.trim();
  if (trimmed.length <= 22) {
    return [trimmed];
  }
  if (trimmed.includes(" / ")) {
    const parts = trimmed.split(" / ");
    return parts.map((p, i) => (i < parts.length - 1 ? `${p} /` : p));
  }
  if (trimmed.includes(" (")) {
    const parts = trimmed.split(" (");
    return [parts[0], `(${parts.slice(1).join(" (")}`];
  }
  if (trimmed.includes(" ")) {
    const words = trimmed.split(" ");
    const mid = Math.floor(trimmed.length / 2);
    let bestIdx = 1;
    let bestDiff = 999;
    let cum = 0;
    for (let i = 0; i < words.length - 1; i++) {
      cum += words[i].length + 1;
      const diff = Math.abs(cum - mid);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i + 1;
      }
    }
    return [words.slice(0, bestIdx).join(" "), words.slice(bestIdx).join(" ")];
  }
  return [trimmed];
};

const KanjiNode = ({ data }: { data: any }) => {
  // Extract reading and meaning safely
  const getReadingAndMeaning = () => {
    let reading = data.reading || data.romaji || data.subLabel || "";
    if (reading.startsWith("(") && reading.endsWith(")")) {
      reading = reading.slice(1, -1);
    }
    let meaning = data.meaning || data.description || "";
    if (meaning.includes("\n")) {
      const parts = meaning.split("\n");
      if (!reading && parts[0].startsWith("(")) {
        reading = parts[0].replace(/[()]/g, "");
      }
      meaning = parts[parts.length - 1];
    }
    // Clean up if meaning starts with parentheses (e.g. "(しけん) Ujian" -> reading="しけん", meaning="Ujian")
    if (meaning.startsWith("(")) {
      const parenMatch = meaning.match(/^\(([^)]+)\)\s*(.*)$/);
      if (parenMatch) {
        if (!reading) {
          reading = parenMatch[1];
        }
        meaning = parenMatch[2];
      }
    }
    return { reading: reading.trim(), meaning: meaning.trim() };
  };

  const { reading, meaning } = getReadingAndMeaning();
  const isActive = Boolean(data.isActiveStep);
  const isDimmed = !data.isAllExpanded && Boolean(data.isDimmed);
  const isVisible = Boolean(data.isExporting) || Boolean(data.isAllExpanded) || data.isVisible !== false;
  const animDelayMs = data.isExporting || data.isAllExpanded ? 0 : (data.animDelayMs || 0);

  const activeGlowClass = isActive
    ? "ring-4 ring-rose-500 shadow-[0_0_35px_rgba(244,63,94,0.7)] scale-105 z-30 transition-all duration-500"
    : isDimmed
    ? "opacity-45 scale-95 transition-all duration-300"
    : "";

  const animStyle = data.isExporting
    ? { transition: "none", opacity: 1, visibility: "visible" as const }
    : {
        transitionDelay: isVisible ? `${animDelayMs}ms` : "0ms",
      };

  const animClass = data.isExporting
    ? "opacity-100 scale-100 translate-y-0"
    : `transition-all duration-500 ease-out transform ${
        isVisible
          ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
          : "opacity-0 scale-50 -translate-y-4 pointer-events-none"
      }`;

  // 1. Root Node (Top Center Main Module Kanji)
  if (data.isRoot || data.type === "root") {
    const isExport = Boolean(data.isExporting);

    return (
      <div 
        style={animStyle}
        className={`${animClass} bg-gradient-to-r from-[#ff2a6d] via-[#ff145a] to-[#d91244] text-white ${
          isExport ? "px-7 py-5 rounded-3xl min-w-[340px] max-w-[580px]" : "px-5 sm:px-6 py-3.5 sm:py-4 rounded-3xl min-w-[280px] sm:min-w-[340px] max-w-[90vw] sm:max-w-[540px]"
        } shadow-2xl w-fit relative border-2 border-white/50 cursor-pointer hover:scale-105 hover:shadow-rose-500/40 select-none ${
          isActive ? "ring-4 ring-amber-300 shadow-[0_0_40px_rgba(251,191,36,0.8)] scale-105 z-30" : !data.isExpanded ? "animate-pulse" : ""
        } ${activeGlowClass}`}
      >
        <NodeHandles Position={Position} />
        <div className="flex items-center gap-4">
          {/* Left Side: Prominent Kanji Character & Reading */}
          <div className="flex flex-col items-center justify-center shrink-0 pr-4 border-r border-white/25 min-w-[85px]">
            <span className={`${isExport ? "text-9xl" : "text-8xl"} font-black tracking-wide drop-shadow-md font-serif leading-none whitespace-nowrap`}>
              {data.kanji || data.label}
            </span>
            {reading && (
              <span className={`font-black opacity-95 tracking-wide bg-black/30 px-3 py-1 rounded-full mt-2 text-center ${isExport ? "text-2xl" : "text-lg"}`}>
                ({reading})
              </span>
            )}
          </div>

          {/* Right Side: Badge & Meaning */}
          <div className="flex flex-col items-start justify-center min-w-0 flex-1 text-left">
            <div className={`uppercase font-black tracking-widest bg-white/20 px-3 py-1 rounded-full mb-1.5 shadow-xs whitespace-nowrap ${isExport ? "text-base" : "text-md"}`}>
              KANJI MODUL
            </div>
            {meaning && (
              <span className={`font-black tracking-normal opacity-95 leading-tight whitespace-normal break-words ${isExport ? "text-3xl" : "text-xl"}`}>
                {meaning}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 2. Category Nodes (Semantic Cluster Headers)
  if (data.type === "category" || data.meaning === "Kategori") {
    const isExport = Boolean(data.isExporting);
    const customBg = data.categoryColor || "#f97316";
    const labelText = String(data.kanji || data.label || "");
    const lines = getCategoryLines(labelText);
    const isMultiLine = lines.length > 1;
    const isLongLabel = labelText.length > 20;
    const fontClass = isExport
      ? (isMultiLine ? "text-2xl font-black leading-snug" : "text-3xl font-black")
      : (isMultiLine ? "text-base sm:text-lg font-black" : isLongLabel ? "text-lg sm:text-xl font-black" : "text-xl sm:text-2xl font-black");

    return (
      <div 
        style={{ ...animStyle, backgroundColor: customBg }}
        className={`${animClass} text-white ${
          isExport ? "px-7 py-4 max-w-[500px] min-w-[220px]" : "px-5 sm:px-6 py-2.5 sm:py-3.5 max-w-[380px] sm:max-w-[460px] min-w-[180px]"
        } rounded-2xl font-black border-2 border-white shadow-lg text-center relative cursor-pointer w-fit flex items-center justify-center ${
          isActive ? "ring-4 ring-yellow-300 shadow-[0_0_35px_rgba(234,179,8,0.8)] scale-105 z-30" : ""
        } ${activeGlowClass}`}
      >
        {isActive && (
          <span className="absolute -top-2.5 -right-2.5 bg-yellow-300 text-slate-900 p-1 rounded-full shadow-md border border-white animate-bounce">
            <Sparkles className="w-3.5 h-3.5 fill-slate-900" />
          </span>
        )}
        <NodeHandles Position={Position}/>
        <div className="flex items-center justify-center gap-3 text-center">
          <span className={`${isExport ? "w-3.5 h-3.5" : "w-2.5 h-2.5"} rounded-full bg-white animate-ping shrink-0`} />
          <div className="flex flex-col items-center justify-center text-center">
            {lines.map((line, idx) => (
              <span
                key={idx}
                className={`tracking-wide ${fontClass} drop-shadow-xs whitespace-normal break-words leading-snug text-center`}
              >
                {line}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 3. Leaf Kanji Component Node
  if (data.type === "leafKanji") {
    const isExport = Boolean(data.isExporting);
    const catBgColor = data.categoryColor;

    if (catBgColor) {
      return (
        <div 
          style={{ ...animStyle, backgroundColor: catBgColor }}
          className={`${animClass} text-white rounded-2xl ${
            isExport ? "px-6 py-4.5 min-w-[260px] max-w-[480px] min-h-[110px]" : "px-4.5 py-3.5 min-w-[220px] max-w-[390px] min-h-[92px]"
          } shadow-lg w-fit border-2 border-white select-none cursor-pointer hover:scale-105 font-extrabold relative flex flex-col justify-center ${
            isActive ? "ring-4 ring-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.8)] scale-105 z-30" : ""
          } ${activeGlowClass}`}
        >
          {isActive && (
            <span className="absolute -top-2 -right-2 bg-emerald-400 text-slate-900 p-1 rounded-full shadow-md border border-white animate-bounce">
              <Sparkles className="w-3 h-3 fill-slate-900" />
            </span>
          )}
          <NodeHandles Position={Position} />
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center shrink-0 pr-4 border-r border-white/20 min-w-[55px]">
              <span className={`${isExport ? "text-7xl" : "text-6xl"} font-black tracking-wide drop-shadow-xs font-serif leading-none whitespace-nowrap`}>
                {data.kanji || data.label}
              </span>
            </div>
            <div className="flex flex-col items-start justify-center min-w-0 flex-1 text-left py-0.5">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className={`uppercase tracking-widest text-white/90 font-black shrink-0 ${isExport ? "text-sm font-black" : "text-xs"}`}>
                  KANJI
                </span>
                {reading && (
                  <span className={`bg-black/35 text-white font-black px-2.5 py-0.5 rounded-full inline-block ${isExport ? "text-base font-black" : "text-xs"}`}>
                    ({reading})
                  </span>
                )}
              </div>
              {meaning && (
                <div className={`text-white leading-snug whitespace-normal break-words ${isExport ? "text-2xl font-black" : "text-base sm:text-lg font-bold"}`}>
                  {meaning}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div 
        style={animStyle}
        className={`${animClass} bg-white text-slate-800 rounded-2xl ${
          isExport ? "px-6 py-4.5 min-w-[260px] max-w-[480px] min-h-[110px]" : "px-4.5 py-3.5 min-w-[220px] max-w-[390px] min-h-[92px]"
        } shadow-md w-fit border-2 border-slate-700 select-none cursor-pointer hover:scale-105 font-extrabold relative flex flex-col justify-center ${
          isActive ? "ring-4 ring-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.8)] scale-105 z-30" : ""
        } ${activeGlowClass}`}
      >
        {isActive && (
          <span className="absolute -top-2 -right-2 bg-blue-500 text-white p-1 rounded-full shadow-md border border-white animate-bounce">
            <Sparkles className="w-3 h-3 fill-white" />
          </span>
        )}
        <NodeHandles Position={Position} />
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center shrink-0 pr-4 border-r border-slate-200 min-w-[55px]">
            <span className={`${isExport ? "text-7xl" : "text-6xl"} font-black text-slate-900 tracking-wide font-serif leading-none whitespace-nowrap`}>
              {data.kanji || data.label}
            </span>
          </div>
          <div className="flex flex-col items-start justify-center min-w-0 flex-1 text-left py-0.5">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className={`uppercase tracking-widest text-slate-500 font-black shrink-0 ${isExport ? "text-sm font-black" : "text-xs"}`}>
                KANJI
              </span>
              {reading && (
                <span className={`bg-blue-50 text-blue-700 font-black px-2.5 py-0.5 rounded-full border border-blue-100 inline-block ${isExport ? "text-base font-black" : "text-xs"}`}>
                  ({reading})
                </span>
              )}
            </div>
            {meaning && (
              <div className={`text-slate-800 leading-snug whitespace-normal break-words ${isExport ? "text-2xl font-black" : "text-base sm:text-lg font-bold"}`}>
                {meaning}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 4. Sub-word Nodes (Jukugo & Sub-Jukugo Cards)
  const isExport = Boolean(data.isExporting);
  const customBg = data.categoryColor || "#3b82f6";
  const word = (data.kanji || data.label || "").trim();

  return (
    <div
      style={{ ...animStyle, backgroundColor: customBg }}
      className={`${animClass} text-white ${
        isExport ? "px-6 py-4.5 min-w-[280px] max-w-[500px] min-h-[110px]" : "px-4.5 py-3.5 min-w-[240px] max-w-[420px] min-h-[92px]"
      } rounded-2xl border-2 border-white/50 shadow-lg relative w-fit cursor-pointer hover:scale-105 select-none flex flex-col justify-center ${
        isActive ? "ring-4 ring-amber-300 shadow-[0_0_35px_rgba(251,191,36,0.85)] scale-105 z-30" : ""
      } ${activeGlowClass}`}
    >
      {isActive && (
        <span className="absolute -top-2.5 -right-2.5 bg-amber-400 text-slate-900 p-1 rounded-full shadow-md border border-white animate-bounce">
          <Sparkles className="w-3.5 h-3.5 fill-slate-900" />
        </span>
      )}
      <NodeHandles Position={Position}/>
      <div className="flex items-center gap-4">
        {/* Left Side: Jukugo Word Characters */}
        <div className="flex items-center justify-center shrink-0 pr-4 border-r border-white/20 min-w-fit">
          <span className={`${word.length > 2 ? (isExport ? "text-6xl" : "text-4xl") : (isExport ? "text-7xl" : "text-6xl")} font-black text-white font-serif tracking-wide drop-shadow-xs leading-none whitespace-nowrap`}>
            {word}
          </span>
        </div>

        {/* Right Side: Reading & Meaning */}
        <div className="flex flex-col items-start justify-center min-w-0 flex-1 text-left py-0.5">
          {reading && (
            <span className={`text-white font-black bg-black/30 px-3 py-0.5 rounded-full mb-1.5 inline-block ${isExport ? "text-lg font-black" : "text-xs sm:text-sm"}`}>
              ({reading})
            </span>
          )}
          {meaning && (
            <span className={`text-white leading-snug whitespace-normal break-words ${isExport ? "text-2xl font-black" : "text-base sm:text-lg font-bold"}`}>
              {meaning}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default KanjiNode;