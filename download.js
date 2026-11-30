/* ==========================================================================
   DOWNLOAD THE WHEEL: saves the whole wheel as an SVG or a PNG
   ==========================================================================
   From the old Climate Color brand page (October 2026). The download is
   whichever wheel is showing: the brand wheel (with words) or the simple
   ring. The SVG stays sharp at any size; the PNG is 2400 pixels square
   with a clear background. Both carry the globe and the wheel's two fonts
   inside the file, so they look the same on any computer.
   ========================================================================== */

import { renderWheel, wheelSVG, FONT_CSS } from "./draw-wheel.js";
import { renderSiteFoot } from "./core.js";

renderSiteFoot(document.getElementById("siteFoot"),
  `<p class="foot-trail"><a href="./">The Climate Color Wheel</a></p>`,
  { name: "The Climate Color Wheel" });

const box = document.getElementById("wheel");
const status = document.getElementById("dl-status");
let variant = "brand";
const draw = () => renderWheel(box, { variant, tooltip: false });
draw();
document.querySelectorAll("input[name=variant]").forEach(r => r.addEventListener("change", () => {
  variant = r.value;
  draw();
}));

const toDataURL = blob => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(blob); });

async function fontFace() {
  // Embed the wheel's two fonts (Latin letters only) so the saved file
  // looks the same on any computer.
  try {
    const css = await (await fetch(FONT_CSS)).text();
    const blocks = css.split("/* ").filter(b => b.startsWith("latin */")).map(b => b.slice(8));
    const faces = await Promise.all(blocks.map(async b => {
      const url = (/url\((https:[^)]+)\)/.exec(b) || [])[1];
      if (!url) return "";
      const data = await toDataURL(await (await fetch(url)).blob());
      return b.replace(url, data).replace(/\s+/g, " ").trim();
    }));
    return `<style>${faces.join("")}</style>`;
  } catch { return ""; }
}

async function downloadableSVG() {
  const globe = await toDataURL(await (await fetch(new URL("./images/climate-color-globe.png", import.meta.url))).blob());
  const svg = wheelSVG({ variant, inline: true, globeHref: globe });
  const font = await fontFace();
  return svg.replace(/(<svg[^>]*>)/, `$1${font}`);
}

function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const fileName = ext => `climate-color-wheel-${variant}.${ext}`;

document.getElementById("dl-svg").addEventListener("click", async () => {
  status.textContent = "Preparing SVG…";
  save(new Blob([await downloadableSVG()], { type: "image/svg+xml" }), fileName("svg"));
  status.textContent = `Saved ${fileName("svg")}.`;
});

document.getElementById("dl-png").addEventListener("click", async () => {
  status.textContent = "Preparing PNG…";
  const url = URL.createObjectURL(new Blob([await downloadableSVG()], { type: "image/svg+xml" }));
  const img = new Image();
  img.onload = () => {
    const size = 2400, canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    canvas.getContext("2d").drawImage(img, 0, 0, size, size);
    URL.revokeObjectURL(url);
    canvas.toBlob(blob => { save(blob, fileName("png")); status.textContent = `Saved ${fileName("png")}.`; }, "image/png");
  };
  img.onerror = () => { status.textContent = "Couldn't make the PNG. Try the SVG instead."; };
  img.src = url;
});
