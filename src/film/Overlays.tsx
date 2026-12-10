import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { loadFont } from "@remotion/google-fonts/Atma";
import { PhotoScene } from "../engine/photoart";
import { FONT } from "../engine/fonts";
import { FPS, OFFSET, TAIL, TOTAL_FRAMES, UNITS, BuiltShot } from "./build";

export const { fontFamily: HAND } = loadFont("normal", { weights: ["500", "600"], subsets: ["bengali", "latin"] });

const INK = "#2b1d33";
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/** handwritten letter strip: the sentence being read, revealed word by word in step with the narrator */
export const LetterStrip: React.FC<{ frame: number }> = ({ frame }) => {
  const letters = UNITS.filter((u) => u.kind === "letter");
  let idx = -1;
  for (let i = 0; i < letters.length; i++) if (frame >= letters[i].f0 - 4) idx = i;
  if (idx < 0) return null;
  const u = letters[idx];
  const next = letters[idx + 1];
  const hideAt = next && next.f0 - u.f1 < 90 ? next.f0 - 4 : u.f1 + 26;
  if (frame > hideAt) return null;
  const inO = clamp01((frame - (u.f0 - 4)) / 8);
  const outO = clamp01((hideAt - frame) / 8);
  const words = u.text.split(" ");
  const prog = clamp01((frame - u.f0) / Math.max(10, (u.f1 - u.f0) * 0.82));
  const shown = Math.ceil(prog * words.length);
  const first = idx === 0 || letters[idx - 1].f1 + 90 < u.f0;
  const pop = spring({ frame: frame - u.f0 + 4, fps: FPS, config: { damping: 14, stiffness: 160, mass: 0.7 } });
  return (
    <div style={{ position: "absolute", left: 130, right: 130, top: 26, opacity: Math.min(inO, outO), transform: `translateY(${(1 - Math.min(1, pop)) * -16}px) rotate(-0.4deg)` }}>
      <div style={{ background: "#fbf3e4", border: `5px solid ${INK}`, borderRadius: 10, boxShadow: `9px 10px 0 rgba(43,29,51,0.88)`, padding: "14px 40px 20px", position: "relative" }}>
        <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: "#a14f63", marginBottom: 2 }}>{first ? "ছবির পেছনে লেখা · হারুনের চিঠি" : "ছবির পেছনে লেখা …"}</div>
        <div style={{ fontFamily: HAND, fontSize: 46, lineHeight: 1.42, color: "#1f2a6a", fontWeight: 500 }}>
          {words.map((w, i) => (
            <span key={i} style={{ opacity: i < shown ? 1 : 0 }}>
              {w}{" "}
            </span>
          ))}
        </div>
        <div style={{ position: "absolute", left: 40, right: 40, bottom: 14, height: 0, borderBottom: "2px dashed rgba(43,29,51,0.12)" }} />
      </div>
    </div>
  );
};

const Polaroid: React.FC<{ w: number; children: React.ReactNode; rot?: number }> = ({ w, children, rot = 0 }) => (
  <div style={{ width: w, background: "#fffaf0", border: `5px solid ${INK}`, padding: 14, paddingBottom: 14, boxShadow: "10px 12px 0 rgba(43,29,51,0.85)", transform: `rotate(${rot}deg)` }}>{children}</div>
);

