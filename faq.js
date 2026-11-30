/* The Wheel FAQ's footer: the same shared footer as the Wheel page. */
import { renderSiteFoot, SITE } from "./core.js";
import { WHEEL_TEXT as T } from "./wheel-text.js";

renderSiteFoot(document.getElementById("siteFoot"),
  `<p class="foot-trail"><a href="./">The Climate Color Wheel</a> · <a href="${SITE.trail}">${T.trail}</a></p>`,
  { name: "The Climate Color Wheel" });
