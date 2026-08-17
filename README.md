# Muhammad Sultan — portfolio

Static GitHub Pages site. No build step. Open `index.html` locally, or host as **[apogee4286.github.io](https://apogee4286.github.io)** (free).

## Local preview

Python's server is enough (ES modules and video need HTTP, not `file://`):

```bash
cd /path/to/this/repo
python3 -m http.server 8080
```

Then open `http://localhost:8080`. Diagrams load Mermaid from jsDelivr; you need network for those.

## Publish (you run this)

GitHub no longer accepts account passwords for `git`/`gh`. Use a browser login or a PAT.

```bash
gh auth login
git init
git add -A
git status   # confirm no .splat, no pptx, no tower originals, no secrets
git commit -m "Initial portfolio site."
gh repo create apogee4286.github.io --public --source . --remote origin
git branch -M main
git push -u origin main
```

In the repo: **Settings → Pages → Deploy from a branch → `main` / root**.
Site URL: `https://apogee4286.github.io`

Optional: add a profile README in a second repo named `apogee4286` that links to that URL.

## What this repo is allowed to contain

- HTML/CSS/JS and compressed `assets/` (stills, short GIFs, 720p MP4s, CV PDF)
- High-level descriptions of Kodifly work (SpatialSense, SmartEye, road safety)

## What must stay out of git

- `tower/*.splat` and source 4K stills / raw MP4s
- The internal slide deck
- Kodifly source, RTSP URLs, device IDs, site codes
- Any password or token

## Page

Single `index.html`: 3DGS first, then site/road vision. Contact is in the header.
