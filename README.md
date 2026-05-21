# Astroflare (React Clone)

A React recreation of [Astroflare](https://astroflare.in/) — online astrology consultation platform with real images from the live site CDN.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, services, Panchang, astrologers, blogs, about, app download |
| `/chat-with-astrologer` | Astrologer listing with filters & sort |
| `/astrologer-details/:slug` | Profile, gifts, reviews, chat CTA |
| `/blog` | All blogs with official images |
| `/blog/:slug` | Full blog article |
| `/contact` | Contact form & company details |
| `/about` | Full About Us (matches /aboutus) |
| `/privacy` | Privacy Policy |
| `/terms` | Terms & Conditions |

## Images

Astrologer photos, blog covers, logos, and service icons load from `https://astroflare.in/public/...` (see `src/data/assets.js`).

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Live site (GitHub Pages)

https://jitzk07.github.io/Astroweb/

Pushes to `main` auto-deploy via GitHub Actions.

## Build

```bash
npm run build
npm run preview
```

## Stack

React 19 · Vite · React Router DOM
