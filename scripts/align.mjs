// Aligns the script (sentence / quote units) to the real narration audio.
// Pure Node, no native deps.  Output: story/units.json  (frames @30fps, global timeline)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const FPS = 30;

// ───────── 1. script → units ─────────
const raw = fs.readFileSync(path.join(root, "story/script.txt"), "utf8").replace(/^\uFEFF/, "").normalize("NFC");
const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

// who speaks each quote, in order of appearance (L = the letter, read aloud by narrator)
const QUOTE_WHO = "H P H J H J H R J H J N H N H J H H J H H H H H L H J H J H N".split(" ");
const WHO = { J: "jamila", H: "harun", N: "nipa", R: "roushan", P: "photog", L: "harun" };

const SCENE_STARTS = [
  "আঠারো বছর সংসার", "কথাটা শুনে আমি", "আমার নাম জামিলা", "আমাদের বিয়ের দিনের", "বিয়ের কয়েক মাস", "আমাদের মেয়ে নিপা",
  "নিপা যখন স্কুলে", "এভাবে কত ঈদ", "একবার পাশের বাড়ির", "মাঝেমধ্যে মনে হইত", "সে কোনো উত্তর", "নিপা তখন কলেজে", "আমি হারুনকে ডাকলাম",
  "সেদিন রাতে আমি রান্নাঘরে", "কয়েক দিন পর", "বিকেলে সে বাড়ি", "আমি বিশ্বাসই", "নিপা কয়েকটা ছবি", "ছবি তোলার পর হারুন", "কিন্তু ছবিটা আমার হাতে",
  "“জামিলা, বিয়ের দিন", "আমি ভাবছিলাম, একদিন", "তুই কতবার", "এই ছবিটা রাখিস", "লেখাগুলা পড়ার পর", "সে মাথা নিচু", "আমি ছবিটা বুকে",
  "সেদিন রাতে ছবিটা", "এখনো হারুন ছবি",
];

for (let i = 0; i < SCENE_STARTS.length; i++) SCENE_STARTS[i] = SCENE_STARTS[i].normalize("NFC");
const sentences = (t) => (t.match(/[^।]+।?/g) ?? [t]).map((s) => s.trim()).filter(Boolean);

let scene = 0;
let qi = 0;
let letter = false;
const units = [];
for (const ln of lines) {
  if (!letter && ln.startsWith(SCENE_STARTS[scene + 1] ?? "\u0000")) scene++;
  if (letter) {
    // continuing letter lines
    const closes = ln.includes("”");
    const body = ln.replace(/[”]/g, "");
    if (SCENE_STARTS[scene + 1] && ln.startsWith(SCENE_STARTS[scene + 1])) scene++;
    for (const s of sentences(body)) units.push({ scene, kind: "letter", who: "harun", text: s });
    if (closes) letter = false;
    continue;
  }
  // regular line: split by quote marks
  let rest = ln;
  while (rest.length) {
    const o = rest.indexOf("“");
    if (o < 0) {
      for (const s of sentences(rest)) units.push({ scene, kind: "narr", text: s });
      break;
    }
    const before = rest.slice(0, o);
    for (const s of sentences(before)) units.push({ scene, kind: "narr", text: s });
    const c = rest.indexOf("”", o + 1);
    qi++;
    const who = QUOTE_WHO[qi - 1];
    if (c < 0) {
      // letter opens, continues on following lines
      letter = true;
      for (const s of sentences(rest.slice(o + 1))) units.push({ scene, kind: "letter", who: "harun", text: s });
      break;
    }
    const q = rest.slice(o + 1, c);
    units.push({ scene, kind: who === "L" ? "letter" : "say", who: WHO[who], text: q.trim() });
    rest = rest.slice(c + 1);
  }
}
if (qi !== QUOTE_WHO.length) console.warn(`!! quote count ${qi} != ${QUOTE_WHO.length}`);
if (scene !== SCENE_STARTS.length - 1) console.warn(`!! reached scene ${scene + 1} of ${SCENE_STARTS.length}`);

