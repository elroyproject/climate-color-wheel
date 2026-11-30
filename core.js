/* ==========================================================================
   THE SHARED CORE, as the Wheel uses it
   ==========================================================================
   The Climate Color Wheel keeps no copy of the colors, archetypes, or
   words. It loads them live from the Climate Trailway's shared core, at
   climatetrailway.com/core/, so the Wheel and the Trail always match. Its
   look (atlas.css) loads from the same place, in index.html and
   wheel-faq.html.

   This file is the one place the core's address is written for code.
   If it ever moves, change the two lines below, the stylesheet line in
   both pages, and the Content Security Policy in both pages.
   ========================================================================== */

export { COLORS, COLOR_KEYS, getColor, cssVar, colorValue } from "https://climatetrailway.com/core/climate-trailway.js";
export { renderSiteFoot } from "https://climatetrailway.com/core/site-foot.js";

import { COLORS } from "https://climatetrailway.com/core/climate-trailway.js";

/* Where the Wheel sends people, and who it belongs to. */
export const SITE = {
  trail: "https://climatetrailway.com/trail/",
  owner: { name: "Elroy Project", url: "https://elroyproject.com" }
};

/* A link that opens the Trail with one color's trail already picked:
   trailUrl("Green") -> "https://climatetrailway.com/trail/#green". */
export const trailUrl = key => `${SITE.trail}#${key.toLowerCase()}`;

/* Any name a link might carry, in any capitalization, mapped to its
   color key: "blue", "Communicator", "communicators", "Communicating"
   -> "Blue". Old Wheel links (?color=green) keep working this way.
   Returns null for anything that isn't one of the six. */
const lookup = new Map();
for (const c of COLORS) {
  for (const n of [c.key, c.archetype, c.plural, c.action]) lookup.set(n.toLowerCase(), c.key);
}
export function resolveColor(name) {
  return typeof name === "string" ? lookup.get(name.trim().toLowerCase()) || null : null;
}
