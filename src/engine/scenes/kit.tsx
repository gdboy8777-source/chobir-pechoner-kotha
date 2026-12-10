import React from "react";
import { INK } from "../furniture";
import { frand } from "../math";

/** thin diagonal hatching clipped to a rect – the "pencil grain" of the fixed style */
export const Hatch: React.FC<{ id: string; x: number; y: number; w: number; h: number; gap?: number; color?: string; op?: number; slant?: number }> = ({ id, x, y, w, h, gap = 16, color = INK, op = 0.08, slant = 24 }) => (
  <g>
    <clipPath id={id}>
      <rect x={x} y={y} width={w} height={h} />
    </clipPath>
    <g clipPath={`url(#${id})`} stroke={color} strokeOpacity={op} strokeWidth={2.2}>
      {Array.from({ length: Math.ceil((w + h) / gap) }).map((_, i) => (
        <line key={i} x1={x + i * gap - slant} y1={y + h} x2={x + i * gap + h * 0.6 - slant} y2={y} />
      ))}
    </g>
  </g>
);

/** uneven hand-painted patches (stains / lime wash) */
export const Patches: React.FC<{ x: number; y: number; w: number; h: number; n?: number; color: string; seed: string; op?: number; r?: number }> = ({ x, y, w, h, n = 10, color, seed, op = 0.22, r = 46 }) => (
  <g fill={color} opacity={op}>
    {Array.from({ length: n }).map((_, i) => (
      <ellipse key={i} cx={x + frand(seed, i) * w} cy={y + frand(seed + "y", i) * h} rx={r * (0.6 + frand(seed + "r", i))} ry={r * 0.45 * (0.6 + frand(seed + "q", i))} />
    ))}
  </g>
);

export const BrickCourse: React.FC<{ x: number; y: number; w: number; h: number; color?: string }> = ({ x, y, w, h, color = INK }) => (
  <g stroke={color} strokeOpacity={0.13} strokeWidth={2.4} fill="none">
    {Array.from({ length: Math.floor(h / 34) }).map((_, r) => (
      <g key={r}>
        <path d={`M ${x},${y + r * 34} H ${x + w}`} />
        {Array.from({ length: Math.floor(w / 78) }).map((__, c) => (
          <path key={c} d={`M ${x + c * 78 + (r % 2) * 39},${y + r * 34} v 34`} />
        ))}
      </g>
    ))}
  </g>
);

export const WinGrill: React.FC<{ x: number; y: number; w: number; h: number; glass?: string; open?: number; id: string }> = ({ x, y, w, h, glass = "#cfe6ea", id }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={glass} stroke={INK} strokeWidth={6} />
    <path d={`M ${x + 8},${y + h - 14} L ${x + w * 0.55},${y + 8} L ${x + w * 0.7},${y + 8} L ${x + 20},${y + h - 8} Z`} fill="#fff" opacity={0.28} />
    <g stroke="#4a3f52" strokeWidth={5}>
      {Array.from({ length: Math.floor(w / 26) }).map((_, i) => (
        <line key={i} x1={x + 16 + i * 26} x2={x + 16 + i * 26} y1={y + 4} y2={y + h - 4} />
      ))}
    </g>
    <rect x={x - 10} y={y + h} width={w + 20} height={14} fill="#d9c9a8" stroke={INK} strokeWidth={4} />
    <Hatch id={id} x={x} y={y} w={w} h={h} gap={22} op={0.06} />
  </g>
);

export const Door: React.FC<{ x: number; y: number; w: number; h: number; color?: string; panel?: string }> = ({ x, y, w, h, color = "#6b3f2e", panel = "#5a3426" }) => (
  <g>
    <rect x={x - 12} y={y - 12} width={w + 24} height={h + 12} fill="#d8c3a0" stroke={INK} strokeWidth={5} />
    <rect x={x} y={y} width={w} height={h} fill={color} stroke={INK} strokeWidth={6} />
    <rect x={x + 14} y={y + 16} width={w / 2 - 20} height={h / 2 - 28} fill={panel} stroke={INK} strokeWidth={3} />
    <rect x={x + w / 2 + 6} y={y + 16} width={w / 2 - 20} height={h / 2 - 28} fill={panel} stroke={INK} strokeWidth={3} />
    <rect x={x + 14} y={y + h / 2 + 8} width={w - 28} height={h / 2 - 24} fill={panel} stroke={INK} strokeWidth={3} />
    <circle cx={x + w - 18} cy={y + h * 0.52} r={7} fill="#e6c36c" stroke={INK} strokeWidth={2.5} />
    <path d={`M ${x + 6},${y + 6} h ${w - 12}`} stroke="#fff" strokeOpacity={0.12} strokeWidth={4} />
  </g>
);

export const Garland: React.FC<{ x1: number; x2: number; y: number; sag?: number; f: number; n?: number; ph?: number }> = ({ x1, x2, y, sag = 40, f, n = 22, ph = 0 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const t = i / (n - 1);
      const x = x1 + (x2 - x1) * t;
      const yy = y + Math.sin(t * Math.PI) * sag + Math.sin(f / 24 + i * 0.6 + ph) * 1.6;
      return <circle key={i} cx={x} cy={yy} r={10} fill={i % 3 === 1 ? "#f2a516" : "#f6c12b"} stroke={INK} strokeWidth={2.6} />;
    })}
  </g>
);

