import type { SceneDef } from "../types";
import { INK } from "../furniture";
import { Hatch, Patches, FloorPlanks, Lamp, WinGrill } from "./kit";

// Their one living/sleeping room (+ a glimpse of the smoky kitchen through the left doorway).
const Back: SceneDef["Back"] = ({ ctx }) => {
  const f = ctx.f;
  return (
    <g>
      <defs>
        <linearGradient id="rm-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ecd9b4" />
          <stop offset="1" stopColor="#dcc79c" />
        </linearGradient>
        <linearGradient id="rm-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff2c0" stopOpacity={0.55} />
          <stop offset="1" stopColor="#fff2c0" stopOpacity={0} />
        </linearGradient>
        <radialGradient id="rm-glow" cx="0.5" cy="0.3" r="0.7">
          <stop offset="0" stopColor="#ffe29a" stopOpacity={0.45} />
          <stop offset="1" stopColor="#ffe29a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-300} width={2720} height={1100} fill="url(#rm-wall)" />
      <Patches x={-300} y={-100} w={2400} h={800} n={26} color="#c4aa7a" seed="rm-p" op={0.25} r={90} />
      <Hatch id="rm-h" x={-400} y={0} w={2720} h={800} gap={24} op={0.045} />
      {/* damp stain + tin ceiling */}
      <path d="M 1400,0 q 30,90 -10,150 q 80,-20 120,-150 Z" fill="#b29668" opacity={0.25} />
      <rect x={-400} y={-300} width={2720} height={330} fill="#5a4a40" />
      <rect x={-400} y={26} width={2720} height={22} fill="#3d2e27" stroke={INK} strokeWidth={4} />
      {/* wainscot */}
      <rect x={-400} y={650} width={2720} height={150} fill="#c9ad7c" stroke={INK} strokeWidth={4} />
      <path d="M -400,656 H 2320" stroke="#f3e3bd" strokeWidth={5} opacity={0.7} />
      {/* kitchen doorway (left) – smoky, warm glow of the clay stove */}
      <g>
        <rect x={70} y={250} width={250} height={552} fill="#2a1d1b" stroke={INK} strokeWidth={8} />
        <rect x={70} y={250} width={250} height={552} fill="url(#rm-glow)" opacity={0.7} />
        <g transform="translate(200,740)">
          <path d="M -60,0 L 60,0 L 50,-52 L -50,-52 Z" fill="#8a5a3e" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={-52} rx={50} ry={9} fill="#201714" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={-14} rx={26 + Math.sin(f / 4) * 3} ry={10} fill="#ff8a3b" opacity={0.85} />
          <path d="M -36,-60 Q -36,-108 0,-108 Q 36,-108 36,-60 Z" fill="#9aa0a8" stroke={INK} strokeWidth={4} />
        </g>
        {/* hanging ladle + tray + spice tin on kitchen wall */}
        <path d="M 120,300 V 400" stroke={INK} strokeWidth={4} />
        <ellipse cx={120} cy={412} rx={18} ry={14} fill="#b0b6bd" stroke={INK} strokeWidth={3.5} />
        <ellipse cx={270} cy={360} rx={34} ry={34} fill="#c9a06a" stroke={INK} strokeWidth={4} />
        <rect x={150} y={470} width={44} height={44} fill="#b94a3a" stroke={INK} strokeWidth={3.5} />
        <g opacity={0.35} fill="#d8d4d0">
          {[0, 1, 2].map((i) => {
            const t = ((f + i * 22) % 66) / 66;
            return <circle key={i} cx={190 + Math.sin(t * 6 + i) * 20} cy={620 - t * 300} r={14 + t * 26} opacity={(1 - t) * 0.6} />;
          })}
        </g>
        <path d="M 58,250 H 332 M 58,250 V 800 M 332,250 V 800" stroke="#6b4a36" strokeWidth={14} />
      </g>
      {/* window (daylight from the left) */}
      <WinGrill id="rm-win" x={620} y={230} w={210} h={250} glass="#e6f2f0" />
      <path d="M 620,480 L 830,480 L 1110,880 L 420,880 Z" fill="url(#rm-beam)" />
      {/* the (still bare) nail for the photo – centre wall */}
      <g>
        <rect x={880} y={260} width={290} height={330} fill="none" />
        <circle cx={1000} cy={384} r={5} fill="#6b6a74" stroke={INK} strokeWidth={2} />
      </g>
      {/* wall calendar + old almanac */}
      <g transform="translate(1260,210)">
        <rect width={110} height={150} fill="#fffaf0" stroke={INK} strokeWidth={4.5} />
        <rect width={110} height={44} fill="#2f7f7a" stroke={INK} strokeWidth={4.5} />
        <path d="M 12,72 H 98 M 12,94 H 98 M 12,116 H 98" stroke={INK} strokeOpacity={0.35} strokeWidth={3} />
      </g>
      {/* clothes pegs rail with a gamchha */}
      <g transform="translate(1470,250)">
        <rect x={0} y={0} width={190} height={10} fill="#7a4d2e" stroke={INK} strokeWidth={3.5} />
        <path d="M 40,10 L 30,150 H 90 L 80,10 Z" fill="#d9503f" stroke={INK} strokeWidth={3.5} />
        <path d="M 120,10 L 112,120 H 168 L 160,10 Z" fill="#8a8f55" stroke={INK} strokeWidth={3.5} />
      </g>
      <FloorPlanks y0={800} y1={1100} color="#b89a72" id="rm-fl" line="#4a3a2a" />
      {/* woven mat */}
      <path d="M 640,880 L 1300,880 L 1380,1040 L 560,1040 Z" fill="#c9a24e" opacity={0.7} stroke={INK} strokeOpacity={0.5} strokeWidth={3} />
      <g stroke="#8a6a2e" strokeOpacity={0.4} strokeWidth={2.2}>
        {Array.from({ length: 22 }).map((_, i) => (
          <line key={i} x1={650 + i * 31} y1={880} x2={575 + i * 37} y2={1040} />
        ))}
      </g>
      <Lamp x={1000} y={60} f={f} />
      <rect x={-400} y={-300} width={2720} height={1400} fill="url(#rm-glow)" opacity={0.45} />
    </g>
  );
};

const layers: SceneDef["layers"] = () => [
  {
    key: "trunk",
    y: 925,
    node: (
      <g transform="translate(1440,925)">
        <rect x={-110} y={-110} width={220} height={110} rx={6} fill="#5d6a74" stroke={INK} strokeWidth={5} />
        <rect x={-114} y={-134} width={228} height={30} rx={10} fill="#707e89" stroke={INK} strokeWidth={5} />
        <path d="M -110,-60 H 110 M -40,-110 V 0 M 40,-110 V 0" stroke={INK} strokeOpacity={0.4} strokeWidth={3} />
        <rect x={-14} y={-76} width={28} height={22} fill="#d9b25a" stroke={INK} strokeWidth={3} />
        <g transform="translate(-60,-134)">
          <rect x={-20} y={-24} width={96} height={24} fill="#a14f63" stroke={INK} strokeWidth={3.5} />
          <rect x={-8} y={-44} width={76} height={20} fill="#e3a83b" stroke={INK} strokeWidth={3.5} />
        </g>
      </g>
    ),
  },
  {
    key: "choki",
    y: 905,
    node: (
      <g transform="translate(1740,905)">
        <rect x={-130} y={-70} width={280} height={26} rx={5} fill="#8a5a38" stroke={INK} strokeWidth={5} />
        <rect x={-120} y={-44} width={16} height={44} fill="#6e4528" stroke={INK} strokeWidth={4} />
        <rect x={126} y={-44} width={16} height={44} fill="#6e4528" stroke={INK} strokeWidth={4} />
        <rect x={-122} y={-96} width={262} height={28} rx={10} fill="#e9dcc0" stroke={INK} strokeWidth={4.5} />
        <path d="M -122,-84 H 140" stroke="#c9b88e" strokeWidth={3} />
        <rect x={-110} y={-128} width={110} height={34} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={4.5} />
      </g>
    ),
  },
  {
    key: "stool",
    y: 905,
    node: (
      <g transform="translate(1260,905)">
        <rect x={-32} y={-54} width={64} height={12} rx={4} fill="#a4713f" stroke={INK} strokeWidth={4} />
        <path d="M -24,-42 V 0 M 24,-42 V 0" stroke={INK} strokeWidth={6} />
      </g>
    ),
  },
];

export const room: SceneDef = {
  id: "room",
  name: "ঘরের ভেতর",
  en: "Home interior",
  blurb: "চুনকাম করা দেয়াল, টিনের ট্রাঙ্ক, চৌকি, পাটি, বাঁ পাশে ধোঁয়াটে রান্নাঘর",
  time: "সন্ধ্যা",
  floor: { y0: 800, y1: 1030, s0: 0.95, s1: 1.06 },
  bounds: { x0: 0, x1: 1920 },
  spots: [
    { id: "kitchen-door", kind: "stand", x: 330, y: 828, face: 1, why: "রান্নাঘরের চৌকাঠে", roles: ["*"] },
    { id: "left", kind: "stand", x: 700, y: 915, face: 1, why: "ঘরের বাঁ দিকে", roles: ["*"] },
    { id: "right", kind: "stand", x: 1210, y: 915, face: -1, why: "ঘরের ডান দিকে", roles: ["*"] },
    { id: "mid", kind: "stand", x: 960, y: 940, face: 1, why: "ঘরের মাঝে", roles: ["*"] },
    { id: "far-right", kind: "stand", x: 1500, y: 960, face: -1, why: "দরজার কাছে", roles: ["*"] },
    { id: "bed", kind: "sit", x: 1760, y: 915, seatH: 96, face: -1, why: "চৌকির কিনারে বসে", roles: ["*"] },
    { id: "stool", kind: "sit", x: 1260, y: 905, seatH: 54, face: -1, why: "টুলে উঠে", roles: ["*"] },
  ],
  blocked: [
    { x: 1326, y: 800, w: 230, h: 130 },
    { x: 70, y: 250, w: 250, h: 548 },
  ],
  points: { door: { x: 1900, y: 700 }, sky: { x: 960, y: 100 }, lamp: { x: 1000, y: 100 }, nail: { x: 1000, y: 470 }, handle: { x: 1850, y: 700 }, table: { x: 1260, y: 850 } },
  entrances: { right: { x: 2040, y: 960 }, kitchen: { x: 200, y: 830 } },
  Back,
  layers,
  grade: { warm: "rgba(255,214,140,0.16)", dark: 0.22 },
};
