# anything-wrapped

A Claude Code skill that turns any stats into a Wrapped-style story page. Type `/wrapped`, give it your stats, a brand to dress them in and a video whose style to follow, and it writes one self-contained HTML file.

## Install

Needs [Claude Code](https://claude.com/claude-code) and Node 18 or newer.

```bash
git clone https://github.com/eddeee888/anything-wrapped ~/.claude/skills/wrapped
```

## Use

In Claude Code:

```
/wrapped
```

Claude asks for the three inputs, writes a project folder and builds `index.html`:

```
wrapped/<name>/
  brand.json        colours, fonts, corner radius
  style.json        background effect, text reveal, pacing
  slides/NN-*.json  one slide each, with its stats and their source
  index.html        the output
```

To rebuild after editing the JSON by hand:

```bash
node ~/.claude/skills/wrapped/build.mjs wrapped/<name>
```

[`SKILL.md`](SKILL.md) lists every field and slide type.

## How it's built

- `template.html`: the story player, light effects, generated music and share card. No libraries.
- `build.mjs`: validates the JSON, embeds fonts and data into the template, writes the page. No dependencies.

The page shows no source notes; they stay in the JSON so every figure can be checked.
