# Milestone (Vercel-ready)

- `public/`: static frontend (index.html, css/style.css, js/script.js)
- `api/`: Vercel serverless functions (/api/projection, /api/dip, /api/health)
- `vercel.json`: sets the output directory to `public`

## Deploy
1. Push this folder to GitHub, then import it at vercel.com (Framework Preset: Other, leave Build Command empty). Or run `npx vercel --prod` in this folder.
2. Open your .vercel.app URL and test `/api/projection?monthly=3000` and `/api/dip?drop=22`.

Educational prototype. Simulated data. Not investment advice.