// ───────── 2. audio envelope ─────────
const wav = fs.readFileSync(path.join(root, "public/audio/narration.wav"));
let off = 12;
let sr = 24000;
let dataOff = 44;
let dataLen = wav.length - 44;
while (off + 8 <= wav.length) {
  const id = wav.toString("ascii", off, off + 4);
  const sz = wav.readUInt32LE(off + 4);
  if (id === "fmt ") sr = wav.readUInt32LE(off + 12);
  if (id === "data") {
    dataOff = off + 8;
    dataLen = Math.min(sz, wav.length - dataOff);
    break;
  }
  off += 8 + sz + (sz % 2);
}
const n = Math.floor(dataLen / 2);
const HOP = Math.round(sr * 0.01); // 10 ms
const nb = Math.floor(n / HOP);
const env = new Float32Array(nb);
for (let b = 0; b < nb; b++) {
  let s = 0;
  for (let i = 0; i < HOP; i++) {
    const v = wav.readInt16LE(dataOff + (b * HOP + i) * 2) / 32768;
    s += v * v;
  }
  env[b] = Math.sqrt(s / HOP);
}
// light smoothing (30 ms)
const sm = new Float32Array(nb);
for (let b = 0; b < nb; b++) {
  let s = 0;
  let c = 0;
  for (let k = -1; k <= 1; k++) if (b + k >= 0 && b + k < nb) (s += env[b + k]), c++;
  sm[b] = s / c;
}
const sorted = Float32Array.from(sm).sort();
const p = (q) => sorted[Math.floor(q * (nb - 1))];
const loud = p(0.9);
const thr = Math.max(p(0.05) * 2.2, loud * 0.045);
console.log(`audio ${(n / sr).toFixed(1)}s  sr=${sr}  p50=${p(0.5).toFixed(4)} p90=${loud.toFixed(4)} thr=${thr.toFixed(4)}`);

// silence regions
const sil = [];
let st = -1;
for (let b = 0; b <= nb; b++) {
  const quiet = b < nb && sm[b] < thr;
  if (quiet && st < 0) st = b;
  if (!quiet && st >= 0) {
    sil.push({ a: st * 0.01, b: b * 0.01 });
    st = -1;
  }
}
const lead = sil.length && sil[0].a === 0 ? sil.shift() : null;
const tail = sil.length && sil[sil.length - 1].b >= nb * 0.01 - 0.02 ? sil.pop() : null;
const speechStart = lead ? lead.b : 0;
const speechEnd = tail ? tail.a : nb * 0.01;
const cands = sil.filter((s) => s.b - s.a >= 0.07).map((s) => ({ ...s, d: s.b - s.a }));
console.log(`speech ${speechStart.toFixed(2)} → ${speechEnd.toFixed(2)},  ${cands.length} pause candidates (${cands.filter((c) => c.d > 0.35).length} > 0.35s)`);

// "speech time" axis: long pauses are compressed
const S = (t) => {
  let cut = 0;
  for (const c of cands) {
    if (c.b <= t) cut += Math.max(0, c.d - 0.15);
    else if (c.a < t) cut += Math.max(0, t - c.a - 0.15);
    else break;
  }
  return t - cut;
};
const Sc = cands.map((c) => ({ s0: S(c.a), s1: S(c.b) }));
const S0 = S(speechStart);
const S1 = S(speechEnd);

