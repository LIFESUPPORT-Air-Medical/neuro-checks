# Neuro and circulation checks

Custom Jotform widget (iFrame) for LIFESUPPORT patient care records: GCS, pupils, RASS, BGL, pain and limb checks, trended across times.

Built to the PCR App Standards. Served by GitHub Pages from `main` / root at
https://lifesupport-air-medical.github.io/neuro-checks/

- `index.html` – the whole widget
- `sw.js` – offline service worker (bump `CACHE` on every change to `index.html`)
- `JotFormCustomWidget.min.js` – local copy of Jotform's widget library (copy from the MAR repo)

Jotform field name: `neuro` (mark it Required). Widget parameter `output`: `image` (default) or `text`.