export const Insets: React.FC<{ frame: number; shot: BuiltShot }> = ({ frame, shot }) => {
  const list = shot.spec.insets ?? [];
  return (
    <>
      {list.map((ins, i) => {
        const u = UNITS[ins.unit];
        const t0 = u.f0 + (ins.off ?? 0);
        const t1 = u.f1 + (ins.kind === "family" ? 0 : 14);
        const next = UNITS[ins.unit + 1];
        const endAt = ins.kind === "family" && next ? next.f0 + 4 : ins.kind === "back" ? TOTAL_FRAMES : t1;
        if (frame < t0 || frame > endAt) return null;
        const pop = spring({ frame: frame - t0, fps: FPS, config: { damping: 13, stiffness: 150, mass: 0.8 } });
        const fadeOut = ins.kind === "back" ? 1 : clamp01((endAt - frame) / 8);
        if (ins.kind === "photo") {
          return (
            <div key={i} style={{ position: "absolute", right: 120, top: 70, opacity: fadeOut, transform: `scale(${0.6 + 0.4 * pop}) rotate(${5 - pop * 1}deg)` }}>
              <Polaroid w={470} rot={0}>
                <svg viewBox="0 0 200 150" width={440} height={330} style={{ display: "block" }}>
                  <PhotoScene variant="couple" />
                </svg>
              </Polaroid>
            </div>
          );
        }
        if (ins.kind === "items") {
          const p = clamp01((frame - u.f0) / Math.max(1, u.f1 - u.f0));
          const show = [p > 0.02, p > 0.4, p > 0.72];
          return (
            <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 50, display: "flex", justifyContent: "center", gap: 36, opacity: fadeOut }}>
              {[
                <svg key="a" viewBox="0 0 160 150" width={200} height={190}>
                  <path d="M 26,12 L 130,8 L 138,134 L 18,138 Z" fill="#8a8f55" stroke={INK} strokeWidth={5} />
                  <path d="M 26,12 L 70,40 L 130,8" fill="#a3a96a" stroke={INK} strokeWidth={4} />
                  <path d="M 18,138 L 60,96 M 138,134 L 100,96" stroke={INK} strokeWidth={3} opacity={0.5} />
                  <rect x={66} y={80} width={28} height={22} fill="#7a8046" stroke={INK} strokeWidth={3} />
                </svg>,
                <svg key="b" viewBox="0 0 160 150" width={200} height={190}>
                  <rect x={28} y={14} width={104} height={124} rx={4} fill="#efe2bf" stroke={INK} strokeWidth={5} transform="rotate(-4 80 76)" />
                  <rect x={40} y={26} width={80} height={100} fill="none" stroke="#a14f63" strokeWidth={4} transform="rotate(-4 80 76)" />
                  <text x={80} y={66} textAnchor="middle" fontSize={20} fontWeight={700} fill="#a14f63" transform="rotate(-4 80 76)">শুভ বিবাহ</text>
                  <path d="M 56,86 H 106 M 60,102 H 100" stroke={INK} strokeOpacity={0.45} strokeWidth={3} transform="rotate(-4 80 76)" />
                </svg>,
                <svg key="c" viewBox="0 0 160 150" width={200} height={190}>
                  <rect x={46} y={18} width={72} height={112} rx={4} fill="#7a4a2c" stroke={INK} strokeWidth={5} transform="rotate(5 80 76)" />
                  <rect x={46} y={18} width={12} height={112} fill="#5a3320" stroke={INK} strokeWidth={4} transform="rotate(5 80 76)" />
                  <rect x={66} y={36} width={40} height={24} fill="#e8d3a0" transform="rotate(5 80 76)" />
                </svg>,
              ].map((el, k) => (
                <div key={k} style={{ opacity: show[k] ? 1 : 0, transform: `translateY(${show[k] ? 0 : 20}px) scale(${show[k] ? 1 : 0.85})`, transition: "none", background: "#fbf3e4", border: `5px solid ${INK}`, borderRadius: 14, boxShadow: "7px 8px 0 rgba(43,29,51,0.85)", padding: 8 }}>{el}</div>
              ))}
            </div>
          );
        }
        if (ins.kind === "family" || ins.kind === "back") {
          const t = frame - u.f0;
          const flip = ins.kind === "back" ? clamp01((frame - t0) / 24) : 0;
          const showBack = ins.kind === "back" && flip > 0.5;
          const sx = ins.kind === "back" ? Math.abs(Math.cos(flip * Math.PI)) : 1;
          const base = interpolate(t, [0, 240], [0.92, 1], { extrapolateRight: "clamp" });
          const dimmer = ins.kind === "family" ? clamp01((frame - t0) / 14) : 1;
          return (
            <AbsoluteFill key={i} style={{ justifyContent: "center", alignItems: "center", background: `rgba(24,14,30,${0.55 * dimmer * (ins.kind === "back" ? 1 : fadeOut)})` }}>
              <div style={{ transform: `scale(${(base + (ins.kind === "family" ? 0.08 * pop : 0)) * (ins.kind === "back" ? 1.05 : 1)}) scaleX(${sx})`, opacity: ins.kind === "family" ? fadeOut : 1 }}>
                {!showBack ? (
                  <div style={{ width: 860, background: "#4a2e22", border: `7px solid ${INK}`, padding: 26, boxShadow: "14px 16px 0 rgba(0,0,0,0.5)" }}>
                    <div style={{ background: "#fbf3e4", padding: 18, border: `3px solid ${INK}` }}>
                      <svg viewBox="0 0 200 150" width={780} height={585} style={{ display: "block" }}>
                        <PhotoScene variant="family" />
                      </svg>
                    </div>
                  </div>
                ) : (
                  <div style={{ width: 860, background: "#fbf3e4", border: `7px solid ${INK}`, padding: "42px 54px", boxShadow: "14px 16px 0 rgba(0,0,0,0.5)", fontFamily: HAND, color: "#1f2a6a", fontSize: 44, lineHeight: 1.5 }}>
                    <div>
                      {["আজ বুঝি, সুন্দর ছবি তোলার জন্য দামি কাপড় লাগে না।", "লাগে পাশে একজন আপন মানুষ।", "তোর ভালোবাসার অভাব কখনো ছিল না।"].map((l, k) => (
                        <div key={k} style={{ opacity: clamp01((frame - t0 - 24 - k * 34) / 20) }}>{l}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </AbsoluteFill>
          );
        }
        return null;
      })}
    </>
  );
};

export const Flash: React.FC<{ frame: number; shot: BuiltShot }> = ({ frame, shot }) => {
  let a = 0;
  for (const fl of shot.spec.flashes ?? []) {
    const at = UNITS[fl.unit].f0 + fl.off;
    const d = frame - at;
    if (d >= 0 && d < 16) a = Math.max(a, 0.82 * Math.exp(-d / 3.6) * (d < 1 ? 0.6 : 1));
  }
  return a > 0.01 ? <AbsoluteFill style={{ background: "#fffdf4", opacity: a }} /> : null;
};

export const TitleCard: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame > OFFSET + 30) return null;
  const bg = interpolate(frame, [6, 44], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tx = interpolate(frame, [4, 18, 34, OFFSET + 6], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: `rgba(18,13,28,${bg})`, justifyContent: "center", alignItems: "center", fontFamily: FONT }}>
      <div style={{ opacity: tx, textAlign: "center", transform: `translateY(${(1 - tx) * 10}px)` }}>
        <div style={{ color: "#e3a83b", fontSize: 28, fontWeight: 700, letterSpacing: 6, marginBottom: 14 }}>AmaGolpo</div>
        <div style={{ color: "#fff3df", fontSize: 92, fontWeight: 700 }}>ছবির পেছনের কথা</div>
        <div style={{ color: "#f4d9a8", fontSize: 36, fontWeight: 500, marginTop: 14 }}>আঠারো বছর পর, একটা ছবি</div>
      </div>
    </AbsoluteFill>
  );
};

export const EndCard: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame - (TOTAL_FRAMES - TAIL);
  if (t < 0) return null;
  const bg = interpolate(t, [0, 54], [0, 1], { extrapolateRight: "clamp" });
  const tx = interpolate(t, [40, 66, TAIL - 8, TAIL], [0, 1, 1, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: `rgba(18,13,28,${bg})`, justifyContent: "center", alignItems: "center", fontFamily: FONT }}>
      <div style={{ opacity: tx, textAlign: "center" }}>
        <div style={{ color: "#fff3df", fontSize: 64, fontWeight: 700 }}>ভালোবাসা প্রকাশ করাও দরকার</div>
        <div style={{ color: "#e3a83b", fontSize: 28, fontWeight: 700, letterSpacing: 6, marginTop: 22 }}>AmaGolpo</div>
      </div>
    </AbsoluteFill>
  );
};
