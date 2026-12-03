---
name: carevia-unslop
description: >-
  Polishes CareVia screens so they feel human and match the existing family-site
  design. Use when editing apps/web UI, copy, layout, or styling, or when the
  user says unslop, human touch, less generic, AI slop, or design polish.
---

# CareVia unslop

Keep the CareVia look. Remove only what is generic or untrue. Read `apps/web/app/carevia.css` and `apps/web/app/theme.css` before changing visuals.

## Look that stays

- Canvas `#f7f8f6`, ink `#25332f`, muted `#74817b`, line `#e9eeeb`, teal `#167568`.
- Body type is DM Sans. Playfair Display is for the main heading and one italic emphasis, not for buttons, labels, or prices.
- Cards are white, lightly bordered, radius about 13px. Shadows stay soft. Category tints stay mint, peach, and lilac.
- The voice is a calm family member: short sentences, concrete care, no slogans stacked on slogans.
- An eyebrow is allowed on a hero when it names the product feeling. It is not allowed on every card.
- Light and dark both use the tokens already in `theme.css`.

## What to cut

Cut a string or decoration when it is not backed by the API or the approved product:

- Invented counts, ratings, revenue, “2,400+ families”, or “confirmed” before a professional accepts.
- A platform fee on the customer total. The customer pays the service fee plus the travel fee. The 15% comes out of the caregiver payout.
- Cities other than Chandigarh, Mohali, and Panchkula, and services other than home nursing, elderly care, and general caregiving, until the catalogue API returns them.
- A price, distance, or travel fee computed in the browser. Show the server quote, or say the price could not be loaded.
- Purple gradients, glassmorphism, emoji as icons, pulsing dots, “LIVE”, eyebrow-on-every-section, and “01 //” numbering that is not a real sequence.
- Copy that explains a button the user can already read.

## Pass order

1. List what you will cut and what you will keep. Do not restyle the page in that list.
2. Replace untrue copy and wire displayed money to the API.
3. Adjust spacing, type, or color only where the screen fights the tokens above.
4. Check the changed flow in the browser: open, click through, and read the resulting sentence. A screenshot of the first paint is not enough.

## Examples

Keep: “Trusted care for your loved ones, right at home.” The teal italic on “right at home” is the signature.

Cut: “2,400+ families cared for” and a star row with no review source.

Keep: “Travel fee · first 5 km free, then ₹20 per extra km” next to the amount from `POST /api/quotes`.

Cut: “Your care is confirmed” after sandbox payment. The visit is confirmed only when the booking state is `ACCEPTED`. Until then say the professional still has to accept.

Keep: a Playfair heading and a DM Sans paragraph under it.

Cut: a second Playfair line that repeats the heading in different words.
