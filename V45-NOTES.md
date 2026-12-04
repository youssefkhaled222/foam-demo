# Foam V4 + V5 combined demo update

Apply on top of the accepted V3 update. No new dependencies. Do not replace package-lock.json, photo-assets.ts, downloaded images, or Git metadata.

- New partner and platform admin workspaces with responsive navigation, actual local booking metrics, charts and filters.
- Partner calendar, future walk-in reservations using shared capacity, simulated payment approval/rejection, check-in and completion.
- Editable service price, duration and description, new care packages, percentage offers and profile text. Customer catalog reads shared local partner data.
- Admin adds fictional partners, suspends/reactivates listings, edits contract notes and commission rates, views payment records and completed-service commissions, moderates submitted reviews.
- Commission snapshot for new online bookings; previous records retain the original 10% assumption. Walk-ins have zero platform commission. No real settlement, refund, payment verification, or authentication.
- Optional sample bookings are labelled and excluded from the customer's personal booking list. Reset clears business settings as well as customer demo data.
- Footer with decorative social symbols only, no Web District credit.
- Data persists in the current browser. Real tenant isolation, payment uploads, bank reconciliation and concurrency are production work. Calendar uses the demo's existing 9 AM to 8 PM hours and 14-day booking horizon. New partner photos and locations are illustrative.

## Verification
Run `node --test tests/booking-rules.test.cjs tests/portal-rules.test.cjs`, `npx tsc --noEmit`, `npm run build`, then `npm run dev`.

16 rule tests passed in the authoring environment; TS/TSX syntax, strict rule-module types, and CSS parse passed. Full dependency-aware build and browser testing require the local environment.
