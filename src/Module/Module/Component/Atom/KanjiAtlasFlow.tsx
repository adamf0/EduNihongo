import { useMemo, useEffect, useState, useRef, forwardRef, useImperativeHandle, useCallback } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  Background,
  Controls,
  MarkerType,
  getBezierPath,
  type EdgeProps,
  EdgeLabelRenderer,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { toPng, toSvg } from "html-to-image";
import * as XLSX from "xlsx";
import KanjiNode from "./KanjiNode";
import { api } from "../../../Common/Utility/api";
import { getSharedAudioContext } from "../../../Common/Utility/audioContext";

const PALETTE = [
  "#f97316", // Vibrant Orange
  "#10b981", // Emerald Green
  "#3b82f6", // Royal Blue
  "#a855f7", // Deep Purple
  "#eab308", // Golden Yellow
  "#ec4899", // Pink
  "#06b6d4", // Cyan
  "#f43f5e", // Rose
  "#8b5cf6", // Violet
  "#14b8a6", // Teal
  "#d97706", // Dark Amber
  "#0284c7", // Sky Blue
];

function getCategoryColor(index: number, name: string): string {
  if (index < PALETTE.length) {
    return PALETTE[index];
  }
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 85%, 42%)`;
}

// Web Audio API Synthesized SFX for Node & Category Pop Animations
function playPopSfx(index: number = 0, type: "category" | "node" = "node") {
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "category") {
      // Soft pleasant chime pop for categories (C5, E5, G5, C6...)
      const scale = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      const freq = scale[index % scale.length];

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.2);
    } else {
      // Crisp bubble pop / chime for Jukugo & Leaf pairs (E5, G5, B5, D6, F#6...)
      const scale = [659.25, 783.99, 987.77, 1174.66, 1479.98];
      const freq = scale[index % scale.length];

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq * 0.85, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.15, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.15);
    }
  } catch (err) {
    // Ignore audio restrictions
  }
}

// Custom Edge component for Cross-Links that bows OUTWARD away from central root node (0,0)
const CustomCrossLinkEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  label,
  data,
}: EdgeProps) => {
  const midX = (sourceX + targetX) / 2;
  const midY = (sourceY + targetY) / 2;
  const distFromCenter = Math.sqrt(midX * midX + midY * midY);
  const dx = targetX - sourceX;
  const dy = targetY - sourceY;

  let edgePath = "";
  let labelX = midX;
  let labelY = midY;

  // 1. Same-column / vertical cross links (e.g. 調理 -> 調薬 in same vertical stack)
  if (Math.abs(dx) < 160 && Math.abs(dy) > 100) {
    const isLeftSide = midX < 0;
    const dir = isLeftSide ? -1 : 1;
    const customOffset = (data as any)?.curveOffset;
    const defaultOffset = dir * 220;
    const curveOffset = typeof customOffset === "number" ? customOffset : defaultOffset;
    const ctrlX = (isLeftSide ? Math.min(sourceX, targetX) : Math.max(sourceX, targetX)) + curveOffset;

    // Cubic bezier curve extending outward to avoid middle nodes (e.g. 経過)
    edgePath = `M ${sourceX} ${sourceY} C ${ctrlX} ${sourceY}, ${ctrlX} ${targetY}, ${targetX} ${targetY}`;

    const t = (data as any)?.tPos ?? 0.5;
    const u = 1 - t;
    labelX = (u * u * u + t * t * t) * midX + 3 * u * t * ctrlX;
    labelY = (u * u * (1 + 2 * t)) * sourceY + (t * t * (3 - 2 * t)) * targetY;
  }
  // 2. Lines passing close to central root node (within 380px radius)
  else if (distFromCenter < 380) {
    const dirX = distFromCenter > 1 ? midX / distFromCenter : 0;
    const dirY = distFromCenter > 1 ? midY / distFromCenter : -1;
    
    // Outward control point
    const rootOffset = (data as any)?.curveOffset ?? 320;
    const ctrlX = midX + dirX * rootOffset;
    const ctrlY = midY + dirY * rootOffset;

    edgePath = `M ${sourceX} ${sourceY} Q ${ctrlX} ${ctrlY} ${targetX} ${targetY}`;
    if ((data as any)?.customLabelPos) {
      labelX = (data as any).customLabelPos.x;
      labelY = (data as any).customLabelPos.y;
    } else {
      labelX = (sourceX + 2 * ctrlX + targetX) / 4;
      labelY = (sourceY + 2 * ctrlY + targetY) / 4;
    }
  } else {
    const [path, lx, ly] = getBezierPath({
      sourceX,
      sourceY,
      sourcePosition,
      targetX,
      targetY,
      targetPosition,
    });
    edgePath = path;
    labelX = (data as any)?.customLabelPos?.x ?? lx;
    labelY = (data as any)?.customLabelPos?.y ?? ly;
  }

  const labelText = typeof label === "string" ? label.replace(/_/g, " ") : label;
  const isVisible = Boolean((data as any)?.isAllExpanded) || (style.opacity === undefined || (typeof style.opacity === "number" && style.opacity > 0));
  const isSelected = Boolean((data as any)?.isSelected);
  const isExporting = Boolean((data as any)?.isExporting);

  return (
    <>
      <path
        id={id}
        fill="none"
        style={{
          ...style,
          fill: "none",
          stroke: isSelected ? "#f59e0b" : (style.stroke || "#3b82f6"),
          strokeWidth: isSelected ? 4.5 : (isExporting ? 3.5 : (style.strokeWidth || 2.2)),
          opacity: isVisible ? 1 : 0,
          transition: isExporting ? "none" : "opacity 0.5s ease-out, stroke 0.5s ease-out, stroke-width 0.3s ease",
        }}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      {labelText && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: isVisible ? "all" : "none",
              transition: isExporting ? "none" : "opacity 0.5s ease-out, transform 0.5s ease-out",
              opacity: isVisible ? (style.opacity ?? 1) : 0,
              zIndex: isSelected ? 50 : 25,
            }}
            className="nodrag nopan"
            onClick={(e) => {
              e.stopPropagation();
              (data as any)?.onSelectRelation?.(id);
            }}
          >
            <div className={`font-black shadow-lg cursor-pointer transition-all duration-300 select-none inline-flex items-center justify-center ${
              isExporting
                ? "rounded-2xl px-5 py-2.5 text-[30px] font-black leading-[1.15] tracking-normal border-[3px] border-slate-900 shadow-xl max-w-[310px] whitespace-normal text-center"
                : "rounded-full px-3.5 py-1.5 text-xs sm:text-sm border-2 border-slate-700 whitespace-nowrap leading-normal"
            } ${
              isSelected
                ? "bg-amber-400 text-slate-950 border-amber-300 ring-4 ring-amber-400/50 scale-115 z-50 text-sm font-black"
                : "bg-white text-slate-900 hover:bg-slate-900 hover:text-white hover:scale-110"
            }`}>
              {labelText}
            </div>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
};

// Custom Edge component for Structural Hierarchy Edges (kategori, mencakup, penyusun)
const CustomHierarchyEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  label,
  data,
}: EdgeProps) => {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  // Helper to calculate exact point on horizontal bezier path at parameter t (0 to 1)
  const getBezierPoint = (t: number) => {
    const dx = targetX - sourceX;
    const p0x = sourceX;
    const p0y = sourceY;
    const p1x = sourceX + dx * 0.5;
    const p1y = sourceY;
    const p2x = targetX - dx * 0.5;
    const p2y = targetY;
    const p3x = targetX;
    const p3y = targetY;

    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;

    return {
      x: uuu * p0x + 3 * uu * t * p1x + 3 * u * tt * p2x + ttt * p3x,
      y: uuu * p0y + 3 * uu * t * p1y + 3 * u * tt * p2y + ttt * p3y,
    };
  };

  const labelRaw = typeof label === "string" ? label.trim().toLowerCase().replace(/_/g, " ") : "";
  const isPenyusun = labelRaw === "penyusun";
  const isMencakup = labelRaw === "mencakup";
  const isKategori = labelRaw === "kategori";

  let labelX = (sourceX + targetX) / 2;
  let labelY = (sourceY + targetY) / 2;

  if (isPenyusun) {
    const dx = targetX - sourceX;
    // Always place 'penyusun' cleanly 190px before the Leaf Kanji handle on the straight horizontal line
    labelX = targetX - Math.sign(dx) * 190;
    labelY = targetY;
  } else {
    let defaultTPos = 0.5;
    if (isMencakup) {
      const staggerIdx = (data as any)?.edgeIndex ?? 0;
      defaultTPos = staggerIdx % 2 === 0 ? 0.60 : 0.72;
    } else if (isKategori) {
      defaultTPos = 0.5;
    }

    const tPos = (data as any)?.tPos ?? defaultTPos;
    const pt = getBezierPoint(tPos);
    labelX = pt.x;
    labelY = pt.y;
  }

  const labelText = typeof label === "string" ? label.replace(/_/g, " ") : label;
  const isVisible = Boolean((data as any)?.isAllExpanded) || Boolean((data as any)?.isVisible !== false && (style.opacity === undefined || (typeof style.opacity === "number" && style.opacity > 0)));
  const isSelected = Boolean((data as any)?.isSelected);
  const isExporting = Boolean((data as any)?.isExporting);

  return (
    <>
      <path
        id={id}
        fill="none"
        style={{
          ...style,
          fill: "none",
          stroke: isSelected ? "#f59e0b" : (style.stroke || "#64748b"),
          strokeWidth: isSelected ? 4 : (isExporting ? Math.max(3.5, Number(style.strokeWidth) || 3) : (style.strokeWidth || 2)),
          opacity: isVisible ? 1 : 0,
          transition: isExporting ? "none" : "opacity 0.5s ease-out, stroke 0.5s ease-out, stroke-width 0.3s ease",
        }}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      {labelText && !(isExporting && isPenyusun) && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: isVisible ? "all" : "none",
              transition: isExporting ? "none" : "opacity 0.5s ease-out, transform 0.5s ease-out",
              opacity: style.opacity ?? (isVisible ? 1 : 0),
              zIndex: isSelected ? 50 : 25,
            }}
            className="nodrag nopan"
            onClick={(e) => {
              e.stopPropagation();
              (data as any)?.onSelectRelation?.(id);
            }}
          >
            <div className={`font-black shadow-xs backdrop-blur-xs cursor-pointer transition-all duration-300 inline-flex items-center justify-center select-none ${
              isExporting
                ? "rounded-2xl px-4 py-2 text-[26px] font-black leading-[1.15] border-[3px] border-slate-600 shadow-md max-w-[270px] whitespace-normal text-center"
                : "rounded-full px-3 py-1 text-xs sm:text-sm border border-slate-300 whitespace-nowrap leading-normal"
            } ${
              isSelected
                ? "bg-amber-400 text-slate-950 border-2 border-amber-300 ring-4 ring-amber-400/50 scale-110 z-50 text-sm font-black"
                : "bg-white/95 text-slate-700 hover:bg-slate-900 hover:text-white hover:scale-105"
            }`}>
              {labelText}
            </div>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
};

// Helper function to pick optimal handles on all 4 sides
function getOptimalHandles(
  srcPos?: { x: number; y: number },
  tgtPos?: { x: number; y: number },
  isCross?: boolean
) {
  if (!srcPos || !tgtPos) return { sourceHandle: undefined, targetHandle: undefined };

  const dx = tgtPos.x - srcPos.x;
  const dy = tgtPos.y - srcPos.y;

  if (isCross && Math.abs(dx) < 160 && Math.abs(dy) > 100) {
    const isLeft = srcPos.x < 0;
    return isLeft
      ? { sourceHandle: "s-left", targetHandle: "t-left" }
      : { sourceHandle: "s-right", targetHandle: "t-right" };
  }

  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0
      ? { sourceHandle: "s-right", targetHandle: "t-left" }
      : { sourceHandle: "s-left", targetHandle: "t-right" };
  } else {
    return dy > 0
      ? { sourceHandle: "s-bottom", targetHandle: "t-top" }
      : { sourceHandle: "s-top", targetHandle: "t-bottom" };
  }
}

export interface KanjiAtlasFlowHandle {
  downloadPng: (theme?: "dark" | "light") => Promise<void>;
  downloadSvg: () => Promise<void>;
  downloadJson: () => void;
  downloadXlsx: () => void;
  toggleExpandAll: () => void;
  isAllExpanded: boolean;
  isExporting: boolean;
}

export interface KanjiAtlasFlowProps {
  initialRawEdges?: any[];
  initialRawNodes?: any[];
  activeJukugoWord?: string | null;
  activeNodeId?: string | null;
  onSelectJukugo?: (word: string | null, nodeId?: string | null) => void;
  kanjiChar?: string;
  kanjiMeaning?: string;
  defaultAllExpanded?: boolean;
}

const KanjiAtlasFlowInner = forwardRef<KanjiAtlasFlowHandle, KanjiAtlasFlowProps>(({
  initialRawEdges = [],
  initialRawNodes = [],
  activeJukugoWord = null,
  activeNodeId = null,
  onSelectJukugo,
  kanjiChar,
  kanjiMeaning,
  defaultAllExpanded = false,
}, ref) => {
  const { setCenter, fitBounds, fitView } = useReactFlow();
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeTypes = useMemo(() => ({ kanjiNode: KanjiNode }), []);
  const edgeTypes = useMemo(() => ({ crossLinkEdge: CustomCrossLinkEdge, hierarchyEdge: CustomHierarchyEdge }), []);

  // Progressive Interactive State
  const [areCategoriesVisible, setAreCategoriesVisible] = useState(Boolean(defaultAllExpanded));
  const [expandedCategoryIds, setExpandedCategoryIds] = useState<Set<string>>(new Set());
  const [openCategoryHistory, setOpenCategoryHistory] = useState<string[]>([]);
  const [selectedRelationEdgeId, setSelectedRelationEdgeId] = useState<string | null>(null);

  // Full Node & Export States
  const [isAllExpanded, setIsAllExpanded] = useState(Boolean(defaultAllExpanded));
  const [isExporting, setIsExporting] = useState(false);

  const [kanjis, setKanjis] = useState<any[]>([]);
  const [jukugos, setJukugos] = useState<any[]>([]);

  const onSelectJukugoRef = useRef(onSelectJukugo);
  useEffect(() => {
    onSelectJukugoRef.current = onSelectJukugo;
  }, [onSelectJukugo]);

  // Fetch all kanji & jukugo details for romaji & meaning lookup
  useEffect(() => {
    api.admin.kanjis
      .list()
      .then((data) => setKanjis(data))
      .catch((err) => console.error("Gagal memuat detail kanji untuk atlas:", err));

    api.admin.jukugos
      .list()
      .then((data) => setJukugos(data))
      .catch((err) => console.error("Gagal memuat detail jukugo untuk atlas:", err));
  }, []);

  const kanjiMap = useMemo(() => {
    const map = new Map<string, any>();
    kanjis.forEach((k) => map.set(k.character, k));
    return map;
  }, [kanjis]);

  const jukugoMap = useMemo(() => {
    const map = new Map<string, any>();
    jukugos.forEach((j) => map.set(j.word, j));
    return map;
  }, [jukugos]);

  // Robust 2D Anti-Collision Layout Calculation for Cross-Links and Hierarchy Edges
  const computeEdgeLayoutMap = useCallback((
    deduplicatedEdges: any[],
    nodePosMap: Map<string, { x: number; y: number }>,
    isExport: boolean
  ) => {
    const edgeLayoutMap = new Map<string, {
      curveOffset?: number;
      customLabelPos?: { x: number; y: number };
      tPos?: number;
      edgeIndex?: number;
      labelW?: number;
      labelH?: number;
    }>();

    // Hierarchy leaf edges (penyusun)
    const penyusunEdges = deduplicatedEdges.filter((e: any) => !e.isCrossLink && (e.label || "").trim().toLowerCase() === "penyusun");
    penyusunEdges.forEach((edge, pIdx) => {
      edgeLayoutMap.set(edge.id, {
        edgeIndex: pIdx,
      });
    });

    // Cross links
    const vertCrossLinks: any[] = [];
    const otherCrossLinks: any[] = [];

    deduplicatedEdges.forEach((edge: any) => {
      if (!edge.isCrossLink) return;
      const sPos = nodePosMap.get(edge.source);
      const tPos = nodePosMap.get(edge.target);
      if (!sPos || !tPos) return;

      const dx = Math.abs(tPos.x - sPos.x);
      const dy = Math.abs(tPos.y - sPos.y);

      if (dx < 160 && dy > 100) {
        vertCrossLinks.push(edge);
      } else {
        otherCrossLinks.push(edge);
      }
    });

    const colGroups = new Map<string, any[]>();
    vertCrossLinks.forEach((e) => {
      const sPos = nodePosMap.get(e.source)!;
      const colKey = sPos.x < 0 ? "left" : "right";
      const list = colGroups.get(colKey) || [];
      list.push(e);
      colGroups.set(colKey, list);
    });

    colGroups.forEach((groupEdges, colKey) => {
      const isLeft = colKey === "left";
      const dir = isLeft ? -1 : 1;

      // Sort by span (smaller jumps first, then by vertical midY)
      groupEdges.sort((a, b) => {
        const sA = nodePosMap.get(a.source)!;
        const tA = nodePosMap.get(a.target)!;
        const sB = nodePosMap.get(b.source)!;
        const tB = nodePosMap.get(b.target)!;
        const spanA = Math.abs(tA.y - sA.y);
        const spanB = Math.abs(tB.y - sB.y);
        if (spanA !== spanB) return spanA - spanB;
        const midYA = (sA.y + tA.y) / 2;
        const midYB = (sB.y + tB.y) / 2;
        return midYA - midYB;
      });

      const placedArcs: Array<{
        id: string;
        yMin: number;
        yMax: number;
        offset: number;
        midY: number;
        labelW: number;
        labelH: number;
      }> = [];

      groupEdges.forEach((edge) => {
        const sPos = nodePosMap.get(edge.source)!;
        const tPos = nodePosMap.get(edge.target)!;
        const yMin = Math.min(sPos.y, tPos.y);
        const yMax = Math.max(sPos.y, tPos.y);
        const span = yMax - yMin;
        const jump = Math.max(1, Math.round(span / 160));
        const midY = (sPos.y + tPos.y) / 2;

        const labelText = typeof edge.label === "string" ? edge.label.replace(/_/g, " ") : "";
        let labelW: number;
        let labelH: number;
        if (isExport) {
          // Export cross-link badge: text-[30px] font-black, max-w-[310px], wraps cleanly up to 3 lines
          const charsPerLine = 14;
          const estLines = Math.max(1, Math.min(3, Math.ceil(labelText.length / charsPerLine)));
          const lineChars = estLines > 1 ? Math.min(charsPerLine, Math.ceil(labelText.length / estLines) + 1) : labelText.length;
          labelW = Math.max(170, Math.min(315, Math.round(lineChars * 17.5 + 48)));
          labelH = estLines * 36 + 26;
        } else {
          labelW = Math.max(120, labelText.length * 8.5 + 32);
          labelH = 34;
        }
        const halfW = labelW / 2;

        // Base offset guaranteed to clear card horizontally:
        // At apex (t = 0.5), distance from handle is 0.75 * baseOffset.
        const minCardMargin = isExport ? 42 : 40;
        const minClearanceOffset = Math.ceil((halfW + minCardMargin) / 0.75);
        const jumpStep = isExport ? 55 : 75;
        let baseOffset = Math.max(minClearanceOffset, isExport ? 250 : 240) + (jump - 1) * jumpStep;

        // Step A: Concentric line clearance so curve lines don't collide
        const laneStep = isExport ? 75 : 85;
        while (placedArcs.some((arc) => {
          const yOverlap = Math.max(0, Math.min(yMax, arc.yMax) - Math.max(yMin, arc.yMin));
          return yOverlap > 20 && Math.abs(baseOffset - arc.offset) < laneStep;
        })) {
          baseOffset += laneStep;
        }

        // Step B: Guaranteed 2D Badge Clearance (at apex t = 0.5)
        const minGapY = isExport ? 28 : 20;
        const minGapX = isExport ? 46 : 25;
        let hasCollision = true;
        let guard = 0;
        while (hasCollision && guard < 25) {
          guard++;
          hasCollision = false;

          for (const arc of placedArcs) {
            const overlapY = (labelH + arc.labelH) / 2 + minGapY - Math.abs(midY - arc.midY);
            if (overlapY > 0) {
              const diffOffset = Math.abs(baseOffset - arc.offset);
              const reqOffsetDiff = Math.ceil(((labelW + arc.labelW) / 2 + minGapX) / 0.75);
              if (diffOffset < reqOffsetDiff) {
                baseOffset = arc.offset + reqOffsetDiff;
                hasCollision = true;
                break;
              }
            }
          }
        }

        placedArcs.push({
          id: edge.id,
          yMin,
          yMax,
          offset: baseOffset,
          midY,
          labelW,
          labelH,
        });

        const curveOffset = dir * baseOffset;

        edgeLayoutMap.set(edge.id, {
          curveOffset,
          tPos: 0.5,
          labelW,
          labelH,
        });
      });
    });

    // Other Cross-Links (e.g. horizontal links across center passing near root node)
    const placedOtherLabels: Array<{ x: number; y: number; w: number; h: number }> = [];
    otherCrossLinks.forEach((edge) => {
      const sPos = nodePosMap.get(edge.source)!;
      const tPos = nodePosMap.get(edge.target)!;
      const midX = (sPos.x + tPos.x) / 2;
      const midY = (sPos.y + tPos.y) / 2;
      const distFromCenter = Math.sqrt(midX * midX + midY * midY);

      const labelText = typeof edge.label === "string" ? edge.label.replace(/_/g, " ") : "";
      const estLines = isExport ? Math.max(1, Math.min(3, Math.ceil(labelText.length / 14))) : 1;
      const labelW = isExport
        ? Math.max(170, Math.min(315, Math.round((estLines > 1 ? Math.ceil(labelText.length / estLines) + 1 : labelText.length) * 17.5 + 48)))
        : Math.max(120, labelText.length * 8.5 + 32);
      const labelH = isExport ? estLines * 36 + 26 : 34;

      let lx = midX;
      let ly = midY;

      if (distFromCenter < 380) {
        const dirX = distFromCenter > 1 ? midX / distFromCenter : 0;
        const dirY = distFromCenter > 1 ? midY / distFromCenter : -1;
        const ctrlX = midX + dirX * 320;
        const ctrlY = midY + dirY * 320;
        lx = (sPos.x + 2 * ctrlX + tPos.x) / 4;
        ly = (sPos.y + 2 * ctrlY + tPos.y) / 4;
      }

      if (isExport) {
        // Ensure horizontal cross-link labels never collide with each other or the central Root card
        let guard = 0;
        while (guard < 20) {
          guard++;
          let bumped = false;
          // Clear central Root card (w=360, tall meanings like 調 can reach h~520 -> halfW=205, halfH=300)
          if (Math.abs(lx) < 205 + labelW / 2 && Math.abs(ly) < 300 + labelH / 2) {
            ly = ly <= 0 ? -(300 + labelH / 2 + 28) : (300 + labelH / 2 + 28);
            bumped = true;
          }
          for (const prev of placedOtherLabels) {
            const overlapX = (labelW + prev.w) / 2 + 24 - Math.abs(lx - prev.x);
            const overlapY = (labelH + prev.h) / 2 + 24 - Math.abs(ly - prev.y);
            if (overlapX > 0 && overlapY > 0) {
              ly += ly <= prev.y ? -(overlapY + 12) : (overlapY + 12);
              bumped = true;
              break;
            }
          }
          if (!bumped) break;
        }
        placedOtherLabels.push({ x: lx, y: ly, w: labelW, h: labelH });
        edgeLayoutMap.set(edge.id, {
          customLabelPos: { x: lx, y: ly },
          labelW,
          labelH,
        });
      } else if (distFromCenter < 380) {
        edgeLayoutMap.set(edge.id, {
          customLabelPos: { x: lx, y: ly },
        });
      }
    });

    return edgeLayoutMap;
  }, []);

  const generateAtlasLayout = useCallback((_isExport: boolean = false) => {
    // 1. Identify root, category, and sub-word nodes
    const rootNode = initialRawNodes.find((n: any) => n.type === "root" || n.isRoot);
    const categoryNodes = initialRawNodes.filter((n: any) => n.type === "bottom" || n.type === "category");

    const categoryOrderMap: Record<string, number> = {
      green: 0,
      orange: 1,
      yellow: 2,
      purple: 3,
      blue: 4,
    };

    categoryNodes.sort((a, b) => {
      const labelA = a.label || a.kanji || a.name || "";
      const labelB = b.label || b.kanji || b.name || "";
      const matchA = labelA.match(/^(\d+)\./);
      const matchB = labelB.match(/^(\d+)\./);
      if (matchA && matchB) {
        return parseInt(matchA[1], 10) - parseInt(matchB[1], 10);
      }
      const colorA = (a.color || a.borderColor?.split("-")[1] || "").toLowerCase();
      const colorB = (b.color || b.borderColor?.split("-")[1] || "").toLowerCase();
      const orderA = categoryOrderMap[colorA] ?? 99;
      const orderB = categoryOrderMap[colorB] ?? 99;
      return orderA - orderB;
    });

    const positionedNodes: any[] = [];
    const nodePosMap = new Map<string, { x: number; y: number }>();
    const generatedEdges: any[] = [];
    const catColorMap = new Map<string, string>();

    // Central Root Node at origin (0, 0)
    const rootX = 0;
    const rootY = 0;

    if (rootNode) {
      positionedNodes.push({
        ...rootNode,
        x: rootX,
        y: rootY,
      });
      nodePosMap.set(rootNode.id, { x: rootX, y: rootY });
    }

    // 2. Dynamic 2-Column Grid Layout for Category Clusters
    const rootChar = (rootNode?.kanji || rootNode?.character || rootNode?.word || rootNode?.label || "").trim();

    // Mode-specific adjustments: compact print-A4 layout ONLY saat export agar font jauh lebih besar di kertas A4
    const catXBase = _isExport ? 440 : 1600;
    const leafDistanceBase = _isExport ? 800 : 1560;
    const rowSpacingY = _isExport ? 320 : 160;
    const catClusterGapY = _isExport ? 210 : 350;

    const catHeights = categoryNodes.map((cat) => {
      const jks = initialRawNodes.filter(
        (n: any) => (n.type === "sub-bottom" || n.type === "sub") && (n.parentPill === cat.id || n.categoryId === cat.id)
      );
      const numJk = jks.length || 1;
      return _isExport
        ? Math.max(numJk * rowSpacingY + 50, 360)
        : Math.max(numJk * 150 + 100, 380);
    });

    const leftCatIndices: number[] = [];
    const rightCatIndices: number[] = [];
    categoryNodes.forEach((_, idx) => {
      if (idx % 2 === 0) leftCatIndices.push(idx);
      else rightCatIndices.push(idx);
    });

    const totalLeftHeight = leftCatIndices.reduce((sum, idx) => sum + catHeights[idx] + catClusterGapY, -catClusterGapY);
    const totalRightHeight = rightCatIndices.reduce((sum, idx) => sum + catHeights[idx] + catClusterGapY, -catClusterGapY);

    let currentLeftY = -totalLeftHeight / 2;
    let currentRightY = -totalRightHeight / 2;

    const categoryComputedPositions: Array<{ x: number; y: number; dir: number }> = new Array(categoryNodes.length);

    leftCatIndices.forEach((catIdx) => {
      const h = catHeights[catIdx];
      const centerY = currentLeftY + h / 2;
      categoryComputedPositions[catIdx] = { x: -catXBase, y: centerY, dir: -1 };
      currentLeftY += h + catClusterGapY;
    });

    rightCatIndices.forEach((catIdx) => {
      const h = catHeights[catIdx];
      const centerY = currentRightY + h / 2;
      categoryComputedPositions[catIdx] = { x: catXBase, y: centerY, dir: 1 };
      currentRightY += h + catClusterGapY;
    });

    categoryNodes.forEach((cat, catIdx) => {
      const catColor = getCategoryColor(catIdx, cat.kanji || cat.name || cat.id);
      catColorMap.set(cat.id, catColor);

      const catPos = categoryComputedPositions[catIdx] || { x: catIdx % 2 === 0 ? -catXBase : catXBase, y: catIdx * 600, dir: catIdx % 2 === 0 ? -1 : 1 };
      const catX = catPos.x;
      const catY = catPos.y;
      const dir = catPos.dir;

      // Stagger delay for categories (150ms, 300ms, 450ms...)
      positionedNodes.push({
        ...cat,
        categoryColor: catColor,
        staggerIndex: catIdx,
        animDelayMs: 150 + catIdx * 150,
        x: catX,
        y: catY,
      });
      nodePosMap.set(cat.id, { x: catX, y: catY });

      // Edge: Root -> Category
      const rootToCatEdgeId = `e-${rootNode?.id || "root"}-${cat.id}`;
      if (!generatedEdges.some((e: any) => e.id === rootToCatEdgeId)) {
        generatedEdges.push({
          id: rootToCatEdgeId,
          source: rootNode?.id || "root",
          target: cat.id,
          sourceHandle: catX < 0 ? "s-left" : "s-right",
          targetHandle: catX < 0 ? "t-right" : "t-left",
          label: "kategori",
          color: catColor,
          style: { stroke: catColor, strokeWidth: 3 },
          animated: true,
        });
      }

      // Fetch main Jukugo children of this category
      const mainJukugos = initialRawNodes.filter(
        (n: any) => (n.type === "sub-bottom" || n.type === "sub") && (n.parentPill === cat.id || n.categoryId === cat.id)
      );
      mainJukugos.sort((a, b) => a.id.localeCompare(b.id));

      if (mainJukugos.length === 0) return;

      // Prevent category cards from colliding with jukugo cards even when category labels are very long
      let col1Offset: number;
      if (_isExport) {
        // Export Category w=320 (halfW=160) + gap 95 + Jukugo w=350 (halfW=175) = 430
        col1Offset = 430;
      } else {
        const catLabel = String(cat.kanji || cat.name || cat.label || "");
        const maxLineChars = catLabel.length > 22 && catLabel.includes(" / ")
          ? Math.max(...catLabel.split(" / ").map((s) => s.length))
          : (catLabel.length > 22 ? Math.ceil(catLabel.length / 2) : catLabel.length);
        const estCatHalfW = Math.max(90, Math.min(200, maxLineChars * 8.5 + 35));
        col1Offset = Math.max(540, estCatHalfW + 360);
      }

      // Check if any jukugo in this category has intermediate sub-compounds (>= 2 char semantic node or >= 3 char word)
      const catHasSubCompounds = mainJukugos.some((jk: any) => {
        const w = (jk.kanji || jk.character || jk.word || "").trim();
        if (Array.isArray(jk.semanticNodes) && jk.semanticNodes.some((sn: any) => ((sn.jokugo || sn.kanji || "").trim()).length >= 2)) {
          return true;
        }
        return w.length >= 3;
      });
      const leafDistance = _isExport ? (catHasSubCompounds ? 1140 : leafDistanceBase) : leafDistanceBase;

      const col1X = catX + dir * col1Offset;
      const col3X = col1X + dir * leafDistance;
      const col2X = col1X + dir * Math.round(leafDistance * 0.50);

      const subCompoundRequests: Map<string, { subWord: string; meaning: string; parentJkIds: string[]; preferredY: number }> = new Map();
      const leafKanjiRequests: Map<string, { char: string; parentIds: string[]; preferredY: number; animIndex?: number }> = new Map();

      const jukugoSpacingY = rowSpacingY;
      const subSpacingY = rowSpacingY;
      const leafSpacingY = rowSpacingY;

      const numJk = mainJukugos.length;
      const startJukugoY = catY - ((numJk - 1) * jukugoSpacingY) / 2;

      mainJukugos.forEach((jk, jkIdx) => {
        const jkX = col1X;
        const jkY = startJukugoY + jkIdx * jukugoSpacingY;

        // Node Jukugo gets staggered wave delay: Pair 0 = 300ms, Pair 1 = 500ms, Pair 2 = 700ms...
        const pairDelayMs = 300 + jkIdx * 200;

        positionedNodes.push({
          ...jk,
          categoryColor: catColor,
          parentPill: cat.id,
          categoryId: cat.id,
          staggerIndex: jkIdx,
          animDelayMs: pairDelayMs,
          x: jkX,
          y: jkY,
        });
        nodePosMap.set(jk.id, { x: jkX, y: jkY });

        const catToJkEdgeId = `e-${cat.id}-${jk.id}`;
        if (!generatedEdges.some((e: any) => e.id === catToJkEdgeId)) {
          generatedEdges.push({
            id: catToJkEdgeId,
            source: cat.id,
            target: jk.id,
            sourceHandle: dir === 1 ? "s-right" : "s-left",
            targetHandle: dir === 1 ? "t-left" : "t-right",
            label: "mencakup",
            color: catColor,
            style: { stroke: catColor, strokeWidth: 2 },
            animated: true,
          });
        }

        const word = (jk.kanji || jk.character || jk.word || "").trim();
        if (!word) return;

        let parts: Array<{ word: string; meaning: string }> = [];
        if (Array.isArray(jk.semanticNodes) && jk.semanticNodes.length > 0) {
          parts = jk.semanticNodes
            .map((sn: any) => ({
              word: (sn.jokugo || sn.kanji || "").trim(),
              meaning: sn.arti || "",
            }))
            .filter((p: any) => p.word.length > 0);
        }

        if (word.length >= 3 && parts.length === 0) {
          const isKnownSub = (w: string) => jukugoMap.has(w);

          if (word.length === 4) {
            const head2 = word.slice(0, 2);
            const tail2 = word.slice(2, 4);
            if (head2 !== tail2) {
              parts = [
                { word: head2, meaning: jukugoMap.get(head2)?.meaning || "" },
                { word: tail2, meaning: jukugoMap.get(tail2)?.meaning || "" },
              ];
            } else {
              parts = Array.from(word as string).map((c) => ({ word: c, meaning: "" }));
            }
          } else if (word.length === 3) {
            const head2 = word.slice(0, 2);
            const tail2 = word.slice(1, 3);
            if (isKnownSub(head2)) {
              parts = [
                { word: head2, meaning: jukugoMap.get(head2)?.meaning || "" },
                { word: word.slice(2), meaning: "" },
              ];
            } else if (isKnownSub(tail2)) {
              parts = [
                { word: word.slice(0, 1), meaning: "" },
                { word: tail2, meaning: jukugoMap.get(tail2)?.meaning || "" },
              ];
            } else {
              parts = Array.from(word as string).map((c) => ({ word: c, meaning: "" }));
            }
          } else if (word.length > 4) {
            const head2 = word.slice(0, 2);
            const tailSub = word.slice(2);
            parts = [
              { word: head2, meaning: jukugoMap.get(head2)?.meaning || "" },
              { word: tailSub, meaning: jukugoMap.get(tailSub)?.meaning || "" },
            ];
          }
        }

        const subCompounds = parts.filter((p) => p.word.length >= 2);
        const hasSubCompounds = subCompounds.length > 0;

        if (hasSubCompounds) {
          subCompounds.forEach((p) => {
            const req = subCompoundRequests.get(p.word) || {
              subWord: p.word,
              meaning: p.meaning,
              parentJkIds: [] as string[],
              preferredY: jkY,
            };
            if (!req.parentJkIds.includes(jk.id)) req.parentJkIds.push(jk.id);
            if (p.meaning && (!req.meaning || req.meaning === "Sub-Jukugo")) {
              req.meaning = p.meaning;
            }
            subCompoundRequests.set(p.word, req);
          });
        } else {
          const chars: string[] = Array.from(new Set(Array.from(word as string))).filter((c: string) => c !== rootChar);
          chars.forEach((char: string) => {
            const req = leafKanjiRequests.get(char) || { char, parentIds: [] as string[], preferredY: jkY, animIndex: jkIdx };
            if (!req.parentIds.includes(jk.id)) req.parentIds.push(jk.id);
            leafKanjiRequests.set(char, req);
          });
        }
      });

      // Render Sub-Jukugo Cards in Column 2
      const subCompArray = Array.from(subCompoundRequests.values());
      subCompArray.sort((a, b) => a.preferredY - b.preferredY);
      const numSub = subCompArray.length;
      const startSubY = catY - ((numSub - 1) * subSpacingY) / 2;

      subCompArray.forEach((req, sIdx) => {
        const subNodeId = `sub-jokugo-${cat.id}-${req.subWord}`;
        const dbJ = jukugoMap.get(req.subWord);
        const rText = dbJ?.reading || (req.subWord === "分野" ? "ぶんや" : req.subWord === "方法" ? "ほうほう" : "");
        const mText = (req.meaning && req.meaning !== "Sub-Jukugo")
          ? req.meaning
          : (dbJ?.meaning || (req.subWord === "分野" ? "bidang ilmu" : req.subWord === "方法" ? "cara atau prosedur" : req.subWord));

        const subX = col2X;
        // If single sub-compound, align directly with its parent's preferredY; otherwise space cleanly
        const subY = numSub === 1 ? req.preferredY : (startSubY + sIdx * subSpacingY);

        const parentJkNode = positionedNodes.find((n) => req.parentJkIds.includes(n.id));
        const sAnimIdx = parentJkNode?.staggerIndex ?? sIdx;
        const sAnimDelay = 300 + sAnimIdx * 200;

        if (!positionedNodes.some((n: any) => n.id === subNodeId)) {
          positionedNodes.push({
            id: subNodeId,
            type: "sub-bottom",
            kanji: req.subWord,
            label: req.subWord,
            subLabel: rText ? `(${rText})` : "",
            reading: rText,
            meaning: mText,
            description: mText,
            categoryColor: catColor,
            parentPill: cat.id,
            categoryId: cat.id,
            staggerIndex: sAnimIdx,
            animDelayMs: sAnimDelay,
            x: subX,
            y: subY,
          });
          nodePosMap.set(subNodeId, { x: subX, y: subY });
        }

        req.parentJkIds.forEach((pId) => {
          const subEdgeId = `edge-subjokugo-${pId}-${subNodeId}`;
          if (!generatedEdges.some((e: any) => e.id === subEdgeId)) {
            generatedEdges.push({
              id: subEdgeId,
              source: pId,
              target: subNodeId,
              sourceHandle: dir === 1 ? "s-right" : "s-left",
              targetHandle: dir === 1 ? "t-left" : "t-right",
              label: mText || "unsur",
              color: catColor,
              style: { stroke: catColor, strokeWidth: 2 },
              animated: true,
            });
          }
        });

        const pChars: string[] = Array.from(req.subWord as string).filter((c: string) => c !== rootChar);
        pChars.forEach((char: string) => {
          const lReq = leafKanjiRequests.get(char) || { char, parentIds: [] as string[], preferredY: subY, animIndex: sAnimIdx };
          if (!lReq.parentIds.includes(subNodeId)) lReq.parentIds.push(subNodeId);
          leafKanjiRequests.set(char, lReq);
        });
      });

      // Render Leaf Kanjis in Column 3 - Matches parent Jukugo pair delay!
      const leafRequestsArray = Array.from(leafKanjiRequests.values());
      leafRequestsArray.sort((a, b) => a.preferredY - b.preferredY);

      const numLeaves = leafRequestsArray.length;
      const startLeafY = catY - ((numLeaves - 1) * leafSpacingY) / 2;
      leafRequestsArray.forEach((lReq, lIdx) => {
        const leafNodeId = `leaf-${cat.id}-${lReq.char}`;
        const leafX = col3X;
        const leafY = startLeafY + lIdx * leafSpacingY;

        const kInfo = kanjiMap.get(lReq.char);
        const romajiText = kInfo?.romaji || kInfo?.onyomi || kInfo?.kunyomi || lReq.char;
        const kanjiMeaning = kInfo?.meaning || `Kanji ${lReq.char}`;

        const animIdx = lReq.animIndex ?? lIdx;
        const animDelayMs = 300 + animIdx * 200;

        if (!positionedNodes.some((n: any) => n.id === leafNodeId)) {
          positionedNodes.push({
            id: leafNodeId,
            type: "leafKanji",
            kanji: lReq.char,
            label: lReq.char,
            subLabel: `(${romajiText})`,
            romaji: romajiText,
            reading: romajiText,
            meaning: kanjiMeaning,
            description: kanjiMeaning,
            categoryColor: catColor,
            parentPill: cat.id,
            categoryId: cat.id,
            staggerIndex: animIdx,
            animDelayMs: animDelayMs,
            x: leafX,
            y: leafY,
          });
          nodePosMap.set(leafNodeId, { x: leafX, y: leafY });
        }

        lReq.parentIds.forEach((pId) => {
          const leafEdgeId = `edge-leaf-${pId}-${leafNodeId}`;
          if (!generatedEdges.some((e: any) => e.id === leafEdgeId)) {
            generatedEdges.push({
              id: leafEdgeId,
              source: pId,
              target: leafNodeId,
              sourceHandle: dir === 1 ? "s-right" : "s-left",
              targetHandle: dir === 1 ? "t-left" : "t-right",
              label: "penyusun",
              color: catColor,
              style: { stroke: catColor, strokeWidth: 1.8, strokeDasharray: "4 3" },
              animated: true,
            });
          }
        });
      });
    });

    // 3. Process Cross-Link Edges between nodes
    const baseEdges = [...generatedEdges];

    (initialRawEdges || []).forEach((rawEdge: any) => {
      const pred = (rawEdge.predicate || rawEdge.label || "").trim();
      if (!pred || pred === "kategori" || pred === "mencakup" || pred === "penyusun") return;

      const srcWord = (rawEdge.source || "").trim();
      const tgtWord = (rawEdge.target || "").trim();

      if (!srcWord || !tgtWord || srcWord === tgtWord) return;

      let srcNodes = positionedNodes.filter((n: any) => (n.kanji || n.character || n.word || n.label || "").trim() === srcWord);
      let tgtNodes = positionedNodes.filter((n: any) => (n.kanji || n.character || n.word || n.label || "").trim() === tgtWord);

      // Prefer sub/leaf nodes over root node for cross links to avoid attaching cross links directly to root
      if (srcNodes.some((n: any) => !n.isRoot && n.type !== "root")) {
        srcNodes = srcNodes.filter((n: any) => !n.isRoot && n.type !== "root");
      }
      if (tgtNodes.some((n: any) => !n.isRoot && n.type !== "root")) {
        tgtNodes = tgtNodes.filter((n: any) => !n.isRoot && n.type !== "root");
      }

      srcNodes.forEach((sNode) => {
        tgtNodes.forEach((tNode) => {
          if (sNode.id !== tNode.id) {
            const crossEdgeId = `cross-${sNode.id}-${tNode.id}`;
            if (!baseEdges.some((e: any) => e.id === crossEdgeId)) {
              baseEdges.push({
                id: crossEdgeId,
                source: sNode.id,
                target: tNode.id,
                label: pred,
                predicate: pred,
                color: "#3b82f6",
                isCrossLink: true,
                style: { stroke: "#3b82f6", strokeWidth: 2.2, strokeDasharray: "6 4" },
                animated: true,
              });
            }
          }
        });
      });
    });

    const uniqueEdgesMap = new Map<string, any>();
    baseEdges.forEach((edge: any) => {
      // Always use undirected pair key to strictly prevent duplicate lines between any pair of nodes
      const pairKey = [edge.source, edge.target].sort().join("<->");

      if (!uniqueEdgesMap.has(pairKey)) {
        uniqueEdgesMap.set(pairKey, edge);
      } else {
        const existing = uniqueEdgesMap.get(pairKey);
        // Prefer edge that has explicit handles and label/styling
        if ((!existing.sourceHandle && edge.sourceHandle) || (!existing.label && edge.label)) {
          uniqueEdgesMap.set(pairKey, edge);
        }
      }
    });

    const deduplicatedEdges = Array.from(uniqueEdgesMap.values());
    const edgeLayoutMap = computeEdgeLayoutMap(deduplicatedEdges, nodePosMap, _isExport);
    deduplicatedEdges.forEach((edge: any) => {
      const info = edgeLayoutMap.get(edge.id);
      if (info) {
        edge.data = { ...(edge.data || {}), ...info };
      }
    });

    // In export mode, ensure leafKanji columns clear the widest vertical cross-link badge on each side
    if (_isExport) {
      let maxLeftReach = 0;
      let maxRightReach = 0;
      const cardHalfW = 175;
      const badgeToLeafGap = 48;

      deduplicatedEdges.forEach((edge: any) => {
        if (!edge.isCrossLink) return;
        const sPos = nodePosMap.get(edge.source);
        const tPos = nodePosMap.get(edge.target);
        const info = edgeLayoutMap.get(edge.id);
        if (!sPos || !tPos || !info || typeof info.curveOffset !== "number") return;
        if (Math.abs(tPos.x - sPos.x) >= 160 || Math.abs(tPos.y - sPos.y) <= 100) return;

        const handleDist = Math.abs(sPos.x) + cardHalfW;
        const apexReach = handleDist + 0.75 * Math.abs(info.curveOffset) + (info.labelW || 260) / 2;
        if (sPos.x < 0) {
          if (apexReach > maxLeftReach) maxLeftReach = apexReach;
        } else {
          if (apexReach > maxRightReach) maxRightReach = apexReach;
        }
      });

      const minLeftLeafAbsX = maxLeftReach > 0 ? Math.ceil(maxLeftReach + badgeToLeafGap + cardHalfW) : 0;
      const minRightLeafAbsX = maxRightReach > 0 ? Math.ceil(maxRightReach + badgeToLeafGap + cardHalfW) : 0;

      positionedNodes.forEach((node: any) => {
        if (node.type !== "leafKanji") return;
        if (node.x < 0 && minLeftLeafAbsX > Math.abs(node.x)) {
          node.x = -minLeftLeafAbsX;
          nodePosMap.set(node.id, { x: node.x, y: node.y });
        } else if (node.x > 0 && minRightLeafAbsX > node.x) {
          node.x = minRightLeafAbsX;
          nodePosMap.set(node.id, { x: node.x, y: node.y });
        }
      });
    }

    return {
      positionedNodes,
      nodePosMap,
      deduplicatedEdges,
      catColorMap,
      edgeLayoutMap,
    };
  }, [initialRawNodes, initialRawEdges, kanjiMap, jukugoMap, computeEdgeLayoutMap]);

  const activeLayout = useMemo(() => {
    return generateAtlasLayout(isExporting);
  }, [generateAtlasLayout, isExporting]);

  const { positionedNodes, nodePosMap, deduplicatedEdges, catColorMap } = activeLayout;

  // Automatically expand all categories when defaultAllExpanded is enabled
  useEffect(() => {
    if (defaultAllExpanded && positionedNodes.length > 0) {
      setIsAllExpanded(true);
      setAreCategoriesVisible(true);
      const catNodes = positionedNodes.filter((n: any) => n.type === "bottom" || n.type === "category");
      setExpandedCategoryIds(new Set(catNodes.map((c: any) => c.id)));
    }
  }, [defaultAllExpanded, positionedNodes]);

  // Helper to focus camera on a specific category cluster
  const focusOnCategoryCluster = (catId: string, duration: number = 800) => {
    const catClusterNodes = positionedNodes.filter(
      (n: any) => n.id === catId || n.parentPill === catId || n.categoryId === catId || n.id.includes(catId)
    );

    if (catClusterNodes.length > 0) {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      catClusterNodes.forEach((cn) => {
        if (cn.x < minX) minX = cn.x;
        if (cn.x > maxX) maxX = cn.x;
        if (cn.y < minY) minY = cn.y;
        if (cn.y > maxY) maxY = cn.y;
      });

      const padX = 250;
      const padY = 200;
      const width = Math.max(maxX - minX + padX * 2, 900);
      const height = Math.max(maxY - minY + padY * 2, 600);

      fitBounds(
        { x: minX - padX, y: minY - padY, width, height },
        { padding: 0.2, duration }
      );
    } else {
      const nodeObj = positionedNodes.find((n) => n.id === catId);
      if (nodeObj) {
        setCenter(nodeObj.x, nodeObj.y, { zoom: 0.9, duration });
      }
    }
  };

  // Helper to restore camera view after unselecting relation edge
  const restoreCameraView = () => {
    if (openCategoryHistory.length > 0) {
      const lastOpenCatId = openCategoryHistory[openCategoryHistory.length - 1];
      focusOnCategoryCluster(lastOpenCatId, 750);
    } else if (areCategoriesVisible) {
      const visibleCatNodes = positionedNodes.filter((n: any) => n.id === "root" || n.type === "bottom" || n.type === "category");
      fitView({ nodes: visibleCatNodes, padding: 0.35, duration: 750 });
    } else {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      setCenter(0, 0, { zoom: isMobile ? 0.85 : 1.05, duration: 700 });
    }
  };

  // Helper to select a relation edge and isolate connected nodes & branch path
  const handleSelectRelation = (edgeId: string) => {
    if (selectedRelationEdgeId === edgeId) {
      setSelectedRelationEdgeId(null);
      restoreCameraView();
    } else {
      setSelectedRelationEdgeId(edgeId);
      playPopSfx(0, "node");

      const relEdge = deduplicatedEdges.find((e: any) => e.id === edgeId);
      if (relEdge) {
        const sNode = positionedNodes.find((n: any) => n.id === relEdge.source);
        const tNode = positionedNodes.find((n: any) => n.id === relEdge.target);

        if (sNode && tNode) {
          const branchIds = new Set<string>([sNode.id, tNode.id]);
          [sNode, tNode].forEach((node) => {
            let curr = node;
            while (curr) {
              const parentId = curr.parentPill || curr.categoryId;
              if (!parentId || branchIds.has(parentId)) break;
              branchIds.add(parentId);
              curr = positionedNodes.find((n: any) => n.id === parentId);
            }
          });

          const rootObj = positionedNodes.find((n: any) => n.type === "root" || n.isRoot);
          if (rootObj) branchIds.add(rootObj.id);

          const branchNodes = positionedNodes.filter((n: any) => branchIds.has(n.id));
          if (branchNodes.length > 0) {
            const xs = branchNodes.map((n: any) => n.x);
            const ys = branchNodes.map((n: any) => n.y);
            const minX = Math.min(...xs) - 250;
            const maxX = Math.max(...xs) + 250;
            const minY = Math.min(...ys) - 200;
            const maxY = Math.max(...ys) + 200;
            const width = Math.max(maxX - minX, 600);
            const height = Math.max(maxY - minY, 400);

            fitBounds({ x: minX, y: minY, width, height }, { padding: 0.25, duration: 800 });
          }
        }
      }
    }
  };

  // Initial Camera Focus centered on Root Node (or fitting all nodes if defaultAllExpanded)
  const initialFocusedRef = useRef(false);
  useEffect(() => {
    if (positionedNodes.length > 0 && !initialFocusedRef.current) {
      initialFocusedRef.current = true;
      setTimeout(() => {
        if (defaultAllExpanded) {
          fitView({ padding: 0.18, duration: 600 });
        } else {
          const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
          setCenter(0, 0, { zoom: isMobile ? 0.85 : 1.05, duration: 600 });
        }
      }, 150);
    }
  }, [positionedNodes, setCenter, fitView, defaultAllExpanded]);

  // Auto-expand root & parent category when activeJukugoWord or activeNodeId is set externally
  useEffect(() => {
    if (!activeJukugoWord && !activeNodeId) return;

    const targetNode = positionedNodes.find((n: any) => {
      if (activeNodeId && n.id === activeNodeId) return true;
      const w = (n.kanji || n.character || n.word || n.label || "").trim();
      return Boolean(w) && w === activeJukugoWord;
    });

    if (targetNode) {
      const parentCatId = targetNode.parentPill || targetNode.categoryId;

      // 1. Reveal categories if hidden
      if (!areCategoriesVisible) {
        setAreCategoriesVisible(true);
      }

      // 2. Expand parent category if not expanded
      if (parentCatId && !expandedCategoryIds.has(parentCatId)) {
        setExpandedCategoryIds((prev) => new Set([...Array.from(prev), parentCatId]));
        setOpenCategoryHistory((prev) => (prev.includes(parentCatId) ? prev : [...prev, parentCatId]));
      }

      // 3. Smoothly center camera on target node
      if (targetNode.x !== undefined && targetNode.y !== undefined) {
        setCenter(targetNode.x, targetNode.y, { zoom: 1.2, duration: 750 });
      }
    }
  }, [activeJukugoWord, activeNodeId, positionedNodes]);

  // Compute set of all node IDs connected in the branch path of the selected relation edge
  const selectedRelationConnectedIds = useMemo(() => {
    const ids = new Set<string>();
    if (!selectedRelationEdgeId) return ids;

    const selectedEdge = deduplicatedEdges.find((e: any) => e.id === selectedRelationEdgeId);
    if (!selectedEdge) return ids;

    const sNode = positionedNodes.find((n: any) => n.id === selectedEdge.source);
    const tNode = positionedNodes.find((n: any) => n.id === selectedEdge.target);

    if (sNode) ids.add(sNode.id);
    if (tNode) ids.add(tNode.id);

    // Walk UP parent hierarchy only (parentPill / categoryId), strictly ignoring cross links
    [sNode, tNode].forEach((node) => {
      let curr = node;
      while (curr) {
        const parentId = curr.parentPill || curr.categoryId;
        if (!parentId || ids.has(parentId)) break;
        ids.add(parentId);
        curr = positionedNodes.find((n: any) => n.id === parentId);
      }
    });

    const rootObj = positionedNodes.find((n: any) => n.type === "root" || n.isRoot);
    if (rootObj) {
      ids.add(rootObj.id);
    }

    return ids;
  }, [selectedRelationEdgeId, deduplicatedEdges, positionedNodes]);

  // Compute set of all node IDs connected to active selected node (root, parent category, cross links, constituent nodes)
  const activeNodeConnectedIds = useMemo(() => {
    const ids = new Set<string>();
    if (!activeJukugoWord && !activeNodeId) return ids;

    const targetNodes = positionedNodes.filter((n: any) => {
      if (activeNodeId && n.id === activeNodeId) return true;
      const w = (n.kanji || n.character || n.word || n.label || "").trim();
      return Boolean(w) && w === activeJukugoWord;
    });

    if (targetNodes.length === 0) return ids;

    targetNodes.forEach((n: any) => ids.add(n.id));

    const rootObj = positionedNodes.find((n: any) => n.type === "root" || n.isRoot);
    if (rootObj) ids.add(rootObj.id);

    targetNodes.forEach((targetNode: any) => {
      const parentCatId = targetNode.parentPill || targetNode.categoryId;
      if (parentCatId) ids.add(parentCatId);

      const isCat = targetNode.type === "bottom" || targetNode.type === "category";
      if (isCat) {
        positionedNodes.forEach((n: any) => {
          if (n.parentPill === targetNode.id || n.categoryId === targetNode.id || n.id.includes(targetNode.id)) {
            ids.add(n.id);
          }
        });
      }

      deduplicatedEdges.forEach((edge: any) => {
        const isConnected = edge.source === targetNode.id || edge.target === targetNode.id;
        if (isConnected) {
          ids.add(edge.source);
          ids.add(edge.target);

          const sNode = positionedNodes.find((n: any) => n.id === edge.source);
          const tNode = positionedNodes.find((n: any) => n.id === edge.target);
          if (sNode?.parentPill) ids.add(sNode.parentPill);
          if (sNode?.categoryId) ids.add(sNode.categoryId);
          if (tNode?.parentPill) ids.add(tNode.parentPill);
          if (tNode?.categoryId) ids.add(tNode.categoryId);
        }
      });

      const targetWord = (targetNode.kanji || targetNode.character || targetNode.word || targetNode.label || "").trim();
      if (targetWord) {
        initialRawEdges.forEach((rawEdge: any) => {
          const srcW = (rawEdge.source || "").trim();
          const tgtW = (rawEdge.target || "").trim();
          if (srcW === targetWord || tgtW === targetWord) {
            const otherW = srcW === targetWord ? tgtW : srcW;
            positionedNodes.forEach((n: any) => {
              const nW = (n.kanji || n.character || n.word || n.label || "").trim();
              if (nW === otherW) {
                ids.add(n.id);
                if (n.parentPill) ids.add(n.parentPill);
                if (n.categoryId) ids.add(n.categoryId);
              }
            });
          }
        });
      }
    });

    return ids;
  }, [activeJukugoWord, activeNodeId, positionedNodes, deduplicatedEdges, initialRawEdges]);

  // Progressive Interactive Node State with Animated Visibility Flag & Relation Isolation
  const nodes = useMemo(() => {
    const selectedEdge = selectedRelationEdgeId
      ? deduplicatedEdges.find((e: any) => e.id === selectedRelationEdgeId)
      : null;

    let relSrcNodeId = selectedEdge?.source;
    let relTgtNodeId = selectedEdge?.target;

    if (selectedEdge) {
      const sNode = positionedNodes.find((n: any) => n.id === selectedEdge.source);
      const tNode = positionedNodes.find((n: any) => n.id === selectedEdge.target);

      if (sNode) relSrcNodeId = sNode.id;
      if (tNode) relTgtNodeId = tNode.id;
    }

    return positionedNodes.map((node: any) => {
      const isCategory = node.type === "bottom" || node.type === "category";
      const isRootNode = node.type === "root" || node.isRoot;
      const parentCatId = node.parentPill || node.categoryId;
      const nodeWord = (node.kanji || node.character || node.word || node.label || "").trim();

      let isVisible = false;
      let isActiveStep = false;

      if (selectedEdge) {
        // IF A RELATION EDGE IS CLICKED/SELECTED:
        // Keep ONLY exact endpoints and their parent branch path visible, hide all rest!
        const isDirectEndpoint = node.id === relSrcNodeId || node.id === relTgtNodeId;
        const isInConnectedPath = selectedRelationConnectedIds.has(node.id) || isDirectEndpoint;

        if (isInConnectedPath) {
          isVisible = true;
          isActiveStep = isDirectEndpoint; // Highlight ring ONLY on exact direct endpoints!
        } else {
          isVisible = false; // Hide all rest!
        }
      } else if (isAllExpanded) {
        // FULL NODE MODE: All nodes are expanded and visible
        isVisible = true;
        if (activeNodeId) {
          isActiveStep = node.id === activeNodeId;
        } else if (activeJukugoWord) {
          isActiveStep = nodeWord === activeJukugoWord;
        }
      } else if (activeJukugoWord || activeNodeId) {
        // IF A NODE IS SELECTED:
        // Keep ONLY exact connected subnet visible, hide all unrelated nodes!
        if (activeNodeConnectedIds.has(node.id)) {
          isVisible = true;
        } else {
          isVisible = false;
        }

        if (activeNodeId) {
          isActiveStep = node.id === activeNodeId;
        } else if (activeJukugoWord) {
          isActiveStep = nodeWord === activeJukugoWord;
        }
      } else {
        // NORMAL HIERARCHY VISIBILITY:
        if (isRootNode) {
          isVisible = true;
        } else if (isCategory) {
          isVisible = areCategoriesVisible;
        } else if (areCategoriesVisible) {
          if (parentCatId) {
            isVisible = expandedCategoryIds.has(parentCatId);
          } else {
            isVisible = Array.from(expandedCategoryIds).some((catId) => node.id.includes(catId));
          }
        }

        if (activeNodeId) {
          isActiveStep = node.id === activeNodeId;
        } else if (activeJukugoWord) {
          isActiveStep = nodeWord === activeJukugoWord;
        }
      }

      return {
        id: node.id,
        type: "kanjiNode",
        position: { x: node.x, y: node.y },
        origin: [0.5, 0.5] as [number, number],
        data: { 
          ...node,
          isAllExpanded,
          isExporting,
          isExpanded: isAllExpanded ? true : (isCategory ? (parentCatId ? expandedCategoryIds.has(parentCatId) : false) : true),
          hasChildren: isCategory,
          isActiveStep,
          isDimmed: isAllExpanded ? false : false,
          isVisible: isAllExpanded ? true : isVisible,
          animDelayMs: isExporting || isAllExpanded ? 0 : (selectedEdge ? 0 : node.animDelayMs),
        },
      };
    });
  }, [positionedNodes, areCategoriesVisible, expandedCategoryIds, selectedRelationEdgeId, selectedRelationConnectedIds, activeJukugoWord, activeNodeId, deduplicatedEdges, activeNodeConnectedIds, isAllExpanded, isExporting]);

  const edges = useMemo(() => {
    const nodeVisibilityMap = new Map<string, boolean>();
    nodes.forEach((n: any) => {
      nodeVisibilityMap.set(n.id, Boolean(n.data?.isVisible));
    });

    // Dynamic edge layout & 2D anti-collision placement calculation
    const edgeLayoutMap = computeEdgeLayoutMap(deduplicatedEdges, nodePosMap, isExporting);

    const formattedEdges = deduplicatedEdges.map((edge: any) => {
      const isSelectedRelation = selectedRelationEdgeId === edge.id;
      const strokeColor = isSelectedRelation ? "#f59e0b" : (edge.color || catColorMap.get(edge.source) || catColorMap.get(edge.target) || "#64748b");
      const srcPos = nodePosMap.get(edge.source);
      const tgtPos = nodePosMap.get(edge.target);
      const layoutInfo = edgeLayoutMap.get(edge.id);

      const { sourceHandle, targetHandle } = getOptimalHandles(srcPos, tgtPos, edge.isCrossLink);

      const tgtNodeObj = positionedNodes.find((n: any) => n.id === edge.target);
      let edgeLabel = edge.label;

      if (edgeLabel && tgtNodeObj) {
        const rawLabel = edgeLabel.trim().toLowerCase();
        const nodeKanji = (tgtNodeObj.kanji || tgtNodeObj.character || tgtNodeObj.word || tgtNodeObj.label || "").trim().toLowerCase();
        const nodeMeaning = (tgtNodeObj.meaning || tgtNodeObj.description || "").trim().toLowerCase();
        const nodeReading = (tgtNodeObj.reading || tgtNodeObj.subLabel || "").trim().replace(/[()]/g, "").toLowerCase();

        if (!edge.isCrossLink) {
          if (
            rawLabel === nodeKanji ||
            rawLabel === nodeMeaning ||
            rawLabel === nodeReading ||
            rawLabel === "unsur" ||
            rawLabel === "mencakup" ||
            rawLabel === "kategori"
          ) {
            edgeLabel = undefined;
          }
        }
      }

      const isSrcVisible = nodeVisibilityMap.get(edge.source) ?? false;
      const isTgtVisible = nodeVisibilityMap.get(edge.target) ?? false;
      
      // When a relation edge is selected, show selected relation edge AND connected branch edges!
      let isEdgeVisible = false;
      if (isAllExpanded) {
        isEdgeVisible = true;
      } else if (selectedRelationEdgeId) {
        const isSrcInPath = selectedRelationConnectedIds.has(edge.source);
        const isTgtInPath = selectedRelationConnectedIds.has(edge.target);
        isEdgeVisible = isSelectedRelation || (isSrcInPath && isTgtInPath);
      } else if (activeJukugoWord || activeNodeId) {
        const isSrcInPath = activeNodeConnectedIds.has(edge.source);
        const isTgtInPath = activeNodeConnectedIds.has(edge.target);
        isEdgeVisible = isSrcInPath && isTgtInPath;
      } else {
        isEdgeVisible = isSrcVisible && isTgtVisible;
      }

      const edgeAnimDelay = selectedRelationEdgeId ? 0 : (tgtNodeObj?.animDelayMs || 300);

      return {
        ...edge,
        type: edge.isCrossLink ? "crossLinkEdge" : "hierarchyEdge",
        sourceHandle: edge.sourceHandle || sourceHandle,
        targetHandle: edge.targetHandle || targetHandle,
        label: edgeLabel,
        data: {
          ...edge.data,
          isAllExpanded,
          isExporting,
          isVisible: isEdgeVisible,
          isSelected: isSelectedRelation,
          onSelectRelation: handleSelectRelation,
          curveOffset: layoutInfo?.curveOffset,
          customLabelPos: layoutInfo?.customLabelPos,
          tPos: layoutInfo?.tPos,
          edgeIndex: layoutInfo?.edgeIndex,
        },
        labelBgPadding: edgeLabel ? [8, 4] : undefined,
        labelBgBorderRadius: edgeLabel ? 8 : undefined,
        labelBgStyle: edgeLabel ? { fill: "#ffffff", color: "#1e293b", stroke: strokeColor, strokeWidth: isSelectedRelation ? 2.5 : 1.5, opacity: isEdgeVisible ? 1 : 0 } : undefined,
        labelStyle: edgeLabel ? { fill: "#1e293b", fontWeight: 800, fontSize: 10, opacity: isEdgeVisible ? 1 : 0 } : undefined,
        animated: true,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 14,
          height: 14,
          color: strokeColor,
        },
        style: { 
          stroke: strokeColor, 
          strokeWidth: isSelectedRelation ? 4.5 : (edge.style?.strokeWidth || 2.2),
          strokeDasharray: edge.style?.strokeDasharray || undefined,
          opacity: isEdgeVisible ? 1 : 0,
          pointerEvents: isEdgeVisible ? "all" : "none",
          transition: isExporting ? "none" : "opacity 0.5s ease-out, stroke 0.5s ease-out, stroke-width 0.3s ease",
          transitionDelay: isExporting ? "0ms" : (isEdgeVisible ? `${edgeAnimDelay}ms` : "0ms"),
          ...edge.style,
        },
      };
    });

    return formattedEdges;
  }, [positionedNodes, deduplicatedEdges, nodePosMap, catColorMap, nodes, selectedRelationEdgeId, selectedRelationConnectedIds, activeJukugoWord, activeNodeId, activeNodeConnectedIds, isAllExpanded, isExporting]);

  // Click node handler - Progressive Sequenced Hierarchy Reveal, History Redirection & SFX Focus
  const onNodeClick = (_: any, node: any) => {
    // If a relation edge is currently isolated, un-isolate first
    if (selectedRelationEdgeId) {
      setSelectedRelationEdgeId(null);
    }

    const isRootNode = node.data.isRoot || node.data.type === "root";
    const isCategoryNode = node.data.type === "bottom" || node.data.type === "category";
    const word = (node.data.kanji || node.data.character || node.data.word || "").trim();

    // 1. Click ROOT Node: Zoom out camera first, then reveal category nodes with staggered SFX
    if (isRootNode) {
      if (!areCategoriesVisible) {
        // Zoom out camera first towards categories orbit
        const visibleCatNodes = positionedNodes.filter((n: any) => n.id === node.id || n.type === "bottom" || n.type === "category");
        fitView({ nodes: visibleCatNodes, padding: 0.35, duration: 750 });

        // Reveal categories animation after camera starts zooming out & play pop SFX
        setTimeout(() => {
          setAreCategoriesVisible(true);
          const catCount = positionedNodes.filter((n: any) => n.type === "bottom" || n.type === "category").length;
          for (let i = 0; i < catCount; i++) {
            setTimeout(() => {
              playPopSfx(i, "category");
            }, 150 + i * 150);
          }
        }, 250);
      } else {
        // Collapse: Fade out categories first, reset history, then zoom in back to root node
        setAreCategoriesVisible(false);
        setExpandedCategoryIds(new Set());
        setOpenCategoryHistory([]);
        setTimeout(() => {
          const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
          setCenter(0, 0, { zoom: isMobile ? 0.85 : 1.05, duration: 700 });
        }, 300);
      }
      return;
    }

    // 2. Click CATEGORY Node: "Kalau pop redirect ke last open category, kalau tak ada baru zoom out"
    if (isCategoryNode) {
      const catId = node.id;
      const isCurrentlyExpanded = expandedCategoryIds.has(catId);

      if (isCurrentlyExpanded) {
        // COLLAPSE (Pop category from open history):
        const nextHistory = openCategoryHistory.filter((id) => id !== catId);
        const nextExpanded = new Set(nextHistory);

        setOpenCategoryHistory(nextHistory);
        setExpandedCategoryIds(nextExpanded);

        // Smart Camera Redirection:
        setTimeout(() => {
          if (nextHistory.length > 0) {
            // Redirect back to the last open category that remains open!
            const lastOpenCatId = nextHistory[nextHistory.length - 1];
            focusOnCategoryCluster(lastOpenCatId, 750);
          } else {
            // No categories are open anymore -> Zoom out to show all categories!
            const visibleCatNodes = nodes.filter((n: any) => {
              if (n.data.isRoot || n.data.type === "root") return true;
              if (n.data.type === "bottom" || n.data.type === "category") return true;
              return false;
            });
            fitView({ nodes: visibleCatNodes, padding: 0.35, duration: 750 });
          }
        }, 300);
      } else {
        // EXPAND (Push category to open history):
        const nextHistory = [...openCategoryHistory.filter((id) => id !== catId), catId];
        setOpenCategoryHistory(nextHistory);

        // 1. FIRST: Camera smoothly zooms in & focuses on target category cluster position!
        focusOnCategoryCluster(catId, 800);

        // 2. AFTER camera zooms in, trigger staggered node wave animations & play SFX!
        setTimeout(() => {
          setExpandedCategoryIds(new Set(nextHistory));

          const mainJks = positionedNodes.filter(
            (n: any) => (n.type === "sub-bottom" || n.type === "sub") && (n.parentPill === catId || n.categoryId === catId)
          );

          mainJks.forEach((_, jkIdx) => {
            setTimeout(() => {
              playPopSfx(jkIdx, "node");
            }, 300 + jkIdx * 200);
          });
        }, 300);
      }
      return;
    }

    // 3. Click JUKUGO / LEAF / SUB-JUKUGO Node: Toggle off if already active, else focus camera, play select SFX & select jukugo
    const isAlreadyActive = node.id === activeNodeId || (Boolean(word) && word === activeJukugoWord);

    if (isAlreadyActive) {
      onSelectJukugoRef.current?.(null, null);
      restoreCameraView();
    } else {
      playPopSfx(0, "node");
      setCenter(node.position.x, node.position.y, { zoom: 1.2, duration: 800 });
      onSelectJukugoRef.current?.(word, node.id);
    }
  };

  // Toggle Full Expanded Node Mode
  const toggleExpandAll = useCallback(() => {
    setIsAllExpanded((prev) => {
      const next = !prev;
      if (next) {
        setAreCategoriesVisible(true);
        const catNodes = positionedNodes.filter((n: any) => n.type === "bottom" || n.type === "category");
        setExpandedCategoryIds(new Set(catNodes.map((c: any) => c.id)));
        setTimeout(() => {
          fitView({ padding: 0.15, duration: 800 });
        }, 120);
      } else {
        setAreCategoriesVisible(false);
        setExpandedCategoryIds(new Set());
        setOpenCategoryHistory([]);
        setTimeout(() => {
          const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
          setCenter(0, 0, { zoom: isMobile ? 0.85 : 1.05, duration: 600 });
        }, 150);
      }
      return next;
    });
  }, [positionedNodes, fitView, setCenter]);

  // Download high-resolution PNG image (Full Node & Relasi)
  const downloadPng = useCallback(async (theme: "dark" | "light" = "dark") => {
    try {
      setIsExporting(true);
      setIsAllExpanded(true);
      setAreCategoriesVisible(true);

      const exportLayout = generateAtlasLayout(true);
      const catNodes = exportLayout.positionedNodes.filter((n: any) => n.type === "bottom" || n.type === "category");
      setExpandedCategoryIds(new Set(catNodes.map((c: any) => c.id)));

      // 1. Wait for document web fonts to be fully loaded
      if (document.fonts) {
        try {
          await document.fonts.ready;
        } catch (_) {}
      }

      const viewportEl = containerRef.current?.querySelector(".react-flow__viewport") as HTMLElement;
      if (!viewportEl) {
        throw new Error("Elemen viewport grafik tidak ditemukan.");
      }

      // 2. Wait until all expected export nodes are mounted in the DOM
      const expectedCount = exportLayout.positionedNodes.length;
      let attempts = 0;
      while (attempts < 30) {
        const curNodes = viewportEl.querySelectorAll(".react-flow__node");
        if (curNodes.length >= expectedCount) {
          break;
        }
        await new Promise((resolve) => setTimeout(resolve, 80));
        attempts++;
      }

      // 3. Wait for browser layout and two animation frames to paint
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await new Promise((resolve) => setTimeout(resolve, 150));

      // 4. Ensure all node and edge DOM elements are explicitly unhidden
      const nodeEls = viewportEl.querySelectorAll(".react-flow__node");
      nodeEls.forEach((el) => {
        const htmlEl = el as HTMLElement;
        htmlEl.style.visibility = "visible";
        htmlEl.style.opacity = "1";
      });
      const edgeEls = viewportEl.querySelectorAll(".react-flow__edge");
      edgeEls.forEach((el) => {
        const htmlEl = el as HTMLElement;
        htmlEl.style.visibility = "visible";
        htmlEl.style.opacity = "1";
      });

      // 4. Calculate true bounding box using actual mounted DOM sizes of nodes & edges
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;

      const domSizeById = new Map<string, { w: number; h: number }>();
      nodeEls.forEach((el) => {
        const htmlEl = el as HTMLElement;
        const id = htmlEl.getAttribute("data-id");
        if (id && htmlEl.offsetWidth > 0 && htmlEl.offsetHeight > 0) {
          domSizeById.set(id, { w: htmlEl.offsetWidth, h: htmlEl.offsetHeight });
        }
      });

      exportLayout.positionedNodes.forEach((node: any) => {
        const x = typeof node.x === "number" ? node.x : 0;
        const y = typeof node.y === "number" ? node.y : 0;
        const domSize = domSizeById.get(node.id);

        let halfW = domSize ? domSize.w / 2 : 175;
        let halfH = domSize ? domSize.h / 2 : 120;

        if (!domSize) {
          if (node.isRoot || node.type === "root") {
            halfW = 185;
            halfH = 180;
          } else if (node.type === "bottom" || node.type === "category") {
            halfW = 165;
            halfH = 85;
          } else {
            halfW = 180;
            halfH = 125;
          }
        }

        if (x - halfW < minX) minX = x - halfW;
        if (x + halfW > maxX) maxX = x + halfW;
        if (y - halfH < minY) minY = y - halfH;
        if (y + halfH > maxY) maxY = y + halfH;
      });

      // Account for cross-link curves and badges (vertical & horizontal)
      exportLayout.deduplicatedEdges.forEach((edge: any) => {
        if (!edge.isCrossLink) return;
        const sPos = exportLayout.nodePosMap.get(edge.source);
        const tPos = exportLayout.nodePosMap.get(edge.target);
        if (!sPos || !tPos) return;
        const labelW = (edge.data as any)?.labelW || 260;
        const labelH = (edge.data as any)?.labelH || 90;
        const customPos = (edge.data as any)?.customLabelPos;
        if (customPos) {
          if (customPos.x - labelW / 2 < minX) minX = customPos.x - labelW / 2;
          if (customPos.x + labelW / 2 > maxX) maxX = customPos.x + labelW / 2;
          if (customPos.y - labelH / 2 < minY) minY = customPos.y - labelH / 2;
          if (customPos.y + labelH / 2 > maxY) maxY = customPos.y + labelH / 2;
        } else if (typeof (edge.data as any)?.curveOffset === "number") {
          const curveOffset = Math.abs((edge.data as any).curveOffset);
          const handleX = sPos.x < 0 ? sPos.x - 175 : sPos.x + 175;
          const apexX = sPos.x < 0 ? handleX - 0.75 * curveOffset : handleX + 0.75 * curveOffset;
          const midY = (sPos.y + tPos.y) / 2;
          if (apexX - labelW / 2 < minX) minX = apexX - labelW / 2;
          if (apexX + labelW / 2 > maxX) maxX = apexX + labelW / 2;
          if (midY - labelH / 2 < minY) minY = midY - labelH / 2;
          if (midY + labelH / 2 > maxY) maxY = midY + labelH / 2;
        }
      });

      const padding = 55;
      const naturalWidth = Math.round(maxX - minX + padding * 2);
      const naturalHeight = Math.round(maxY - minY + padding * 2);
      const translateX = -minX + padding;
      const translateY = -minY + padding;

      const dataUrl = await toPng(viewportEl, {
        backgroundColor: theme === "light" ? "#ffffff" : "#0f172a",
        width: naturalWidth,
        height: naturalHeight,
        pixelRatio: 1,
        skipFonts: true,
        fontEmbedCSS: "",
        style: {
          width: `${naturalWidth}px`,
          height: `${naturalHeight}px`,
          transform: `translate(${translateX}px, ${translateY}px) scale(1)`,
        },
        filter: (domNode: any) => {
          if (!domNode) return true;
          const cls = domNode.classList;
          if (
            cls &&
            (cls.contains("react-flow__controls") ||
              cls.contains("react-flow__panel") ||
              cls.contains("react-flow__attribution") ||
              cls.contains("export-ignore"))
          ) {
            return false;
          }
          return true;
        },
      });

      const rootNode = exportLayout.positionedNodes.find((n: any) => n.type === "root" || n.isRoot);
      const charName = kanjiChar || rootNode?.kanji || rootNode?.character || "Kanji";

      const a = document.createElement("a");
      a.download = `Semantik_Graph_${charName}_Full_Node_Relasi_${theme}.png`;
      a.href = dataUrl;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      // Restore interactive state and camera centered at root
      setIsAllExpanded(false);
      setAreCategoriesVisible(false);
      setExpandedCategoryIds(new Set());
      setTimeout(() => {
        const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
        setCenter(0, 0, { zoom: isMobile ? 0.85 : 1.05, duration: 400 });
      }, 100);
    } catch (err: any) {
      console.error("Gagal mengunduh gambar PNG:", err);
      alert("Gagal mengunduh gambar semantik: " + (err?.message || "Terjadi kesalahan"));
    } finally {
      setIsExporting(false);
    }
  }, [generateAtlasLayout, kanjiChar, setCenter]);

  // Download SVG vector image (Full Node & Relasi)
  const downloadSvg = useCallback(async () => {
    try {
      setIsExporting(true);
      setIsAllExpanded(true);
      setAreCategoriesVisible(true);

      const exportLayout = generateAtlasLayout(true);
      const catNodes = exportLayout.positionedNodes.filter((n: any) => n.type === "bottom" || n.type === "category");
      setExpandedCategoryIds(new Set(catNodes.map((c: any) => c.id)));

      // 1. Wait for document web fonts to be fully loaded
      if (document.fonts) {
        try {
          await document.fonts.ready;
        } catch (_) {}
      }

      const viewportEl = containerRef.current?.querySelector(".react-flow__viewport") as HTMLElement;
      if (!viewportEl) {
        throw new Error("Elemen viewport grafik tidak ditemukan.");
      }

      // 2. Wait until all expected export nodes are mounted in the DOM
      const expectedCount = exportLayout.positionedNodes.length;
      let attempts = 0;
      while (attempts < 30) {
        const curNodes = viewportEl.querySelectorAll(".react-flow__node");
        if (curNodes.length >= expectedCount) {
          break;
        }
        await new Promise((resolve) => setTimeout(resolve, 80));
        attempts++;
      }

      // 3. Wait for browser layout and two animation frames to paint
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await new Promise((resolve) => setTimeout(resolve, 150));

      // 4. Ensure all node and edge DOM elements are explicitly unhidden
      const nodeEls = viewportEl.querySelectorAll(".react-flow__node");
      nodeEls.forEach((el) => {
        const htmlEl = el as HTMLElement;
        htmlEl.style.visibility = "visible";
        htmlEl.style.opacity = "1";
      });
      const edgeEls = viewportEl.querySelectorAll(".react-flow__edge");
      edgeEls.forEach((el) => {
        const htmlEl = el as HTMLElement;
        htmlEl.style.visibility = "visible";
        htmlEl.style.opacity = "1";
      });

      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;

      const domSizeByIdSvg = new Map<string, { w: number; h: number }>();
      nodeEls.forEach((el) => {
        const htmlEl = el as HTMLElement;
        const id = htmlEl.getAttribute("data-id");
        if (id && htmlEl.offsetWidth > 0 && htmlEl.offsetHeight > 0) {
          domSizeByIdSvg.set(id, { w: htmlEl.offsetWidth, h: htmlEl.offsetHeight });
        }
      });

      exportLayout.positionedNodes.forEach((node: any) => {
        const x = typeof node.x === "number" ? node.x : 0;
        const y = typeof node.y === "number" ? node.y : 0;
        const domSize = domSizeByIdSvg.get(node.id);

        let halfW = domSize ? domSize.w / 2 : 180;
        let halfH = domSize ? domSize.h / 2 : 125;

        if (!domSize) {
          if (node.isRoot || node.type === "root") {
            halfW = 185;
            halfH = 180;
          } else if (node.type === "bottom" || node.type === "category") {
            halfW = 165;
            halfH = 85;
          }
        }

        if (x - halfW < minX) minX = x - halfW;
        if (x + halfW > maxX) maxX = x + halfW;
        if (y - halfH < minY) minY = y - halfH;
        if (y + halfH > maxY) maxY = y + halfH;
      });

      exportLayout.deduplicatedEdges.forEach((edge: any) => {
        if (!edge.isCrossLink) return;
        const sPos = exportLayout.nodePosMap.get(edge.source);
        const tPos = exportLayout.nodePosMap.get(edge.target);
        if (!sPos || !tPos) return;
        const labelW = (edge.data as any)?.labelW || 260;
        const labelH = (edge.data as any)?.labelH || 90;
        const customPos = (edge.data as any)?.customLabelPos;
        if (customPos) {
          if (customPos.x - labelW / 2 < minX) minX = customPos.x - labelW / 2;
          if (customPos.x + labelW / 2 > maxX) maxX = customPos.x + labelW / 2;
          if (customPos.y - labelH / 2 < minY) minY = customPos.y - labelH / 2;
          if (customPos.y + labelH / 2 > maxY) maxY = customPos.y + labelH / 2;
        } else if (typeof (edge.data as any)?.curveOffset === "number") {
          const curveOffset = Math.abs((edge.data as any).curveOffset);
          const handleX = sPos.x < 0 ? sPos.x - 175 : sPos.x + 175;
          const apexX = sPos.x < 0 ? handleX - 0.75 * curveOffset : handleX + 0.75 * curveOffset;
          const midY = (sPos.y + tPos.y) / 2;
          if (apexX - labelW / 2 < minX) minX = apexX - labelW / 2;
          if (apexX + labelW / 2 > maxX) maxX = apexX + labelW / 2;
          if (midY - labelH / 2 < minY) minY = midY - labelH / 2;
          if (midY + labelH / 2 > maxY) maxY = midY + labelH / 2;
        }
      });

      const padding = 55;
      const naturalWidth = Math.round(maxX - minX + padding * 2);
      const naturalHeight = Math.round(maxY - minY + padding * 2);
      const translateX = -minX + padding;
      const translateY = -minY + padding;

      const dataUrl = await toSvg(viewportEl, {
        backgroundColor: "#ffffff",
        width: naturalWidth,
        height: naturalHeight,
        skipFonts: true,
        fontEmbedCSS: "",
        style: {
          width: `${naturalWidth}px`,
          height: `${naturalHeight}px`,
          transform: `translate(${translateX}px, ${translateY}px) scale(1)`,
        },
        filter: (domNode: any) => {
          if (!domNode) return true;
          const cls = domNode.classList;
          if (
            cls &&
            (cls.contains("react-flow__controls") ||
              cls.contains("react-flow__panel") ||
              cls.contains("react-flow__attribution") ||
              cls.contains("export-ignore"))
          ) {
            return false;
          }
          return true;
        },
      });

      const rootNode = exportLayout.positionedNodes.find((n: any) => n.type === "root" || n.isRoot);
      const charName = kanjiChar || rootNode?.kanji || rootNode?.character || "Kanji";

      const a = document.createElement("a");
      a.download = `Semantik_Graph_${charName}_Full_Node_Relasi.svg`;
      a.href = dataUrl;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      setIsAllExpanded(false);
      setAreCategoriesVisible(false);
      setExpandedCategoryIds(new Set());
      setTimeout(() => {
        const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
        setCenter(0, 0, { zoom: isMobile ? 0.85 : 1.05, duration: 400 });
      }, 100);
    } catch (err: any) {
      console.error("Gagal mengunduh SVG:", err);
      alert("Gagal mengunduh SVG semantik: " + (err?.message || "Terjadi kesalahan"));
    } finally {
      setIsExporting(false);
    }
  }, [generateAtlasLayout, kanjiChar, setCenter]);

  // Download JSON structure (Full Node & Relasi)
  const downloadJson = useCallback(() => {
    try {
      const exportLayout = generateAtlasLayout(true);
      const rootNode = exportLayout.positionedNodes.find((n: any) => n.type === "root" || n.isRoot);
      const charName = kanjiChar || rootNode?.kanji || rootNode?.character || "Kanji";

      const exportData = {
        title: `Grafik Semantik Penuh Kanji ${charName}`,
        kanji: charName,
        reading: rootNode?.reading || rootNode?.subLabel || "",
        meaning: kanjiMeaning || rootNode?.meaning || rootNode?.description || "",
        exportedAt: new Date().toISOString(),
        totalNodes: exportLayout.positionedNodes.length,
        totalRelations: exportLayout.deduplicatedEdges.length,
        nodes: exportLayout.positionedNodes.map((n: any) => ({
          id: n.id,
          type: n.type,
          label: n.kanji || n.character || n.label || n.name || "",
          reading: (n.reading || n.romaji || n.subLabel || "").replace(/[()]/g, ""),
          meaning: n.meaning || n.description || n.arti || "",
          category: n.categoryName || n.parentPill || (n.type === "category" ? n.label : undefined),
          color: n.categoryColor || n.color,
          position: { x: Math.round(n.x), y: Math.round(n.y) },
        })),
        relations: exportLayout.deduplicatedEdges.map((e: any) => {
          const srcNode = exportLayout.positionedNodes.find((n: any) => n.id === e.source);
          const tgtNode = exportLayout.positionedNodes.find((n: any) => n.id === e.target);
          return {
            id: e.id,
            source: e.source,
            sourceLabel: srcNode?.kanji || srcNode?.label || e.source,
            target: e.target,
            targetLabel: tgtNode?.kanji || tgtNode?.label || e.target,
            predicate: e.predicate || e.label || "relasi",
            isCrossLink: Boolean(e.isCrossLink),
            color: e.color,
          };
        }),
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.download = `Semantik_Graph_${charName}_Full_Node_Relasi.json`;
      a.href = url;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error("Gagal mengunduh JSON:", err);
      alert("Gagal mengunduh data JSON semantik: " + (err?.message || "Terjadi kesalahan"));
    }
  }, [generateAtlasLayout, kanjiChar, kanjiMeaning]);

  // Download Excel Workbook (Full Node & Relasi)
  const downloadXlsx = useCallback(async () => {
    try {
      const exportLayout = generateAtlasLayout(true);
      const rootNode = exportLayout.positionedNodes.find((n: any) => n.type === "root" || n.isRoot);
      const charName = kanjiChar || rootNode?.kanji || rootNode?.character || "Kanji";

      const wb = XLSX.utils.book_new();

      const nodesData = exportLayout.positionedNodes.map((n: any) => ({
        ID: n.id,
        Tipe:
          n.type === "root"
            ? "Kanji Inti"
            : n.type === "bottom" || n.type === "category"
            ? "Kategori Semantik"
            : n.type === "sub-bottom" || n.type === "sub"
            ? "Kata Jukugo"
            : "Kanji Penyusun",
        Karakter_Label: n.kanji || n.character || n.label || "",
        Cara_Baca: (n.reading || n.romaji || n.subLabel || "").replace(/[()]/g, ""),
        Arti_Makna: n.meaning || n.description || n.arti || "",
        Kategori: n.categoryName || (n.type === "category" ? n.label : ""),
        Koordinat_X: Math.round(n.x),
        Koordinat_Y: Math.round(n.y),
      }));
      const wsNodes = XLSX.utils.json_to_sheet(nodesData);
      XLSX.utils.book_append_sheet(wb, wsNodes, "Nodes");

      const edgesData = exportLayout.deduplicatedEdges.map((e: any) => {
        const srcNode = exportLayout.positionedNodes.find((n: any) => n.id === e.source);
        const tgtNode = exportLayout.positionedNodes.find((n: any) => n.id === e.target);
        return {
          ID_Relasi: e.id,
          Sumber_ID: e.source,
          Sumber_Label: srcNode?.kanji || srcNode?.label || e.source,
          Target_ID: e.target,
          Target_Label: tgtNode?.kanji || tgtNode?.label || e.target,
          Hubungan_Predikat: e.predicate || e.label || "relasi",
          Tipe_Relasi: e.isCrossLink ? "Cross-Link (Antar Kata)" : "Hirarki (Pohon)",
        };
      });
      const wsEdges = XLSX.utils.json_to_sheet(edgesData);
      XLSX.utils.book_append_sheet(wb, wsEdges, "Relasi");

      XLSX.writeFile(wb, `Semantik_Graph_${charName}_Full_Node_Relasi.xlsx`);
    } catch (err: any) {
      console.error("Gagal mengunduh Excel:", err);
      alert("Gagal mengunduh Excel semantik: " + (err?.message || "Terjadi kesalahan"));
    }
  }, [generateAtlasLayout, kanjiChar]);

  useImperativeHandle(
    ref,
    () => ({
      downloadPng,
      downloadSvg,
      downloadJson,
      downloadXlsx,
      toggleExpandAll,
      isAllExpanded,
      isExporting,
    }),
    [downloadPng, downloadSvg, downloadJson, downloadXlsx, toggleExpandAll, isAllExpanded, isExporting]
  );

  return (
    <div ref={containerRef} className="w-full h-full bg-slate-50 flex flex-col font-sans select-none relative overflow-hidden">
      {/* React Flow Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        nodeOrigin={[0.5, 0.5]}
        onNodeClick={onNodeClick}
        onEdgeClick={(_e, edge) => {
          if (edge.isCrossLink || edge.predicate || edge.label) {
            handleSelectRelation(edge.id);
          }
        }}
        onPaneClick={() => {
          let needsCameraReset = false;
          if (selectedRelationEdgeId) {
            setSelectedRelationEdgeId(null);
            needsCameraReset = true;
          }
          if (activeNodeId || activeJukugoWord) {
            onSelectJukugoRef.current?.(null, null);
            needsCameraReset = true;
          }
          if (needsCameraReset) {
            restoreCameraView();
          }
        }}
        fitView
        fitViewOptions={{ padding: 0.35 }}
        minZoom={0.35}
        maxZoom={1.5}
        nodesConnectable={false}
        nodesDraggable={true}
      >
        <Background color="#cbd5e1" gap={20} size={1} />
        {/* Integrated React Flow Controls at bottom-left position */}
        <Controls position="bottom-left" className="bg-white/95 backdrop-blur-sm border-2 border-slate-200 rounded-xl sm:rounded-2xl shadow-lg text-slate-700 overflow-hidden export-ignore" />
      </ReactFlow>
    </div>
  );
});

const KanjiAtlasFlow = forwardRef<KanjiAtlasFlowHandle, KanjiAtlasFlowProps>((props, ref) => {
  return (
    <ReactFlowProvider>
      <KanjiAtlasFlowInner {...props} ref={ref} />
    </ReactFlowProvider>
  );
});

export default KanjiAtlasFlow;
