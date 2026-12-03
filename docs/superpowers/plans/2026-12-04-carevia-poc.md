# CareVia proof of concept implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A customer can get a server-owned hourly quote and pay for it in the sandbox, and the Next.js booking screen shows that quote with no client-side price and no extra platform fee.

**Architecture:** Pure pricing, cancellation, and booking-state rules live in `backend/src/carevia` and are the only place amounts are calculated. Django persists catalogue, professionals, quotes, bookings, and an append-only ledger, and exposes intent-only JSON endpoints. The existing Next.js app calls those endpoints and renders the result.

**Tech Stack:** Python 3.12+, Django 5, Django REST framework, PostgreSQL (SQLite allowed for host tests that do not need PostGIS), Next.js 16, integer paise.

## Global Constraints

- Travel fee = CEILING(MAX(0, road_distance_km - 5)) × ₹20, stored as paise.
- Commission is 15% of the service fee, deducted from the caregiver payout. The customer pays service fee + travel fee and no extra platform fee.
- A quote is frozen. Later rule or service-base changes do not alter it.
- A replacement may change only the travel fee, and the customer must accept that difference.
- Amounts are integers in paise. Half of an odd service fee refunds `service_fee // 2` and retains the remainder.
- The browser never sends a price, a distance, or a payment success flag.
- Active cities: Chandigarh, Mohali, Panchkula. Active services: home nursing, elderly care, general caregiving.
- Customer-facing copy does not show a platform fee line.

---

### Task 1: Travel fee

**Files:**
- Create: `backend/tests/test_travel_fee.py`
- Create: `backend/src/carevia/travel.py`
- Create: `backend/pyproject.toml`

**Interfaces:**
- Produces: `travel_fee_paise(road_distance_km: Decimal) -> int`

- [ ] **Step 1: Write the failing test**

```python
from decimal import Decimal
import pytest
from carevia.travel import travel_fee_paise

@pytest.mark.parametrize("km,rupees", [
    ("3.0", 0), ("5.0", 0), ("5.2", 20), ("6.0", 20), ("8.4", 80), ("10.0", 100), ("15.0", 200),
])
def test_travel_fee_matches_the_spec_table(km, rupees):
    assert travel_fee_paise(Decimal(km)) == rupees * 100
```

- [ ] **Step 2: Run** `python -m pytest backend/tests/test_travel_fee.py -v` and confirm the import fails.
- [ ] **Step 3: Implement** `travel_fee_paise` with `Decimal` ceiling of kilometres past 5, times 2000 paise.
- [ ] **Step 4: Re-run the same pytest command.** Expected: PASS.

### Task 2: Commission, quote freeze, cancellation, states

**Files:**
- Create: `backend/src/carevia/quote.py`
- Create: `backend/src/carevia/cancellation.py`
- Create: `backend/src/carevia/states.py`
- Test: `backend/tests/test_quote.py`, `backend/tests/test_cancellation.py`, `backend/tests/test_states.py`

**Interfaces:**
- Produces: `build_quote(service_fee_paise, road_distance_km, *, commission_rule_version, travel_rule_version, service_base_id) -> Quote`
- Produces: `cancellation_settlement(quote, *, hours_before_start, en_route) -> Settlement`
- Produces: `transition(state, event) -> str` raising `InvalidTransition`

`Quote` is a frozen dataclass. Customer pays `service_fee_paise + travel_fee_paise`. Commission is `service_fee_paise * 15 // 100`. Caregiver receives `service_fee_paise - commission + travel_fee_paise`.

Cancellation:
- `hours_before_start > 24` and not en route: refund the full customer payment; caregiver receives 0.
- Inside 24 hours and not en route: customer refund is `service_fee // 2 + travel`; CareVia retains the remainder of the service fee; caregiver receives 0.
- En route: customer refund is `service_fee // 2`; caregiver receives the travel fee only; CareVia retains the remainder of the service fee.

Allowed hourly transitions include `QUOTED → PAYMENT_PENDING → PAID → ACCEPTED → EN_ROUTE → ARRIVED → IN_PROGRESS → COMPLETED`, plus `PAID → DECLINED`, `PAYMENT_PENDING → EXPIRED`, and the cancel and dispute events named in the tests. Any other pair raises.

- [ ] Write the tests, watch them fail, then implement until `python -m pytest backend/tests -v` passes.

### Task 3: Catalogue and quote API

**Files:**
- Create: `backend/config/settings.py`, `backend/config/urls.py`, `backend/manage.py`
- Create: `backend/apps/catalogue/models.py`, `backend/apps/marketplace/views.py`
- Create: `backend/apps/marketplace/services.py`

**Interfaces:**
- `GET /api/catalogue` returns only active cities and the three active services.
- `GET /api/professionals?city=&service=` returns approved professionals for that pair. The payload has no home address. It includes a public service-base label, hourly rate in paise, and the server distance to the supplied destination.
- `POST /api/quotes` body is `{ "professional_id", "service_code", "duration_hours", "destination": { "latitude", "longitude" } }`. The response quote is built by `build_quote`. The client cannot submit an amount.

Seed Chandigarh, Mohali, and Panchkula, the three services, and the professionals shown in the customer UI who match those services. Doctors are not seeded.

- [ ] Prove with a Django test that a second call cannot change a stored quote by editing the professional’s rate, and that an unapproved professional is absent from search and cannot be quoted.

### Task 4: Sandbox payment and acceptance

**Files:**
- Create: `backend/apps/bookings/models.py`, `backend/apps/payments/models.py`, `backend/apps/payments/sandbox.py`

**Interfaces:**
- `POST /api/bookings` with a `quote_id` creates `PAYMENT_PENDING` and holds the slot for 15 minutes.
- `POST /api/payments/sandbox/confirm` with `{ "booking_id", "idempotency_key" }` moves it to `PAID` once. The same key returns the original payment.
- `POST /api/bookings/{id}/accept` by that professional moves `PAID → ACCEPTED`.
- `POST /api/bookings/{id}/decline` moves `PAID → DECLINED` and records a full refund ledger entry.

- [ ] Integration test: repeated confirm creates one payment. Decline creates one full refund.

### Task 5: Next.js booking screen

**Files:**
- Modify: `apps/web/app/page.tsx`
- Create: `apps/web/lib/carevia-api.ts`

**Interfaces:**
- Consumes: `GET /api/catalogue`, `GET /api/professionals`, `POST /api/quotes`.

- [ ] The location list and the service list come from the catalogue endpoint. Delhi, Jaipur, doctor visits, physiotherapy, and a separate post-surgery service are not offered.
- [ ] The review step renders service fee, travel fee, and total from the quote response. It does not render a platform fee and it does not multiply the hourly rate itself.
- [ ] If the API is unreachable, the review step shows that the price could not be loaded. It does not fall back to a hard-coded total.

### Task 6: Verification

- [ ] `python -m pytest backend/tests -v` passes.
- [ ] Django test for quote freeze, unapproved professional, and idempotent sandbox confirm passes.
- [ ] With both servers running, the booking review shows a total equal to the API quote and no platform-fee row.
