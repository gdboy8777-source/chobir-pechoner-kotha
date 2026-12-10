import React from "react";
import { Composition, registerRoot } from "remotion";
import { Film } from "./Film";
import { TOTAL_FRAMES, FPS } from "./build";

const Root: React.FC = () =>
  React.createElement(Composition, {
    id: "Film",
    component: Film,
    durationInFrames: TOTAL_FRAMES,
    fps: FPS,
    width: 1920,
    height: 1080,
  });

registerRoot(Root);
