# Climate Color Wheel
> Six ways people care for their communities and the planet.

Live at **https://climatecolorwheel.com**.

The Climate Color Wheel helps people find their color: the strengths they
already use to care for the world around them. Six colors sit around the
Earth, each with its archetype (like the Connector or the Navigator) and
three words for how it helps. Tap a color to read its card, then take
its trail on the [Climate Trailway](https://climatetrailway.com/trail/).

The Climate Color Wheel is run by **Elroy Project** (Elroy Project LLC).
Its Terms, Privacy, and Accessibility pages live on elroyproject.com.

* **Creator:** Heather Succio
* **Status:** Restored November 2026

---

## How it connects to the Climate Trailway

The Wheel keeps **no copy** of the colors, archetypes, words, or brand
colors. It loads them live from the Climate Trailway's shared core, at
`https://climatetrailway.com/core/`, so the two always match:

| From the Trail's core | What the Wheel uses it for |
|---|---|
| `climate-trailway.js` | The six colors in wheel order, their archetypes, what each provides, and their three words with plain meanings |
| `atlas.css` | The brand colors, text shades, the outer ring's three shades per color, the header, pills, and page margins |
| `site-foot.js` | The footer every page shares: legal links, the open-resource note, the owner line |

* **Wheel to Trail.** Each color's card has one button, "Take the Green
  Trail," which opens `climatetrailway.com/trail/#green` (`trailUrl()` in
  `core.js`).
* **Old links.** `?color=green` opens the Wheel with Green's card
  showing. An archetype works too: `?color=connector`.

A change to the Trail's core reaches the Wheel as soon as the Trail
publishes it. After changing the core, check both sites.

## Files

| File | What it holds |
|---|---|
| `index.html` | The Wheel page |
| `wheel-faq.html` | The Wheel FAQ |
| `download.html`, `download.js` | **Download the Wheel**: the whole wheel as a 2400-pixel PNG with a clear background, or an SVG, with its fonts built in. Not linked from the other pages: climatecolorwheel.com/download.html |
| `core.js` | **The one place the core's address is written for code**, plus the Trail link and the color-name lookup |
| `draw-wheel.js` | The wheel itself, drawn as SVG from the core's colors (the original brand wheel) |
| `color-card.js` | The card a color shows, with its button to that color's trail |
| `images/climate-color-globe.png` | The Earth at the center of the wheel |
| `wheel.js` | The Wheel page: fills in the words and draws the wheel |
| `wheel-text.js` | Every word the Wheel page says, apart from the colors' own words and the card |
| `faq.js` | The FAQ's footer |
| `wheel.css` | The page layout, the card, the FAQ's cards, and the word color on the wheel |

## How it's built

Plain HTML, CSS, and JavaScript (ES modules), with no build step and no
dependencies. No accounts and no tracking. Pages load fonts from Google
Fonts: the page's own fonts, plus the wheel's two (Nunito and Barlow Semi
Condensed, close to the brand deck's), which `draw-wheel.js` loads.

Each page carries a Content Security Policy that allows code and styles
only from this site, climatetrailway.com, and Google Fonts. There are no
inline scripts, so there are no fingerprints to keep up to date. Inline
styles are allowed, as on the Trail, because the wheel and its card color
themselves with them.

Each color on the wheel is a button: it works with a mouse, a touch
screen, or a keyboard (Tab to a color, Enter or Space to open its card,
Escape to close it), and screen readers hear its color and archetype.

## Conventions

The same as the Climate Trailway's:

* **Color first, then archetype:** "Blue · Communicator". Never show a color
  without its name.
* **Public wording** is plain, at a 9th-grade reading level or below, with no
  words that assume a sense (walk, see, look, hear, listen, notice).
* **Contrast:** all text clears 4.5:1.
* Files keep Windows line endings (CRLF).

## Publishing

GitHub Pages serves this repository from the main branch, at the top
level, at **https://climatecolorwheel.com**. `CNAME` holds the address,
and `.nojekyll` tells GitHub to serve every file as it is.

## Trying it locally

```
cd climate-color-wheel
python3 -m http.server
```

Then visit `http://localhost:8000/`. The page needs an internet
connection, since the colors and styles load from climatetrailway.com.

## History

The Wheel first lived on climatecolor.com, then at stewardshipwheel.com as
the Stewardship Wheel, and retired in October 2026 when the site became
the Climate Trailway alone. It was restored here in November 2026 from
two archives: the stewardship-wheel repository (the page, its words, and
the FAQ) and the climate-color-open repository from October 15, 2026
(the wheel, the color card, and the globe). The colors, archetypes, and
words now come from the Trail's shared core instead of a copy.
