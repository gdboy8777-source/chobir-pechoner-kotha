// Renders QA stills (one per shot, plus a few key moments) with the Remotion Node API – bundles once.
import path from "node:path";
import fs from "node:fs";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const plan = JSON.parse(fs.readFileSync("build/plan.json", "utf8"));
const outDir = process.argv[2] ?? "build/stills";
fs.mkdirSync(outDir, { recursive: true });
const only = process.argv[3] ? new Set(process.argv[3].split(",")) : null;

const serveUrl = await bundle({ entryPoint: path.resolve("src/film/index.ts") });
const comp = await selectComposition({ serveUrl, id: "Film" });
const jobs = [];
for (const s of plan.shots) {
  if (only && !only.has(s.id)) continue;
  const len = s.b - s.a;
  jobs.push({ name: `${s.id}_a`, frame: s.a + Math.min(len - 2, Math.round(len * 0.3)) });
  jobs.push({ name: `${s.id}_b`, frame: s.a + Math.min(len - 2, Math.round(len * 0.75)) });
}
for (const j of jobs) {
  await renderStill({ composition: comp, serveUrl, frame: j.frame, output: path.join(outDir, `${j.name}.jpg`), imageFormat: "jpeg", jpegQuality: 88 });
  console.log("still", j.name, j.frame);
}