/** soft silhouette of a bystander (wedding guests / market) */
export const Bystander: React.FC<{ x: number; y: number; s?: number; color: string; skin?: string; f: number; ph?: number; saree?: boolean }> = ({ x, y, s = 1, color, skin = "#b07a4d", f, ph = 0, saree }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={0.92}>
    <ellipse cx={0} cy={2} rx={44} ry={9} fill="#2b1d33" opacity={0.2} />
    <g transform={`translate(0,${Math.sin(f / 22 + ph) * 1.6})`}>
      <path d={saree ? "M -34,0 L -26,-150 Q 0,-170 26,-150 L 34,0 Z" : "M -30,0 L -24,-150 Q 0,-168 24,-150 L 30,0 Z"} fill={color} stroke={INK} strokeWidth={4} />
      <rect x={-8} y={-178} width={16} height={26} fill={skin} />
      <circle cx={0} cy={-196} r={26} fill={skin} stroke={INK} strokeWidth={4} />
      <path d={saree ? "M -28,-196 Q -26,-228 0,-228 Q 26,-228 28,-194 Q 20,-208 0,-208 Q -20,-208 -28,-196 Z" : "M -26,-200 Q -22,-226 0,-226 Q 22,-226 26,-200 Q 14,-212 0,-212 Q -14,-212 -26,-200 Z"} fill={saree ? color : "#1d1520"} stroke={INK} strokeWidth={3} />
      <circle cx={-9} cy={-194} r={3} fill={INK} />
      <circle cx={9} cy={-194} r={3} fill={INK} />
      <path d="M -7,-181 Q 0,-176 7,-181" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </g>
  </g>
);

export const Clothes: React.FC<{ x: number; y: number; f: number; kind: "saree" | "lungi" | "frock" | "shirt"; ph?: number; color: string; stripe?: string }> = ({ x, y, f, kind, ph = 0, color, stripe = "#fffaf0" }) => {
  const sw = Math.sin(f / 30 + ph) * 3;
  const h = kind === "saree" ? 150 : kind === "lungi" ? 120 : kind === "frock" ? 84 : 74;
  const w = kind === "saree" ? 56 : kind === "lungi" ? 40 : kind === "frock" ? 36 : 40;
  return (
    <g transform={`translate(${x},${y}) rotate(${sw})`}>
      <path d={kind === "frock" ? `M -${w},0 L ${w},0 L ${w + 14},${h} L -${w + 14},${h} Z` : kind === "shirt" ? `M -${w},0 L ${w},0 L ${w + 8},18 L ${w - 8},28 L ${w - 8},${h} L -${w - 8},${h} L -${w - 8},28 L -${w + 8},18 Z` : `M -${w},0 L ${w},0 L ${w + 4},${h} Q 0,${h + 8 + sw} -${w + 4},${h} Z`} fill={color} stroke={INK} strokeWidth={4} />
      {kind !== "shirt" && <path d={`M -${w},${h * 0.16} H ${w} M -${w},${h * 0.8} H ${w}`} stroke={stripe} strokeWidth={5} opacity={0.8} />}
      <circle cx={-w + 6} cy={-2} r={4} fill="#c9a06a" stroke={INK} strokeWidth={2} />
      <circle cx={w - 6} cy={-2} r={4} fill="#c9a06a" stroke={INK} strokeWidth={2} />
    </g>
  );
};

export const WallFan: React.FC<{ x: number; y: number; f: number; s?: number }> = ({ x, y, f, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-8} y={0} width={16} height={46} fill="#8a8590" stroke={INK} strokeWidth={4} />
    <g transform="translate(0,0)">
      {[0, 120, 240].map((a) => (
        <ellipse key={a} cx={0} cy={-44} rx={11} ry={46} fill="#cfd4d8" stroke={INK} strokeWidth={3.5} transform={`rotate(${a + f * 34})`} opacity={0.85} />
      ))}
      <circle r={13} fill="#6b6a74" stroke={INK} strokeWidth={4} />
    </g>
    <circle r={58} fill="none" stroke={INK} strokeWidth={2.5} strokeDasharray="3 8" opacity={0.5} />
  </g>
);

export const Lamp: React.FC<{ x: number; y: number; f: number; lit?: boolean }> = ({ x, y, f, lit = true }) => (
  <g transform={`translate(${x},${y})`}>
    <line x1={0} y1={-70} x2={0} y2={0} stroke={INK} strokeWidth={4} />
    <path d="M -16,0 Q 0,-12 16,0 L 22,26 Q 0,40 -22,26 Z" fill="#fff3c8" stroke={INK} strokeWidth={4} />
    {lit && <circle cx={0} cy={30} r={120 + Math.sin(f / 9) * 3} fill="#ffd36a" opacity={0.1} />}
    {lit && <circle cx={0} cy={30} r={60} fill="#ffe8a0" opacity={0.18} />}
  </g>
);

export const FloorPlanks: React.FC<{ y0: number; y1: number; color: string; line?: string; id: string; vp?: number }> = ({ y0, y1, color, line = INK, id, vp = 960 }) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={color} />
        <stop offset="1" stopColor={color} stopOpacity={0.82} />
      </linearGradient>
    </defs>
    <rect x={-400} y={y0} width={2720} height={y1 - y0} fill={`url(#${id})`} />
    <path d={`M -400,${y0} H 2320`} stroke={INK} strokeWidth={5} />
    <g stroke={line} strokeOpacity={0.14} strokeWidth={2.4}>
      {Array.from({ length: 28 }).map((_, i) => {
        const bx = -900 + i * 150;
        return <path key={i} d={`M ${vp + (bx - vp) * 0.62},${y0} L ${bx},${y1}`} />;
      })}
      {[0.28, 0.6].map((t) => (
        <path key={t} d={`M -400,${y0 + (y1 - y0) * t} H 2320`} />
      ))}
    </g>
  </g>
);
