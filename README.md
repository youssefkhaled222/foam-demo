# Foam demo v2

An independent client-facing frontend prototype. React 19, Vite 6, TypeScript, Tailwind CSS 4, local SVG fallbacks and optional locally downloaded stock photographs. No database, API keys, real payments, real uploads, authentication, or live location. All businesses, amounts and reviews are fictional. This is not a production booking engine. The state persists only in the current browser's localStorage.

## Local setup (PowerShell)

From the directory containing package.json:

```powershell
npm install
npm run dev
```

Open the URL Vite prints. For a production build and preview:

```powershell
npm run build
npm run preview
```

Node 22 is recommended. npm install generates the lockfile; commit that lockfile once installed. The archive deliberately does not include node_modules or a fabricated lockfile.

## Demo journey

Home → Explore → select a map pin or card → view details → book → pick service, date and time → attach simulated evidence → submit → My bookings. Choose Car wash owner from the role switch and select the relevant partner, confirm the payment, check in, and complete the wash. Switch to Platform admin to see completed booking value/illustrative commission. Return to the customer view to see status. Use the role menu to reset.

## Deployment

Vercel configuration is included for Vite and SPA navigation. Deploy only after the local build is green, using an account/plan appropriate for a commercial client demo. No environment variables needed.

## Current scope

V2 contains the responsive foundation, visual redesign and an early connected walkthrough. The map is schematic, availability is fictional and unconstrained, offers are informational, dashboards are previews, and the sample evidence is only a simulated attachment. Full booking capacity, editable offers, partner calendars, Arabic/RTL, production authentication, secure payment verification, and actual Maps integration are future work. System fonts are used for now.

## V2 visual refresh

Apply over the v1.0.0 Git baseline. No dependencies changed. Existing package-lock.json and browser demo bookings are preserved. Run `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\fetch-photos.ps1` to populate the local photo assets before reviewing the new design. Failed downloads use local SVG fallbacks; repeat the script to retry. See PHOTO-CREDITS.md. The photographs are illustrative, not actual partner locations.

Changes: pink bubble announcement marquee with pause and reduced-motion support; unified photographic hero; compact partner cards; package previews; pink map markers, zoom/reset and grid/list switching; working category filtering and service preselection. Existing checkout and dashboards remain demo-only. Offers and packages are previews, appointment slots are static, and no real payment or location requests occur.

Verify with `npx tsc --noEmit`, `npm run build` and `npm run dev`. No deployment was performed.
