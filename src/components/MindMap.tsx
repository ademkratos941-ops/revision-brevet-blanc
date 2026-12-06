"use client";

/**
 * Carte mentale interactive en SVG :
 *  - branches réparties à gauche et à droite du thème central ;
 *  - zoom (molette, pincement via boutons) et déplacement à la souris ou au doigt ;
 *  - clic sur une branche pour la replier / déplier ;
 *  - export PDF (la carte complète est rendue dans un canvas puis insérée dans un PDF A4 paysage).
 */
import { useMemo, useRef, useState } from "react";
import { Download, Loader2, Maximize2, Minus, Plus } from "lucide-react";
import type { MindNode } from "@/lib/types";

interface Placed {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  depth: number;
  side: 1 | -1;
  parent?: string;
  hasChildren: boolean;
}

const ROW = 46;
const BRANCH_X = 230;
const LEAF_GAP = 70;
const FONT = "Arial, Helvetica, sans-serif";

const textWidth = (label: string, depth: number) => label.length * (depth === 0 ? 10.5 : depth === 1 ? 8.4 : 7.4) + (depth === 0 ? 40 : 28);

/** Calcule la position de chaque nœud. */
function layout(root: MindNode, collapsed: Set<string>): Placed[] {
  const out: Placed[] = [];
  const branches = root.children ?? [];
  const half = Math.ceil(branches.length / 2);
  const sides: { list: MindNode[]; side: 1 | -1; offset: number }[] = [
    { list: branches.slice(0, half), side: 1, offset: 0 },
    { list: branches.slice(half), side: -1, offset: half },
  ];
  const rootW = textWidth(root.label, 0);
  out.push({ id: "root", label: root.label, x: 0, y: 0, w: rootW, depth: 0, side: 1, hasChildren: true });

  for (const { list, side, offset } of sides) {
    const rows = list.map((b, i) => (collapsed.has(`b${offset + i}`) ? 1 : Math.max(1, b.children?.length ?? 0)));
    const total = rows.reduce((a, b) => a + b, 0) + (list.length - 1) * 0.5;
    let cursor = (-total * ROW) / 2;
    list.forEach((b, i) => {
      const id = `b${offset + i}`;
      const h = rows[i] * ROW;
      const by = cursor + h / 2;
      const bw = textWidth(b.label, 1);
      const bx = side * (rootW / 2 + BRANCH_X - 120 + bw / 2);
      out.push({ id, label: b.label, x: bx, y: by, w: bw, depth: 1, side, parent: "root", hasChildren: !!b.children?.length });
      if (!collapsed.has(id)) {
        (b.children ?? []).forEach((c, j) => {
          const cw = textWidth(c.label, 2);
          const cy = cursor + j * ROW + ROW / 2;
          const cx = bx + side * (bw / 2 + LEAF_GAP + cw / 2);
          out.push({ id: `${id}-${j}`, label: c.label, x: cx, y: cy, w: cw, depth: 2, side, parent: id, hasChildren: false });
        });
      }
      cursor += h + ROW * 0.5;
    });
  }
  return out;
}

/** Éclaircit une couleur hexadécimale (amount entre 0 et 1). */
function tint(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  const m = (c: number) => Math.round(c + (255 - c) * amount);
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}

