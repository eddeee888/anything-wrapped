---
name: wrapped
description: Use when someone types "/wrapped" or asks for a "Wrapped", a year-in-review story, or a Spotify-Wrapped-style recap of any stats (a team, a project, a community, a hobby). Collects three inputs (the stats, a brand style from a website or design system, and a video style from a screen recording or shared URL), writes them as JSON (brand.json, style.json, one file per slide), then builds one self-contained HTML story page with music and a share card.
argument-hint: [stats source] [brand website or design system] [style video or URL]
---

# Wrapped

Build a tap-through story page from any stats. A project folder holds the inputs as JSON; `build.mjs` turns it into one `index.html`, with no dependencies beyond Node 18.

```
<project>/
  brand.json        colours, fonts, corner radius, label   (from the brand style)
  style.json        background effect, text reveal, pacing (from the video style)
  slides/NN-*.json  one slide each, holding its stats       (from the stats)
  fonts/            optional font files to embed
  index.html        the output
```

A minimal slide and brand, to show the shape:

```json
{ "type": "number", "pre": "Nice.", "value": 2142, "post": "pull requests merged",
  "color": "accent", "bg": "streakBottom", "cue": "hit",
  "source": "https://example.com/report (\"2,142 pull requests merged\")" }
```

```json
{ "label": "Acme Wrapped 2026",
  "colors": { "bg": "#1B1C17", "ink": "#0E0F0B", "text": "#FAFCF3", "primary": "#E10098", "primaryLight": "#FF99E0",
              "primaryLighter": "#FFCCEF", "primaryDark": "#990069", "primaryDarker": "#660046",
              "accent": "#C3F655", "accentLight": "#DBF6A2", "accentDark": "#80BB02" },
  "fonts": { "display": { "family": "Inter", "google": "Inter:wght@400;800" } },
  "radius": 0 }
```

## 1. Ask for the inputs

Ask in one message for whichever of these the user hasn't given:

1. **Stats**: pasted numbers, a file (CSV, JSON, export), or a URL to a report or post.
2. **Brand style**: a website, a design system (repo, tokens file, Figma), or screenshots.
3. **Video style**: a screen recording of a story they like, or a shared URL of one.

Also ask where to put the project; default to `./wrapped/<short-name>/`.

## 2. Stats → slides/*.json

- Read the source. A URL the network blocks → look for the same content in its source repository, or ask for a copy.
- Plan 10–20 slides as setup → reveal pairs (a `statement` that teases, then a `number`, `list` or `stack` that answers). Open with `cover`; end with `end`.
- Write one file per slide, named `NN-name.json` so they sort in order.
- Give every slide that shows a figure a `"source"`: where the figure came from (URL plus the quoted phrase, or file plus row). Sums and differences say how they were worked out.
- Never invent a figure. Playful text such as a personality is fine; mark its `"source"` as editorial.

## 3. Brand → brand.json

- Website or repo → read its CSS custom properties, Tailwind config or tokens file; take the primary scale, the accent scale and the darkest and lightest neutrals.
- Figma → read it with a Figma connector when one is connected; otherwise ask for the public site or screenshots of the styles page.
- Map to the 11 colour keys below. A light brand still gets a dark `bg` (the story style needs it); use its darkest neutral.
- Fonts: on Google Fonts → `{ "family", "google": "Family+Name:wght@400;800" }`. A font file whose licence allows redistribution (such as OFL) → copy it to `fonts/` and use `{ "family", "file" }`. Otherwise → the closest Google font.
- Record where each value came from in `"sources"`.

## 4. Video style → style.json

- Recording → sample frames and look at them as contact sheets:
  ```bash
  ffmpeg -i <video> -vf "fps=1,scale=320:-1,tile=8x2" <tmp>/sheet%02d.png
  ```
- Shared URL → fetch the page or screenshot it with Playwright. A video site that won't download → ask for a screen recording or screenshots.
- Write what you saw as `"notes"` (background, text reveal, pacing, list layout, chrome), then pick the settings below that match.
- Copy the structure and feel only. Leave out the other product's logos, brand name, music and anything personal in the recording (names, notifications, contacts, songs).

## 5. Build and check

```bash
node "<this skill folder>/build.mjs" <project>
```

