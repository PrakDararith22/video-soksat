# Soksat — “How It Works” slide video

**Assumption:** this is the video that sits in the system/architecture section of the
deck (slides 8–9 + the app slide). It is a 30-second silent loop, 1920×1080, 60fps,
built to be read at slide size. A 15-second cut and an optional Khmer voiceover are
listed below.

Source material: the nine deck screenshots shared on 2026-12-01 (problem, BOM,
app breakpoints, three-step flow, architecture, behaviour plots). No Canva access.

---

## 1. Creative approach

Make the architecture feel physical. One continuous loop follows a single signal from
a cow’s neck and hooves to a farmer’s phone.

- **Style:** the deck’s own Paper & Ink world — cream paper, navy structure, muted
  teal data. Warm, local, credible. No dark UI and no Docker/database logo soup.
- **Not a feature carousel:** three acts only — **Sense → Interpret → Act**.
- **Hardware is the hero:** collar and weigh platform are clean objects, not icons.
  The backend compresses into one “system” layer; the AI layer shows four readable
  outputs; the app is shown as the product.
- **Motion:** calm diagrammatic motion. Data pulses travel along the signal path;
  numbers tick once; the alert is the only red element. No hard cuts.
- **Readable at slide size:** minimum 32px Khmer captions at 1920×1080; safe margin
  100px; keep critical text inside the middle 80% of the frame.
- **Loop-friendly:** starts and ends on the same cream stage, so it can play on
  repeat behind a presenter.

---

## 2. Beat sheet — 30 seconds

| Time | Picture | On-screen Khmer | Voiceover (optional) |
|---|---|---|---|
| 0–4s | Cream stage, waves, mark. Title types in. | **តើសុខសត្វ ដំណើរការដូចម្តេច?**  \nពីវាលស្រែ ដល់ការសម្រេចចិត្ត | សុខសត្វ បំប្លែងទិន្នន័យពីសត្វ ទៅជាការសម្រេចចិត្តដែលអ្នកអាចធ្វើបាន។ |
| 4–10s | Cow on the weigh platform. Collar ring on the neck with a sensor pod. Three callout chips appear: movement, temperature, weight. Pulses leave the collar and the platform. | **ចលនា (IMU)** · **សីតុណ្ហភាព** · **ទម្ងន់** | កូឡាឆ្លាតវៃ វាស់ចលនា និងសីតុណ្ហភាព។ ស្ថានីយថ្លឹងទម្ងន់ វាស់ទម្ងន់រាល់ថ្ងៃ។ |
| 10–13s | The signal leaves the farm: a LoRaWAN gateway on a post, arcs of data, a thin line to a cloud/system block. | **LoRaWAN**  \nទិន្នន័យចេញពីវាល | ទិន្នន័យចេញពីវាល តាមច្រកទ្វារ LoRaWAN ទៅកាន់ប្រព័ន្ធ។ |
| 13–19s | The system/AI layer: four tiles light up with live values. If confirmed, a fifth “estrus” tile joins. | **កម្រិតចលនា**  \n**ការរកឃើញគ្រុន**  \n**គម្លាតទម្ងន់**  \n**ការចាត់ថ្នាក់សុខភាព**  \n(optional: **កំណាត់**) | AI វិភាគចលនា សីតុណ្ហភាព និងទម្ងន់ ដើម្បីរកឃើញគ្រុន ការថយចុះចលនា និងគម្លាតទម្ងន់។ |
| 19–25s | The app: laptop + phone. The herd table highlights **#KH-007**; an alert card opens: 39.8°C. Three-step strip: collar → notification → check. | **#KH-007 · 39.8°C**  \nការជូនដំណឹង  \nពិនិត្យមើល | ពេលសត្វមួយខុសប្រក្រតី អ្នកទទួលបានការជូនដំណឹងភ្លាមៗ នៅលើទូរស័ព្ទ។ |
| 25–30s | Quote centred on cream. Logo and URL settle underneath. | **“ដឹងចាំបាច់មួយណា ត្រូវការការយកចិត្តទុកដាក់”**  \nសុខសត្វ · soksat.app | ដឹងចាំបាច់មួយណា ត្រូវការការយកចិត្តទុកដាក់។ |

