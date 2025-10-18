# Portfolio (Vite + React + TypeScript)

This repository is a minimal starter for a personal portfolio built with Vite and React (TypeScript).

Quick start (PowerShell on Windows):

```powershell
# 1. Install dependencies
npm install

# 2. Start dev server (opens browser)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

Notes & next steps:
- Replace `src/App.tsx` content with your projects and bio.
- Add images into a `public/` folder and reference them with `/assets/...` or import them from `src`.
- Optional: add Tailwind, routing (react-router), or a CMS.

If you'd like, I can:
- Add React Router and example project pages
- Add Tailwind CSS or Sass
- Add a deploy script for GitHub Pages/Vercel/Netlify

Backend (contact form)
- The project includes a minimal Express server in `server/` with a POST `/api/contact` endpoint.
- The server can optionally save contacts to MongoDB (set `MONGODB_URI`).
- To send emails you must provide SMTP credentials via environment variables:
	- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_EMAIL`

Run server (PowerShell):

```powershell
cd server
npm install
$env:SMTP_HOST = 'smtp.example.com'
# set other env vars as needed
node index.js
```

Development proxy: Vite proxies `/api/*` to `http://localhost:5000` so `fetch('/api/contact')` works in dev.
