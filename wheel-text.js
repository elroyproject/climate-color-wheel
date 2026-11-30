/* ==========================================================================
   THE WHEEL'S WORDS
   ==========================================================================
   Everything the Wheel page says, apart from the colors, their words,
   and the card (those come from the Elroy Project core). Written to the
   core's VOICE.md.

     short   The paragraph beside the wheel.
     how     "How to read it".
     why     "Why a wheel?".
     by      The tag under the title; {owner} becomes a link.
     button  The words on each color card's button.
     label   What screen readers hear for the wheel as a whole.

   renderFoot() draws the footer every page here shares: links to the
   Wheel and the Trail, then the Elroy Project footer. Every name and
   address in it comes from the core.
   ========================================================================== */

import { PROJECTS, renderSiteFoot } from "./elroy-core.js";

export const WHEEL_TEXT = {
  short: "The Climate Color Wheel is an interactive tool that can be used to identify the mental, emotional, and practical strengths you use to care for the world around you.",
  how: {
    title: "How to read it",
    body: "The words in the inner ring of the wheel represent the six core stewardship styles. The words in the outer ring suggest some behaviors, choices, and expressions that can bring each style to life."
  },
  why: {
    title: "Why a wheel?",
    body: "Because care moves in a circle. We care for the Earth, and the Earth cares for us. The Earth teaches us, and it learns from what we do. The rainbow starts with Red, the ground everything stands on. Every color has a place, and the circle is only whole with all six. You bring your colors, and other people bring the rest. That's how you find your friends in the climate movement."
  },
  by: "from {owner}",
  button: key => `Take the ${key} Trail`,
  label: "The Climate Color Wheel: six colors around the Earth, each with its archetype and three words for how it helps. Tap a color to learn about it and take its trail."
};

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function renderFoot() {
  const { wheel, trailway } = PROJECTS;
  renderSiteFoot(document.getElementById("siteFoot"),
    `<p class="foot-trail"><a href="${esc(wheel.url)}">${esc(wheel.name)}</a> · <a href="${esc(trailway.url)}">${esc(trailway.name)}</a></p>`,
    { name: wheel.name });
}
