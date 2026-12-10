import type React from "react";
import type { SceneDef } from "../types";
import { Counter, INK } from "../furniture";
import { Hatch, Patches, FloorPlanks } from "./kit";

// Harun's narrow rural grocery: wooden shelves, jars, biscuit tins, rice sacks, hanging scale, ledger & cash tin.
const JARS = ["#d9503f", "#e3a83b", "#4f8a4a", "#3b6ea5", "#a14f63", "#e3a83b", "#2f7f7a"];

const Shelf: React.FC<{ x: number; y: number; w: number; row: number }> = ({ x, y, w, row }) => (
  <g>
    {Array.from({ length: Math.floor(w / 62) }).map((_, i) => {
      const k = (i + row * 3) % 5;
      const c = JARS[(i * 3 + row) % JARS.length];
      const cx = x + 34 + i * 62;
      return k === 0 ? (
        <g key={i}>
          <rect x={cx - 24} y={y - 58} width={48} height={58} rx={4} fill={c} stroke={INK} strokeWidth={3.5} />
          <rect x={cx - 18} y={y - 40} width={36} height={20} fill="#fff3df" opacity={0.85} />
        </g>
      ) : k === 1 || k === 4 ? (
        <g key={i}>
          <rect x={cx - 17} y={y - 66} width={34} height={66} rx={5} fill="#eaf3f2" fillOpacity={0.9} stroke={INK} strokeWidth={3.5} />
          <rect x={cx - 17} y={y - 40} width={34} height={40} fill={c} opacity={0.85} />
          <rect x={cx - 9} y={y - 76} width={18} height={10} fill="#7a4d2e" stroke={INK} strokeWidth={2.5} />
        </g>
      ) : (
        <g key={i}>
          <rect x={cx - 26} y={y - 44} width={52} height={44} rx={3} fill={c} stroke={INK} strokeWidth={3.5} />
          <rect x={cx - 26} y={y - 52} width={52} height={10} rx={3} fill="#e8e2d0" stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
    <rect x={x} y={y} width={w} height={14} fill="#8a5a38" stroke={INK} strokeWidth={4} />
  </g>
);

const Back: SceneDef["Back"] = ({ ctx }) => {
  const f = ctx.f;
  return (
    <g>
      <defs>
        <linearGradient id="sh-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcc9a2" />
          <stop offset="1" stopColor="#c9b087" />
        </linearGradient>
      </defs>
      <rect x={-400} y={-300} width={2720} height={1100} fill="url(#sh-wall)" />
      <Patches x={-300} y={-100} w={2400} h={800} n={24} color="#b29764" seed="sh-p" op={0.25} r={80} />
      <Hatch id="sh-h" x={-400} y={0} w={2720} h={800} gap={26} op={0.04} />
      {/* tin ceiling + beam */}
      <rect x={-400} y={-300} width={2720} height={330} fill="#7a6a58" />
      <rect x={-400} y={20} width={2720} height={26} fill="#5a4636" stroke={INK} strokeWidth={5} />
      <Shelf x={60} y={330} w={620} row={0} />
      <Shelf x={60} y={500} w={620} row={1} />
      <Shelf x={60} y={670} w={620} row={2} />
      <Shelf x={1240} y={330} w={620} row={3} />
      <Shelf x={1240} y={500} w={620} row={4} />
      <Shelf x={1240} y={670} w={620} row={5} />
      {[60, 640, 1240, 1820].map((x) => (
        <rect key={x} x={x - 6} y={190} width={14} height={500} fill="#7a4d2e" stroke={INK} strokeWidth={4} />
      ))}
      {/* hanging sachets */}
      <g>
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i} transform={`translate(${760 + i * 32},60) rotate(${Math.sin(f / 26 + i) * 2})`}>
            <line y2={26} stroke={INK} strokeWidth={2.5} />
            <rect x={-10} y={26} width={20} height={36} fill={["#d9503f", "#e3a83b", "#2f7f7a", "#3b6ea5"][i % 4]} stroke={INK} strokeWidth={2.8} />
          </g>
        ))}
        <path d="M 740,60 H 1160" stroke={INK} strokeWidth={3.5} />
      </g>
      {/* calendar + small religious frame */}
      <g transform="translate(760,170)">
        <rect width={120} height={150} fill="#fffaf0" stroke={INK} strokeWidth={4.5} />
        <rect width={120} height={46} fill="#d9503f" stroke={INK} strokeWidth={4.5} />
        <path d="M 14,74 H 106 M 14,96 H 106 M 14,118 H 106 M 14,138 H 80" stroke={INK} strokeOpacity={0.35} strokeWidth={3} />
      </g>
      <g transform="translate(1000,190)">
        <rect width={120} height={96} fill="#e8d3a0" stroke={INK} strokeWidth={4.5} />
        <circle cx={60} cy={48} r={26} fill="#e3a83b" stroke={INK} strokeWidth={3} />
      </g>
      {/* floor */}
      <FloorPlanks y0={800} y1={1100} color="#a98a64" id="sh-fl" />
      {/* bare bulb glow */}
      <circle cx={960} cy={110} r={230} fill="#ffe29a" opacity={0.12} />
      <g transform="translate(960,46)">
        <line y2={50} stroke={INK} strokeWidth={3} />
        <circle cy={64} r={16} fill="#fff3c8" stroke={INK} strokeWidth={3.5} />
      </g>
    </g>
  );
};

