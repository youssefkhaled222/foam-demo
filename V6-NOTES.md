# Foam V6 - Arabic and dark mode

Apply this incremental update on top of the accepted V4 + V5 release. No dependency, photo, booking-rule, portal-rule, local-storage record or package-lock changes are needed.

## What changed

- English / Arabic switch and light / dark switch in the shared header, across customer, partner and admin views. Preferences are saved independently in localStorage and restored before the main app loads. English and light remain the defaults.
- Arabic translations for built-in interface copy, demo catalog, statuses, messages, map labels and visible currency; Arabic date formatting where the interface previously used localized dates. Custom user-entered text is retained in the original language. The Foam and InstaPay brands remain unchanged where appropriate. Native date inputs may follow browser/OS locale.
- Right-to-left layout, directional icons, navigation, cards, forms, dashboard sidebar, footer and sticky header adjustments. Physical map coordinates and brand lettering do not reverse.
- Near-black background, charcoal panels, light text, tinted status colors, dark forms, dark map and pink accents. The original hero photography and brand identity are retained. Light mode retains the accepted V4/V5 design.
- No visible pause/resume button on the sticky bubble announcement bar; it pauses on keyboard focus or pointer hover and respects reduced-motion settings.
- Canonical booking data, filter values and service records remain unchanged. Arabic and English search both match built-in records in Arabic mode.

## Local verification

```powershell
node --test tests/booking-rules.test.cjs tests/portal-rules.test.cjs tests/i18n.test.cjs
npx tsc --noEmit
npm run build
npm run dev
```

24 logic and localization tests passed in the assembled source tree. TSX syntax and CSS parser checks are performed separately. Full React dependency-aware TypeScript check, actual Vite build, and desktop/mobile browser review must be run locally because npm dependencies are unavailable in the artifact environment. The original V4/V5 business rules are unchanged.

Test all four combinations (English light, English dark, Arabic light, Arabic dark), including 320/360/390px mobile, tablet, and desktop. Switch language/theme while in checkout and in dashboards, reload, verify saved state and book/approve/complete a simulated appointment. Check no overflow and clear text contrast. No real payments, auth, external API, or cross-device synchronization is provided. Vercel deployment has not been started.
