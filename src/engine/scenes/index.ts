import type { SceneDef, SceneId } from "../types";
import { teaStall } from "./teaStall";
import { courtyard } from "./courtyard";
import { ghat } from "./ghat";
import { bazaar } from "./bazaar";
import { flat } from "./flat";
import { rainyHome } from "./rainyHome";
import { street } from "./street";
import { lane } from "./lane";
import { home } from "./home";
import { wedding } from "./wedding";
import { ward } from "./ward";
import { shop } from "./shop";
import { room } from "./room";
import { school } from "./school";
import { print } from "./print";

export const SCENES: Record<SceneId, SceneDef> = {
  "tea-stall": teaStall,
  courtyard,
  ghat,
  bazaar,
  flat,
  "rainy-home": rainyHome,
  street,
  lane,
  home,
  wedding,
  ward,
  shop,
  room,
  school,
  print,
};

export const SCENE_LIST: SceneDef[] = Object.values(SCENES);

// every new location gets two off-screen "exit" spots, so people can really walk out of the frame
for (const id of ["home", "wedding", "ward", "shop", "room", "school", "print"] as const) {
  const sc = SCENES[id];
  sc.spots.push(
    { id: "exit-r", kind: "stand", x: 2100, y: sc.floor.y0 + 140, face: -1, why: "বেরিয়ে যাচ্ছে", roles: ["*"] },
    { id: "exit-l", kind: "stand", x: -180, y: sc.floor.y0 + 140, face: 1, why: "বেরিয়ে যাচ্ছে", roles: ["*"] },
  );
}
SCENES.home.spots.push(
  { id: "pair-l", kind: "stand", x: 800, y: 925, face: 1, why: "ছবির জন্য পাশাপাশি", roles: ["*"] },
  { id: "pair-r", kind: "stand", x: 1060, y: 930, face: -1, why: "ছবির জন্য পাশাপাশি", roles: ["*"] },
);
