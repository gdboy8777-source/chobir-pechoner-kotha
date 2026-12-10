import React from "react";

const INK = "#2b1d33";

/** The anniversary portrait (identical everywhere it appears – print, phone preview, frame, final family photo).
 *  Drawn in a 200×150 box, origin top-left. variant "couple" = Jamila + Harun (courtyard wall), "family" = + Nipa. */
export const PhotoScene: React.FC<{ variant?: "couple" | "family" | "wedding" | "jn" }> = ({ variant = "couple" }) => {
  const wedding = variant === "wedding";
  return (
    <g>
      <rect width={200} height={150} fill={wedding ? "#e7b66a" : "#dcae86"} />
      {!wedding && (
        <g>
          <rect y={0} width={200} height={104} fill="#e9d6b8" />
          <g stroke="#c9a77f" strokeWidth={1.2} opacity={0.7}>
            {[18, 36, 54, 72, 90].map((y) => (
              <path key={y} d={`M 0,${y} H 200`} />
            ))}
          </g>
          <rect x={140} y={22} width={34} height={70} fill="#6b3f2e" stroke={INK} strokeWidth={2} />
          <path d="M -4,0 Q 20,-6 60,14 L 0,40 Z" fill="#7fae6a" opacity={0.85} />
          <rect y={104} width={200} height={46} fill="#c9a06a" />
        </g>
      )}
      {wedding && (
        <g>
          <path d="M 0,0 H 200 V 40 Q 100,70 0,40 Z" fill="#d9503f" />
          {Array.from({ length: 12 }).map((_, i) => (
            <circle key={i} cx={8 + i * 17} cy={44 + Math.sin(i) * 3} r={5} fill="#f2a516" stroke={INK} strokeWidth={1} />
          ))}
          <rect y={112} width={200} height={38} fill="#b88a55" />
        </g>
      )}
      {/* Jamila – left */}
      <Person x={variant === "family" ? 62 : variant === "jn" ? 70 : 78} jamila wedding={wedding} />
      {variant === "family" && <Child x={100} />}
      {variant === "jn" && <Child x={132} />}
      {/* Harun – right */}
      {variant !== "jn" && <Person x={variant === "family" ? 150 : 124} wedding={wedding} />}
      <rect width={200} height={150} fill="none" stroke="#fffaf0" strokeWidth={0} />
    </g>
  );
};

const Person: React.FC<{ x: number; jamila?: boolean; wedding?: boolean }> = ({ x, jamila, wedding }) => {
  const skin = jamila ? "#c98f62" : "#a8744c";
  return (
    <g transform={`translate(${x},0)`}>
      <ellipse cx={0} cy={141} rx={22} ry={4} fill="#000" opacity={0.18} />
      {jamila ? (
        <g>
          <path d="M -10,116 L -10,138 M 10,116 L 10,138" stroke={INK} strokeWidth={5} />
          <path d="M -21,62 Q 0,54 21,62 L 25,132 L -25,132 Z" fill={wedding ? "#8c1f2b" : "#2f7f7a"} stroke={INK} strokeWidth={2.4} />
          <path d="M -21,62 L 8,128" stroke={wedding ? "#e6c36c" : "#fbf3e4"} strokeWidth={5} opacity={0.9} />
          <circle cx={-4} cy={90} r={3} fill="#d9503f" opacity={0.7} />
          <circle cx={9} cy={104} r={3} fill="#d9503f" opacity={0.7} />
          <circle cx={-12} cy={112} r={3} fill="#d9503f" opacity={0.7} />
          <rect x={-5} y={52} width={10} height={10} fill={skin} />
          <circle cx={0} cy={38} r={17} fill={skin} stroke={INK} strokeWidth={2.4} />
          <path d="M -18,36 Q -16,15 0,15 Q 17,15 18,36 Q 10,24 0,24 Q -10,24 -18,36 Z" fill="#1d1520" />
          <circle cx={0} cy={13} r={8} fill="#1d1520" stroke={INK} strokeWidth={1.6} />
          <circle cx={-6} cy={38} r={1.8} fill={INK} />
          <circle cx={6} cy={38} r={1.8} fill={INK} />
          <path d="M -6,47 Q 0,52 6,47" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
          <circle cx={-9} cy={44} r={1.2} fill={INK} />
          <circle cx={-10} cy={43} r={3.2} fill="#d9708a" opacity={0.35} />
          <circle cx={10} cy={43} r={3.2} fill="#d9708a" opacity={0.35} />
        </g>
      ) : (
        <g>
          <path d="M -9,112 L -9,138 M 9,112 L 9,138" stroke={INK} strokeWidth={5.5} />
          <rect x={-12} y={112} width={11} height={5} fill="#2b1d33" />
          <path d="M -21,62 Q 0,54 21,62 L 23,118 L -23,118 Z" fill={wedding ? "#efe6d2" : "#e8c36a"} stroke={INK} strokeWidth={2.4} />
          <path d="M 0,60 V 100" stroke={INK} strokeWidth={1.4} />
          {[70, 82, 94].map((y) => (
            <circle key={y} cx={0} cy={y} r={1.4} fill={INK} />
          ))}
          <path d="M -21,62 L -27,108 M 21,62 L 27,108" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <rect x={-5} y={52} width={10} height={10} fill={skin} />
          <circle cx={0} cy={38} r={17} fill={skin} stroke={INK} strokeWidth={2.4} />
          <path d="M -17,34 Q -15,16 0,17 Q 15,16 17,34 Q 8,26 0,27 Q -8,26 -17,34 Z" fill="#2b1d33" />
          <circle cx={-6} cy={38} r={1.8} fill={INK} />
          <circle cx={6} cy={38} r={1.8} fill={INK} />
          <path d="M -6,46 Q 0,50 6,46" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
          <path d="M -6,43.5 Q 0,41 6,43.5" fill="none" stroke={INK} strokeWidth={1.8} />
        </g>
      )}
    </g>
  );
};

const Child: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x},0)`}>
    <ellipse cx={0} cy={141} rx={16} ry={3} fill="#000" opacity={0.18} />
    <path d="M -7,116 V 138 M 7,116 V 138" stroke={INK} strokeWidth={4.5} />
    <path d="M -17,76 Q 0,70 17,76 L 20,122 L -20,122 Z" fill="#e3a83b" stroke={INK} strokeWidth={2.2} />
    <path d="M -14,86 Q 0,102 14,86" fill="none" stroke="#fbf3e4" strokeWidth={5} />
    <rect x={-4} y={68} width={8} height={9} fill="#c98f62" />
    <circle cx={0} cy={56} r={14} fill="#c98f62" stroke={INK} strokeWidth={2.2} />
    <path d="M -14,54 Q -13,38 0,38 Q 13,38 14,54 Q 7,46 0,46 Q -7,46 -14,54 Z" fill="#1d1520" />
    <circle cx={-5} cy={56} r={1.6} fill={INK} />
    <circle cx={5} cy={56} r={1.6} fill={INK} />
    <path d="M -5,63 Q 0,67 5,63" fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
  </g>
);
