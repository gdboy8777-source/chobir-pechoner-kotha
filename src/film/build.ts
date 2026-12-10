import unitsJson from "../../story/units.json";
import type { Action, RoleSlot, Story } from "../engine/types";
import { STORY_BY_KEY } from "../engine/stories";
import { compile, Timeline } from "../engine/timeline";
import { SHOTS, ShotSpec } from "./shots";

export const FPS = 30;
/** narration starts after a short title lead-in */
export const OFFSET = 48;
export const TAIL = 110;

export interface Unit {
  id: number;
  scene: number;
  kind: "narr" | "say" | "letter";
  who?: string;
  text: string;
  f0: number; // global frames (already shifted by OFFSET)
  f1: number;
}

export const UNITS: Unit[] = (unitsJson.units as Array<Omit<Unit, "f0" | "f1"> & { f0: number; f1: number }>).map((u) => ({
  id: u.id,
  scene: u.scene,
  kind: u.kind,
  who: u.who,
  text: u.text,
  f0: u.f0 + OFFSET,
  f1: u.f1 + OFFSET,
}));
export const TOTAL_FRAMES = (unitsJson as { totalFrames: number }).totalFrames + OFFSET + TAIL;

export interface BuiltShot {
  spec: ShotSpec;
  key: string;
  a: number; // first global frame
  b: number; // end (exclusive)
  units: Unit[];
  fadeIn: number;
  fadeOut: number;
}

function buildStory(spec: ShotSpec, units: Unit[], a: number): Story {
  const roleIds = spec.roles.map((r) => r.id);
  const roles: RoleSlot[] = spec.roles.map((r) => ({ id: r.id, pool: [r.arch], spot: r.spot, props: r.props, hidden: r.hidden }));
  const narr: Action[] = [];
  const acting: Action[] = [];
  for (const u of units) {
    const s = u.f0 - a;
    const o = spec.say?.[u.id] ?? {};
    let unitAct: Action;
    if (u.kind === "say" && u.who && roleIds.includes(u.who)) {
      const to = o.to === undefined ? undefined : (Array.isArray(o.to) ? o.to : [o.to]).filter((x) => roleIds.includes(x));
      unitAct = { t: "say", who: u.who, to, text: u.text, emo: o.emo, emo2: o.emo2, mix: o.mix, g: o.g, pointAt: o.pointAt };
    } else {
      unitAct = { t: "narrate", text: u.text };
    }
    narr.push(unitAct);
    const acts = spec.acts?.[u.id];
    // acting runs on its own track, pinned to the absolute start of the narration unit – long walks never delay the voice cues
    if (acts && acts.length) acting.push({ t: "waitUntil", frame: s }, ...acts);
  }
  const beats: Action[] = [{ t: "par", actions: [{ t: "seq", actions: acting }, { t: "seq", actions: narr }] }];
  return {
    key: "film-" + spec.id,
    title: spec.id,
    en: spec.id,
    scene: spec.scene,
    logline: "",
    roles,
    beats,
  };
}

function plan(): BuiltShot[] {
  const unitById = (i: number) => UNITS[i];
  const out: BuiltShot[] = [];
  const raw = SHOTS.map((spec) => ({ spec, units: UNITS.filter((u) => u.id >= spec.from && u.id <= spec.to) }));
  raw.forEach(({ spec, units }, k) => {
    const first = units[0];
    const prevLast = k > 0 ? raw[k - 1].units[raw[k - 1].units.length - 1] : null;
    let a = 0;
    if (prevLast) {
      const mid = Math.round((prevLast.f1 + first.f0) / 2);
      a = Math.min(first.f0 - 3, Math.max(mid, first.f0 - 24));
    }
    out.push({ spec, key: "film-" + spec.id, a, b: 0, units, fadeIn: 0, fadeOut: 0 });
  });
  out.forEach((s, k) => {
    s.b = k < out.length - 1 ? out[k + 1].a : TOTAL_FRAMES;
    const prev = out[k - 1];
    const next = out[k + 1];
    const newScene = (o?: BuiltShot) => !o || o.units[0].scene !== s.units[0].scene;
    s.fadeIn = !prev ? 0 : unitById(s.spec.from).scene !== unitById(prev.spec.to).scene || s.spec.memory !== prev.spec.memory ? 12 : 0;
    s.fadeOut = !next ? 0 : unitById(s.spec.to).scene !== unitById(next.spec.from).scene || s.spec.memory !== next.spec.memory ? 12 : 0;
    void newScene;
  });
  return out;
}

export const BUILT: BuiltShot[] = plan();

// register the generated stories with the engine
for (const s of BUILT) STORY_BY_KEY["film-" + s.spec.id] = buildStory(s.spec, s.units, s.a);

const cache = new Map<string, Timeline>();
export function timelineOf(s: BuiltShot): Timeline {
  let tl = cache.get(s.key);
  if (!tl) {
    const cues = s.units.map((u) => ({ start: u.f0 - s.a, end: u.f1 - s.a }));
    tl = compile(s.key, 7, { audio: { cues, durationFrames: s.b - s.a } });
    cache.set(s.key, tl);
  }
  return tl;
}

export function shotAt(frame: number): BuiltShot {
  for (let i = BUILT.length - 1; i >= 0; i--) if (frame >= BUILT[i].a) return BUILT[i];
  return BUILT[0];
}
