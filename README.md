# Oluren

Home care across India. A family books a helper, a nurse, or a doctor at home. Over 5 km, travel is ₹20 for every kilometre of the one-way drive, paid in full to the caregiver.

Pronounced **oh-loo-ren**.

## What’s here

- `packages/domain` — the travel fee and the receipt. Same numbers on every client.
- `apps/web` — the family site: book, identity steps, visit receipt.
- `apps/api` — NestJS quotes and bookings on port 4188.
- `apps/mobile` — the Expo app for Android and iOS.
- `docs/india-home-care-plan.md` — the market and product plan.

## Run the site

```bash
cd apps/web
npm install
npm run dev
```

Open http://localhost:4178

## Run the API

```bash
cd packages/domain && npm run build
cd ../../apps/api && npm install && npm run start:dev
```

## Run the phone app

```bash
cd apps/mobile
npm install
npx expo start
```

Then open Android, iOS, or the web preview from Expo.

## Checks

```bash
cd packages/domain && node --experimental-strip-types --test test/quote.test.ts
cd apps/web && npx tsc --noEmit
```
