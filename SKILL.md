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
