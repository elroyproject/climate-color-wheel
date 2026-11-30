/* ==========================================================================
   THE CLIMATE COLOR WHEEL: fills in the words and draws the wheel
   ==========================================================================
   The colors and their words come from the Climate Trailway's shared core
   (through core.js), so the Wheel matches the Trail word for word. The
   page's own words are in wheel-text.js.

     data-wheel-text="short"     -> a line from WHEEL_TEXT ("how.title"
                                    reaches one level in)
     id="wheel"                  -> the brand wheel (draw-wheel.js); a tap
                                    on a color shows its card in
                                    id="wheelCard", with a button to that
                                    color's trail
     id="wheelPage"              -> gets the class has-card while a card
                                    is open, so wheel.css can set "How to
                                    read it" and "Why a wheel?" aside
     ?color=green                -> opens with Green's card showing (an
                                    archetype works too: ?color=connector)
     id="by", id="siteFoot"      -> the "from Elroy Project" tag and the
                                    shared footer
   ========================================================================== */

import { SITE, trailUrl, resolveColor, renderSiteFoot } from "./core.js";
import { WHEEL_TEXT } from "./wheel-text.js";
import { renderWheel } from "./draw-wheel.js";

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

document.querySelectorAll("[data-wheel-text]").forEach(el => {
  const text = el.dataset.wheelText.split(".").reduce((o, k) => o?.[k], WHEEL_TEXT);
  if (typeof text === "string") el.textContent = text;
});

const by = document.getElementById("by");
if (by) by.innerHTML = esc(WHEEL_TEXT.by).replace("{owner}", `<a href="${esc(SITE.owner.url)}">${esc(SITE.owner.name)}</a>`);
renderSiteFoot(document.getElementById("siteFoot"),
  `<p class="foot-trail"><a href="${esc(SITE.trail)}">${esc(WHEEL_TEXT.trail)}</a></p>`,
  { name: "The Climate Color Wheel" });

const page = document.getElementById("wheelPage");
const asked = resolveColor(new URLSearchParams(location.search).get("color") || "");

renderWheel(document.getElementById("wheel"), {
  variant: "brand",
  links: trailUrl,
  panel: document.getElementById("wheelCard"),
  open: asked,
  onSelect: key => page.classList.toggle("has-card", !!key),
  label: WHEEL_TEXT.label
});