function MapSvg({
  nodes,
  color,
  dark,
  onToggle,
  transform,
  svgRef,
  viewBox,
  width,
  height,
}: {
  nodes: Placed[];
  color: string;
  dark: boolean;
  onToggle?: (id: string) => void;
  transform?: string;
  svgRef?: React.Ref<SVGSVGElement>;
  viewBox: string;
  width?: number | string;
  height?: number | string;
}) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  return (
    <svg ref={svgRef} viewBox={viewBox} width={width} height={height} xmlns="http://www.w3.org/2000/svg" style={{ fontFamily: FONT }}>
      <rect x="-5000" y="-5000" width="10000" height="10000" fill={dark ? "#0f172a" : "#ffffff"} />
      <g transform={transform}>
        {/* Liens */}
        {nodes
          .filter((n) => n.parent)
          .map((n) => {
            const p = byId.get(n.parent!)!;
            const x1 = p.x + n.side * (p.w / 2);
            const x2 = n.x - n.side * (n.w / 2);
            const mx = (x1 + x2) / 2;
            return (
              <path
                key={`l-${n.id}`}
                d={`M${x1},${p.y} C${mx},${p.y} ${mx},${n.y} ${x2},${n.y}`}
                fill="none"
                stroke={n.depth === 1 ? color : tint(color, 0.45)}
                strokeWidth={n.depth === 1 ? 4 : 2.5}
                strokeLinecap="round"
              />
            );
          })}
        {/* Nœuds */}
        {nodes.map((n) => {
          const h = n.depth === 0 ? 56 : n.depth === 1 ? 38 : 32;
          const fill = n.depth === 0 ? color : n.depth === 1 ? tint(color, 0.15) : dark ? "#1e293b" : tint(color, 0.88);
          const textColor = n.depth === 2 ? (dark ? "#e2e8f0" : "#1e293b") : "#ffffff";
          return (
            <g
              key={n.id}
              transform={`translate(${n.x - n.w / 2},${n.y - h / 2})`}
              onClick={n.depth === 1 && n.hasChildren && onToggle ? () => onToggle(n.id) : undefined}
              style={{ cursor: n.depth === 1 && onToggle ? "pointer" : "default" }}
            >
              <rect
                width={n.w}
                height={h}
                rx={h / 2}
                fill={fill}
                stroke={n.depth === 2 ? tint(color, 0.5) : "none"}
                strokeWidth={1.5}
              />
              <text
                x={n.w / 2}
                y={h / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={n.depth === 0 ? 20 : n.depth === 1 ? 15 : 13}
                fontWeight={n.depth === 2 ? 600 : 800}
                fill={textColor}
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function MindMap({ data, color, title }: { data: MindNode; color: string; title: string }) {
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [view, setView] = useState({ x: 0, y: 0, k: 1 });
  const [exporting, setExporting] = useState(false);
  const drag = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);
  const exportRef = useRef<SVGSVGElement>(null);

  const nodes = useMemo(() => layout(data, collapsed), [data, collapsed]);
  const fullNodes = useMemo(() => layout(data, new Set()), [data]);

  const bounds = (list: Placed[]) => {
    const xs = list.flatMap((n) => [n.x - n.w / 2, n.x + n.w / 2]);
    const ys = list.flatMap((n) => [n.y - 30, n.y + 30]);
    const pad = 30;
    return { minX: Math.min(...xs) - pad, minY: Math.min(...ys) - pad, w: Math.max(...xs) - Math.min(...xs) + pad * 2, h: Math.max(...ys) - Math.min(...ys) + pad * 2 };
  };
  const b = bounds(fullNodes);
  const viewBox = `${b.minX} ${b.minY} ${b.w} ${b.h}`;

  const dark = typeof document !== "undefined" && document.documentElement.classList.contains("dark");

  const zoom = (factor: number) => setView((v) => ({ ...v, k: Math.min(3, Math.max(0.4, v.k * factor)) }));

  const toggle = (id: string) =>
    setCollapsed((c) => {
      const n = new Set(c);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  /** Export PDF : SVG → image PNG haute définition → PDF A4 paysage. */
  const exportPdf = async () => {
    if (!exportRef.current) return;
    setExporting(true);
    try {
      const { jsPDF } = await import("jspdf");
      const svgText = new XMLSerializer().serializeToString(exportRef.current);
      const scale = 3;
      const img = new Image();
      const url = URL.createObjectURL(new Blob([svgText], { type: "image/svg+xml;charset=utf-8" }));
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = url;
      });
      const canvas = document.createElement("canvas");
      canvas.width = b.w * scale;
      canvas.height = b.h * scale;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);

      const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
      const pw = pdf.internal.pageSize.getWidth();
      const ph = pdf.internal.pageSize.getHeight();
      pdf.setFontSize(16);
      pdf.setTextColor(30, 58, 138);
      pdf.text(`Carte mentale - ${title}`, 12, 14);
      pdf.setFontSize(9);
      pdf.setTextColor(120);
      pdf.text("Révision Brevet Blanc", pw - 12, 14, { align: "right" });
      const maxW = pw - 20;
      const maxH = ph - 28;
      const ratio = Math.min(maxW / b.w, maxH / b.h);
      const w = b.w * ratio;
      const h = b.h * ratio;
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", (pw - w) / 2, 20 + (maxH - h) / 2, w, h);
      pdf.save(`carte-mentale-${title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]+/g, "-")}.pdf`);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="card overflow-hidden !p-0">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 p-3 dark:border-slate-800">
        <button className="btn-ghost !px-3" onClick={() => zoom(1.2)} aria-label="Zoomer">
          <Plus size={16} />
        </button>
        <button className="btn-ghost !px-3" onClick={() => zoom(1 / 1.2)} aria-label="Dézoomer">
          <Minus size={16} />
        </button>
        <button className="btn-ghost !px-3" onClick={() => setView({ x: 0, y: 0, k: 1 })} aria-label="Recentrer">
          <Maximize2 size={16} />
        </button>
        <span className="text-sm text-slate-500">{Math.round(view.k * 100)} %</span>
        <span className="hidden text-xs text-slate-500 md:inline">· Glisse pour déplacer · Clique une branche pour la replier</span>
        <button className="btn-accent ml-auto" onClick={exportPdf} disabled={exporting}>
          {exporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />} PDF
        </button>
      </div>

      <div
        className="relative h-[60vh] min-h-[380px] touch-none select-none overflow-hidden"
        onWheel={(e) => zoom(e.deltaY < 0 ? 1.1 : 1 / 1.1)}
        onPointerDown={(e) => {
          (e.target as Element).setPointerCapture?.(e.pointerId);
          drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const d = drag.current;
          setView((v) => ({ ...v, x: d.vx + (e.clientX - d.x), y: d.vy + (e.clientY - d.y) }));
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerLeave={() => (drag.current = null)}
      >
        <div
          className="absolute inset-0 origin-center transition-transform duration-75"
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})` }}
        >
          <MapSvg nodes={nodes} color={color} dark={dark} onToggle={toggle} viewBox={viewBox} width="100%" height="100%" />
        </div>
      </div>

      {/* Version complète, invisible, utilisée pour l'export PDF */}
      <div aria-hidden className="pointer-events-none fixed -left-[99999px] top-0">
        <MapSvg nodes={fullNodes} color={color} dark={false} svgRef={exportRef} viewBox={viewBox} width={b.w} height={b.h} />
      </div>
    </div>
  );
}
