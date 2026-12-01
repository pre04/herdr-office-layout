# Skins

A skin changes how the office looks, never what it does. The header's
**theme ▾** picker lists every skin in `index.js`. The choice applies to every
block at once and is kept for the next start. The floor block's `skin` prop
(`"props": { "skin": "amazon" }`) picks the first one, until someone uses the
picker.

## Add one

1. Copy `classic.js` to `skins/<id>.js` and give it an `id` and `name`.
2. Import it in `index.js` and add it to `SKINS`.
3. Put any art it replaces in `skins/<id>/` and list those file names in `art`.

| Field | What it does |
| --- | --- |
| `id`, `name` | storage key, and the label in the picker |
| `title`, `logo` | header text; `logo` is an art file drawn under it (or `null`); list it in `art` |
| `desk` | `"wood"` (drawer pulls) or `"door"` (door panels, knob, legs) |
| `lounge` | `{ label, backdrop, backdropAspect }`; `backdrop` is an art file drawn low in the lounge, behind the couch (list it in `art`), `backdropAspect` its height over width (default 0.55) |
| `lounge.decor` | extra furniture: `[{ art, x \| left \| right, dx?, top \| bottom, w, h, minW?, minH?, opacity? }]`. `x` is a share of the lounge width (the item's center), `left`/`right`/`top`/`bottom` are px in from that edge. Items are hidden when the lounge is narrower than `minW` or shorter than `minH`. List each `art` in `art` |
| `lounge.share`, `lounge.cap` | the lounge's width as a share of the floor and its most in px (default 0.17 and 230); dragging the lounge edge still wins |
| `photos` | `{ lounge, office }`, each `{ file, aspect, opacity }`: a photo from `skins/<id>/photos/` drawn faded over the lounge or the desk area, cropped to fill it. `aspect` is its width over height. That folder is ignored by git, since photos are usually not ours to share |
| `rugs` | `[{ fill, edge }]` tints for two or more spaces (`null`: the defaults in `rooms.js`) |
| `colors` | any key of `C` in `theme.js`: floor, lounge, desk, couch, rug, header and card colors. Status colors stay fixed so a status reads the same in every skin |
| `art` | file names this skin redraws, from `skins/<id>/`. Anything not listed comes from the mod folder. `castArt()` in `identity.js` lists every blob picture, for a skin that dresses the whole cast |

Blob pictures are `<cast>-<pose>.svg` (poses `sit`, `hand`, `doze`, `type`,
`wave`) at `viewBox="0 0 80 96"`, with the body at `cx=40`, `rx=26`,
`ry=23`. Keep the body color the same as the cast's in `identity.js`,
because the typing hands are drawn in that color.
