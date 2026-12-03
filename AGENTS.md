# CareVia

Django owns prices, quotes, booking state, and the ledger. The website and the Expo app send intent and render the server response. Money is integer paise. The customer pays the service fee plus the travel fee. The 15% commission comes out of the caregiver payout.

Visible name: CareVia. Keep the code paths, CSS filenames, `carevia-color-mode`, and the `carevia` database name as they are.

## Where things live

| Path | What it is | Address |
|---|---|---|
| `apps/web` | Next.js family site | http://localhost:3000 |
| `backend` | Django API | http://localhost:8000 |
| `apps/mobile` | Expo app, React Navigation | http://localhost:8081 |
| `apps/mobile` join page | Phone instructions and Expo Go code | http://localhost:8081/qrcode |
| `docker-compose.yml` | Postgres, API, website, Expo web | `docker compose up --build` |

`apps/api` is an older NestJS API. The website and the phone app do not call it.

Read `README.md` for the terminal commands. Read `.cursor/README.md` for how the Cursor rules and skills in this repo are meant to be used.

## Product limits for this build

Tricity only: Chandigarh, Mohali, Panchkula. Services: home nursing, elderly care, general caregiving. Approved professionals: Simran Kaur (`simran`) and Ananya Sharma (`ananya`). Demo customer: Riya Kapoor (`riya`). A visit is confirmed only after sandbox payment and professional acceptance. The care circle, support inbox, and invoice export are not stored.
