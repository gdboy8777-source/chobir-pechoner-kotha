// Compiles every shot with the real audio cues, prints the engine's own QA issues,
// and writes build/plan.json (shot table + SFX cue list) for the render / audio-mix steps.
import fs from "node:fs";
import { BUILT, FPS, TOTAL_FRAMES, UNITS, OFFSET, timelineOf } from "../src/film/build";

const AMBIENCE: Record<string, string> = { home: "yard", wedding: "wedding", ward: "ward", shop: "shop", room: "room", school: "school", print: "print" };

type Cue = { t: number; kind: string; v?: number; d?: number };
const cues: Cue[] = [];
const sec = (f: number) => f / FPS;
let errors = 0;
let warns = 0;
const shots = BUILT.map((s) => {
  const tl = timelineOf(s);
  for (const i of tl.issues) {
    if (i.level === "error") errors++;
    else warns++;
    console.log(`  [${i.level}] ${s.spec.id}: ${i.msg}`);
  }
  for (const l of tl.lines) {
    for (const m of tl.by[l.who]?.moves ?? []) if (m.kind === "walk" && m.f1 > l.start - 4 && m.f0 < l.end) console.log(`  [walk-while-speaking] ${s.spec.id}: ${l.who} walks f${m.f0}-${m.f1} but speaks f${l.start}-${l.end}`);
  }
  for (const id of Object.keys(tl.by)) for (const m of tl.by[id].moves) if (m.kind === "walk" && m.f1 - m.f0 > 0) console.log(`  [walk] ${s.spec.id}: ${id} ${Math.round(m.from.x)}→${Math.round(m.to.x)} f${m.f0}-${m.f1} (${((m.f1 - m.f0) / 30).toFixed(1)}s)`);
  for (const sy of tl.sync) if (Math.abs(sy.drift) > 6) console.log(`  [sync] ${s.spec.id}: ${sy.what} drift ${sy.drift}f`);
  for (const id of Object.keys(tl.by)) {
    for (const m of tl.by[id].moves) {
      if (m.kind !== "walk") continue;
      for (const st of m.steps) {
        const x = st.to.x;
        if (x < -60 || x > 1980) continue;
        cues.push({ t: sec(s.a + st.land), kind: "step", v: id === "nipa" ? 0.8 : 1 });
      }
    }
    for (const u of tl.by[id].uses) if (u.kind === "write") cues.push({ t: sec(s.a + u.f0), kind: "pen", d: sec(u.f1 - u.f0) });
    for (const r of tl.by[id].reaches) {
      if (r.kind === "put") cues.push({ t: sec(s.a + r.fT), kind: "hook" });
    }
  }
  for (const e of tl.events) if (e.name === "door-open" || e.name === "door-close") cues.push({ t: sec(s.a + e.f), kind: "door" });
  for (const ex of tl.exch as unknown as Array<{ f0: number; f1: number; prop?: string }>) cues.push({ t: sec(s.a + (ex.f0 + ex.f1) / 2), kind: "paper" });
  for (const fl of s.spec.flashes ?? []) cues.push({ t: sec(UNITS[fl.unit].f0 + fl.off), kind: "shutter" });
  return { id: s.spec.id, scene: s.spec.scene, amb: AMBIENCE[s.spec.scene], a: s.a, b: s.b, night: !!s.spec.night, memory: !!s.spec.memory, units: [s.spec.from, s.spec.to] };
});

const letter = UNITS.filter((u) => u.kind === "letter");
const swell = [
  { a: sec(letter[0].f0), b: sec(letter[letter.length - 1].f1 + 40) },
  { a: sec(UNITS[UNITS.length - 3].f0), b: sec(TOTAL_FRAMES) },
];
fs.mkdirSync("build", { recursive: true });
fs.writeFileSync("build/plan.json", JSON.stringify({ fps: FPS, total: TOTAL_FRAMES, offset: OFFSET, shots, cues, swell, narrationStart: sec(OFFSET) }, null, 1));
console.log(`shots ${shots.length}  frames ${TOTAL_FRAMES} (${(TOTAL_FRAMES / FPS / 60).toFixed(2)} min)  sfx cues ${cues.length}  errors ${errors} warns ${warns}`);
