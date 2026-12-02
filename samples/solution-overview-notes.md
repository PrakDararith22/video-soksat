# Solution Overview — slide 7

**Composition:** `SolutionOverview`
**File:** `out/solutions/solution-overview.mp4`
**Spec:** 1920×1080 · 60fps · 36.0s · 2160 frames · silent · 16:9
**Status:** v3 — cow + connectivity + phone alert + native call. No 3D models.

## What it shows

The sensing stack, not the app — three signals become one understanding:

1. **0–3.1s** — title: “ពីការវាស់វែង ទៅការយល់ដឹង”, faint brand mark
2. **3.1–11.4s** — cow with smart collar: breathing, blink, ear flick and tail
   swing; two instrument tiles encode IMU activity (62%) and temperature (39.8°C)
3. **10.9–19.1s** — the same cow on the weigh platform: 0→210 kg counter,
   live-weight chip, 7-day chart
4. **18.7–26.7s** — field→cloud journey: the inputs travel over LoRa to a gateway
   (callout: no mobile internet needed, works in remote areas), then to the cloud,
   then into a six-row insight list: temperature, weight, daily gain,
   activity, disease risk, estrus
5. **26.7–34.1s** — phone: alert for #KH-007, disease-insight panel
   (fever / infection risk), a summary prepared for the vet, and an in-app
   “call nearby vet” CTA. The call goes to an **independent/private vet**, not a
   SOKSAT vet, and opens the phone’s native call screen (calling → connected)
6. **34.1–36s** — brand end card with CTA

The cow and the weigh platform are **2D vector illustrations** drawn inline in
`SolutionOverview.tsx`, matching the `HowItWorks` visual language. All cow motion
(breath, blink, ear flick, tail) and the platform slide-in are frame-derived; no
`useFrame`, no CSS animation. The app/farmer UI is left to the neighbouring slides;
the gateway and cloud are part of this story.

## Design system

- **One subject, two measurements:** the same cow stays on screen from chapter 01
  into 02, so the collar and the platform read as one system rather than two props.
- **Chapter rail** top-right: 01 កូឡា / 02 ស្ថានីយ / 03 ការតភ្ជាប់, with a
  frame-driven progress bar per chapter. Gives the 30s a spine and shows position.
- **Paper & Ink palette** (`src/lib/paper.tsx`): cream paper, navy ink, deep teal.
  The old decorative wave bed is gone; the stage uses a warm halo, a faint
  technical grid, and soft contact shadows instead.
- **Editorial left column** (x=120, ~660 wide) with a consistent type scale:
  92px Khmer display, 25px body, 17–19px labels, tabular Archivo numerals.
- **Instrumentation, not tables:** the activity percentage is encoded as filled
  meter bars; temperature sits on a 38–42°C gauge; weight gets a drawn 7-day
  chart with day framing.
- **Connectivity beat:** the gateway is drawn as a **LoRa radio mast** (antenna,
  solar panel, enclosure, radio arcs), not a labelled box; LoRa labels the field
  link from the sensors, and “UPLINK” labels the gateway→cloud hop. The cloud is a
  card with a database glyph. Data moves as looping packets along dotted cubic
  paths; the dashes march by frame offset.
- **Remote-area promise** sits under the gateway as its own card: “មិនត្រូវការអ៊ីនធឺណិត
  ទូរស័ព្ទ / ដំណើរការនៅតំបន់ដាច់ស្រយាល” (no mobile internet / works in remote areas).
- **Insight list:** six text rows, each with a label, metric, short detail and a
  status chip. No charts or sparklines — the numbers and states carry the story.
  Each row states the actual condition (អប្រក្រតី / ថយចុះ / ខ្ពស់ / ដល់ពេល).
- **Phone beat:** hand-held phone with alert banner, signal rows, 7-day
  temperature trend, disease-insight panel, and a “summary for the vet” card that
  shows as sent. The in-app call CTA contacts a **private/independent vet**, not a
  SOKSAT vet, and opens the native call screen (calling → connected).
- **Flow diagram** uses frame-derived cubic paths and travelling packets; no CSS
  animation, no `useFrame`.
- **Accessibility:** body text darkened to `#46505F` (≈7:1 on paper), labels ≥14px,
  the old 10–11px grey kickers raised and darkened for projector legibility.
- **Render target:** headless Linux uses SwiftShader (`--gl=swangle`), set in
  `remotion.config.ts`; ANGLE could not create a WebGL context on this machine.

## Values shown (illustrative)

- 62% activity
- 39.8°C temperature
- 210 kg weight (208 kg in the alert example)
- Activity down 28% vs last week
- Daily gain −0.3 kg/day
- Estrus window 24–36 hours
- High temperature 39.8°C, weight loss 2 kg, estrus due
- Vet summary + private-vet call are illustrative UI

Confirm or replace these before presenting; the video must not contradict the
field-test slide.

## Editing the cow

`CowIllustration` is an inline SVG (viewBox 520×360) scaled to 700×485 on screen.
The body group carries the breathing bob; the head group adds a slight bob/tilt;
the eye is an ellipse that closes for ~9 frames every 260; the ear rotates on an
occasional flick; the tail swings continuously. The collar is the vertical teal
band at the neck with the sensor pod (teal LED + signal arcs).

`PlatformIllustration` (viewBox 960×320) supplies the deck, load cells, legs and
the 210.0 KG display. It slides up 72px under the hooves when chapter 02 enters.
Keep the hooves at y≈724 on screen if you move either illustration.

## Slide placement

Designed as a **full 16:9 slide video**. If it replaces a panel inside slide 7
instead, render a smaller safe-area version (keep text inside the middle 80%).
