# Foam V3 - customer journey

Incremental update for the locally verified V2. Extract into the existing project root. This archive intentionally does not contain `src/photo-assets.ts`, photo files, dependencies, lockfile or Git metadata. The existing downloaded V2 photos are preserved.

## Verification

```powershell
node --test tests/booking-rules.test.cjs
npx tsc --noEmit
npm run build
npm run dev
```

## Demonstration

1. Scroll the homepage: the pink bubble marquee and navbar remain together at the top. No pause button. Reduced-motion preferences disable animation.
2. Open Blue Garage, select Express wash or Signature full wash, or choose an offer on the Offers page. The 20% discount is applied to eligible service and vehicle surcharge; add-ons are excluded. The deposit is 25% of the final total, rounded to whole EGP.
3. Add a demo vehicle in Account > My Garage. Choose it when booking. Add optional extras, select a date and available time. Appointments have fictional shared capacity per partner (1 or 2), a 30-minute start grid, 9 AM to 8 PM opening hours and a 14-day booking horizon. Local browser time is used. Payment-review appointments count against capacity. Cancellation releases capacity.
4. Attach the sample receipt. No real transfer or upload. Submit and see the booking under My bookings.
5. Switch to the car wash owner role, select the correct partner, confirm the sample deposit, check in and complete. Return to the customer booking, leave a review and open that partner's Reviews tab.
6. Admin continues to show completed service value and illustrative 10% commission. The admin and owner dashboards will be expanded in V4 and V5.

## Limitations

All partners, locations, reviews, availability, payments and prices are simulated. No backend, authentication, actual payment uploads, cross-device synchronization or concurrency guarantees. Existing V1/V2 bookings are retained; older entries without duration use the matching service duration. No production reservation hold or expiration is implemented. Review submissions appear separately from the fictional aggregate rating. Reset clears saved bookings and favorites and restores the default garage. The availability rules have isolated automated tests; browser verification and the full app build must be run locally.
