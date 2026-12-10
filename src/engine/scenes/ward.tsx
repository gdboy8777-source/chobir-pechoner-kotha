import type { SceneDef } from "../types";
import { INK } from "../furniture";
import { Hatch, Patches, WallFan, WinGrill, FloorPlanks } from "./kit";

// Old upazila hospital maternity ward – pale green walls, iron cot, thin mattress, wall fan, hand-written ward board.
const Back: SceneDef["Back"] = ({ ctx }) => {
  const f = ctx.f;
  return (
    <g>
      <defs>
        <linearGradient id="wr-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe4cf" />
          <stop offset="1" stopColor="#b6d3b9" />
        </linearGradient>
        <linearGradient id="wr-light" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff6cf" stopOpacity={0.5} />
          <stop offset="1" stopColor="#fff6cf" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-300} width={2720} height={1100} fill="url(#wr-wall)" />
      <Patches x={-300} y={-200} w={2400} h={900} n={26} color="#a8c8ac" seed="wr-p" op={0.3} r={90} />
      {/* oil-paint dado */}
      <rect x={-400} y={520} width={2720} height={280} fill="#8cb29a" stroke={INK} strokeWidth={5} />
      <path d="M -400,524 H 2320" stroke="#e9f2e4" strokeWidth={6} />
      <Hatch id="wr-d" x={-400} y={524} w={2720} h={276} gap={20} op={0.06} />
      {/* ceiling edge */}
      <rect x={-400} y={-300} width={2720} height={300} fill="#e4ecd9" />
      <path d="M -400,0 H 2320" stroke={INK} strokeWidth={5} />
      {/* window with iron grill – daylight from the left */}
      <g>
        <WinGrill id="wr-win" x={120} y={150} w={260} h={300} glass="#dff1f6" />
        <rect x={90} y={134} width={320} height={22} fill="#b8b2a6" stroke={INK} strokeWidth={4} />
        <path d="M 130,170 L 370,170 L 440,470 L 40,470 Z" fill="none" />
      </g>
      <WallFan x={1050} y={190} f={f} s={1.1} />
      {/* ward board */}
      <g transform="translate(1440,170)">
        <rect width={330} height={190} fill="#2f4a4a" stroke={INK} strokeWidth={6} />
        <rect x={10} y={10} width={310} height={170} fill="none" stroke="#e8e2c8" strokeOpacity={0.6} strokeWidth={2} />
        <text x={165} y={52} textAnchor="middle" fontSize={34} fontWeight={700} fill="#fffaf0">প্রসূতি ওয়ার্ড</text>
        <text x={26} y={96} fontSize={24} fill="#e8e2c8">শয্যা নং — ৭</text>
        <path d="M 26,118 H 300 M 26,146 H 260" stroke="#e8e2c8" strokeOpacity={0.5} strokeWidth={3} />
      </g>
      {/* first-aid cross + clock */}
      <g transform="translate(700,200)">
        <circle r={54} fill="#f4efe4" stroke={INK} strokeWidth={5} />
        <path d="M 0,-38 V 0 L 26,16 M 0,0 L -18,-14" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" transform={`rotate(${(f / 30) * 6})`} />
        <circle r={4} fill={INK} />
      </g>
      <g transform="translate(1250,360)">
        <rect width={58} height={58} rx={6} fill="#fffaf0" stroke={INK} strokeWidth={4} />
        <path d="M 29,12 V 46 M 12,29 H 46" stroke="#d9503f" strokeWidth={12} />
      </g>
      {/* floor */}
      <FloorPlanks y0={800} y1={1100} color="#b9bfb0" id="wr-fl" line="#6a7a6a" />
      <rect x={-400} y={800} width={2720} height={14} fill="#2b1d33" opacity={0.12} />
      {/* window light on the floor */}
      <path d="M 120,800 L 420,800 L 760,1060 L 280,1060 Z" fill="url(#wr-light)" />
    </g>
  );
};