- The script validates every slide and stops with the file name and the missing field. Fix the JSON and run it again.
- Playwright available → step through every slide and look at screenshots before handing it over: tap with the `ArrowRight` key, start by clicking `[data-act=start]`, add `?mute=1` to the URL.
- Give the user the `index.html` path. It is one file: it opens locally and hosts as is on GitHub Pages or any static host.

## brand.json

| Key | Meaning |
| --- | --- |
| `label` | Title pill and page title, e.g. `"Acme Wrapped 2026"` |
| `cardFooter` | Small line on the share card |
| `colors` | All 11 required: `bg`, `ink` (darkest), `text`, `primary`, `primaryLight`, `primaryLighter`, `primaryDark`, `primaryDarker`, `accent`, `accentLight`, `accentDark` |
| `fonts` | `display` and `mono`, each `{ family, google }` or `{ family, file, weight }` |
| `radius` | Corner radius in px for covers and boxes |
| `sources` | Where the values came from (not shown on the page) |

## style.json

| Key | Values |
| --- | --- |
| `background` | Default effect for slides with no `bg`: `arcs`, `top`, `bottom`, `mid`, `streaks`, `streakTop`, `streakBottom`, `streakMid`, `glow`, `none` |
| `reveal` | `blur` (text sharpens in) or `rise` (text slides up) |
| `progress` | `line` (one bar at the bottom) or `segments` (a bar per slide at the top) |
| `grain` | Noise opacity, 0–0.4 |
| `tempo` | Music BPM; `music: false` turns music off |
| `duration` | Default ms per slide |
| `labels` | Optional interface text, for another language or wording: `start`, `next`, `back`, `sound`, `share`, `replay`, `close`, `saveHint`, `shareImage`, `personality`. Missing keys stay English |
| `source`, `notes` | What the style was taken from, and what you saw (not shown on the page) |

## Slide types

Every slide takes `type`, plus optional `color` (a colour key or hex), `fill` (a solid slide background, a colour key or hex; `color` then also colours the subline, button and progress bar), `bg` (one effect or a list; a list can also hold paper shapes, see below), `duration` (ms; `0` waits for a tap), `energy` (music, 0–4), `cue` (`riser` before a reveal, `hit` on it) and `source`. `\n` in text breaks the line, and `**text**` makes it bold.

| `type` | Fields (required in bold) |
| --- | --- |
| `cover` | **title**, sub, button, note. Must be the first slide |
| `statement` | **title**, sub, size (font size in cqw) |
| `number` | **value** (number, counts up), pre, post, prefix, suffix, sub, size, visual (`globe`) |
| `roll` | **words** (rolls through them like an odometer), pre, post, sub, step (ms per word) |
| `list` | **title**, **items** `[{ name, detail, value }]`; the first item is large |
| `stack` | **items** `[{ value, label, color }]`, title |
| `chemistry` | **title**, sub, symbols (3 characters that float) |
| `persona` | **name**, label, tagline, symbol, code `[{ letter, word }]` |
| `countdown` | **covers** `[{ title, sub }]`: a wall of tiles, then a spotlight on the first 5, last first. A cover title stays on one line and shrinks to fit; put `\n` in it to choose where it breaks |
| `covers` | **title**, **items** `[{ name, detail, cover: { title, sub } }]`, share (`true` puts these on the share card), cardTitle |
| `pack` | **title** (on the pack), **cards** `[{ name, detail, image, stats: [{ label, value }] }]`, label (pack footer, default "Trading card pack"), sub (shown while it shakes), tag (side text, default the brand label), outro (heading once the cards settle). The pack tears open and deals each card, then they settle into a grid; give it about `duration: 2500 + cards × 2200 + 3000`. `image` is a file in the project (embedded) or a URL; without one the card shows the name's first letter |
| `end` | **title**, pre, sub. Shows Share (when a slide has `share`) and Replay |

A paper shape in `bg` is `{ "shape", x, y, size, color, opacity, speed, turn }`: `shape` is `circle`, `ring`, `half`, `star`, `flower`, `dots`, `stripes` or `squiggle`; `x` and `size` are in % of the width, `y` in % of the height; it drifts slowly (`speed` seconds a loop, `turn` degrees). Use them with `fill` for a flat, cut-paper look, and keep them to the edges so they don't sit behind text.
