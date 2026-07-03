# Deployment Guide — Manifest App (מניפסט)

## Quick Deploy Status

| Platform | Status | URL |
|----------|--------|-----|
| Vercel | Ready to deploy | One command: `npx vercel --prod` |
| GitHub Pages | Not recommended (see below) | — |

---

## Option 1: Vercel (Recommended)

Vercel is the best choice for this app because:
- Built by the Next.js team — zero-config deployment
- Supports API routes (server-side) out of the box
- Free tier includes: 100GB bandwidth, serverless functions, custom domains
- Auto-deploys on git push
- Edge network with global CDN

### First-time Setup

```bash
cd app/

# Deploy (will prompt for login if not authenticated)
npx vercel

# Follow the prompts:
# - Login with GitHub (piniSolomon account)
# - Link to existing project? → No, create new
# - Project name: manifest-app
# - Framework: Next.js (auto-detected)
# - Root directory: ./ (the app/ folder)
# - Build settings: leave defaults
```

### Production Deploy

```bash
cd app/
npx vercel --prod
```

### Auto-Deploy via GitHub

Once linked, Vercel auto-deploys on every push to `main`:
1. Go to https://vercel.com/dashboard
2. Import the `piniSolomon/manifest-app` repo
3. Set root directory to `app/`
4. Click Deploy

### Custom Domain

After first deploy:
```bash
npx vercel domains add manifest.yourdomain.com
```

Or use Vercel dashboard → Settings → Domains.

---

## Option 2: GitHub Pages (NOT Recommended for this app)

### Why it won't work well:

GitHub Pages only serves **static files**. This app has:
- **API routes** (`/api/meditation`) — these need a server
- **Dynamic routes** (`/journey/day/[dayNumber]`) — need SSR or pre-generation of all 30 pages

### If you still want to try (static export):

You'd need to:
1. Remove or rewrite the API route to be client-side only
2. Change `next.config.ts` to use `output: "export"` instead of `"standalone"`
3. Pre-generate all 30 day pages with `generateStaticParams`
4. Add a `.nojekyll` file and configure base path

```ts
// next.config.ts for static export (GitHub Pages)
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/manifest-app",
  images: { unoptimized: true },
};
```

This would lose the API route and force all meditation data to be bundled client-side (which is fine for POC since it's pre-written content, but limits future AI-generated meditations).

**Verdict:** Use Vercel. It's free and purpose-built for Next.js.

---

## Environment Variables

Currently none needed (POC uses pre-written content).

Future (when adding Claude API for AI-generated meditations):
```bash
# Set on Vercel:
npx vercel env add ANTHROPIC_API_KEY
```

---

## Project Structure for Deployment

```
manifest-app/           ← GitHub repo root
├── app/                ← Next.js app (Vercel deploys from here)
│   ├── vercel.json     ← Vercel config
│   ├── next.config.ts  ← Next.js config (standalone output)
│   ├── package.json
│   └── src/
├── DEPLOY.md           ← This file
├── plan.md
└── progress/
```

**Important:** When importing to Vercel, set the **Root Directory** to `app/`.

---

## Deploy Checklist

- [x] App builds cleanly (`npm run build` passes)
- [x] No TypeScript errors
- [x] Standalone output configured
- [x] vercel.json created with security headers
- [x] GitHub repo created: https://github.com/piniSolomon/manifest-app
- [x] Code pushed to GitHub
- [ ] Deploy via Vercel (see "Easiest Path" below)
- [ ] Verify live URL works
- [ ] (Optional) Add custom domain

---

## Easiest Path to Go Live (2 minutes)

1. Go to **https://vercel.com/new**
2. Click "Import Git Repository"
3. Select `piniSolomon/manifest-app`
4. Set **Root Directory** to `app`
5. Click **Deploy**

That's it. Vercel will auto-detect Next.js and build it. You'll get a URL like `manifest-app-xxx.vercel.app`.

After that, every `git push` to `main` will auto-deploy.
