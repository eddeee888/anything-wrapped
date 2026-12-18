# anything-wrapped

A Claude Code skill that turns any stats into a Wrapped-style story. Type `/wrapped` and give it four things:

1. **Stats**: what the story shows.
2. **Brand style**: how it looks.
3. **Video style**: how it moves.
4. **Background music** (optional): how it sounds. Give a track you have the rights to or a genre; with neither, Claude generates an original soundtrack in the page.

[`SKILL.md`](SKILL.md) explains how Claude reads each one. How the story is built is left to Claude.

## Install

Needs [Claude Code](https://claude.com/claude-code).

If your video style is a screen recording, also install [ffmpeg](https://ffmpeg.org/download.html), which samples frames from it. A shared URL doesn't need it.

- macOS: `brew install ffmpeg` (needs [Homebrew](https://brew.sh))
- Windows: `winget install Gyan.FFmpeg`
- Debian or Ubuntu: `sudo apt install ffmpeg`

Check it with `ffmpeg -version`.

Then install the skill:

```bash
git clone https://github.com/eddeee888/anything-wrapped ~/.claude/skills/wrapped
```

## Use

In Claude Code:

```
/wrapped
```
