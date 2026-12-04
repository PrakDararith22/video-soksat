# Soksat — software explainer videos

Programmatic, 1920×1080 / 60fps video for the Soksat cattle-health platform,
built with **Remotion + React Three Fiber** (`@remotion/three`). Every pixel —
3D stage, app UI, charts, typography — is code, and every frame is deterministic.

**Current deliverables (2 Dec 2026):** `out/solutions/solution-overview.mp4`
(30.0s, slide 7 — sensing stack) and `out/solutions/how-it-works.mp4` (37.0s,
slides 8–9 — field-to-phone journey, ending with the vet call and the cow
saved). Both silent. See the solution sections below.

| Composition | ID | Length | Story |
|---|---|---|---|
| Pitch & pain point | `ProblemToSolution` | 55 s (3300f) | old manual workflow fails → Soksat reveal → before/after metrics → feature tiles |
| Product walkthrough | `ProductWalkthrough` | 55 s (3300f) | floating browser demo: dashboard → herd table → animal detail with alert → phone alert |
| Solution overview | `SolutionOverview` | 36 s (2160f) | slide 7: cow + collar + weigh platform → gateway → cloud → insights → phone alert + native call |
| How it works | `HowItWorks` | 37 s (2220f) | slides 8–9: cow → LoRa gateway → platform chart → phone alert → call the vet → cow saved |
| Software demo | `SoftwareDemo` | 60 s (3600f) | real management UI: dashboard → alerts → alert review → tasks → follow-ups → monitoring → phone |

## Commands

```bash
bun install
bun run studio            # Remotion Studio preview

bun run render:problem    # out/problem-to-solution.mp4
bun run render:walkthrough# out/product-walkthrough.mp4
bun run render:all        # both, sequentially
bun run render:solution   # 30s solution overview → out/solutions/
bun run render:how        # 30s how-it-works journey → out/solutions/
bun run render:demo       # 60s real-software tour → out/software-demo.mp4

bun run typecheck
```

## Solution overview (slide 7)

`SolutionOverview` — 1920×1080, 60fps, 36.0s (2160 frames), silent. The sensing
stack told through one cow: it wears the smart collar (IMU + temperature), then
stands on the weigh platform (210 kg). Its data travels over LoRa to a gateway —
no mobile internet needed in remote areas — then to the cloud, where it resolves
into four tracked conditions: high temperature, weight loss, activity down and
estrus, a derived disease-risk flag and daily weight gain. The final beat puts the alert in a
farmer's hand: the app shows the alert, disease insight and a summary prepared
for the vet, with a call-vet CTA that contacts an **independent/private vet**
(not a SOKSAT vet) and opens the phone’s native call screen. Built around a
chapter rail (01–04), instrument readouts, a 7-day weight chart, a LoRa radio
mast, an animated field→gateway→cloud flow, and a hand-held phone beat.
Output: `out/solutions/solution-overview.mp4`. Notes and model-swap
instructions live in `samples/solution-overview-notes.md`.

Re-render from `video/`: `bun run render:solution`. Source:
`src/solutions/SolutionOverview.tsx`, registered at 1800 frames in `src/Root.tsx`.

**Beat map (30s)**

| Frames | Seconds | Beat |
|---|---|---|
| 0–186 | 0–3.1 | title “ពីការវាស់វែង ទៅការយល់ដឹង” |
| 186–684 | 3.1–11.4 | 01 cow + smart collar — instrument tiles (IMU 62%, 39.8°C) |
| 656–1144 | 10.9–19.1 | 02 cow on weigh platform — 210 kg counter + 7-day chart |
| 1120–1602 | 18.7–26.7 | 03 field data → LoRa radio gateway (no mobile internet) → cloud → 6-row insight list |
| 1602–2048 | 26.7–34.1 | 04 phone — alert, disease info, vet summary, private-vet call |
| 2048–2160 | 34.1–36.0 | end card + CTA |

Verified with stills at frames 140 / 300 / 680 / 960 / 1440 / 1700 / 1960 (`out/stills/s30-v2-*.png`).

## How it works (slides 8–9)