### Full voiceover script (Khmer)

1. សុខសត្វ បំប្លែងទិន្នន័យពីសត្វ ទៅជាការសម្រេចចិត្តដែលអ្នកអាចធ្វើបាន។
2. កូឡាឆ្លាតវៃ វាស់ចលនា និងសីតុណ្ហភាព។ ស្ថានីយថ្លឹងទម្ងន់ វាស់ទម្ងន់រាល់ថ្ងៃ។
3. ទិន្នន័យចេញពីវាល តាមច្រកទ្វារ LoRaWAN ទៅកាន់ប្រព័ន្ធ។
4. AI វិភាគចលនា សីតុណ្ហភាព និងទម្ងន់ ដើម្បីរកឃើញគ្រុន ការថយចុះចលនា និងគម្លាតទម្ងន់។
5. ពេលសត្វមួយខុសប្រក្រតី អ្នកទទួលបានការជូនដំណឹងភ្លាមៗ នៅលើទូរស័ព្ទ។
6. ដឹងចាំបាច់មួយណា ត្រូវការការយកចិត្តទុកដាក់។

English gloss: Soksat turns data from animals into decisions you can act on. The smart
collar measures movement and temperature; the weighing station measures weight daily.
Data leaves the field through the LoRaWAN gateway to the system. AI analyses movement,
temperature and weight to detect fever, low activity and weight deviation. When one
animal is abnormal, you get an instant notification on your phone. Know which one
needs attention.

---

## 3. Fifteen-second cut (for a faster slide)

| Time | Beat |
|---|---|
| 0–3s | Title. |
| 3–7s | Cow + collar + weigh platform: movement, temperature, weight. |
| 7–10s | AI tiles light up. |
| 10–13s | Phone alert: #KH-007, 39.8°C. |
| 13–15s | Quote + logo. |

---

## 4. Companion slide copy (for Canva, if the video sits beside text)

- **Title:** ដំណើរការនៃសុខសត្វ
- **Subtitle:** ពីកូឡា និងស្ថានីយថ្លឹងទម្ងន់ ដល់ការជូនដំណឹង នៅលើទូរស័ព្ទ
- **Three labels:** វាស់ (Sense) · វិភាគ (Interpret) · សម្រេចចិត្ត (Act)
- **Closing line:** “ដឹងចាំបាច់មួយណា ត្រូវការការយកចិត្តទុកដាក់”
- **Caption:** រូបភាពឧបករណ៍ជាគំរូសម្រាប់បង្ហាញ។

---

## 5. What must be confirmed before building

1. **Estrus:** include as a live fifth output, or label it as a future capability?
   The architecture slide does not show it; I will not imply it ships unless confirmed.
2. **Behaviour classes:** standing, walking, grazing only — or also eating, resting,
   ruminating? The video will only animate classes that are real.
3. **Temperature sensor:** non-contact IR or contact sensor on the collar? The BOM
   lists both.
4. **Weigh platform:** stand-still platform (as in slide 8) or walk-through? Does it
   identify the cow automatically via the collar/RFID?
5. **Hardware visuals:** photos or renders of the collar, gateway and platform? If
   not, I will build stylised 3D stand-ins and label them illustrative.
6. **App visuals:** use the real screenshots from the deck, or the recreated Soksat
   UI already built in Remotion (which can animate at 1440×900 / 1024×768 / 390×844)?
7. **Audio:** silent loop or narrated 30s? My recommendation is silent loop for the
   deck, with a voiced version exported separately.

## 6. Production plan

1. Approve this beat sheet and the four/five AI outputs.
2. I build an **8-second motion test**: cow + collar + platform → gateway → first AI
   tile. This validates the hardware look and the motion language.
3. After that, the full 30-second Paper & Ink render, the 15-second cut, and stills.
