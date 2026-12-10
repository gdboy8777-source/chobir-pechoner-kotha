import type { SceneDef } from "../types";
import { BananaPlant, Birds, Cat, Cloud, Hen, INK, Palm, Stool, TinRoof, Tree } from "../furniture";
import { frand } from "../math";
import { BrickCourse, Clothes, Door, Hatch, Patches, WinGrill } from "./kit";

// Jamila & Harun's own courtyard: limewashed brick house + tin veranda (left), washing line, tube-well (right), neem + banana behind.
const Back: SceneDef["Back"] = ({ ctx }) => {
  const f = ctx.f;
  return (
    <g>
      <defs>
        <linearGradient id="hm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ec7e4" />
          <stop offset="0.75" stopColor="#f4e6c4" />
          <stop offset="1" stopColor="#f8dfae" />
        </linearGradient>
        <linearGradient id="hm-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d1ab7a" />
          <stop offset="1" stopColor="#b88e5f" />
        </linearGradient>
        <linearGradient id="hm-sun" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe6a0" stopOpacity={0.0} />
          <stop offset="1" stopColor="#ffe6a0" stopOpacity={0.28} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-300} width={2720} height={1100} fill="url(#hm-sky)" />
      <Cloud x={300} y={120} f={f} s={1.2} speed={0.08} color="#fffaf0" />
      <Cloud x={1250} y={80} f={f} s={0.9} speed={0.1} color="#fffaf0" />
      <Cloud x={1700} y={190} f={f} s={0.7} speed={0.07} color="#fffaf0" />
      <Birds f={f} y={160} n={3} speed={1.1} />
      {/* far village belt */}
      <path d="M -400,640 Q 200,560 760,620 T 1700,600 T 2320,640 L 2320,820 L -400,820 Z" fill="#8cb766" stroke={INK} strokeOpacity={0.35} strokeWidth={3} />
      <Palm x={900} y={700} h={500} f={f} ph={0.4} lean={26} />
      <Palm x={1010} y={710} h={420} f={f} ph={1.8} lean={-20} />
      <Palm x={1780} y={700} h={520} f={f} ph={1} lean={18} />
      <Tree x={1180} y={740} s={1.3} f={f} ph={0.6} color="#4d8f45" />
      <BananaPlant x={860} y={790} s={1.15} f={f} ph={1} />
      <BananaPlant x={1480} y={790} s={1.0} f={f} ph={2.2} />
      <BananaPlant x={1580} y={794} s={0.85} f={f} ph={0.4} />
      {/* jute-stick fence */}
      <g>
        {Array.from({ length: 36 }).map((_, i) => (
          <rect key={i} x={800 + i * 26} y={738 - (i % 3) * 5} width={13} height={70 + (i % 3) * 5} rx={4} fill="#b99a5a" stroke={INK} strokeWidth={3.2} />
        ))}
        <rect x={792} y={758} width={950} height={8} fill="#8f6f38" stroke={INK} strokeWidth={3} />
        <rect x={792} y={786} width={950} height={8} fill="#8f6f38" stroke={INK} strokeWidth={3} />
      </g>
      {/* ── limewashed house, tin veranda ── */}
      <g>
        <rect x={-120} y={372} width={900} height={428} fill="#efe0c3" stroke={INK} strokeWidth={5} />
        <BrickCourse x={-120} y={372} w={900} h={400} />
        <Patches x={-100} y={390} w={860} h={380} n={14} color="#c9ae82" seed="hm-w" op={0.2} />
        <rect x={-120} y={744} width={900} height={56} fill="#a98763" stroke={INK} strokeWidth={5} />
        <Hatch id="hm-h1" x={-120} y={744} w={900} h={56} gap={14} op={0.14} />
        {/* damp streaks under the eave */}
        <g fill="#9f8460" opacity={0.18}>
          {[90, 330, 700].map((x) => (
            <path key={x} d={`M ${x},430 q 10,60 0,120 q 22,-40 14,-120 Z`} />
          ))}
        </g>
        <WinGrill id="hm-wg" x={170} y={470} w={150} h={150} glass="#bcd8dd" />
        <Door x={520} y={454} w={140} h={318} />
        <path d="M 520,454 L 470,472 L 470,776 L 520,772 Z" fill="#5a3426" stroke={INK} strokeWidth={5} opacity={0} />
        {/* hanging string of chilli & onion by the door */}
        <g transform={`translate(410,462) rotate(${Math.sin(f / 33) * 2.4})`}>
          <line x1={0} y1={0} x2={0} y2={96} stroke={INK} strokeWidth={3} />
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M ${i % 2 ? 6 : -6},${12 + i * 14} q ${i % 2 ? 12 : -12},6 0,18`} fill="#d9503f" stroke={INK} strokeWidth={2.5} />
          ))}
        </g>
        <TinRoof x={-180} y={290} w={1010} h={118} slope={36} color="#b9afa6" />
        <rect x={738} y={404} width={22} height={384} rx={6} fill="#b99a5a" stroke={INK} strokeWidth={5} />
        <rect x={-40} y={404} width={22} height={384} rx={6} fill="#b99a5a" stroke={INK} strokeWidth={5} />
        {/* eave shadow */}
        <rect x={-120} y={408} width={900} height={46} fill="#2b1d33" opacity={0.12} />
        {/* wall lamp bracket + small wall niche */}
        <rect x={360} y={560} width={46} height={58} fill="#d8c3a0" stroke={INK} strokeWidth={4} />
        <rect x={368} y={568} width={30} height={42} fill="#6d5640" />
      </g>
      {/* ── packed-earth yard ── */}
      <rect x={-400} y={800} width={2720} height={600} fill="url(#hm-ground)" />
      <rect x={-400} y={800} width={2720} height={50} fill="#2b1d33" opacity={0.08} />
      <Patches x={-300} y={820} w={2300} h={230} n={20} color="#9d7648" seed="hm-g" op={0.2} r={70} />
      <g stroke="#8b6a41" strokeOpacity={0.35} strokeWidth={2.6} fill="none">
        {Array.from({ length: 22 }).map((_, i) => (
          <path key={i} d={`M ${frand("hc", i) * 2000 - 40},${830 + frand("hcy", i) * 190} q 10,-6 22,0 t 24,0`} />
        ))}
      </g>
      <g fill="#8fb361" stroke={INK} strokeOpacity={0.4} strokeWidth={2.4}>
        {Array.from({ length: 14 }).map((_, i) => {
          const gx = frand("gr", i) * 2000;
          const gy = 812 + frand("gry", i) * 36;
          return <path key={i} d={`M ${gx},${gy} l -6,-16 l 6,8 l 4,-18 l 4,18 l 6,-8 l -6,16 Z`} />;
        })}
      </g>
      {/* afternoon light shaft on the ground from the right */}
      <rect x={-400} y={800} width={2720} height={400} fill="url(#hm-sun)" />
      {/* warm tube-well platform */}
      <g>
        <path d="M 1360,846 L 1520,846 L 1540,880 L 1340,880 Z" fill="#bfb8ac" stroke={INK} strokeWidth={4.5} />
        <path d="M 1340,880 H 1540 V 898 H 1340 Z" fill="#9d9589" stroke={INK} strokeWidth={4.5} />
      </g>
    </g>
  );
};

const layers: SceneDef["layers"] = (ctx) => {
  const f = ctx.f;
  return [
    { key: "stool", y: 893, node: <Stool x={690} y={895} h={46} /> },
    {
      key: "line",
      y: 800,
      node: (
        <g>
          <rect x={1040} y={520} width={20} height={284} rx={6} fill="#b99a5a" stroke={INK} strokeWidth={5} />
          <path d="M 1050,540 Q 900,590 750,544" fill="none" stroke={INK} strokeWidth={3.5} />
          <Clothes x={830} y={566} f={f} kind="saree" color="#d9708a" stripe="#fff3df" ph={0.4} />
          <Clothes x={920} y={566} f={f} kind="lungi" color="#5a5f86" stripe="#cfd3ea" ph={1.4} />
          <Clothes x={986} y={560} f={f} kind="shirt" color="#8a8f55" ph={2.2} />
        </g>
      ),
    },
    {
      key: "pump",
      y: 860,
      node: (
        <g transform="translate(1440,852)">
          <rect x={-12} y={-150} width={24} height={150} fill="#4a5a6a" stroke={INK} strokeWidth={4.5} />
          <path d="M -26,-150 H 26 V -176 Q 0,-196 -26,-176 Z" fill="#3a4856" stroke={INK} strokeWidth={4.5} />
          <path d="M 10,-168 L 74,-150 L 70,-136" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
          <path d="M 10,-168 L 74,-150 L 70,-136" fill="none" stroke="#8a95a2" strokeWidth={4} strokeLinecap="round" />
          <path d="M -12,-100 H -42 V -88" fill="none" stroke={INK} strokeWidth={7} />
          <g transform="translate(-52,-6)">
            <path d="M -22,0 L 22,0 L 26,-46 Q 0,-58 -26,-46 Z" fill="#c98c5a" stroke={INK} strokeWidth={4} />
            <path d="M -18,-46 H 18 V -56 H -18 Z" fill="#a8693c" stroke={INK} strokeWidth={3.5} />
            <path d="M -22,-16 H 24" stroke="#fff3df" strokeWidth={3} opacity={0.5} />
          </g>
          <g transform="translate(46,-4)">
            <path d="M -18,0 L 18,0 L 22,-38 Q 0,-50 -22,-38 Z" fill="#b97a4a" stroke={INK} strokeWidth={4} />
          </g>
        </g>
      ),
    },
    { key: "cat", y: 905, node: <Cat x={1240} y={905} f={f} dir={-1} color="#d98a45" /> },
    {
      key: "hens",
      y: 975,
      node: (
        <g>
          <Hen x={1180} y={968} f={f} ph={0.4} wander={90} />
          <Hen x={1120} y={992} f={f} ph={2} wander={60} chick />
          <Hen x={1250} y={998} f={f} ph={3.2} wander={60} chick />
        </g>
      ),
    },
  ];
};

const Front: SceneDef["Front"] = ({ ctx }) => (
  <g opacity={0.97}>
    <g transform="translate(1900,1100)">
      <BananaPlant x={0} y={40} s={1.5} f={ctx.f} ph={1} />
    </g>
    <g transform="translate(-30,1110)">
      <BananaPlant x={0} y={40} s={1.2} f={ctx.f} ph={0.3} />
    </g>
    {/* warm vignette */}
    <rect x={-400} y={-300} width={2720} height={1500} fill="none" />
  </g>
);

export const home: SceneDef = {
  id: "home",
  name: "জামিলা-হারুনের উঠান",
  en: "Jamila & Harun's courtyard",
  blurb: "চুনকাম করা ইটের ঘর, টিনের বারান্দা, কাপড় শুকানোর দড়ি, টিউবওয়েল, কলাগাছ",
  time: "বিকেল",
  floor: { y0: 800, y1: 1030, s0: 0.92, s1: 1.06 },
  bounds: { x0: 0, x1: 1920 },
  spots: [
    { id: "door-step", kind: "stand", x: 590, y: 822, face: 1, why: "ঘরের দরজায়", roles: ["*"] },
    { id: "yard-left", kind: "stand", x: 700, y: 915, face: 1, why: "উঠানের বাঁ দিকে", roles: ["*"] },
    { id: "yard-mid", kind: "stand", x: 1000, y: 930, face: -1, why: "উঠানের মাঝখানে", roles: ["*"] },
    { id: "yard-right", kind: "stand", x: 1250, y: 915, face: -1, why: "উঠানের ডান দিকে", roles: ["*"] },
    { id: "front-right", kind: "stand", x: 1580, y: 925, face: -1, why: "ফটোগ্রাফারের জায়গা", roles: ["*"] },
    { id: "veranda", kind: "stand", x: 300, y: 835, face: 1, why: "বারান্দায়", roles: ["*"] },
    { id: "pidi", kind: "sit", x: 690, y: 895, seatH: 46, face: 1, why: "পিঁড়িতে বসে", roles: ["*"] },
  ],
  blocked: [
    { x: -120, y: 372, w: 900, h: 428 },
    { x: 1420, y: 700, w: 60, h: 150 },
  ],
  points: { door: { x: 590, y: 620 }, handle: { x: 640, y: 620 }, sky: { x: 1000, y: 200 }, hens: { x: 1180, y: 960 }, pump: { x: 1440, y: 700 }, line: { x: 900, y: 600 } },
  entrances: { right: { x: 2040, y: 950 }, left: { x: -140, y: 930 }, door: { x: 590, y: 812 } },
  Back,
  layers,
  Front,
  grade: { warm: "rgba(255,226,160,0.12)", dark: 0.14 },
};
