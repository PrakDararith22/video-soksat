# Soksat pitch-deck video plan

**Deadline: ≈ 12 Dec 2026 (10 days from 2 Dec).**
Goal: every slide that needs motion has a finished, silent-or-voiced MP4 that can be
dropped straight into the Canva deck.

---

## 1. What exists today (2 Dec)

| Asset | Status | Notes |
|---|---|---|
| Slide 7 solution overview — `out/solutions/solution-overview.mp4` | ✅ done, 36s (v3) | illustrated cow + weigh platform; silent; illustrative values (62%, 39.8°C, 210 kg) |
| 55s `ProblemToSolution` + `ProductWalkthrough` | ✅ rendered, ⚠ old dark direction | usable as background material, not deck-grade; rebuild only if time allows |
| Khmer voice | ⏸ | gTTS works (robotic); Edge TTS fails on most Khmer lines; **generation on hold — you rejected the last run** |
| Music | ⏸ not approved | none generated |
| Real 3D models (collar, weigh station) | ❌ not supplied | current 3D is Three.js primitives; swap path is ready |
| Architecture / "how it works" video | 📝 approach only | `samples/how-it-works-approach.md`; not built |

## 2. Decisions needed from you (blocking, in priority order)

1. **Slide 7 slot size** — full 16:9 slide video (current render), or a smaller panel
   inside the slide (needs a safe-area re-render)?
2. **Voice: yes or no.** If yes → approve gTTS Khmer female (the only reliable option
   found). If the robotic tone is unacceptable, the deck stays silent and you narrate live.
3. **Real values** — confirm or replace 62% / 39.8°C / 210 kg / estrus status so the
   video never contradicts the field-test slide.
4. **Real 3D models** — if you have them, `.glb` into `video/public/models/`.
   10-day budget: only worth the swap for slide 7 (the hero shot).

## 3. Build queue (what I render, in order)

| # | Video | For slide | Length | Depends on |
|---|---|---|---|---|
| A | Slide 7 final (model swap + optional voice, or as-is) | 7 | 24s (or 15s cut) | decisions 1–4 |
| B | How it works: collar/gateway/data → insight | architecture slide | ~30s | — |
| C | Problem → today's manual workflow fails | problem slide | ~15–20s | — |
| D | App reveal: dashboard → alert (compact cut of walkthrough) | app slide | ~15–20s | — |
| E *(stretch)* | Behaviour-plots video (IMU traces → classification) | behaviour slide | ~15s | only if time remains |

Rule for a pitch deck: **every video ≤ 36s** (slide 7 is 36s because of the phone CTA), silent-safe (narration over it live),
Khmer-only on-screen text, values consistent with the field-test slide.

## 4. Timeline

| Date | Milestone |
|---|---|
| **2–3 Dec** | You make the 4 decisions above; I start A immediately after |
| **3–5 Dec** | A rendered + reviewed; B in progress |
| **5–8 Dec** | B, C, D rendered; you review in deck context |
| **8–10 Dec** | Fixes, final renders, any voice pass, embed into Canva |
| **10–12 Dec** | Buffer: full-deck rehearsal, re-exports, backup copies of all MP4s |

## 5. What I need from you

- The 4 decisions in §2 (one message is enough — e.g. "full 16:9, no voice,
  values are X/Y/Z, models attached").
- The Canva slide numbers that get videos (I have the nine-slide brief; confirm
  which of those actually stay in the final deck).
- If voice is approved: which lines get VO — I'll write the Khmer script for sign-off
  **before** generating any audio.
