---
name: wrapped
description: Use when someone types "/wrapped" or asks for a "Wrapped", a year-in-review story, or a Spotify-Wrapped-style recap of any stats (a team, a project, a community, a hobby). Collects four inputs (the stats, a brand style, a video style, and optional background music, generated when none is given) and makes a story from them.
argument-hint: [stats source] [brand website or design system] [style video or URL] [music file, genre, or none]
---

# Wrapped

Turn any stats into a Wrapped-style story. It takes four inputs: the **stats** say what the story shows, the **brand style** says how it looks, the **video style** says how it moves, and the **background music** says how it sounds. How the story is built is up to you.

Keep the stats (with their sources), brand values, style notes and music as data separate from the rendered output, each in its own file, so figures can be checked, text edited and the music swapped without rebuilding the design.

Ask in one message for whichever of the four the user hasn't given. Music is optional: say that with no preference you will generate an original track.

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

## 4. Background music

How the story sounds: an audio file, a genre or mood, or "no music". Optional.

- Audio file → use it only if the user made it or it is licensed for this use (royalty-free, or Creative Commons with the credit it asks for). Keep a note of its title, artist, licence and source. Never use the reference video's music or a commercial song.
- Genre or mood, or no preference → generate an original track in code with the Web Audio API, synthesised live in the page with no samples: drums from pitched sine waves and filtered noise, bass, chords and leads from oscillators and filters. With no preference, pick a genre that suits the brand and the story, and say that the choice is editorial. Genres that synthesise well:

  | Genre | Tempo | Suits |
  |---|---|---|
  | Synth-pop / nu-disco | 110–125 BPM | Most stories, the default |
  | Chiptune | 120–140 BPM | Developer, gaming or tech stories |
  | Future bass | 140–150 BPM, half-time | A big peak reveal |
  | Lo-fi beats | 70–90 BPM | Personal or hobby stories |
  | Cinematic build | Any | Milestone years |

  Leave out lyrics, and anything dark or aggressive.
- Score it to the story. Give each slide an energy from 0 to 4, where higher adds layers (pad, then drums and bass, then claps and arpeggios, then a lead hook). Add cues where they help: a riser on the slide before a reveal, an impact on the reveal, a chime on the outro. Build through the story, peak on the biggest reveals, and soften at the close.
- Keep the music in its own file: the mode (track or generated), the track's credit and licence or the genre, tempo, chords and hook, and each slide's energy and cue. The player reads it, so a licensed track can later replace the generated one without touching the story.
- Browsers block sound that starts by itself. Start muted, with a clear "Turn sound on" button on the first slide and a sound toggle in the chrome; start the audio only from that tap. Follow pause, press-and-hold and a hidden tab. Keep the peaks under clipping, with a limiter on generated music.

## 5. Plan before building

Before you build anything, lay out the story and get the user's go-ahead.

1. **Extract the slides from the reference wrap.** Go through the whole recording or URL and list every slide in order, intro and outro included. For each one, note its type (a big number, a top-5 list, a comparison, a personality or a summary card, for example), its layout, and how it comes in and goes out. Take timestamps or frame numbers so each slide can be found again.
2. **Recommend an order.** Match the user's stats to those slide types and show the plan as one table. Above it, say in one line what the music will be: the supplied track, or the generated genre and tempo.

   | # | Stat | Slide | Description | Music | Why it works |
   |---|------|-------|-------------|-------|--------------|
   | 1 | Commits this year: 1,204 | Big number (ref. 0:04) | The number counts up on a full-bleed colour | Energy 3, impact | A single striking figure hooks the viewer |

   - **Stat:** the figure and its source note from section 1, or "editorial" for playful text.
   - **Slide:** the reference slide type it reuses, with its timestamp.
   - **Description:** one short line on what the viewer sees.
   - **Music:** the slide's energy (0–4) and any cue (riser, impact, chime). With a supplied track, the part of the track it lands on, or "—".
   - **Why it works:** one short line on why this stat suits this slide and this place in the order, covering both the pacing (hook, build, peak, close) and the fit (lists for rankings, big numbers for totals).
3. Under the table, list any stats you left out and any reference slides you didn't use, each with one line saying why.
4. Ask the user to approve the plan or suggest changes, and say what they can change: reorder rows, move a stat to another slide, add or drop a stat or a slide, reword a description, or change the music's genre, energy or cues. They can say it in their own words, such as "swap 3 and 5" or "open with the streak instead".
5. Apply their changes and show the whole updated table, marking the rows that changed. If a change breaks something, say so in one line and suggest a fix. Examples: a stat with no source, a slide type that doesn't fit the stat, or a weaker hook.
6. Repeat until they approve. Generate the story only after that.