`HowItWorks` — 1920×1080, 60fps, 37.0s (2220 frames), silent. One continuous
horizontal world on the Paper & Ink palette; the camera pans station to
station while the dotted data path draws ahead of it. The story closes on the
farmer's phone: alert → **call the vet** → **cow saved**. Output:
`out/solutions/how-it-works.mp4`. Notes and art-swap instructions live in
`samples/how-it-works-notes.md`.

Re-render from `video/`: `bun run render:how`. Source:
`src/solutions/HowItWorks.tsx`, registered at 2220 frames in `src/Root.tsx`.

**Beat map (37s)**

| Frames | Seconds | Beat |
|---|---|---|
| 0–340 | 0–5.7 | title “ពីវាល ដល់ដៃអ្នក” + cow; 39.8°C / 62% chips |
| 340–450 | 5.7–7.5 | pan to LoRa gateway |
| 470–800 | 7.8–13.3 | gateway; packets leave the collar, path draws to antenna |
| 800–910 | 13.3–15.2 | pan to platform |
| 940–1270 | 15.7–21.2 | #KH-007 chart draws → 39.8°C over 39.2°C threshold → alert row |
| 1270–1380 | 21.2–23.0 | pan to farmer |
| 1340–1588 | 22.3–26.5 | notification, readings, herd peek; CTA “ហៅពេទ្យសត្វ” tap |
| 1588–1812 | 26.5–30.2 | vet call screen: dialing → connected + call timer |
| 1812–2145 | 30.2–35.8 | cow saved: check, mini cow, temp counts 39.8 → 38.9°C, “ធម្មតា” |
| 2145–2220 | 35.8–37.0 | end card crossfade “ដឹងមុនពេលយឺតពេល” |

Verified with stills at frames 200 / 420 / 700 / 860 / 1100 / 1260 / 1320 /
1520 / 1600 / 1700 / 1780 / 1860 / 1950 / 2100 / 2175 (`out/stills/h30-*.png`).

## Software demo (60 s)

`SoftwareDemo` — 1920×1080, 60fps, 60.0s (3600 frames), silent. A tour of the
**shipped management app**, not a redrawn mock: every screen is a real 1440px
capture taken from the running app (`~/pramanak/soksat-app/soksat-management-frontend`,
captured under `design/DEMO2/`), staged in the shared browser chrome with a
cursor, callouts and a chapter rail. The KH-004 thread stays coherent across
screens: dashboard → alerts (critical filter) → alert review → tasks →
follow-ups → monitoring → farmer's phone. Output: `out/software-demo.mp4`.
Source: `src/solutions/SoftwareDemo.tsx`.

**Beat map (60s)**

| Frames | Seconds | Beat |
|---|---|---|
| 0–270 | 0–4.5 | intro — mark, “សុខសត្វ”, “ការបង្ហាញកម្មវិធី” |
| 270–800 | 4.5–13.3 | 01 “ថ្ងៃនេះ” — attention band, KPIs, 7-day chart, work queue |
| 800–1300 | 13.3–21.7 | 02 alerts — 33 open, 1 critical; open KH-004 |
| 1300–1840 | 21.7–30.7 | 03 review — 40.3°C vs 39.5°C, device CLR-1004, acknowledge |
| 1840–2200 | 30.7–36.7 | 04 tasks — KH-004 completed by the farmer |
| 2200–2530 | 36.7–42.2 | 05 follow-ups — KH-004 due, owner and source alert |
| 2530–3010 | 42.2–50.2 | 06 monitoring — temperature, activity, weight 287.2 kg |
| 3010–3400 | 50.2–56.7 | 07 phone — the work queue and KH-004 alert on mobile |
| 3350–3600 | 55.8–60.0 | end card — “ដឹងមុនពេលយឺតពេល”, soksat.app |

Screenshots live in `public/software-demo/`. Re-capture from the app repo after
a UI change (Playwright, 1440×900, Khmer locale), then `bun run render:demo`.
Verified with stills at frames 430 / 950 / 1500 / 2000 / 2350 / 2750 / 3260.

Single still (fast visual QA):

```bash
bunx remotion still src/index.ts ProblemToSolution out/stills/frame-450.png --frame=450
```

Rendering uses the ANGLE Chromium GL renderer (`remotion.config.ts`), H.264
`yuv420p`, JPEG frames at 95 quality.

