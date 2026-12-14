# Vipin Kumar — Portfolio

Personal portfolio of a C++ & Embedded Systems engineer (automotive infotainment, Bluetooth, AOSP).

**Live:** https://vipinkum4r.github.io/portfolio/

## Highlights

- **Inside the stack** — an interactive layer-by-layer model of a Bluetooth-enabled head unit, with an animated (illustrative) HFP connection trace.
- **Break the trace** — inject a fault (empty SDP record, RFCOMM refused, no +BRSF reply, eSCO failure) and the trace stops at the failing step with what the driver sees, where to look, the likely cause and the fix. Scenarios live in `hfpFaults` in `src/data/constants.js`.
- **Reverse-camera guidelines** — a live, steering-driven recreation of the parking overlay (`ParkingDemo.jsx`; the geometry is pure functions in `src/utils/helpers.js`).
- **Command palette** — `Ctrl/⌘ + K` to jump to any section, open a case study, switch theme or copy the email address (try `whoami` or `adb devices`).
- **Case studies** for each project, built on the native `<dialog>` element.
- Dark / light themes with no flash on load, `prefers-reduced-motion` support, keyboard-first navigation.
- Tenure ("3+ years") is derived from the career start date, so it never goes stale.
- Content lives in a single data file: [`src/data/constants.js`](src/data/constants.js).

## Tech

React 18 (Create React App) · plain CSS with design tokens · `react-icons` · EmailJS (contact form) · self-hosted fonts via Fontsource · Jest + Testing Library.

## Develop

```bash
npm ci
npm start          # http://localhost:3000/portfolio
npm test
npm run build
```

### Contact form (optional)

Without configuration the form falls back to opening the visitor's email client. To send through EmailJS, set these as repository **variables** (Settings → Secrets and variables → Actions → Variables) or in a local `.env.local`:

```
REACT_APP_EMAILJS_SERVICE_ID=
REACT_APP_EMAILJS_TEMPLATE_ID=
REACT_APP_EMAILJS_PUBLIC_KEY=
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: install → test → build → publish to GitHub Pages.
