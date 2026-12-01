# Stewardship Wheel
> Six ways people care for their communities and the planet.

The Stewardship Wheel helps people find their color: the strengths they
already use to care for the world around them. Six colors sit around the
Earth, each with its archetype (like the Connector or the Navigator) and
three words for how it helps. Tap a color to read its card, then take its
trail on the Climate Trailway.

A project of **Elroy Project**. Live at **https://stewardshipwheel.com**.

* **Creator:** Heather Succio
* **Status:** Restored November 2026

The wheel itself, the colors and their words, the card, the look, the
owner, and the footer come from the **Elroy Project core** (the elroy-core
repository, served at core.elroyproject.com/v1/). How every Elroy Project
site writes and looks is in the core's **VOICE.md**. This README covers
only what the Wheel adds.

---

## The site

| Address | What it is |
|---|---|
| stewardshipwheel.com | **The Wheel.** Tap a color for its card; the card's button opens that color's trail on the Climate Trailway |
| stewardshipwheel.com/?color=green | Opens with Green's card showing. An archetype works too: `?color=connector` |
| stewardshipwheel.com/wheel-faq.html | The Wheel FAQ |

To download the whole wheel as a PNG or SVG, use the brand page in the
core: **core.elroyproject.com/v1/**.

## Files

| File | What it holds |
|---|---|
| `index.html` | The Wheel page |
| `wheel.js` | Fills in the words and draws the core's wheel, with each color's card linking to its trail |
| `wheel-text.js` | Every word the Wheel says, apart from the colors, their words, and the card; and the footer every page here shares |
| `wheel.css` | The Wheel page's layout |
| `wheel-faq.html` | The Wheel FAQ |
| `foot.js` | The FAQ's and 404 page's links and footer |
| `elroy-core.js` | **The one place the code names the core's address** |
| `images/` | The Wheel's icon (the six colors in a ring), and `share.jpg`, the picture shown when the site or this repository is shared |
| `404.html` | "Page not found", with the shared footer |
| `CNAME`, `.nojekyll` | The site's address, and "serve every file as it is" |
| `.github/workflows/check-links.yml`, `.lycheeignore` | The weekly link check (the core's shared one), and the sites this repository skips |

## Making common changes

* **The Wheel's own words:** edit `wheel-text.js`.
* **The FAQ:** edit `wheel-faq.html`. Links to other Elroy Project sites
  use `data-project` (`<a data-project="trailway">`), so their addresses
  come from the core.
* **The wheel, the colors, the card, or the footer:** change them in the
  core, not here.

## How it's built

Plain HTML, CSS, and JavaScript (ES modules), with no build step and no
dependencies. No accounts and no tracking. Each page carries a Content
Security Policy that allows code and styles only from this site, the core,
and Google Fonts. There are no inline scripts, so there are no fingerprints
to keep up to date. Inline styles are allowed, because the core's wheel
colors itself and its cards with them.

Each color on the wheel is a button: it works with a mouse, a touch screen,
or a keyboard (Tab to a color, Enter or Space to open its card, Escape to
close it), and screen readers hear its color and archetype.

## Publishing

GitHub Pages serves this repository from the main branch, at the top level,
at **https://stewardshipwheel.com**. Files keep Windows line endings (CRLF).

## Trying it locally

```
cd stewardship-wheel
python3 -m http.server
```

Then visit `http://localhost:8000/`. The page needs an internet connection,
since the core loads from core.elroyproject.com.

## History

The Wheel first lived on climatecolor.com, then at stewardshipwheel.com as
the Stewardship Wheel, and retired in October 2026. It was restored in
November 2026 from two archives as the Climate Color Wheel, at
climatecolorwheel.com, and its wheel, card, and globe moved into the Elroy
Project core so every site shares one copy. In December 2026 it took back
its original name, the Stewardship Wheel, and its original address,
stewardshipwheel.com, since the name speaks to its full breadth.
