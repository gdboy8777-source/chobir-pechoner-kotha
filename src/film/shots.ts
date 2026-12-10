import type { Action, Emotion, GestureName, PropKind, SceneId } from "../engine/types";

export type RoleDef = { id: string; arch: string; spot: string; props?: PropKind[]; hidden?: boolean };
export type SayOpt = { emo?: Emotion; emo2?: Emotion; mix?: number; g?: GestureName; to?: string | string[]; pointAt?: string };
export type Inset = { unit: number; kind: "items" | "photo" | "family" | "back"; off?: number };
export type Flash = { unit: number; off: number };

export interface ShotSpec {
  id: string;
  scene: SceneId;
  from: number; // first narration unit (inclusive)
  to: number; // last narration unit (inclusive)
  roles: RoleDef[];
  acts?: Record<number, Action[]>; // run in parallel with the unit; they start when that unit starts
  say?: Record<number, SayOpt>;
  memory?: boolean; // flashback grade
  night?: boolean;
  flashes?: Flash[];
  insets?: Inset[];
  seed?: number;
}

// ── tiny action helpers
const E = (who: string, emo: Emotion): Action => ({ t: "emote", who, emo });
const W = (frames: number): Action => ({ t: "wait", frames });
const go = (who: string, to: string | { near: string; gap?: number }): Action => ({ t: "walk", who, to });
const enter = (who: string, from: string, to: string | { near: string; gap?: number }): Action => ({ t: "enter", who, from, to });
const look = (who: string, at: string, dur = 60): Action => ({ t: "look", who, at, dur });
const react = (who: string, kind: "nod" | "shake" | "laugh" | "gasp" | "sigh" | "tilt", dur = 24): Action => ({ t: "react", who, kind, dur });
const give = (from: string, to: string, prop: PropKind, by: "giver" | "receiver" | "none" = "giver"): Action => ({ t: "give", from, to, prop, by });
const seq = (...actions: Action[]): Action => ({ t: "seq", actions });
const R = (id: string, arch: string, spot: string, props?: PropKind[], hidden = false): RoleDef => ({ id, arch, spot, props, hidden });