## Layout

```
src/
  index.ts                 registerRoot
  Root.tsx                 Composition registry  ← register new compositions here
  theme.ts                 Soksat tokens + video-only luminance variants
  lib/
    fonts.ts               Noto Sans Khmer (UI) + Space Grotesk (numerals/IDs)
    anim.ts                progress/spring/cursor helpers, Khmer numerals
    paper.tsx              Paper & Ink palette, SpringText, grain, vignette
  components/
    Backdrop3D.tsx         ThreeCanvas stage: grid shader, particles, rings
    Logo.tsx               official Soksat mark paths + lockup
    BrowserFrame.tsx       browser + phone chrome (design space 1440×900 / 390×844)
    ui.tsx                 Reveal, WordReveal, Counter, Cursor, Callout,
                           LineChart, Grain, Vignette, StageFrame
    app/AppChrome.tsx      Soksat app shell (sidebar, top bar, KPIs, chips)
    app/screens.tsx        Dashboard, Herd, Cattle detail, Phone screens
  compositions/
    ProblemToSolution.tsx
    ProductWalkthrough.tsx
  solutions/
    SolutionOverview.tsx   30 s slide 7 — cow + sensing stack
    HowItWorks.tsx         37 s slides 8–9 — 2D field-to-phone story
    SoftwareDemo.tsx       60 s real-software tour (screenshots in public/)
```

## Non-negotiable rules (from the brief)

- **No `useFrame`, no `requestAnimationFrame`.** All motion derives from
  `useCurrentFrame()` / `useVideoConfig()` via `interpolate`, `spring`,
  `Easing`. The 3D scene receives `frame` as a prop.
- **`<ThreeCanvas>` with explicit `width={1920} height={1080}`** — see
  `Backdrop3D`.
- Copy is **Khmer only**. Khmer numerals (០–៩) in KPI tiles; Latin digits in
  tables, chart axes and IDs, matching the app convention.
- Design tokens come from `App/frontend/src/common/theme/themePrimitives.ts`.
  `src/theme.ts` adds only luminance-shifted teal variants for dark-stage glow.

## Timing maps

To retime a beat, look for the `start` / `end` numbers in the composition.

**ProblemToSolution**

| Frames | Beat |
|---|---|
| 0–300 | cold open: “ហ្វូងសត្វរបស់អ្នក កំពុងលាក់បញ្ហា” |
| 250–800 | “ការងារដោយដៃ” + three pain cards |
| 690–990 | cards break apart (shards + shake) |
| 878–1230 | Soksat reveal + tagline |
| 1206–2200 | before/after rows + summary chips |
| 2200–2804 | four feature tiles |
| 2800–3300 | end card `soksat.app` |

**ProductWalkthrough**

| Frames | Beat |
|---|---|
| 0–280 | hero type, browser flies in at 244 |
| 300–1030 | dashboard: KPI counters, chart draw, cursor → herd nav |
| 1010–1750 | herd table, cursor selects `#KH-007` at 1490 |
| 1730–2444 | animal detail, chart highlight at 1900, alert toast, zoom 1950–2450 |
| 2470–3070 | phone floating with alert + map; browser drops away |
| 3050–3300 | end card |

## Adding a composition

1. Create `src/compositions/<Name>.tsx` or `src/solutions/<Name>.tsx` exporting
   a component. Reuse `Backdrop3D`, `Grain`, `Vignette`, `StageFrame`, `Kicker`,
   `WordReveal`, `Callout`, `SpringText`, the Paper & Ink palette and the app
   screens.
2. Register it in `src/Root.tsx`:
   ```tsx
   <Composition id="<Name>" component={<Name>} durationInFrames={1800} fps={60} width={1920} height={1080} />
   ```
3. Add a script to `package.json` (`render:<slug>`) if you want a one-word render.
4. Slide videos are 30 s (1800f); standalone explainers run 45–60 s
   (2700–3600f) at 60 fps.

## Render times (reference)

Stills render in ~10–20 s each including bundling. A full 55 s video at 1080p60
takes several minutes on a desktop GPU; `--concurrency` defaults to half the
CPU cores.
