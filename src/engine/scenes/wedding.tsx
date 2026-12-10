import type { SceneDef } from "../types";
import { BananaPlant, Cloud, INK, Palm, Tree } from "../furniture";
import { Bystander, Garland, Hatch, Patches } from "./kit";

// Bride's family home: a different yard – cloth canopy, marigold garlands, bamboo poles, borrowed chairs, a tiny photo corner.
const Back: SceneDef["Back"] = ({ ctx }) => {
  const f = ctx.f;
  return (
    <g>
      <defs>
        <linearGradient id="wd-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9d7e8" />
          <stop offset="1" stopColor="#f8e4b8" />
        </linearGradient>
        <linearGradient id="wd-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6b27e" />
          <stop offset="1" stopColor="#bd9566" />
        </linearGradient>
      </defs>
      <rect x={-400} y={-300} width={2720} height={1100} fill="url(#wd-sky)" />
      <Cloud x={500} y={110} f={f} s={1} speed={0.08} color="#fffaf0" />
      <Cloud x={1500} y={160} f={f} s={0.8} speed={0.07} color="#fffaf0" />
      <path d="M -400,600 Q 300,540 900,590 T 2320,580 L 2320,800 L -400,800 Z" fill="#8cb766" stroke={INK} strokeOpacity={0.35} strokeWidth={3} />
      <Palm x={140} y={700} h={520} f={f} ph={0.3} lean={24} />
      <Palm x={1840} y={700} h={500} f={f} ph={1.1} lean={-18} />
      <Tree x={420} y={720} s={1.1} f={f} color="#4f9a46" />
      <BananaPlant x={1700} y={792} s={1.1} f={f} ph={0.8} />
      {/* bride's family house (mud, red-brown), behind the canopy */}
      <g>
        <rect x={460} y={400} width={1000} height={400} fill="#c99a70" stroke={INK} strokeWidth={5} />
        <Patches x={470} y={410} w={980} h={370} n={14} color="#a97a52" seed="wd-m" op={0.22} />
        <Hatch id="wd-h" x={460} y={400} w={1000} h={400} gap={18} op={0.07} />
        <rect x={460} y={760} width={1000} height={40} fill="#9c7048" stroke={INK} strokeWidth={5} />
        <path d="M 420,410 L 960,270 L 1500,410 Z" fill="#a98a52" stroke={INK} strokeWidth={5} />
        <g stroke={INK} strokeOpacity={0.3} strokeWidth={3}>
          {Array.from({ length: 22 }).map((_, i) => (
            <line key={i} x1={450 + i * 50} y1={408} x2={960 + (i - 10.5) * 10} y2={280} />
          ))}
        </g>
        <rect x={880} y={500} width={150} height={300} fill="#3b2a2a" stroke={INK} strokeWidth={6} />
        <rect x={540} y={520} width={140} height={130} fill="#2a2630" stroke={INK} strokeWidth={6} />
        <rect x={1240} y={520} width={140} height={130} fill="#2a2630" stroke={INK} strokeWidth={6} />
      </g>
      <rect x={-400} y={800} width={2720} height={600} fill="url(#wd-ground)" />
      <Patches x={-300} y={820} w={2300} h={230} n={18} color="#a07a4d" seed="wd-g" op={0.2} r={70} />
      {/* rented mat spread under the canopy */}
      <path d="M 300,880 L 1640,880 L 1720,1040 L 220,1040 Z" fill="#c9a24e" opacity={0.55} stroke={INK} strokeOpacity={0.5} strokeWidth={3} />
      <g stroke="#8a6a2e" strokeOpacity={0.35} strokeWidth={2}>
        {Array.from({ length: 24 }).map((_, i) => (
          <line key={i} x1={320 + i * 56} y1={880} x2={250 + i * 62} y2={1040} />
        ))}
      </g>
    </g>
  );
};

