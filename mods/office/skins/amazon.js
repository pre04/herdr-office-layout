// Amazon office: squid ink and smile orange, door desks, a Spheres lounge with
// bananas by the coffee, a coffee bar, a loveseat and plants, and everyone in an
// Amazon tee.
// The smile is an Amazon trademark: keep this skin for internal use only.
import { CAST, castArt } from "../identity.js";

export default {
  id: "amazon",
  name: "Amazon",
  title: "HERDR OFFICE",
  logo: "logo.svg",
  desk: "door",
  // About 30% of the floor, up to 420px (classic: 17%, up to 230px).
  lounge: {
    label: "THE SPHERES",
    backdrop: null,
    share: 0.3,
    cap: 420,
    // Extra furniture, drawn in front of the couch and behind people. See
    // skins/README.md for the fields.
    decor: [
      { art: "coffee-bar.svg", x: 0.5, top: 22, w: 112, h: 75, minW: 360 },
      { art: "loveseat.svg", x: 0.5, bottom: 120, w: 132, h: 62, minW: 260, minH: 330 },
      { art: "plant.svg", left: 0, bottom: 6, w: 40, h: 66 },
      { art: "plant.svg", right: 0, bottom: 6, w: 40, h: 66 },
      { art: "plant.svg", x: 0.5, bottom: 112, w: 34, h: 56, dx: 82, minW: 260, minH: 330 },
    ],
  },
  // Your own pictures, in skins/amazon/photos/ (ignored by git). `aspect` is
  // the photo's width over height; a missing file draws nothing.
  photos: {
    lounge: { file: "spheres.jpg", aspect: 1.52, opacity: 0.32 },
    office: { file: "office.jpg", aspect: 1.5, opacity: 0.18 },
  },
  rugs: [
    { fill: "#2a3a4f", edge: "#4c6280" },
    { fill: "#33302a", edge: "#7a6440" },
    { fill: "#243a3a", edge: "#4a7070" },
    { fill: "#2f2c3c", edge: "#5e587a" },
    { fill: "#2c3628", edge: "#5a6e4a" },
    { fill: "#3a2f28", edge: "#7a5a44" },
  ],
  colors: {
    bg: "#131921",
    header: "#131921",
    floor: "#1b2533",
    lounge: "#232f3e",
    loungeEdge: "#37475a",
    card: "#1f2a38",
    chip: "#2b3a4c",
    line: "#37475a",
    title: "#ffffff",
    desk: "#d2ac72",
    deskFront: "#b98c52",
    deskLine: "#9a7240",
    deskKnob: "#e8c25a",
    rug: "#232f3e",
    rugEdge: "#3e5068",
    couchBack: "#2e3d50",
    couchBase: "#37475a",
    couchSeat: "#ff9900",
    couchArm: "#26323f",
    hover: "#3b4c62",
  },
  art: [...castArt(CAST), "coffee.svg", "logo.svg", "spheres.svg", "plant.svg", "loveseat.svg", "coffee-bar.svg"],
};
