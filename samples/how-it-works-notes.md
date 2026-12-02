# How It Works — slides 8–9

**Composition:** `HowItWorks`
**File:** `out/solutions/how-it-works.mp4`
**Spec:** 1920×1080 · 60fps · 37.0s · 2220 frames · silent · 16:9
**Status:** first version, flat 2D vector (Paper & Ink palette). Swap in real
hardware photos/models when available.

## What it shows

One continuous horizontal journey, station to station, with the data path
drawing ahead of the camera. The story closes on the farmer's phone and ends
with the cow saved:

1. **0–5.7s** — title “ពីវាល ដល់ដៃអ្នក” + cow with smart collar; two sensor
   chips count up: 39.8°C and 62% activity.
2. **5.7–13.3s** — LoRa gateway: pulses leave the collar, green path arc draws
   to the antenna as the station copy arrives.
3. **13.3–21.2s** — Soksat platform card: #KH-007 temperature curve draws to
   39.8°C, crosses the 39.2°C warning line, alert row fires.
4. **21.2–26.5s** — farmer with phone: buzz, notification, live readings,
   herd peek (#KH-007 hot, #KH-012 normal); CTA **“ហៅពេទ្យសត្វ”** appears
   and taps.
5. **26.5–30.2s** — vet call screen: “កំពុងហៅ…” → **“បានភ្ជាប់”** with a call
   timer; case chip (#KH-007 · 39.8°C) and location stay visible.
6. **30.2–35.8s** — **cow saved**: teal check + mini cow, “គោ #KH-007
   បានសង្គ្រោះ”, temperature counts down 39.8 → 38.9°C and lands on “ធម្មតា”.
7. **35.8–37.0s** — quote “ដឹងមុនពេលយឺតពេល” + logo / soksat.app.

The step tracker at the bottom (01 measure → 02 transmit → 03 analyse →
04 notify → 05 rescue) stays in sync with the story; departed station copy
fades so each shot stays clean.

## Values shown (illustrative — confirm before presenting)

- 39.8°C temperature · 39.2°C warning threshold · 38.9°C after treatment
- 62% activity
- #KH-007 (alerting) · #KH-012 38.4°C (normal)
- Vet: “លោក សុភាព · កំពង់ឆ្នាំង · 12 គ.ម.” (placeholder identity)
- Herd count is deliberately omitted; the phone shows only two rows.

## QA fixes applied in this pass

- Moved station-3 copy clear of the chart card (heading was overlapping the
  39.8°C badge and LIVE label).
- Rerouted the cloud → phone path above the card so it no longer cuts through
  station-3 text.
- Station copy and the chart card now fade out as the camera departs
  (no ghost columns in the next shot); station-1 chips fade after the pan.
- Background herd cow moved to the left of the hero cow (was intersecting the
  gateway tower).
- Sky clouds kept below the header band so they never sit under the brand
  tagline.
- Step tracker reveals each step at the frame it becomes active, so the active
  dot never disappears mid-glide.
- Copy: “ស៊ីញ៉ាល” (signal), “ផ្ញើទៅវេទិកា” (forward to platform), “ដូចម្តេច”.
- Phone lower half filled with live readings, herd peek and tab bar.
- **Story extension:** notification → CTA “ហៅពេទ្យសត្វ” (with tap ring) →
  vet call screen (dialing → connected + timer) → saved screen (check badge,
  mini cow, temperature counting down to 38.9°C / “ធម្មតា”, home tab active).
  Added step **05 ការសង្គ្រោះ** to the tracker and a second station title
  “ហៅពេទ្យសត្វ — ព្យាបាលទាន់ពេល”. Film extended 30 → 37s (2220 frames).

## Swapping in real hardware art

Everything is flat SVG/CSS in `src/solutions/HowItWorks.tsx`:

- `Cow` — single component, `bg` prop for the faded herd companion.
- `Gateway` — tower + cabinet SVG with animated RX arcs.
- `PhoneAlert` — plain HTML/CSS phone; the chart is `FeverChart` (SVG).
- Photos/renders can replace the SVGs in place; keep the anchor points
  `COLLAR`, `TIP`, `CLOUD_C`, `PHONE_C` matching the new art so the journey
  path and packets stay attached.

## Slide placement

Designed as a **full 16:9 slide video** for the system/architecture section.
Silent loop; the 15-second cut is listed in `how-it-works-approach.md` §3 if a
faster slide is needed.
