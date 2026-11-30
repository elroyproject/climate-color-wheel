/* ==========================================================================
   THE CLIMATE COLOR WHEEL: fills in the words and draws the wheel
   ==========================================================================
   The wheel, the colors, and their words come from the Elroy Project core
   (through elroy-core.js), so the Wheel matches every other Elroy Project
   site word for word. The page's own words are in wheel-text.js.

     data-wheel-text="short"     -> a line from WHEEL_TEXT ("how.title"
                                    reaches one level in)
     id="wheel"                  -> the brand wheel; a tap on a color shows
                                    its card in id="wheelCard", with a
                                    button to that color's trail on the
                                    Climate Trailway
     id="wheelPage"              -> gets the class has-card while a card
                                    is open, so wheel.css can set "How to
                                    read it" and "Why a wheel?" aside
     ?color=green                -> opens with Green's card showing (an
                                    archetype works too: ?color=connector)
     id="by", id="siteFoot"      -> the "from Elroy Project" tag and the
                                    shared footer
   ========================================================================== */

import { PROJECTS, ownerLink, resolveColor, renderWheel } from "./elroy-core.js";
import { WHEEL_TEXT, renderFoot } from "./wheel-text.js";

document.querySelectorAll("[data-wheel-text]").forEach(el => {
  const text = el.dataset.wheelText.split(".").reduce((o, k) => o?.[k], WHEEL_TEXT);
  if (typeof text === "string") el.textContent = text;
});

document.getElementById("by").innerHTML = WHEEL_TEXT.by.replace("{owner}", ownerLink());
renderFoot();

/* A link that opens the Trail with one color's trail already picked:
   "Green" -> https://climatetrailway.com/trail/#green */
const trailUrl = key => `${PROJECTS.trailway.url}#${key.toLowerCase()}`;

const page = document.getElementById("wheelPage");
renderWheel(document.getElementById("wheel"), {
  variant: "brand",
  links: trailUrl,
  button: WHEEL_TEXT.button,
  panel: document.getElementById("wheelCard"),
  open: resolveColor(new URLSearchParams(location.search).get("color") || ""),
  onSelect: key => page.classList.toggle("has-card", !!key),
  label: WHEEL_TEXT.label
});
