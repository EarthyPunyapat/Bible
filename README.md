# Bible App (KJV)

A free, mobile-friendly Bible reading web app built with React. Works on iPhone via Safari — no App Store or Apple Developer account needed.

## Features

- **Read** all 66 books of the King James Version (KJV)
- **Bookmarks** — save verses to read later
- **Highlights** — mark verses with 4 colors (yellow, green, blue, pink)
- **Notes** — write personal notes on any verse
- **Search** — jump to any reference (e.g. `John 3:16`) or search your cached chapters
- **Offline** — chapters you've read are cached locally
- **3 Themes** — Light, Sepia, Dark
- **Font size** control (14px – 28px)

## Install on iPhone (Free)

1. Deploy the app (see below)
2. Open the URL in **Safari** on your iPhone
3. Tap the **Share** button (box with arrow pointing up)
4. Tap **Add to Home Screen**
5. Tap **Add** — it now looks and works like a native app!

## Run Locally (Development)

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Deploy for Free

### Option A: Vercel (Easiest)

1. Push this code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "New Project" → import your repo
4. Click "Deploy" — done! You get a free HTTPS URL.

### Option B: GitHub Pages

1. Push this code to a GitHub repository
2. Run: `npm run build`
3. Deploy the `dist/` folder using GitHub Pages (Settings → Pages → Deploy from branch)

## How It Works

- Bible text is fetched from [bible-api.com](https://bible-api.com) (free, no API key needed)
- Fetched chapters are cached in `localStorage` for offline access
- Bookmarks, highlights, and notes are all stored locally in your browser

## Tech Stack

- React 18 + Vite
- Plain CSS (no UI library)
- PWA (Progressive Web App) — installable on iPhone/Android
