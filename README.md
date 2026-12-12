# Vipin Kumar — Portfolio

Personal portfolio for a C++ & Embedded Systems Engineer (automotive infotainment, Bluetooth stacks, AOSP).

**Live:** https://vipinkum4r.github.io/portfolio/

## Highlights
- **Design:** "instrument cluster meets engineering datasheet": carbon-black + amber (dark) / warm paper + ink (light),
  Barlow Condensed headlines, IBM Plex body and mono labels (all self-hosted via `@fontsource`).
- **Dark / light theme:** follows the system by default, remembered after the first manual toggle, no flash on load.
- **Command palette:** `Ctrl+K` / `⌘K` jumps to any section or project, opens links, toggles the theme, copies the email.
- **Inside the stack:** an interactive Bluetooth/infotainment stack explorer. Pick a layer to see the work done there, and watch a simplified (illustrative) HFP connection trace play through it.
- **Project case studies:** every card opens a case-study dialog (native `<dialog>`: focus-trapped, Esc to close) with prev/next.
- **Motion:** scroll-reveal, count-up stats, hero gauge. Everything respects `prefers-reduced-motion`.
- **Quality:** Lighthouse (simulated mobile) 92 / 100 / 100 / 100 (Performance / Accessibility / Best Practices / SEO),
  axe-core reports 0 violations in both themes at desktop and mobile sizes. JS bundle ≈ 61 KB gzipped.

## Stack
React 18 · plain CSS with design tokens · `react-icons` · Create React App · GitHub Pages

## Run locally
```bash
npm install
npm start        # http://localhost:3000/portfolio
npm test
npm run build
```

## Updating content
All text content lives in [`src/data/constants.js`](src/data/constants.js): bio, skills, experience, education,
projects, the hero `stats`, the career ladder, and the stack explorer layers and trace. Each project has a `caseStudy` (`summary`, `highlights`, and an optional
`outcome` line, which you can uncomment to show a measurable result).

Design tokens (colors, fonts, spacing) are CSS variables at the top of [`src/index.css`](src/index.css).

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
