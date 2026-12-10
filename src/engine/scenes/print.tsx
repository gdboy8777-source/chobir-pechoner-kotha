import type { SceneDef } from "../types";
import { INK } from "../furniture";
import { Hatch, Patches, FloorPlanks } from "./kit";

// Tiny local photo-print counter: glass-top counter, compact printer, sample frames, paper envelopes.
const Back: SceneDef["Back"] = ({ ctx }) => {
  const f = ctx.f;
  return (
    <g>
      <defs>
        <linearGradient id="pr-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9dbe0" />
          <stop offset="1" stopColor="#adc7cf" />
        </linearGradient>
      </defs>
      <rect x={-400} y={-300} width={2720} height={1100} fill="url(#pr-wall)" />
      <Patches x={-300} y={-100} w={2400} h={800} n={22} color="#9fbdc6" seed="pr-p" op={0.3} r={90} />
      <Hatch id="pr-h" x={-400} y={0} w={2720} h={800} gap={26} op={0.04} />
      <rect x={-400} y={-300} width={2720} height={330} fill="#6d6458" />
      <rect x={-400} y={26} width={2720} height={20} fill="#4a4036" stroke={INK} strokeWidth={4} />
      {/* signboard */}
      <g transform="translate(960,120)">
        <rect x={-300} y={-48} width={600} height={96} rx={10} fill="#d9503f" stroke={INK} strokeWidth={6} />
        <text x={0} y={14} textAnchor="middle" fontSize={54} fontWeight={700} fill="#fffaf0">ফটো প্রিন্ট · ল্যামিনেশন</text>
      </g>
      {/* sample frames wall */}
      {[
        [150, 260, 160, 120, "#4a2e22"],
        [350, 300, 120, 150, "#d9b25a"],
        [150, 430, 120, 150, "#2f7f7a"],
        [310, 480, 190, 130, "#4a2e22"],
        [1450, 270, 150, 190, "#d9b25a"],
        [1640, 250, 170, 120, "#4a2e22"],
        [1660, 410, 130, 170, "#a14f63"],
        [1480, 500, 140, 100, "#2f7f7a"],
      ].map(([x, y, w, h, c], i) => (
        <g key={i}>
          <rect x={x as number} y={y as number} width={w as number} height={h as number} fill={c as string} stroke={INK} strokeWidth={4.5} />
          <rect x={(x as number) + 12} y={(y as number) + 12} width={(w as number) - 24} height={(h as number) - 24} fill={["#e9d6b8", "#cfe0d2", "#f2d9c4"][i % 3]} stroke={INK} strokeWidth={2.5} />
          <circle cx={(x as number) + (w as number) / 2} cy={(y as number) + (h as number) * 0.42} r={14} fill="#a8744c" stroke={INK} strokeWidth={2.5} />
          <path d={`M ${(x as number) + (w as number) / 2 - 26},${(y as number) + (h as number) - 14} Q ${(x as number) + (w as number) / 2},${(y as number) + (h as number) * 0.55} ${(x as number) + (w as number) / 2 + 26},${(y as number) + (h as number) - 14} Z`} fill="#6b8f7a" stroke={INK} strokeWidth={2.5} />
        </g>
      ))}
      {/* tube light */}
      <g transform="translate(960,260)">
        <rect x={-120} y={-8} width={240} height={14} rx={7} fill="#f6f3ea" stroke={INK} strokeWidth={4} />
        <ellipse cx={0} cy={60} rx={240} ry={120} fill="#fff6d0" opacity={0.1 + Math.sin(f / 5) * 0.01} />
      </g>
      <FloorPlanks y0={800} y1={1100} color="#aab0a2" id="pr-fl" line="#556" />
    </g>
  );
};

const layers: SceneDef["layers"] = () => [
  {
    key: "counter",
    y: 872,
    node: (
      <g transform="translate(1100,872)">
        <rect x={-380} y={-150} width={760} height={150} fill="#7a4d2e" stroke={INK} strokeWidth={5} />
        <rect x={-366} y={-138} width={732} height={118} fill="#cfe6ea" fillOpacity={0.55} stroke={INK} strokeWidth={3.5} />
        {/* envelopes and photo paper inside the glass case */}
        {[-300, -210, -120].map((x, i) => (
          <rect key={x} x={x} y={-70 - i * 3} width={70} height={46} fill="#d9b982" stroke={INK} strokeWidth={3} />
        ))}
        <rect x={0} y={-60} width={180} height={34} fill="#f4efe4" stroke={INK} strokeWidth={3} />
        <rect x={-396} y={-166} width={792} height={24} rx={5} fill="#b88459" stroke={INK} strokeWidth={5} />
        {/* compact printer */}
        <g transform="translate(180,-166)">
          <rect x={-78} y={-62} width={156} height={62} rx={8} fill="#e8e2d0" stroke={INK} strokeWidth={5} />
          <rect x={-60} y={-40} width={120} height={12} fill="#3a3a3f" />
          <rect x={-40} y={-76} width={80} height={16} fill="#f6f3ea" stroke={INK} strokeWidth={3.5} />
          <circle cx={58} cy={-50} r={4} fill="#4f8a4a" />
        </g>
        {/* cash tin */}
        <g transform="translate(-200,-166)">
          <rect x={-34} y={-34} width={68} height={34} rx={4} fill="#4a5a6a" stroke={INK} strokeWidth={4} />
        </g>
      </g>
    ),
  },
];

export const print: SceneDef = {
  id: "print",
  name: "ফটো-প্রিন্টের দোকান",
  en: "Photo print counter",
  blurb: "কাচের কাউন্টার, ছোট প্রিন্টার, দেয়ালে নমুনা ফ্রেম, কাগজের খাম",
  time: "সন্ধ্যা",
  floor: { y0: 800, y1: 1030, s0: 0.95, s1: 1.06 },
  bounds: { x0: 0, x1: 1920 },
  spots: [
    { id: "behind", kind: "stand", x: 1260, y: 840, face: -1, why: "কাউন্টারের পেছনে", roles: ["*"], counter: true },
    { id: "front", kind: "stand", x: 1000, y: 955, face: 1, why: "কাউন্টারের সামনে", roles: ["*"] },
  ],
  blocked: [{ x: 720, y: 706, w: 780, h: 166 }],
  points: { sky: { x: 960, y: 100 }, door: { x: 100, y: 700 } },
  entrances: { left: { x: -140, y: 960 }, right: { x: 2040, y: 960 } },
  Back,
  layers,
  grade: { warm: "rgba(255,236,190,0.08)", dark: 0.14 },
};
