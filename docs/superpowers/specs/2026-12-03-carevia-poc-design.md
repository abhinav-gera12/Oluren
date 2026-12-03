# CareVia proof of concept — design

**Date:** 3 December 2026
**Status:** Approved in conversation, pending founder review of this file
**Product:** CareVia
**Slice:** First proof of concept

## Purpose

Prove one hourly home-care booking from registration to completion, with a server-owned quote, a sandbox payment, and an admin path for verification and replacement.

The product model is a catalogue-driven marketplace. Cities, services, professional types, commission, and travel rules are configuration. This slice activates a narrow set. The schema already has room for more cities, more services, and doctor care.

## Locked product decisions

| Decision | Choice |
|---|---|
| First active cities | Chandigarh, Mohali, Panchkula |
| First active services | Home nursing, elderly care, general caregiving |
| Commission | 15% of the service fee, deducted from the caregiver payout |
| Travel fee | First 5 km free, then ₹20 per additional kilometre or part thereof, one-way road distance, rounded up. Paid in full to the caregiver |
| Travel origin | Professional-declared service base per city or zone, frozen into the quote. The customer never sees a home address |
| Money | Customer pays the service price plus travel up front. Caregiver earnings accrue on the completed visit. Payout waits 24 hours |
| Identity | Four stages on the paying customer before the first payment. Each patient is a separate profile. Booking for someone else needs a recorded authority |
| Cancellation | Free until 24 hours before the visit. Inside 24 hours, half the service fee is refunded. Travel is refunded only if the caregiver has not started out. A caregiver cancel offers a replacement or a full refund |
| Matching | Customer picks from eligible professionals. An admin offers a replacement if that person declines |
| Confirmation | Gateway-confirmed payment, then professional acceptance |
| Vendors | Payment, identity, and maps sit behind adapters. This slice uses sandbox implementations. Razorpay Route is the later payment candidate |

### How the 15% is charged

The customer pays the professional’s displayed service price plus the travel fee. CareVia does not add a separate platform fee in this slice. On payout, CareVia keeps 15% of the service fee and the caregiver receives 85% of the service fee plus 100% of the travel fee.

### Replacement price

The service fee and the commission rate stay on the original quote. A replacement with a different service base may change the travel fee. That difference is shown, and the customer accepts it or takes a full refund.

## Architecture

One Django modular monolith owns quotes, permissions, booking state, and money. The existing Next.js app in `apps/web` is the customer face and keeps the current CareVia visual design. Admin work in this slice is Django admin. Expo and the NestJS API in `apps/api` are outside this slice.

The browser sends intent. It never sends a price, a distance, or a payment result.

Modules, talking through service calls:

1. **Identity** — mobile one-time code, session, roles.
2. **Customers and patients** — payer, care recipient, and the authority that links them.
3. **Professionals** — profile, credential status, service base per city.
4. **Catalogue** — cities, zones, and services as data.
5. **Pricing** — versioned commission and travel rules, and stored quotes.
6. **Bookings** — hourly visit state machine.
7. **Payments** — adapter, sandbox, append-only ledger in integer paise.
8. **Verification** — four-stage adapter, sandbox, manual review.
9. **Operations** — Django admin for credential review, verification exceptions, and replacement offers.

PostgreSQL stores the records. PostGIS stores the service base and the service address. Redis and Celery run payment and verification work outside the request.

Seed data activates only Chandigarh, Mohali, and Panchkula, and only the three care services. Inactive cities and doctor services are not seeded. The tables do not assume those three services are the full catalogue.

## Journeys

### Customer

1. Register with a sandbox one-time code and create a profile.
2. Complete four sandbox stages: location, identity document, live face, and face with the document. A person who cannot finish the face check goes to manual review, which can verify or reject them.
3. Add a patient profile. A booking for yourself uses a patient profile linked as self, with no separate consent step. A booking for someone else requires a stored authority: their consent, or a guardian or representative record.
4. Choose an active city, an active service, an address, a start time, and a duration.
5. See professionals who are approved, qualified for that service, covering that zone, and free for that interval.
6. Pick one. Django stores a quote with the service fee, commission, travel fee, service base used, rule versions, and total.
7. Pay through the sandbox adapter. The booking becomes paid only when that adapter records a confirmed payment.
8. Wait for acceptance. The booking is confirmed only after the professional accepts.
9. Follow the visit through check-in and completion.
10. Cancel under the stored rule, or raise a dispute during the 24 hours after completion.

### Professional

1. Register, declare a service base for each active city they cover, and set services, a price, and availability.
2. Stay hidden from search until an admin approves them.
3. Accept or decline a paid request.
4. Mark en route, check in, and complete the visit.
5. See earnings for that visit. Payout stays pending through the dispute window.

