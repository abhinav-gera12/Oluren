# Oluren API

NestJS API for the Oluren home-care marketplace. Pricing, the catalogue, and provider matching come from `@oluren/domain`. Bookings are kept in memory for this process only.

## Run

From `packages/domain`, build once if `dist/` is missing:

```bash
npm run build
```

Then, from `apps/api`:

```bash
npm install
npm run start:dev
```

`start:dev` listens on `0.0.0.0:4188` and reloads when `src/` changes. CORS allows `http://localhost:4178`.

Typecheck:

```bash
npm run typecheck
```

## Endpoints

| Method | Path | Body / query | Response |
| --- | --- | --- | --- |
| GET | `/health` | — | `{ ok: true, service: "oluren-api" }` |
| GET | `/catalogue` | — | Catalogue from `@oluren/domain` |
| GET | `/providers` | `role` (required): `helper`, `nurse`, or `doctor`. `city` optional | `providersFor(role, city)` |
| POST | `/quotes` | `{ role, hourlyRate, hours, distanceKm }` | `quoteVisit` result |
| POST | `/bookings` | same body as `/quotes` | Stored booking plus its quote (`201`) |
| GET | `/bookings/:id` | — | That booking, or `404` |

Travel, commission, the customer platform fee, and the second-confirm flag are calculated only by the domain package.