// ───────── 3. monotone DP alignment ─────────
const weight = (t) => [...t].filter((c) => !/[\s।,?!—“”"'.-]/.test(c)).length + 1.5;
const W = units.map((u) => weight(u.text));
const rate = (S1 - S0) / W.reduce((a, b) => a + b, 0);
const N = units.length;
const K = cands.length;
console.log(`${N} units, ${K} candidates, ${(rate * 1000).toFixed(1)} ms/char`);
const nextPara = units.map((u, i) => {
  const nx = units[i + 1];
  if (!nx) return "end";
  if (nx.scene !== u.scene) return "scene";
  return "sent";
});
// bonus (negative cost) for choosing a long pause at the boundary after unit i
const bonus = (i, d) => {
  const kind = units[i].kind === "say" || units[i + 1]?.kind === "say" ? 0.6 : 1;
  const x = Math.min(d, 0.9) / 0.9;
  return -2.2 * kind * x;
};
const INF = 1e18;
// dp[i][k]: units 0..i placed, boundary after unit i is candidate k (k=K → end)
const dp = Array.from({ length: N }, () => new Float64Array(K + 1).fill(INF));
const bk = Array.from({ length: N }, () => new Int32Array(K + 1).fill(-1));
const segCost = (i, sa, sb) => {
  const d = sb - sa;
  const e = W[i] * rate;
  const r = (d - e) / (0.22 * e + 0.25);
  return r * r;
};
for (let k = 0; k < K; k++) dp[0][k] = segCost(0, S0, Sc[k].s0) + bonus(0, cands[k].d);
for (let i = 1; i < N; i++) {
  const last = i === N - 1;
  const ks = last ? [K] : [...Array(K).keys()];
  for (const k of ks) {
    const endS = last ? S1 : Sc[k].s0;
    let best = INF;
    let arg = -1;
    for (let j = 0; j < (last ? K : k); j++) {
      if (dp[i - 1][j] >= INF) continue;
      const c = dp[i - 1][j] + segCost(i, Sc[j].s1, endS);
      if (c < best) (best = c), (arg = j);
    }
    if (best < INF) {
      dp[i][k] = best + (last ? 0 : bonus(i, cands[k].d));
      bk[i][k] = arg;
    }
  }
}
const bounds = new Array(N);
let k = K;
for (let i = N - 1; i >= 0; i--) {
  bounds[i] = k;
  k = bk[i][k];
}
let t0 = speechStart;
const out = [];
for (let i = 0; i < N; i++) {
  const kb = bounds[i];
  const t1 = kb === K ? speechEnd : cands[kb].a;
  out.push({ ...units[i], id: i, t0, t1, pauseAfter: kb === K ? 0 : cands[kb].d });
  t0 = kb === K ? t1 : cands[kb].b;
}

// scene windows: cut in the middle of the pause between scenes
const sceneN = SCENE_STARTS.length;
const sc = [];
for (let s = 0; s < sceneN; s++) {
  const us = out.filter((u) => u.scene === s);
  sc.push({ first: us[0].id, last: us[us.length - 1].id });
}
const total = nb * 0.01;
const scenes = sc.map((s, i) => {
  const a = i === 0 ? 0 : (out[s.first - 1].t1 + out[s.first].t0) / 2;
  const b = i === sceneN - 1 ? total : (out[s.last].t1 + out[s.last + 1].t0) / 2;
  return { index: i, ...s, f0: Math.round(a * FPS), f1: Math.round(b * FPS) };
});
scenes[sceneN - 1].f1 = Math.ceil(total * FPS) + 20;

const frames = out.map((u) => ({ ...u, f0: Math.round(u.t0 * FPS), f1: Math.round(u.t1 * FPS) }));
fs.writeFileSync(path.join(root, "story/units.json"), JSON.stringify({ fps: FPS, totalFrames: scenes[sceneN - 1].f1, scenes, units: frames }, null, 1));

// diagnostics
const flag = [];
for (const u of frames) {
  const dur = u.t1 - u.t0;
  const cps = [...u.text].length / dur;
  if (cps > 19 || cps < 6) flag.push(`${u.id} s${u.scene + 1} ${dur.toFixed(2)}s ${cps.toFixed(1)}c/s ${u.text.slice(0, 30)}`);
}
console.log(`scenes: ${sceneN}, total frames ${scenes[sceneN - 1].f1}`);
console.log(`suspicious (${flag.length}):\n` + flag.join("\n"));
