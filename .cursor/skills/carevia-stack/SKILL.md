---
name: carevia-stack
description: >-
  Runs and changes the CareVia website, Django API, Expo app, and Docker
  stack. Use when starting the apps, choosing a port, opening the phone join
  page, wiring the API, or when the user mentions docker compose, Expo, pnpm,
  or the backend.
---

# CareVia stack

Read `README.md` before inventing a start command. Use the path that matches the task.

## One command

From the repo root, with Docker Desktop running:

```powershell
docker compose up --build
```

Stop anything already bound to port 3000 or 8081 first. The website, API, Expo web, and Postgres come up together. The phone still cannot open `localhost`. Use the address on http://localhost:8081/qrcode.

## Separate terminals

1. `docker compose up postgres` from the repo root.
2. In `backend`, activate `.venv`, set `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `POSTGRES_USER`, and `POSTGRES_PASSWORD`, then `python manage.py migrate` and `python manage.py runserver 8000`.
3. In `apps/web`, `pnpm install` once, then `pnpm dev`.
4. In `apps/mobile`, `npm install` once, then `npx expo start`. Press `w` for the browser. The join page is http://localhost:8081/qrcode.

An Android emulator calls the API at `http://10.0.2.2:8000`. A physical phone uses this computer’s LAN address from the join page.

## While changing code

- Quote and booking fields come from the Django response. Do not send `customer_pays` from the client.
- The website package manager is pnpm. The phone app package manager is npm.
- `apps/api` is unused by both clients.