const layers: SceneDef["layers"] = (ctx) => {
  const f = ctx.f;
  const sway = Math.sin(f / 40) * 3;
  const pole = (x: number) => (
    <g>
      <rect x={x - 9} y={300} width={18} height={540} rx={5} fill="#b99a5a" stroke={INK} strokeWidth={4.5} />
      {[380, 520, 660].map((y) => (
        <rect key={y} x={x - 11} y={y} width={22} height={8} fill="#8f6f38" stroke={INK} strokeWidth={2.5} />
      ))}
    </g>
  );
  return [
    {
      key: "canopy-poles",
      y: 840,
      node: (
        <g>
          {pole(140)}
          {pole(1780)}
        </g>
      ),
    },
    {
      key: "guest-l",
      y: 905,
      node: (
        <g>
          <Bystander x={300} y={905} s={0.95} color="#6b8f7a" f={f} ph={0.2} />
          <Bystander x={400} y={915} s={0.9} color="#c4583a" f={f} ph={1.4} saree />
        </g>
      ),
    },
    {
      key: "guest-r",
      y: 910,
      node: (
        <g>
          <Bystander x={1620} y={910} s={0.95} color="#a14f63" f={f} ph={2.4} saree />
          <Bystander x={1730} y={905} s={0.9} color="#7f8fb0" f={f} ph={0.9} />
        </g>
      ),
    },
    {
      key: "chairs",
      y: 905,
      node: (
        <g>
          {[1480, 1560].map((x) => (
            <g key={x} transform={`translate(${x},905)`}>
              <rect x={-30} y={-52} width={60} height={8} fill="#3b6ea5" stroke={INK} strokeWidth={3.5} />
              <rect x={-30} y={-100} width={60} height={48} fill="#3b6ea5" stroke={INK} strokeWidth={3.5} />
              <path d="M -24,-44 V 0 M 24,-44 V 0" stroke={INK} strokeWidth={5} />
            </g>
          ))}
        </g>
      ),
    },
    {
      key: "photo-corner",
      y: 798,
      node: (
        <g transform="translate(700,560)">
          <path d="M 0,0 H 520 V 240 H 0 Z" fill="#d9503f" opacity={0} />
          <rect x={90} y={0} width={340} height={236} fill="#a14f63" stroke={INK} strokeWidth={5} />
          <path d="M 90,0 Q 135,150 180,236 M 430,0 Q 380,150 340,236" fill="none" stroke="#6e2f43" strokeWidth={4} />
          <path d="M 90,0 H 430" stroke="#e6c36c" strokeWidth={6} />
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx={110 + i * 36} cy={14 + (i % 2) * 6} r={9} fill="#f2a516" stroke={INK} strokeWidth={2.4} />
          ))}
        </g>
      ),
    },
  ];
};

const Front: SceneDef["Front"] = ({ ctx }) => {
  const f = ctx.f;
  const sway = Math.sin(f / 40) * 3;
  return (
    <g>
      {/* striped cloth canopy – hangs over the top of the frame */}
      <g>
        <path d={`M -100,-40 H 2020 V 150 Q 1500,${200 + sway} 960,150 Q 420,${200 - sway} -100,150 Z`} fill="#e3a83b" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d={`M ${i * 130 - 60},-40 V ${166 + Math.sin(i * 0.9) * 8 + sway}`} stroke="#d9503f" strokeWidth={42} opacity={i % 2 ? 0.9 : 0} />
        ))}
        <path d={`M -100,150 Q 420,${200 - sway} 960,150 Q 1500,${200 + sway} 2020,150`} fill="none" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 30 }).map((_, i) => (
          <path key={i} d={`M ${i * 68 - 40},${i % 2 ? 160 : 168} l 14,0 l -7,26 Z`} transform={`translate(0,${Math.sin(f / 18 + i) * 1.5})`} fill={i % 2 ? "#d9503f" : "#fffaf0"} stroke={INK} strokeWidth={2.4} />
        ))}
      </g>
      <Garland x1={140} x2={1780} y={190} sag={70} f={f} n={34} />
      <Garland x1={140} x2={960} y={250} sag={40} f={f} n={18} ph={1} />
      <rect x={-400} y={-300} width={2720} height={1500} fill="none" />
    </g>
  );
};

export const wedding: SceneDef = {
  id: "wedding",
  name: "বিয়ের বাড়ির উঠান",
  en: "Wedding-day courtyard",
  blurb: "কাপড়ের ছাউনি, গাঁদা ফুলের মালা, বাঁশের খুঁটি, ধার-করা চেয়ার, ছোট্ট ছবি-তোলার কোণ",
  time: "দুপুর",
  floor: { y0: 810, y1: 1030, s0: 0.92, s1: 1.06 },
  bounds: { x0: 0, x1: 1920 },
  spots: [
    { id: "bride", kind: "stand", x: 880, y: 925, face: 1, why: "বউ হয়ে দাঁড়িয়ে", roles: ["*"] },
    { id: "groom", kind: "stand", x: 1140, y: 925, face: -1, why: "বর হয়ে দাঁড়িয়ে", roles: ["*"] },
    { id: "cam", kind: "stand", x: 420, y: 935, face: 1, why: "ফটোগ্রাফারের জায়গা", roles: ["*"] },
    { id: "far-left", kind: "stand", x: 640, y: 905, face: 1, why: "পাশে", roles: ["*"] },
    { id: "far-right", kind: "stand", x: 1420, y: 920, face: -1, why: "পাশে", roles: ["*"] },
  ],
  blocked: [],
  points: { sky: { x: 960, y: 100 } },
  entrances: { left: { x: -140, y: 930 }, right: { x: 2040, y: 930 } },
  Back,
  layers,
  Front,
  grade: { warm: "rgba(255,210,140,0.14)", dark: 0.12 },
};
