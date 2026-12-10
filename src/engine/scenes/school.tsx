import type { SceneDef } from "../types";
import { Birds, Cloud, INK, Palm, Tree } from "../furniture";
import { BrickCourse, Bystander, Patches } from "./kit";

// Village primary school gate on admission day.
const Back: SceneDef["Back"] = ({ ctx }) => {
  const f = ctx.f;
  return (
    <g>
      <defs>
        <linearGradient id="sc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fd0ea" />
          <stop offset="1" stopColor="#f6ecd2" />
        </linearGradient>
        <linearGradient id="sc-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cdb085" />
          <stop offset="1" stopColor="#b49467" />
        </linearGradient>
      </defs>
      <rect x={-400} y={-300} width={2720} height={1100} fill="url(#sc-sky)" />
      <Cloud x={380} y={120} f={f} s={1.1} speed={0.09} color="#fffaf0" />
      <Cloud x={1400} y={90} f={f} s={0.9} speed={0.08} color="#fffaf0" />
      <Birds f={f} y={180} n={4} speed={1} />
      <path d="M -400,600 Q 400,540 900,590 T 2320,590 L 2320,800 L -400,800 Z" fill="#8cb766" stroke={INK} strokeOpacity={0.35} strokeWidth={3} />
      <Palm x={1700} y={700} h={500} f={f} ph={1} lean={-18} />
      <Tree x={260} y={730} s={1.5} f={f} color="#4f9a46" />
      {/* school building behind the wall: pale-yellow with a green tin roof */}
      <g>
        <rect x={500} y={420} width={940} height={300} fill="#f0dc9c" stroke={INK} strokeWidth={5} />
        <Patches x={510} y={430} w={920} h={280} n={10} color="#d6c07a" seed="sc-b" op={0.25} />
        <path d="M 470,430 L 540,340 H 1400 L 1470,430 Z" fill="#4f7f6a" stroke={INK} strokeWidth={5} />
        {[600, 800, 1000, 1200].map((x) => (
          <g key={x}>
            <rect x={x} y={500} width={110} height={120} fill="#2a2630" stroke={INK} strokeWidth={5} />
            <path d={`M ${x + 55},500 V 620 M ${x},560 H ${x + 110}`} stroke="#7a8a9a" strokeWidth={4} />
          </g>
        ))}
      </g>
      {/* boundary wall */}
      <rect x={-400} y={680} width={2720} height={120} fill="#e2cfa0" stroke={INK} strokeWidth={5} />
      <BrickCourse x={-400} y={680} w={2720} h={120} />
      <rect x={-400} y={670} width={2720} height={18} fill="#c9b07a" stroke={INK} strokeWidth={4.5} />
      <rect x={-400} y={800} width={2720} height={600} fill="url(#sc-ground)" />
      <Patches x={-300} y={820} w={2300} h={230} n={18} color="#9d7c4d" seed="sc-g" op={0.18} r={70} />
      {/* open iron gate between two pillars */}
      <g>
        {[700, 1220].map((x) => (
          <g key={x}>
            <rect x={x} y={500} width={64} height={300} fill="#efe0c3" stroke={INK} strokeWidth={5} />
            <rect x={x - 8} y={486} width={80} height={24} fill="#d3bd8c" stroke={INK} strokeWidth={4.5} />
          </g>
        ))}
        <path d="M 764,540 H 1220" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d={`M ${782 + i * 36},800 V 548 l 0,-14`} stroke="#3c4a56" strokeWidth={6} />
        ))}
        <g transform="translate(992,430)">
          <rect x={-250} y={-46} width={500} height={80} rx={10} fill="#2f7f7a" stroke={INK} strokeWidth={6} />
          <text x={0} y={2} textAnchor="middle" fontSize={44} fontWeight={700} fill="#fffaf0">প্রাথমিক বিদ্যালয়</text>
          <text x={0} y={30} textAnchor="middle" fontSize={22} fill="#e8f2e8">ভর্তি চলছে</text>
        </g>
      </g>
    </g>
  );
};

const layers: SceneDef["layers"] = (ctx) => {
  const f = ctx.f;
  return [
    {
      key: "kids",
      y: 830,
      node: (
        <g>
          <Bystander x={880} y={820} s={0.5} color="#f4efe4" f={f} ph={0.2} />
          <Bystander x={950} y={826} s={0.46} color="#f4efe4" f={f} ph={1.2} />
          <Bystander x={1060} y={822} s={0.5} color="#f4efe4" f={f} ph={2.2} />
        </g>
      ),
    },
  ];
};

export const school: SceneDef = {
  id: "school",
  name: "প্রাথমিক বিদ্যালয়ের গেট",
  en: "School gate",
  blurb: "লোহার গেট, ইটের দেয়াল, সবুজ টিনের স্কুলঘর, ভর্তির বোর্ড",
  time: "সকাল",
  floor: { y0: 810, y1: 1030, s0: 0.92, s1: 1.06 },
  bounds: { x0: 0, x1: 1920 },
  spots: [
    { id: "mother", kind: "stand", x: 640, y: 930, face: 1, why: "মেয়ের হাত ধরে", roles: ["*"] },
    { id: "child", kind: "stand", x: 930, y: 925, face: 1, why: "গেটের সামনে", roles: ["*"] },
    { id: "father", kind: "stand", x: 1260, y: 940, face: -1, why: "পাশে", roles: ["*"] },
  ],
  blocked: [],
  points: { sky: { x: 960, y: 100 } },
  entrances: { left: { x: -140, y: 940 }, right: { x: 2040, y: 940 } },
  Back,
  layers,
  grade: { warm: "rgba(255,232,170,0.10)", dark: 0.1 },
};
