---
name: wrapped
description: Use when someone types "/wrapped" or asks for a "Wrapped", a year-in-review story, or a Spotify-Wrapped-style recap of any stats (a team, a project, a community, a hobby). Collects three inputs (the stats, a brand style, and a video style) and makes a story from them.
argument-hint: [stats source] [brand website or design system] [style video or URL]
---

# Wrapped

Turn any stats into a Wrapped-style story. It takes three inputs: the **stats** say what the story shows, the **brand style** says how it looks, and the **video style** says how it moves. How the story is built is up to you.

Keep the stats (with their sources), brand values and style notes as data separate from the rendered output, so figures can be checked and text edited without rebuilding the design.

Ask in one message for whichever of the three the user hasn't given.

## 1. Stats

What the story tells: pasted numbers, a file (CSV, JSON, export), or a URL to a report or post.

- Read the whole source. A URL the network blocks → look for the same content in its source repository, or ask for a copy.
- Never invent a figure. Keep a note of where each one came from (URL plus the quoted phrase, or file plus row) so it can be checked. Sums and differences say how they were worked out.
- Playful text, such as a personality, is fine; say that it is editorial.

## 2. Brand style

How the story looks: a website, a design system (repo, tokens file, Figma), or screenshots.

- Website or repo → read its CSS custom properties, Tailwind config or tokens file for its colours, fonts and corner radius.
- Figma → read it with a Figma connector when one is connected; otherwise ask for the public site or screenshots of the styles page.
- Fonts: use the brand's own only when its licence allows redistribution (such as OFL); otherwise pick the closest freely available one.
- Keep a note of where each value came from.

## 3. Video style

How the story moves: a screen recording of a story they like, or a shared URL of one.

- Recording → sample frames and look at them, for example as contact sheets:
  ```bash
  ffmpeg -i <video> -vf "fps=1,scale=320:-1,tile=8x2" <tmp>/sheet%02d.png
  ```
- Shared URL → fetch the page or screenshot it. A video site that won't download → ask for a screen recording or screenshots.
- Note what you see: background, how text appears, pacing, list layouts, transitions, chrome (progress, buttons).
- Copy the structure and feel only. Leave out the other product's logos, brand name, music and anything personal in the recording (names, notifications, contacts, songs).

## 4. Plan before building

Before you build anything, lay out the story and get the user's go-ahead.

1. **Extract the slides from the reference wrap.** Go through the whole recording or URL and list every slide in order, intro and outro included. For each one, note its type (a big number, a top-5 list, a comparison, a personality or a summary card, for example), its layout, and how it comes in and goes out. Take timestamps or frame numbers so each slide can be found again.
2. **Recommend an order.** Match the user's stats to those slide types and show the plan as one table:

   | # | Stat | Slide | Description | Why it works |
   |---|------|-------|-------------|--------------|
   | 1 | Commits this year: 1,204 | Big number (ref. 0:04) | The number counts up on a full-bleed colour | A single striking figure hooks the viewer |

   - **Stat:** the figure and its source note from section 1, or "editorial" for playful text.
   - **Slide:** the reference slide type it reuses, with its timestamp.
   - **Description:** one short line on what the viewer sees.
   - **Why it works:** one short line on why this stat suits this slide and this place in the order, covering both the pacing (hook, build, peak, close) and the fit (lists for rankings, big numbers for totals).
3. Under the table, list any stats you left out and any reference slides you didn't use, each with one line saying why.
4. Ask the user to approve the plan or suggest changes, and say what they can change: reorder rows, move a stat to another slide, add or drop a stat or a slide, or reword a description. They can say it in their own words, such as "swap 3 and 5" or "open with the streak instead".
5. Apply their changes and show the whole updated table, marking the rows that changed. If a change breaks something, say so in one line and suggest a fix. Examples: a stat with no source, a slide type that doesn't fit the stat, or a weaker hook.
6. Repeat until they approve. Generate the story only after that.