export const SHOTS: ShotSpec[] = [
  // ───────────── 01 · অনুরোধ ─────────────
  {
    id: "s01",
    scene: "home",
    from: 0,
    to: 1,
    roles: [R("jamila", "jamila", "yard-left", ["cloth"]), R("harun", "harun", "yard-right", [], true)],
    acts: { 0: [W(30), enter("harun", "door", "yard-right")], 1: [E("jamila", "surprised"), react("jamila", "gasp", 22)] },
    say: { 1: { emo: "shy", emo2: "nervous", mix: 0.4, g: "talk", to: "jamila" } },
  },
  // ───────────── 02 · হাসি, অভিমান ─────────────
  {
    id: "s02a",
    scene: "home",
    from: 2,
    to: 4,
    roles: [R("jamila", "jamila", "yard-left"), R("harun", "harun", "yard-right")],
    acts: { 2: [E("jamila", "happy")], 3: [E("jamila", "forced-smile"), E("harun", "embarrassed")], 4: [E("jamila", "sad"), W(20), go("harun", "door-step")] },
  },
  {
    id: "s02b",
    scene: "room",
    from: 5,
    to: 5,
    roles: [R("jamila", "jamila", "left", ["notebook"]), R("harun", "harunNew", "right")],
    acts: { 5: [E("jamila", "sad"), look("jamila", "table", 120), E("harun", "worried"), W(150), E("jamila", "disappointed")] },
  },
  // ───────────── 03 · পরিবার পরিচয় ─────────────
  {
    id: "s03a",
    scene: "home",
    from: 6,
    to: 9,
    roles: [R("jamila", "jamila", "yard-left", ["cloth"]), R("harun", "harun", "yard-mid", [], true), R("nipa", "nipa", "front-right", [], true)],
    acts: { 6: [E("jamila", "happy")], 7: [enter("harun", "door", "yard-mid")], 9: [enter("nipa", "right", "front-right")] },
  },
  {
    id: "s03b",
    scene: "shop",
    from: 10,
    to: 11,
    roles: [R("harun", "harun", "behind", ["money"])],
    acts: { 10: [{ t: "use", who: "harun", kind: "count" }], 11: [E("harun", "tired")] },
  },
  {
    id: "s03c",
    scene: "home",
    from: 12,
    to: 12,
    roles: [R("jamila", "jamila", "pair-l"), R("harun", "harun", "pair-r"), R("nipa", "nipa", "front-right")],
    acts: { 12: [E("jamila", "happy"), E("harun", "relieved"), E("nipa", "happy")] },
  },
  // ───────────── 04 · বিয়ের দিন ─────────────
  {
    id: "s04",
    scene: "wedding",
    from: 13,
    to: 22,
    memory: true,
    roles: [R("jamila", "jamilaWed", "bride"), R("harun", "harunWed", "groom"), R("photog", "photog", "cam", ["camera"])],
    acts: {
      13: [E("jamila", "shy"), E("harun", "nervous")],
      15: [look("photog", "harun", 60)],
      18: [E("harun", "embarrassed")],
      20: [E("jamila", "happy"), W(20), go("harun", "far-right")],
      21: [E("jamila", "forced-smile")],
      22: [E("jamila", "disappointed"), look("jamila", "harun", 80)],
    },
    say: { 17: { emo: "happy", g: "explain", to: "harun" }, 19: { emo: "embarrassed", g: "adjust", to: "photog" } },
  },
  // ───────────── 05 · কয়েক মাস পর ─────────────
  {
    id: "s05",
    scene: "room",
    from: 23,
    to: 27,
    roles: [R("jamila", "jamila", "left"), R("harun", "harun", "right")],
    acts: { 25: [E("harun", "laugh")], 27: [E("jamila", "sad")] },
    say: { 24: { emo: "neutral", g: "talk", to: "harun" }, 26: { emo: "laugh", g: "explain", to: "jamila" } },
  },
  // ───────────── 06 · হাসপাতাল ─────────────
  {
    id: "s06",
    scene: "ward",
    from: 28,
    to: 32,
    roles: [R("jamila", "jamila", "cot", ["baby"]), R("harun", "harun", "bedside")],
    acts: {
      28: [E("jamila", "joy"), W(70), give("jamila", "harun", "baby", "receiver")],
      29: [E("harun", "happy")],
      30: [E("harun", "worried")],
      31: [W(90), give("harun", "jamila", "baby", "receiver")],
      32: [E("jamila", "disappointed"), go("harun", "exit-r")],
    },
    say: { 29: { emo: "happy", g: "open", to: "harun" }, 31: { emo: "tired", g: "talk", to: "jamila" } },
  },
  // ───────────── 07 · স্কুলে ভর্তি ─────────────
  {
    id: "s07",
    scene: "school",
    from: 33,
    to: 34,
    roles: [R("nipa", "nipaSchool", "child"), R("jamila", "jamila", "mother"), R("harun", "harun", "father", [], true)],
    acts: { 33: [enter("harun", "right", "father"), E("nipa", "happy"), E("jamila", "worried")], 34: [E("jamila", "disappointed"), go("harun", "exit-r")] },
  },
  // ───────────── 08 · ঈদ-জন্মদিনের ছবি ─────────────
  {
    id: "s08a",
    scene: "home",
    from: 35,
    to: 36,
    roles: [R("jamila", "jamila", "pair-l", ["phone"]), R("nipa", "nipaKid", "pair-r")],
    acts: { 35: [E("jamila", "happy"), E("nipa", "joy")], 36: [E("nipa", "laugh")] },
    flashes: [{ unit: 36, off: 26 }],
  },
  {
    id: "s08b",
    scene: "home",
    from: 37,
    to: 38,
    roles: [R("jamila", "jamila", "pair-l", ["phone"]), R("nipa", "nipa", "pair-r")],
    acts: { 37: [E("nipa", "happy")], 38: [E("jamila", "sad"), look("jamila", "pump", 110), E("nipa", "worried")] },
    flashes: [{ unit: 37, off: 40 }],
  },
  // ───────────── 09 · রওশন আপা ─────────────
  {
    id: "s09",
    scene: "home",
    from: 39,
    to: 43,
    roles: [R("jamila", "jamila", "yard-right", ["notebook"]), R("roushan", "roushon", "yard-left", ["bag"], true)],
    acts: { 39: [enter("roushan", "left", { near: "jamila", gap: 330 })], 41: [E("jamila", "forced-smile")], 43: [E("jamila", "sad"), react("jamila", "sigh", 40), W(60), go("roushan", "exit-l")] },
    say: { 40: { emo: "surprised", g: "explain", to: "jamila" }, 42: { emo: "forced-smile", g: "wave", to: "roushan" } },
  },
  // ───────────── 10 · রাতে প্রশ্ন ─────────────
  {
    id: "s10",
    scene: "room",
    from: 44,
    to: 49,
    night: true,
    roles: [R("jamila", "jamila", "left"), R("harun", "harun", "right")],
    acts: { 44: [E("jamila", "sad"), W(110), E("jamila", "worried"), W(110), E("jamila", "sad")], 45: [E("jamila", "worried")], 47: [], 49: [E("harun", "tired")] },
    say: { 47: { emo: "irritated", g: "open", to: "jamila" }, 49: { emo: "sad", g: "chest", to: "harun" } },
  },
  // ───────────── 11 · আর চাইত না ─────────────
  {
    id: "s11",
    scene: "room",
    from: 50,
    to: 52,
    night: true,
    roles: [R("jamila", "jamila", "left"), R("harun", "harun", "right")],
    acts: { 50: [E("harun", "worried"), W(30), go("harun", "far-right")], 51: [E("jamila", "sad")], 52: [go("harun", "bed")] },
  },
  // ───────────── 12 · নিপার প্রস্তাব ─────────────
  {
    id: "s12",
    scene: "home",
    from: 53,
    to: 55,
    roles: [R("nipa", "nipa", "yard-left", ["phone"]), R("jamila", "jamila", "yard-right")],
    acts: { 53: [E("nipa", "happy")], 54: [E("jamila", "happy")] },
    say: { 55: { emo: "happy", g: "beckon", to: "jamila" } },
  },
  // ───────────── 13 · নিপার প্রশ্ন, হারুনের কথা ─────────────
  {
    id: "s13",
    scene: "home",
    from: 56,
    to: 64,
    roles: [R("jamila", "jamila", "yard-left"), R("nipa", "nipa", "front-right", ["phone"]), R("harun", "harun", "yard-mid", [], true)],
    acts: {
      56: [look("jamila", "door", 50), enter("harun", "door", "yard-mid")],
      57: [E("harun", "irritated")],
      60: [E("nipa", "disappointed")],
      62: [look("harun", "nipa", 80), E("harun", "worried")],
      64: [E("jamila", "surprised")],
    },
    say: {
      59: { emo: "irritated", g: "shrug", to: "nipa" },
      61: { emo: "disappointed", g: "point", to: "harun" },
      64: { emo: "shy", g: "chest", to: "nipa" },
    },
  },
  // ───────────── 14 · পুরনো ব্যাগ ─────────────
  {
    id: "s14",
    scene: "room",
    from: 65,
    to: 72,
    night: true,
    roles: [R("jamila", "jamila", "kitchen-door"), R("harun", "harun", "bed", ["bag", "book"])],
    acts: { 66: [look("harun", "table", 90)], 68: [E("jamila", "suspicious")], 70: [E("harun", "tired")], 72: [E("jamila", "neutral"), look("jamila", "table", 60)] },
    say: { 69: { emo: "suspicious", g: "explain", to: "harun" }, 71: { emo: "tired", g: "talk", to: "jamila" } },
    insets: [{ unit: 67, kind: "items", off: 20 }],
  },
  // ───────────── 15 · বার্ষিকীর সকাল ─────────────
  {
    id: "s15",
    scene: "home",
    from: 73,
    to: 76,
    roles: [R("harun", "harun", "door-step"), R("jamila", "jamila", "yard-left", ["cloth"])],
    acts: { 73: [E("jamila", "happy")], 74: [E("harun", "shy")], 76: [E("jamila", "neutral"), go("harun", "exit-r")] },
    say: { 75: { emo: "shy", g: "talk", to: "jamila" } },
  },
  // ───────────── 16 · মিষ্টি আর পাঞ্জাবি ─────────────
  {
    id: "s16",
    scene: "home",
    from: 77,
    to: 85,
    roles: [R("jamila", "jamila", "yard-left"), R("harun", "harun", "yard-right", ["sweets", "cloth"], true)],
    acts: { 77: [enter("harun", "right", "yard-right")], 80: [E("jamila", "happy")], 84: [E("harun", "shy"), look("harun", "jamila", 70)] },
    say: {
      81: { emo: "laugh", g: "open", to: "harun" },
      83: { emo: "shy", g: "talk", to: "jamila" },
      85: { emo: "shy", emo2: "happy", mix: 0.4, g: "chest", to: "jamila" },
    },
  },
  // ───────────── 17 · ছবির প্রস্তুতি ─────────────
  {
    id: "s17",
    scene: "home",
    from: 86,
    to: 92,
    roles: [R("jamila", "jamila", "yard-left"), R("harun", "harunNew", "yard-mid", [], true), R("nipa", "nipa", "front-right", ["phone"], true)],
    acts: {
      86: [E("jamila", "surprised"), react("jamila", "gasp", 20)],
      87: [enter("nipa", "right", "front-right")],
      88: [enter("harun", "door", "yard-mid")],
      89: [E("jamila", "shy"), go("jamila", "veranda")],
      90: [E("harun", "worried")],
      92: [E("jamila", "happy"), go("jamila", { near: "harun", gap: 150 })],
    },
    say: { 91: { emo: "happy", g: "beckon", to: "jamila" } },
  },
  // ───────────── 18 · ছবি তোলা ─────────────
  {
    id: "s18",
    scene: "home",
    from: 93,
    to: 95,
    roles: [R("jamila", "jamila", "pair-l"), R("harun", "harunNew", "pair-r"), R("nipa", "nipa", "front-right", ["phone"])],
    acts: { 93: [E("nipa", "happy")], 94: [E("jamila", "laugh"), E("harun", "happy")], 95: [E("jamila", "shy"), E("harun", "happy"), look("harun", "jamila", 70)] },
    flashes: [
      { unit: 93, off: 36 },
      { unit: 94, off: 30 },
      { unit: 95, off: 52 },
    ],
  },
  // ───────────── 19 · ছবি ছাপানো ─────────────
  {
    id: "s19a",
    scene: "home",
    from: 96,
    to: 97,
    roles: [R("jamila", "jamila", "pair-l"), R("harun", "harunNew", "pair-r"), R("nipa", "nipa", "front-right", ["phone"])],
    acts: { 96: [E("jamila", "happy"), E("nipa", "happy")] },
    say: { 97: { emo: "happy", g: "talk", to: "jamila" } },
  },
  {
    id: "s19b",
    scene: "print",
    from: 98,
    to: 98,
    roles: [R("harun", "harunNew", "front"), R("printer", "printer", "behind", ["envelope"])],
    acts: { 98: [W(50), give("printer", "harun", "envelope", "receiver"), E("harun", "happy")] },
  },
  {
    id: "s19c",
    scene: "room",
    from: 99,
    to: 103,
    night: true,
    roles: [R("jamila", "jamila", "left"), R("harun", "harunNew", "right", ["notebook", "pen"])],
    acts: {
      100: [{ t: "write", who: "harun", dur: 130 }, E("jamila", "worried")],
      101: [give("harun", "jamila", "notebook", "giver")],
      103: [E("jamila", "nervous"), look("jamila", "table", 60)],
    },
    say: { 102: { emo: "neutral", g: "open", to: "jamila" } },
    insets: [{ unit: 99, kind: "photo", off: 8 }],
  },
  // ───────────── 21 · চিঠির প্রথম অংশ (বিয়ের স্মৃতি) ─────────────
  {
    id: "s21",
    scene: "wedding",
    from: 104,
    to: 105,
    memory: true,
    roles: [R("jamila", "jamilaWed", "bride"), R("harun", "harunWed", "groom")],
    acts: { 104: [E("harun", "embarrassed"), E("jamila", "shy")], 105: [look("harun", "jamila", 60), E("jamila", "happy")] },
  },
  // ───────────── 22 · একদিনের অপেক্ষা ─────────────
  {
    id: "s22",
    scene: "shop",
    from: 106,
    to: 107,
    memory: true,
    roles: [R("harun", "harun", "behind", ["money"])],
    acts: { 106: [{ t: "use", who: "harun", kind: "count" }], 107: [E("harun", "tired"), W(60), E("harun", "sad")] },
  },
  // ───────────── 23 · ভুল বোঝাবুঝি ও সত্য ─────────────
  {
    id: "s23a",
    scene: "home",
    from: 108,
    to: 109,
    memory: true,
    roles: [R("jamila", "jamila", "yard-left"), R("harun", "harun", "yard-right")],
    acts: { 108: [E("jamila", "sad"), look("jamila", "harun", 100)], 109: [E("harun", "embarrassed"), W(40), go("harun", "door-step")] },
  },
  {
    id: "s23b",
    scene: "home",
    from: 110,
    to: 111,
    roles: [R("jamila", "jamila", "pair-l"), R("harun", "harunNew", "pair-r")],
    acts: { 110: [E("jamila", "relieved"), E("harun", "happy")], 111: [E("jamila", "happy"), look("jamila", "harun", 50)] },
  },
  // ───────────── 24 · টাকার অভাব, ভালোবাসার অভাব নয় ─────────────
  {
    id: "s24",
    scene: "room",
    from: 112,
    to: 116,
    night: true,
    roles: [R("jamila", "jamila", "left", ["notebook"]), R("harun", "harunNew", "right")],
    acts: {
      112: [E("jamila", "relieved")],
      113: [E("jamila", "sad"), E("harun", "tired")],
      114: [look("harun", "jamila", 90)],
      115: [E("harun", "embarrassed")],
      116: [E("harun", "sad"), react("harun", "sigh", 30), E("jamila", "sad")],
    },
  },
  // ───────────── 25 · কান্না ও প্রশ্ন ─────────────
  {
    id: "s25",
    scene: "room",
    from: 117,
    to: 121,
    night: true,
    roles: [R("jamila", "jamila", "left", ["notebook"]), R("harun", "harunNew", "right")],
    acts: { 117: [E("jamila", "sad"), react("jamila", "sigh", 40)], 118: [look("harun", "jamila", 60)], 120: [E("jamila", "disappointed")] },
    say: { 119: { emo: "worried", g: "open", to: "jamila" }, 121: { emo: "sad", emo2: "restrained-anger", mix: 0.3, g: "open", to: "harun" } },
  },
  // ───────────── 26 · হারুনের স্বীকারোক্তি ─────────────
  {
    id: "s26",
    scene: "room",
    from: 122,
    to: 123,
    night: true,
    roles: [R("jamila", "jamila", "left", ["notebook"]), R("harun", "harunNew", "right")],
    acts: { 122: [E("harun", "sad"), E("jamila", "sad")] },
    say: { 123: { emo: "sad", g: "chest", to: "jamila" } },
  },
  // ───────────── 27 · হাত ধরা ─────────────
  {
    id: "s27",
    scene: "room",
    from: 124,
    to: 128,
    night: true,
    roles: [R("jamila", "jamila", "left", ["notebook"]), R("harun", "harunNew", "right")],
    acts: { 124: [E("jamila", "relieved")], 125: [E("jamila", "sad")], 127: [go("harun", { near: "jamila", gap: 105 })] },
    say: { 126: { emo: "sad", g: "chest", to: "harun" }, 128: { emo: "sad", emo2: "relieved", mix: 0.4, g: "open", to: "jamila" } },
  },
  // ───────────── 28 · ছবি টাঙানো ─────────────
  {
    id: "s28",
    scene: "room",
    from: 129,
    to: 132,
    night: true,
    roles: [R("jamila", "jamila", "left"), R("harun", "harunNew", "mid", ["frame"]), R("nipa", "nipa", "far-right")],
    acts: {
      129: [E("jamila", "happy"), { t: "put", who: "harun", prop: "frame", at: "nail" }],
      130: [look("nipa", "nail", 50)],
      132: [E("jamila", "laugh"), E("harun", "laugh"), E("nipa", "laugh")],
    },
    say: { 131: { emo: "joy", g: "wave", to: ["jamila", "harun"] } },
  },
  // ───────────── 29 · পরের ঈদ ও শেষ ছবি ─────────────
  {
    id: "s29a",
    scene: "home",
    from: 133,
    to: 135,
    roles: [R("jamila", "jamila", "pair-l"), R("harun", "harunNew", "pair-r"), R("nipa", "nipa", "front-right", ["phone"])],
    acts: { 133: [E("harun", "shy")], 134: [E("jamila", "happy"), E("harun", "happy")], 135: [E("jamila", "joy"), E("harun", "happy"), E("nipa", "joy")] },
    flashes: [{ unit: 135, off: 60 }],
  },
  {
    id: "s29b",
    scene: "room",
    from: 136,
    to: 140,
    night: true,
    roles: [R("jamila", "jamila", "mid", ["frame"])],
    acts: { 136: [E("jamila", "relieved"), { t: "put", who: "jamila", prop: "frame", at: "nail" }], 137: [E("jamila", "happy")], 138: [look("jamila", "nail", 200), E("jamila", "relieved")], 139: [E("jamila", "sad"), W(120), E("jamila", "relieved")], 140: [E("jamila", "happy")] },
  },
  {
    id: "s29c",
    scene: "room",
    from: 141,
    to: 142,
    night: true,
    roles: [R("jamila", "jamila", "mid")],
    acts: { 141: [look("jamila", "nail", 100), E("jamila", "happy")], 142: [E("jamila", "relieved")] },
    insets: [
      { unit: 141, kind: "family", off: 6 },
      { unit: 142, kind: "back", off: 0 },
    ],
  },
];