const layers: SceneDef["layers"] = () => [
  {
    key: "cot",
    y: 925,
    node: (
      <g transform="translate(560,930)">
        {/* iron frame */}
        <rect x={-232} y={-250} width={14} height={250} fill="#3c4a56" stroke={INK} strokeWidth={4} />
        <rect x={218} y={-160} width={14} height={160} fill="#3c4a56" stroke={INK} strokeWidth={4} />
        <path d="M -232,-250 H -218 M -232,-236 H 80" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={-208 + i * 24} y1={-236} x2={-208 + i * 24} y2={-92} stroke="#5a6a76" strokeWidth={5} />
        ))}
        <rect x={-232} y={-100} width={464} height={14} fill="#3c4a56" stroke={INK} strokeWidth={4} />
        {/* thin mattress + sheet */}
        <rect x={-226} y={-92} width={452} height={22} rx={6} fill="#e4dcc6" stroke={INK} strokeWidth={4.5} />
        <path d="M -226,-86 H 226" stroke="#c8bfa4" strokeWidth={3} />
        <rect x={-196} y={-126} width={96} height={36} rx={16} fill="#f6efe0" stroke={INK} strokeWidth={4.5} />
        <path d="M -60,-92 H 220 V -112 Q 140,-130 -60,-106 Z" fill="#9fb8d6" stroke={INK} strokeWidth={4} opacity={0.95} />
        <path d="M -40,-108 V -92 M 20,-112 V -92 M 80,-116 V -92 M 140,-118 V -92" stroke="#fff" strokeWidth={3} opacity={0.6} />
        {/* legs */}
        <path d="M -226,-14 V 0 M 226,-14 V 0 M -226,-86 V -14 M 226,-86 V -14" stroke="#3c4a56" strokeWidth={9} />
      </g>
    ),
  },
  {
    key: "table",
    y: 920,
    node: (
      <g transform="translate(980,925)">
        <rect x={-42} y={-124} width={84} height={96} fill="#9aa3ab" stroke={INK} strokeWidth={4.5} />
        <rect x={-34} y={-116} width={68} height={38} fill="#7f8991" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={-96} r={4} fill="#e6c36c" />
        <rect x={-50} y={-136} width={100} height={14} rx={4} fill="#b9c2c8" stroke={INK} strokeWidth={4} />
        <path d="M -38,-28 V 0 M 38,-28 V 0" stroke={INK} strokeWidth={6} />
        {/* steel jug & glass */}
        <path d="M -30,-136 L -22,-168 H 4 L 12,-136 Z" fill="#d7dde1" stroke={INK} strokeWidth={3.5} />
        <path d="M 22,-136 L 24,-158 H 38 L 40,-136 Z" fill="#eaf3f6" stroke={INK} strokeWidth={3} />
      </g>
    ),
  },
];

const Front: SceneDef["Front"] = () => (
  <g>
    {/* curtain on a rail at the far right, partially drawn */}
    <rect x={1640} y={20} width={400} height={9} fill="#777" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 6 }).map((_, i) => (
      <path key={i} d={`M ${1660 + i * 52},29 q 20,260 ${i % 2 ? 10 : -10},560 H ${1700 + i * 52} q 14,-300 -4,-560 Z`} fill={i % 2 ? "#8fb6c4" : "#a2c6d1"} stroke={INK} strokeWidth={3.5} />
    ))}
  </g>
);

export const ward: SceneDef = {
  id: "ward",
  name: "হাসপাতালের প্রসূতি ওয়ার্ড",
  en: "Maternity ward",
  blurb: "ফ্যাকাশে সবুজ দেয়াল, লোহার খাট, পাতলা তোশক, দেয়ালের ফ্যান, হাতে-লেখা ওয়ার্ড-বোর্ড",
  time: "সকাল",
  floor: { y0: 800, y1: 1030, s0: 0.95, s1: 1.06 },
  bounds: { x0: 0, x1: 1920 },
  spots: [
    { id: "cot", kind: "sit", x: 640, y: 936, seatH: 84, face: 1, why: "খাটের কিনারে বসে", roles: ["*"] },
    { id: "bedside", kind: "stand", x: 905, y: 900, face: -1, why: "খাটের পাশে দাঁড়িয়ে", roles: ["*"] },
    { id: "foot", kind: "stand", x: 1060, y: 960, face: -1, why: "খাটের পাশে", roles: ["*"] },
  ],
  blocked: [{ x: 1000, y: 800, w: 200, h: 120 }],
  points: { door: { x: 1500, y: 700 }, sky: { x: 960, y: 100 } },
  entrances: { right: { x: 2040, y: 950 }, left: { x: -140, y: 950 } },
  Back,
  layers,
  Front,
  grade: { warm: "rgba(255,246,200,0.08)", dark: 0.08 },
};
