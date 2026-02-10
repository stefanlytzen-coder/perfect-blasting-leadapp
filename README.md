# Perfect Blasting Lead App

Next.js App Router project for Perfect Blasting.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (or the port shown in terminal).

## Build

```bash
npm run build
```

## Deploy to Netlify (`*.netlify.app`)

This repo is configured for Netlify with `netlify.toml`.

1. Push this project to GitHub.
2. In Netlify, click `Add new site` -> `Import an existing project`.
3. Select this GitHub repository.
4. Netlify should detect `Next.js` automatically.
5. Deploy site.

Expected build settings:
- Build command: `npm run build`
- Node version: `20` (set in `netlify.toml`)

After deploy, Netlify will give you a live URL like:
- `https://your-site-name.netlify.app`
