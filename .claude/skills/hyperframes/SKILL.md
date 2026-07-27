---
name: hyperframes
description: Render HTML/CSS scenes into deterministic MP4 videos with HeyGen's HyperFrames. Use to generate marketing/explainer/motion-graphic videos programmatically (from HTML + GSAP/CSS/Lottie timelines) instead of a video editor — e.g. a hero explainer clip for a website. Requires Node 22+ and FFmpeg.
---

# HyperFrames (HTML → MP4)

Open-source renderer that turns an HTML composition with **seekable** animation timelines into a frame-accurate MP4. Built to be driven by agents. Not a website runtime library — it's a build/authoring tool; you ship the resulting `.mp4`, not the renderer.

## Requirements (check first)
- **Node.js ≥ 22** (`node -v`).
- **FFmpeg on PATH** (`ffmpeg -version`). On Windows: `winget install Gyan.FFmpeg` (a fresh shell may be needed for PATH; otherwise call ffmpeg by full path / set `PATH`).
- Headless Chrome is bundled by the engine (first render downloads it — expect a slow first run).
- Keep it **out of the Next app's dependencies** — install in a separate folder (e.g. `D:\observesmart\video`) so Chromium/FFmpeg tooling never bloats the site bundle. Copy the output MP4 into `web/public/`.

## Install & scaffold
```bash
mkdir video && cd video
npm init -y
npm i hyperframes
npx hyperframes init            # scaffolds a starter composition (index.html + config)
npx hyperframes preview         # live browser preview with reload
npx hyperframes render          # → MP4
```

## Composition HTML (the key contract)
A standard HTML file. The stage element declares id + dimensions; animated elements are marked `class="clip"` with `data-start` / `data-duration` (seconds). GSAP timelines are **paused** and stored on `window.__timelines[<composition-id>]` — HyperFrames seeks them frame-by-frame (this is why animation must be seekable, not real-time).

```html
<div id="stage" data-composition-id="demo" data-start="0" data-width="1280" data-height="720">
  <h1 id="title" class="clip" data-start="0" data-duration="6" data-track-index="0">Your Title</h1>

  <script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
  <script>
    const tl = gsap.timeline({ paused: true });      // MUST be paused
    tl.from("#title", { opacity: 0, y: 40, duration: 0.8 }, 0.5);
    window.__timelines = window.__timelines || {};
    window.__timelines.demo = tl;                    // key = data-composition-id
  </script>
</div>
```

Timing attributes: `data-start` (begin, s), `data-duration` (length, s), `data-track-index` (audio/video layer order), `class="clip"` (marks seekable elements). Total duration = the longest clip/track. `data-width`/`data-height` set dimensions; FPS defaults to 30 (CLI flag to change).

## Node library alternative
```js
import { Producer } from "@hyperframes/producer";
const producer = new Producer({ input: "./index.html", output: "./output.mp4", width: 1280, height: 720, fps: 30 });
await producer.render();
```
Prefer the CLI (`npx hyperframes render`) unless you need to script many renders — the exact Producer package/export can vary by version, so verify against the installed package before relying on it.

## Embedding the result on a site
```tsx
<video src="/hero-proximity.mp4" autoPlay muted loop playsInline poster="/hero-poster.png" className="w-full rounded-[20px]" />
```
Always `muted` + `playsInline` for autoplay to work on mobile; provide a `poster` for first paint; keep clips short (5–10s) and loop.

## Gotchas
- **Timelines must be `paused`** and stored on `window.__timelines[id]`; a live/auto-playing timeline renders wrong because the engine seeks it.
- Any animation must be **deterministic & seekable** — GSAP, CSS animations, WAAPI, Lottie, Three.js. Avoid `Math.random()`/`Date.now()`-driven motion (non-reproducible across frames).
- **First render is slow** (Chromium download + frame capture + FFmpeg encode). Subsequent renders are faster.
- If `ffmpeg` isn't found mid-render, it's a PATH issue — open a new shell after install, or point the tool at the ffmpeg binary explicitly.
- Self-contained assets render most reliably; if you reference fonts/images, make sure they load headlessly (data URIs or local files are safest).

## Where this fits
Good for: hero explainers, "how it works" motion graphics, branded short-form clips, slide-style videos. Not for: interactive UI (use React/Framer Motion), or anything that must respond to user input (video is baked).