const layers: SceneDef["layers"] = (ctx) => {
  const f = ctx.f;
  return [
    {
      key: "sacks",
      y: 930,
      node: (
        <g>
          {[
            [150, 920, "#e9dcc0"],
            [260, 925, "#d9c9a0"],
            [205, 892, "#e0d2ae"],
            [1680, 922, "#c9b387"],
            [1790, 928, "#e9dcc0"],
          ].map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x},${y})`}>
              <path d="M -52,0 Q -60,-70 -40,-96 Q 0,-110 40,-96 Q 60,-70 52,0 Z" fill={c as string} stroke={INK} strokeWidth={4.5} />
              <path d="M -38,-92 Q 0,-76 38,-92" fill="none" stroke={INK} strokeWidth={3.5} />
              <path d="M -26,-52 H 26" stroke="#a14f63" strokeWidth={5} opacity={0.6} />
            </g>
          ))}
        </g>
      ),
    },
    {
      key: "counter",
      y: 872,
      node: (
        <g>
          <Counter x={960} y={872} w={780} h={150} color="#8a5a38" top="#b88459" />
          <g transform="translate(760,742)">
            <rect x={-30} y={-22} width={60} height={30} rx={4} fill="#4a5a6a" stroke={INK} strokeWidth={4} />
            <rect x={-30} y={-22} width={60} height={9} fill="#5c6e80" stroke={INK} strokeWidth={3} />
          </g>
          <g transform="translate(1140,744)">
            <rect x={-44} y={-12} width={88} height={14} fill="#5b3a2a" stroke={INK} strokeWidth={4} />
            <path d="M -40,-12 L -40,-30 L 0,-36 L 0,-12 Z M 0,-12 L 0,-36 L 40,-30 L 40,-12 Z" fill="#fff3df" stroke={INK} strokeWidth={3} />
          </g>
          {/* hanging weighing scale */}
          <g transform={`translate(960,160) rotate(${Math.sin(f / 34) * 1.2})`}>
            <path d="M 0,0 V 90" stroke={INK} strokeWidth={3.5} />
            <path d="M -86,90 H 86" stroke={INK} strokeWidth={6} />
            <path d="M -86,90 L -100,170 M -86,90 L -70,170 M 86,90 L 100,170 M 86,90 L 70,170" stroke={INK} strokeWidth={2.5} />
            <path d="M -112,170 Q -86,196 -58,170 Z M 58,170 Q 86,196 114,170 Z" fill="#b8a880" stroke={INK} strokeWidth={4} />
          </g>
        </g>
      ),
    },
  ];
};

export const shop: SceneDef = {
  id: "shop",
  name: "হারুনের মুদি দোকান",
  en: "Harun's grocery shop",
  blurb: "কাঠের তাক, বয়াম, বিস্কুটের টিন, চালের বস্তা, ঝোলানো দাঁড়িপাল্লা, খাতা আর ক্যাশবাক্স",
  time: "দুপুর",
  floor: { y0: 800, y1: 1030, s0: 0.95, s1: 1.06 },
  bounds: { x0: 0, x1: 1920 },
  spots: [
    { id: "behind", kind: "stand", x: 960, y: 842, face: 1, why: "কাউন্টারের পেছনে", roles: ["*"], counter: true },
    { id: "front", kind: "stand", x: 1000, y: 950, face: -1, why: "কাউন্টারের সামনে", roles: ["*"] },
    { id: "front-left", kind: "stand", x: 640, y: 950, face: 1, why: "কাউন্টারের সামনে", roles: ["*"] },
  ],
  blocked: [{ x: 570, y: 722, w: 780, h: 150 }],
  points: { door: { x: 1900, y: 700 }, sky: { x: 960, y: 100 } },
  entrances: { right: { x: 2040, y: 960 }, left: { x: -140, y: 960 } },
  Back,
  layers,
  grade: { warm: "rgba(255,226,150,0.12)", dark: 0.16 },
};
