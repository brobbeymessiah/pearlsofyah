Free Skill Training Registration — React + TypeScript + Vite

Requires Node.js 22.18 or newer.
Install: npm install
Development: npm run dev
Open http://127.0.0.1:3000. Press Ctrl+C to stop.
Vite updates the page when you save changes.

Check types: npm run typecheck
Production build: npm run build
Preview production build: npm run preview
npm start is an alias for the development server.

src/main.tsx — React entry point
src/App.tsx — Page composition
src/components/ — Header, training details, registration form
src/lib/registration.ts — Training options, types, WhatsApp URL logic
src/index.css — Styles
public/assets/poy-logo.png — Original logo
vite.config.ts — Vite configuration
index.html — Browser entry point
dist/ — Generated production output

Registrations open WhatsApp addressed to 054 6777 422.
Participants must tap Send. This page does not store registrations.

Cloudflare Workers: build with npm run build, deploy with npx wrangler deploy. wrangler.jsonc serves dist directly without the Cloudflare Vite plugin.
