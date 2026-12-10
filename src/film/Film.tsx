import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { EpisodeFrame } from "../engine/Episode";
import { FONT } from "../engine/fonts";
import { shotAt, timelineOf, OFFSET } from "./build";
import { EndCard, Flash, Insets, LetterStrip, TitleCard } from "./Overlays";

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const shot = shotAt(frame);
  const tl = timelineOf(shot);
  const f = Math.max(0, frame - shot.a);
  const memory = !!shot.spec.memory;
  const first = shot.a === 0;
  return (
    <AbsoluteFill style={{ background: "#120d1c", fontFamily: FONT }}>
      <AbsoluteFill style={{ filter: memory ? "sepia(0.32) saturate(0.82) contrast(1.04) brightness(1.03)" : undefined }}>
        <EpisodeFrame tl={tl} f={f} handheld={0.28} bubbles={false} boil grain debug={false} captions={false} fadeIn={first ? 0 : shot.fadeIn} fadeOut={shot.fadeOut} />
      </AbsoluteFill>
      {shot.spec.night && (
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 52% 38%, rgba(255,214,140,0.10) 0%, rgba(40,26,70,0.0) 38%, rgba(26,16,56,0.40) 100%)", mixBlendMode: "multiply" }} />
      )}
      {memory && <AbsoluteFill style={{ boxShadow: "inset 0 0 220px 40px rgba(120,70,30,0.35)" }} />}
      <Insets frame={frame} shot={shot} />
      <LetterStrip frame={frame} />
      <Flash frame={frame} shot={shot} />
      <TitleCard frame={frame} />
      <EndCard frame={frame} />
    </AbsoluteFill>
  );
};
void OFFSET;
