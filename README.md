# Saurabh — Portfolio (PWA)

A dark-themed, editorial-style React portfolio — installable as a **Progressive Web App**.

## Getting Started

```bash
npm install
npm start        # Development server
npm run build    # Production build (PWA fully active after build)
```

> **Note:** The service worker only activates in the **production build**. Run `npm run build` and serve with `npx serve -s build` to test PWA features locally.

## PWA Features

| Feature | Details |
|---|---|
| Installable | "Add to Home Screen" banner on Android/Chrome/Edge |
| Offline support | Cache-first for assets, network-first for HTML |
| App icons | 8 sizes (72 → 512px) in `public/icons/` |
| Splash screen | Uses `theme_color` + `background_color` from manifest |
| Standalone mode | Launches without browser chrome |
| iOS support | Apple touch icons + `apple-mobile-web-app-capable` meta |

## Folder Structure

```
saurabh-portfolio/
├── public/
│   ├── index.html              ← PWA meta tags, apple icons, manifest link
│   ├── manifest.json           ← PWA manifest
│   ├── service-worker.js       ← Caching & offline strategy
│   └── icons/                  ← App icons (72–512px)
├── src/
│   ├── components/
│   │   ├── Navbar.js / .css
│   │   ├── Hero.js   / .css
│   │   ├── Work.js   / .css
│   │   ├── Skills.js / .css
│   │   ├── Contact.js/ .css
│   │   ├── Footer.js / .css
│   │   └── InstallPrompt.js / .css   ← A2HS install banner
│   ├── data/data.js            ← Edit all content here
│   ├── serviceWorkerRegistration.js  ← SW registration logic
│   ├── App.js / App.css
│   ├── index.js                ← Registers SW
│   └── index.css
└── package.json
```

## Customising Content

Edit **`src/data/data.js`** — all projects, skills, tools, stats, and contact info live there.

## Contact Form

Replace the `console.log` in `Contact.js` with your preferred service:
- **EmailJS** — no backend, free tier available
- **Formspree** — add your endpoint URL
- **Custom API** — any backend endpoint

## Replacing Icons

Replace files in `public/icons/` with your own PNG icons at the same sizes (72, 96, 128, 144, 152, 192, 384, 512px). Use a tool like [Favicon.io](https://favicon.io) or [RealFaviconGenerator](https://realfavicongenerator.net/) to generate them from a single image.
