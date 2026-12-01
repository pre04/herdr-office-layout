// Skins: how the office looks, never what it does. A skin is one module in
// skins/ (see skins/README.md) listed in skins/index.js. It can override the
// palette in theme.js, the title, the desk style, the lounge, the rug tints
// and any art file, which then lives in skins/<id>/.
//
// Every view calls useSkin(shared("office.skin")) at the top of render(), so
// the header's picker changes every block, overlay and pane header at once.

import { C, BASE_C } from "./theme.js";
import { SKINS } from "./skins/index.js";

// The one place the asset root is written: mod.clone rewrites this string.
const ROOT = "mods/office/";

export const DEFAULT_SKIN = "classic";

let current = null;

export function skins() {
  return SKINS;
}

export function skinById(id) {
  return SKINS.find((s) => s.id === id) || SKINS.find((s) => s.id === DEFAULT_SKIN) || SKINS[0];
}

// Make `id` the shown skin: C becomes the base palette plus its colors.
export function useSkin(id) {
  const next = skinById(id);
  if (next !== current) {
    for (const key of Object.keys(C)) if (!(key in BASE_C)) delete C[key];
    Object.assign(C, BASE_C, next.colors || {});
    current = next;
  }
  return current;
}

export function skin() {
  return current || useSkin(DEFAULT_SKIN);
}

// An art file's path: the skin's own copy when it lists the file in `art`,
// else the mod's.
// A skin's photo: always from skins/<id>/photos/, which git ignores (photos
// are usually not ours to share). A missing photo just draws nothing.
export function photo(file) {
  return `${ROOT}skins/${skin().id}/photos/${file}`;
}

export function art(file) {
  const s = skin();
  return s.art && s.art.includes(file) ? `${ROOT}skins/${s.id}/${file}` : `${ROOT}${file}`;
}
