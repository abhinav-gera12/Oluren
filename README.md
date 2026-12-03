# Oluren

Home care across India. The family site in this repo is CareVia: a family books a nurse or a caregiver at home. The first 5 km of travel are free. After that, travel is ₹20 for every extra kilometre, or part of one, paid in full to the caregiver.

Pronounced **oh-loo-ren**.

## What’s here

- `apps/web` — the CareVia family site (Next.js), http://localhost:3000
- `backend` — the CareVia API (Django), http://localhost:8000
- `docker-compose.yml` — Postgres with PostGIS for that API
- `apps/api` — the earlier NestJS API. The family site does not call it.
- `apps/mobile` — the Expo phone app.
- `docs/superpowers/specs/2026-12-03-carevia-poc-design.md` — the proof-of-concept decisions.

## Start everything

Docker Desktop has to be running. From the repository root:

```powershell
cd D:\Olueren\Oluren
docker compose up --build
```

That starts Postgres, the Django API, the website, and the phone app in the browser. Stop any website already on port 3000 and any Expo process already on port 8081 first, or those two containers cannot start.

| Service | Address |
|---|---|
| Website | http://localhost:3000 |
| API | http://localhost:8000 |
| Phone app | http://localhost:8081 |
| Postgres | localhost:5432, database `carevia`, user `carevia`, password `carevia` |

The website and the phone app both call the API at http://localhost:8000 from your browser. Stop the stack with Ctrl+C, then `docker compose down` if you want the containers removed. The database volume stays.

A physical phone still cannot open the API through `localhost`. For that, run the Expo app on your machine and set `EXPO_PUBLIC_API_URL` to your computer’s address. The Compose phone service is the browser build.

The three terminals below do the same jobs without building the app images. Use them when you are changing code and want a fast reload.

## 1. Postgres

From the repository root:

```powershell
cd D:\Olueren\Oluren
docker compose up postgres
```

Docker Desktop has to be running. The database listens on `localhost:5432`.

| Setting | Value |
|---|---|
| Database | `carevia` |
| User | `carevia` |
| Password | `carevia` |
| Port | `5432` |

Stop it later with Ctrl+C, or from another terminal with `docker compose stop postgres`.

## 2. Backend

In a second terminal:

```powershell
cd D:\Olueren\Oluren\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
$env:POSTGRES_HOST = "localhost"
$env:POSTGRES_PORT = "5432"
$env:POSTGRES_DB = "carevia"
$env:POSTGRES_USER = "carevia"
$env:POSTGRES_PASSWORD = "carevia"
python manage.py migrate
python manage.py runserver 8000
```

The API is http://localhost:8000. A catalogue check is http://localhost:8000/api/catalogue.

Set those five variables in every new backend terminal before `migrate` or `runserver`. Without `POSTGRES_HOST`, Django uses a local SQLite file instead of Postgres. The test suite does that on purpose:

```powershell
cd D:\Olueren\Oluren\backend
.\.venv\Scripts\Activate.ps1
python -m pytest tests -q
```

On macOS or Linux, create the virtualenv with `python -m venv .venv`, activate it with `source .venv/bin/activate`, and export the same variables:

```bash
export POSTGRES_HOST=localhost
export POSTGRES_PORT=5432
export POSTGRES_DB=carevia
export POSTGRES_USER=carevia
export POSTGRES_PASSWORD=carevia
```

## 3. Frontend

In a third terminal:

```powershell
cd D:\Olueren\Oluren\apps\web
pnpm install
pnpm dev
```

Open http://localhost:3000. The site calls http://localhost:8000. To point it somewhere else:

```powershell
$env:NEXT_PUBLIC_API_URL = "http://localhost:8000"
pnpm dev
```

`pnpm install` is only needed the first time, or after dependencies change.

## 4. Phone app

In a fourth terminal, after the backend is running:

```powershell
cd D:\Olueren\Oluren\apps\mobile
npm install
npx expo start
```

`npm install` is only needed the first time, or after dependencies change. Expo prints a menu. Press `w` for the browser at http://localhost:8081. That browser build calls http://localhost:8000.

On this computer, open http://localhost:8081/qrcode. That page shows this computer’s network address, a code for Expo Go, and the phone-browser address. The phone has to be on the same Wi-Fi. Use the address on that page. localhost on the phone is the phone, not this computer.

Open the same app on a physical phone with Expo Go, and point it at your computer instead of `localhost`:

```powershell
$env:EXPO_PUBLIC_API_URL = "http://192.168.1.20:8000"
npx expo start
```

Use your computer’s LAN address in place of `192.168.1.20`. The phone and the computer have to be on the same network. An Android emulator uses `http://10.0.2.2:8000`:

```powershell
$env:EXPO_PUBLIC_API_URL = "http://10.0.2.2:8000"
npx expo start --android
```

The booking steps match the website: patient, care, schedule, location, the server quote, then a sandbox payment stored against that quote. A visit stays paid until the professional accepts it. The same dark-mode choice is kept in the browser.

`apps/api` is an older NestJS API. The website and the phone app do not call it.

```powershell
cd D:\Olueren\Oluren\apps\api
npm install
npm run start:dev
```
