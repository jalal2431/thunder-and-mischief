# THUNDER & MISCHIEF

An interactive tribute archive for Thor and Loki across the MCU, built with React 19, Vite, Tailwind CSS v4, Framer Motion, and Lucide React.

## Setup & Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

The project is configured for GitHub Pages at:

https://jalal2431.github.io/thunder-and-mischief/

GitHub Actions builds the Vite app and deploys the generated `dist/` directory whenever changes are pushed to `main`.

## Archive notes

Verification badges (`CANON`, `VARIANT / MULTIVERSE`, `CURRENT RELEASE`, `SPECULATION`) and the Doomsday Spoilers toggle are wired in `src/App.jsx` and `src/data/archiveData.js`.

Gallery entries currently use procedural visual treatments rather than licensed film stills. Replace them with licensed stills or press-kit assets before public deployment if photographic imagery is desired.

The archive's story and release-status claims should be checked against official sources before being treated as definitive. Speculation is labelled separately in the interface.
