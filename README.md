# Vipin Kumar — Portfolio

Personal portfolio for a C++ & Embedded Systems Engineer (automotive infotainment, Bluetooth stacks, AOSP).

**Live:** https://vipinkum4r.github.io/portfolio/

## Stack
React 18 · styled-components · Material UI icons · Create React App · GitHub Pages

## Run locally
```bash
npm install
npm start        # http://localhost:3000/portfolio
npm test
npm run build
```

## Quality checks
Measured on the production build (Lighthouse, simulated mobile): Accessibility 100 · Best Practices 100 · SEO 100.
axe-core reports zero violations. Skill icons are self-hosted in `public/skills/`, images are WebP,
and the project modal is code-split so it only loads when opened.

## Updating content
All text content (bio, skills, experience, education, projects) lives in
[`src/data/constants.js`](src/data/constants.js). Edit that file; no component changes needed.

## Deployment
Every push to `main` runs `.github/workflows/deploy.yml` (tests → build → deploy to GitHub Pages).
In the repo go to **Settings → Pages → Source: GitHub Actions** once to enable it.

## Contact form (so messages land in your inbox)
Without setup, "Send" opens the visitor's email app with the message prefilled (they must press send there).
For direct delivery to your inbox, use [EmailJS](https://www.emailjs.com/) (free tier):
1. Create an Email Service (Gmail) and an Email Template that uses the variables
   `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`; set "Reply To" to `{{from_email}}`.
2. In this repo go to **Settings → Secrets and variables → Actions → Variables** and add:
   `REACT_APP_EMAILJS_SERVICE_ID`, `REACT_APP_EMAILJS_TEMPLATE_ID`, `REACT_APP_EMAILJS_PUBLIC_KEY`.
3. Push to `main`. For local dev, put the same three values in a `.env.local` file (git-ignored).

The EmailJS public key is designed to be exposed in the browser; restrict it to your domain in the EmailJS dashboard.
