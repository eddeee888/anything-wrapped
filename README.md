# anything-wrapped

An agent skill that turns any stats into a Wrapped-style story. Type `/wrapped` and give it four things:

1. **Stats**: what the story shows.
2. **Brand style**: how it looks.
3. **Video style**: how it moves.
4. **Background music** (optional): how it sounds. Give a track you have the rights to or a genre; with neither, the agent generates an original soundtrack in the page.

[`SKILL.md`](SKILL.md) explains how the agent reads each one. How the story is built is left to the agent.

It's written for [Claude Code](https://claude.com/claude-code), and works with any agent that supports the Agent Skills format (a folder with a `SKILL.md`). The agent needs to see images, run shell commands, fetch web pages and write files.

## Install

If your video style is a screen recording, install [ffmpeg](https://ffmpeg.org/download.html), which samples frames from it. A shared URL doesn't need it.

- macOS: `brew install ffmpeg` (needs [Homebrew](https://brew.sh))
- Windows: `winget install Gyan.FFmpeg`
- Debian or Ubuntu: `sudo apt install ffmpeg`

Check it with `ffmpeg -version`.

Then install the skill. For Claude Code:

```bash
git clone https://github.com/eddeee888/anything-wrapped ~/.claude/skills/wrapped
```

For another agent, clone it into the folder where that agent loads skills from, as its documentation describes.

## Use

In Claude Code:

```
/wrapped
```

In another agent, start it the way that agent runs skills, or ask for "a Wrapped story" of your stats.
