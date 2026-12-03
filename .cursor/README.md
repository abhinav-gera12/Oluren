# Cursor setup for this repo

These files travel with the git push. Cursor reads them when an agent works in this project.

## What is already here

| File | When it applies |
|---|---|
| `AGENTS.md` | Every agent session. Product limits and where the apps live. |
| `.cursor/rules/carevia.mdc` | Every session. Pricing, names, and what not to invent. |
| `.cursor/rules/carevia-web.mdc` | Files under `apps/web`. |
| `.cursor/rules/carevia-api.mdc` | Files under `backend`. |
| `.cursor/rules/carevia-mobile.mdc` | Files under `apps/mobile`. |
| `.cursor/skills/carevia-unslop` | Website and phone UI, copy, and layout. |
| `.cursor/skills/carevia-stack` | Running the apps, the API, Docker, or the phone join page. |

You do not type these in. Mention the work (a screen, a booking, Expo, the API) and the matching rule or skill is picked up.

## Plugins worth having

Install these from Cursor Settings → Plugins. They stay on your machine. They are not files in this repo.

- **Superpowers.** The set people use for planning, debugging, and tests: brainstorm before a new feature, reproduce a bug before changing it, and write a failing test before the fix.
- **Bugbot and Security Review** are built in. Ask for them by name when you want a review of the current changes.

Cursor’s own skills (canvas, rules, hooks, the SDK) are installed with the editor. Do not copy them into this repo.

## A useful prompt

“Read AGENTS.md. Change the booking screen. Keep the server as the owner of the price.”