### Admin

In Django admin:

- Approve or reject a professional, and suspend or expire credentials.
- Resolve a verification review.
- After a decline, offer another eligible professional. The customer sees any travel-fee change before it is confirmed.
- Refund the customer when nobody accepts.
- Resolve a dispute, which holds payout until the decision is recorded.

## Booking states

`DRAFT → QUOTED → PAYMENT_PENDING → PAID → ACCEPTED → EN_ROUTE → ARRIVED → IN_PROGRESS → COMPLETED`

Terminal and exception states: `DECLINED`, `REFUND_PENDING`, `REFUNDED`, `CANCELLED_BY_CUSTOMER`, `CANCELLED_BY_PROVIDER`, `DISPUTED`, `EXPIRED`.

`EN_ROUTE` means the caregiver has started out. It is the point after which the travel fee is kept on a late customer cancellation. Transitions are validated on the server.

Hourly care is one visit on the booking. A later monthly package can add visits to the same booking model. This slice does not sell packages.

## Failure rules

- A stored quote does not change when a commission rule or a service base changes afterwards.
- Repeating the payment callback does not create a second payment or a second booking.
- An unverified customer cannot pay.
- An unapproved, suspended, or expired professional cannot appear in search or accept work.
- A customer can read a patient only as that patient or with a recorded authority.
- A professional can read care instructions for an accepted booking and cannot browse the family’s other patients.
- More than 24 hours before the start, the refund is the full customer payment. Nothing is owed to the caregiver, because the visit was not completed.
- Inside 24 hours, and before `EN_ROUTE`, the customer is refunded half the service fee plus the full travel fee. CareVia retains the other half of the service fee as the cancellation charge. The caregiver is not paid.
- From `EN_ROUTE` onward, a customer cancellation refunds half the service fee. CareVia retains the other half. The caregiver is paid the travel fee only, because they have started out and the visit was not completed.
- Half of an odd paise service fee uses integer division. The customer’s service refund is `service_fee // 2`. The retained half is the remainder.
- A professional’s availability window is held only while a booking is `PAYMENT_PENDING` or further ahead. The hold lasts 15 minutes in `PAYMENT_PENDING`, then the booking becomes `EXPIRED` and the window is released. Two customers may be quoted the same window. The first confirmed payment keeps it. The other payment is refused before capture.
- After `COMPLETED`, payout waits 24 hours. A dispute in that window holds payout until an admin records a decision. Caregiver accrual for a completed visit is 85% of the service fee plus 100% of the travel fee.
- Ledger rows are append-only. A correction is a reversing entry.
- Search ranking may use availability, distance, experience, and rating together. Rating alone does not decide who appears.

## Maps and vendors

`PaymentAdapter`, `VerificationAdapter`, and `MapsAdapter` are interfaces. This slice ships sandbox implementations. The maps sandbox returns a fixed road distance for a fixture pair of points, so the travel-fee tests do not need a Google key. A live maps provider replaces the adapter later. Razorpay Route remains the payment candidate and is not integrated in this slice.

## Out of scope

- Delhi, Jaipur, and any city other than the Tricity seed.
- Doctor home visits, online consultations, physiotherapy, and post-surgery as its own service.
- Monthly packages as a product the customer can buy.
- Subscriptions.
- Live Razorpay, live identity vendors, and live map billing.
- Expo customer and professional apps.
- The NestJS API.
- Continuous GPS tracking. Check-in is an explicit action.

## Test bar

Unit tests:

- Travel fee at 3.0, 5.0, 5.2, 6.0, 8.4, and 15.0 km.
- 15% commission in paise, and caregiver net of 85% of the service fee plus all of the travel fee.
- Cancellation refunds before 24 hours, inside 24 hours, and after `EN_ROUTE`, including an odd service fee. Before `EN_ROUTE` the caregiver is unpaid. After `EN_ROUTE` the caregiver is paid the travel fee only.
- Every allowed booking transition, and rejection of a skipped transition.
- A later rule change leaves an existing quote unchanged.

Integration tests:

- A verified customer completes an hourly booking against the sandbox payment.
- A repeated payment callback creates one payment.
- A decline, then a replacement whose travel fee changed, waits for the customer to accept the new travel amount.
- Nobody accepting produces one full refund.
- A dispute holds payout.
- A stranger cannot read a patient.
- An unapproved professional cannot accept work.

App check, against the running API:

Register, add a patient, search, receive a quote, pay in the sandbox, and see the booking reach accepted. A static screenshot is not enough.

## Done

This slice is done when those tests pass and the app check runs against Django.
