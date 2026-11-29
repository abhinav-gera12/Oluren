# India home-care marketplace plan

**Working name:** Oluren (oh-loo-ren)  
**Market:** All of India, from day one  
**Date:** 29 November 2026 (Asia/Kolkata)  
**Status:** Combined product and market plan. No application has been built.

This plan merges the founder brief, the earlier research note, and the 29 November 2026 India launch review. It is national. It does not use a Punjab or Ludhiana launch, Punjabi as a required launch language, or a state startup scheme as the path.

Two decisions are locked:

- A family in any Indian city or state can create an account and request a helper, a nurse, or a doctor on day one. A city is not hidden until a local headcount is reached.
- Travel is a one-way driving distance. At 5.0 km or under, the fee is ₹0. Above 5 km, the fee is ₹20 times the **whole** distance. A 12 km trip is ₹240. A 5.1 km trip is ₹102. The fee is shown before payment and is paid in full to the caregiver. The platform takes no commission on it.

This is research and a product plan, not legal, tax, or medical advice. GST, TDS, gig-worker contributions, and clinical-establishment rules need a lawyer and a chartered accountant before the first paid visit.

---

## 1. What you are building

A managed, role-based marketplace. Families book verified people by the hour, or for a 12-hour shift, at the patient’s home. The customer pays the platform once. After the visit is completed, the caregiver’s share and the full travel fee go to that caregiver’s own bank account. A family subscription never enters that split. It settles only to the platform.

Roles:

- **Payer.** The account holder. Often an adult child, including one who lives in another city or abroad. They pay, read notes, and rate.
- **Patient.** A profile under the payer, with their own identity check and health card. Payer and patient are different people by default.
- **Helper.** Daily living only: bathing, feeding, mobility, companionship, medicine reminders. The app cannot assign a helper an injection, an IV, a catheter, or a dressing.
- **Nurse.** Clinical tasks only when the service is tagged for a nurse and a prescription is attached to the booking.
- **Doctor.** A home visit. A teleconsult can come later, under the telemedicine guidelines. A doctor is not booked as a shift nurse.
- **Admin, verifier, support, and finance.** Internal.

Hourly bookings are the product story. Twelve-hour shifts are in the first release because that is how Indian families already buy care. Doctor bookings are priced per visit.

Providers choose a rate inside a band the platform publishes for that city. Opening bands, to be replaced with local quotes before ads:

| Role | Unit | Opening customer price |
| --- | --- | --- |
| Helper | Hour | ₹120–160 |
| Helper | 12-hour shift | ₹1,000–1,400 |
| Nurse | Short visit, per hour | ₹220–400 |
| Nurse | 12-hour shift | ₹1,100–2,000 |
| Doctor | Visit | ₹1,000–2,000 |

A 12-hour shift is cheaper per hour than a short visit. ICU-at-home, equipment rental, and selling medicines are out of the first release.

---

## 2. The India market

Published market sizes disagree because they count different things. Use them to say the category is large and growing. Size the business from completed visits, not from the headline.

| Source | Figure |
| --- | --- |
| UNFPA, India Ageing Report 2023 | 149 million people aged 60 or older in 2022 (about 10.5%). Projected 347 million by 2050 (20.8%) |
| NITI Aayog, February 2024, citing LASI | 75% of elderly people have one or more chronic conditions. The paper cites a home-healthcare market of about $6.2 billion in 2020 |
| Grand View Research | About $6.4 billion in 2025, $7.2 billion in 2026, $16.8 billion by 2033, 12.9% CAGR. Services were about 84% of their 2025 cut |
| TechSci Research | About $9.07 billion in 2024, $15.51 billion by 2030, 9.35% CAGR |
| Ken Research and Mordor Intelligence | About $12 billion in 2025. Ken’s path is about $28.5 billion by 2032 at 13.2%. Mordor’s path is about $27.4 billion by 2030 at 18.1% |
| Towards Healthcare | About $16.9 billion for 2025, at the high end of published bases |

Read 2025 as a band of roughly **$6 billion to $17 billion**, with published growth of about **6.5% to 18% a year**.

Demand is national: ageing, shorter hospital stays, chronic disease, children living away (including abroad), and health insurance that is starting to cover domiciliary hospitalisation and homecare. Ken Research points to a 29 May 2024 health-insurance circular on that coverage.

The organized slice is still small. A 2022 Portea draft prospectus, citing Frost & Sullivan, put organized out-of-hospital care near **3.2%** of a ₹38,071 crore category. Portea itself, the best-known brand, did **₹160 crore** of operating revenue in FY25 and lost **₹19 crore**, spending **₹1.12 to earn ₹1** (Entrackr, from RoC filings). About **₹56 crore** of that revenue was equipment, and about **₹95 crore** was services. Home care is not a high-margin business. It works at scale only with tight execution. That is the Wharton Knowledge conclusion from conversations with category founders, and it is the lesson in Portea’s own filings: multi-city employed staff, high attrition, and quality complaints from a hospital partner.

What families pay today, from 2026 public cards, is the same shape in more than one metro. Bengaluru attendants on a 12-hour shift were published around ₹900–1,300, and qualified nurses around ₹1,100–2,000 (Auscult Health, 2026). Delhi attendants were about ₹900–1,100 and GNM or BSc nurses about ₹1,400–1,800 for 12 hours. Care24’s booking page listed an attendant from about ₹780 a day and a nurse from about ₹1,560 a day. Kareverse listed a Bengaluru nurse at ₹800 an hour, or ₹640 for care-plan members. City bands will differ. The catalogue should store a band per city, not one national price.

The opening is also national. Large brands sell packages and 12- or 24-hour shifts with employed or tightly managed staff. An app-first hourly marketplace that puts helper, nurse, and doctor on one verification ladder, with a visible travel fee and a geo-verified visit, is still thin. The payer is often the adult child, anywhere in India or abroad.

---

## 3. How platforms make money, and the model to use

### What is already in the market

**The company employs or tightly manages the staff.** Portea, Apollo HomeCare, Healthcare at Home, Nightingales, and Max@Home. The family buys a package or a shift. The caregiver gets a salary or a consultancy. Portea’s caregiver site offers monthly in-hand pay. This model can control quality. It is also the fixed cost that kept Portea loss-making. Keep a small paid backup pool for no-shows. Do not put the workforce on payroll.

**Commission on a completed booking.** Urban Company is the public benchmark, in home services rather than nursing. Its H1 FY27 filing put commissions and fees at **28.6%** of average partner gross earnings. After worker pressure in 2021 it cut the top beauty slab from 30% to a band of 8.5–25%, and said the average would land near 20–22%. Curam, a UK carer marketplace, takes about 15% from the carer and 12% from the client. MyNurse, in the US, is reported around 20–25% on consumer bookings. Yes Madam cuts commission in tiers, toward 0% for top partners, and adds a small booking fee. That tier is the supply-retention lever to copy.

**A connection fee.** Helpers Near Me charges the customer a one-time fee from about ₹99 and is free for nurses. LegUp has charged a placement fee or a 1, 3, or 6 month subscription while the customer pays the caregiver’s salary directly, with replacements included. These are easy to bypass after the first meeting. Careait lets the customer pay after choosing a nurse, which is the closest “pick your nurse” behaviour and the leakage pattern to avoid. Care24 is a managed day-rate business and raised on the order of $4 million (India Quotient, then SAIF). Life Circle shows that a subscription for bedridden elder care can be a real product.

**A membership.** Kareverse discounts the public nurse rate by about 20% for care-plan members. The membership is what the company is selling. Use that on the customer side, after people are booking again. Do not sell caregivers a subscription at launch.

### Launch economics

| Line | Platform | Caregiver |
| --- | --- | --- |
| Helper care fee | 10–12% | The rest |
| Nurse care fee | 15% | The rest |
| Doctor visit | About 10%, or a flat ₹149, whichever is lower | The rest |
| Customer platform fee | 5–8% of the care fee, or a flat ₹29–99 | — |
| Travel fee | 0% | 100% |
| Family membership, ₹499–999 per month | 100% | 0% |

The blended take on the care fee lands around **18–22%**, under Urban Company’s level, because a new clinical brand is asking nurses to leave cash. Commission steps down as completed hours and rating rise. Gateway fees, GST on the platform’s own charges, support, KYC, and insurance come out of the platform share. They are not taken out of the caregiver’s care payout.

Build membership billing in the first release, because the founder wants subscription revenue in the platform account. Promote the perks (waived platform fee, priority matching, a travel concession) where repeat bookings already exist.

No cash. Phone numbers and chat stay in the app until the booking is paid. Replacement, insurance, and support apply only to in-app bookings. Repeat in-app bookings earn the lower commission tier. That is the incentive. A punishment after the fact does not bring the job back.

### Worked receipt (locked travel rule)

A nurse, 3 hours at ₹400, assigned 12.0 km by road.

| Line | Amount |
| --- | --- |
| Care, 3 × ₹400 | ₹1,200 |
| Travel, 12 × ₹20, because the trip is over 5 km | ₹240 |
| Customer platform fee, 5% of care | ₹60 |
| Customer pays | ₹1,500 |
| Nurse commission, 15% of ₹1,200 | ₹180 |
| Nurse receives (₹1,200 − ₹180 + ₹240) | ₹1,260 |
| Platform, before gateway and tax | ₹240 |

The same booking at 4.9 km has a travel line of ₹0. At 5.1 km the travel line is ₹102. The customer sees that number twice: on the provider card, and again on a confirm step when the travel fee is over ₹300. A card fee near 2% of ₹1,500 is about ₹30 and comes out of the ₹240. UPI is cheaper. The live rate is the gateway contract.

A ₹699 membership is a separate charge. It does not change the nurse’s ₹1,260.

---

## 4. Payments

The customer pays one checkout: care, travel, and platform fee. UPI first, then cards, including international cards for a payer abroad. The split is on the screen before pay: what the caregiver will receive, and what the platform keeps.

1. A licensed marketplace product captures the payment. Razorpay Route is the best-documented fit. Cashfree Easy Split and PayU split sit behind the same `PaymentProvider` interface. Compare MDR, per-transfer fee, hold and release, settlement speed, linked-account onboarding, international cards, and API quality in sandbox before choosing.
2. The caregiver’s transfer is (care − commission + the full travel fee). It is created against their linked account and **held** until check-out and a short dispute window. Releasing a hold is not the same thing as money in the bank. Instant payout is a separate product, with its own fee.
3. Commission and the customer platform fee remain in the platform account.
4. Memberships use the gateway’s subscription product and settle only to the platform. They are never part of a caregiver transfer.
5. An extension is a second in-app payment the customer approves, in 30-minute steps. If the visit ends early, refund the unused care time. If the family cancels after the caregiver has started travelling, the travel fee is still paid and the unused care is refunded. A caregiver no-show refunds both, or ops reassigns the visit at the original quote.
6. A refund reverses the caregiver transfer and returns the customer payment to the original instrument.

Every one of those steps is a line in an internal double-entry ledger: customer payments, commissions, caregiver payables, travel pass-through, refunds, and tax. Payment calls use an idempotency key. Webhooks are the source of truth. Reconcile to the gateway report every day.

The caregiver becomes a linked account only after KYC and a penny-drop whose account name matches the KYC name. Route linked accounts have a cooling period of about a day before the first transfer. Bank settlement is the default. An NPCI rule caps a single UPI transfer at ₹1 lakh, which a long shift can exceed.

Razorpay’s current Route rules, reflecting RBI payment-aggregator directions from September 2025, ask for more than **₹40 lakh** of domestic turnover before Route can be used. If Route is refused, use Cashfree Easy Split or PayU. Do not collect customer money into a current account and pay nurses by hand. That pattern is the one most likely to become a compliance problem. A lawyer confirms the live product is a licensed marketplace flow. RazorpayX is only the instant-payout upgrade after a real split exists.

Tax, for the CA to confirm before launch:

- GST at 18% on the platform’s own commission and platform fee, until the CA says otherwise. Clinical care by a clinical establishment, an authorised practitioner, or paramedics can be exempt. A Kerala AAR (Arden Health Care, 2021) held that qualified nurses sent to a patient’s home by a registered paramedical institution were exempt. Helper companionship and a marketplace commission may still be taxable. Each ledger line has a tax category so the invoice can change without a rewrite. The customer receives a provider service invoice and a platform fee invoice.
- TDS under section 194-O, carried into section 393 of the Income-tax Act, 2025: an e-commerce operator may have to deduct 0.1% on the gross amount credited to the provider, with a higher rate if PAN is missing. Collect PAN during provider onboarding, not after the first month of payouts.

---

## 5. KYC and the health card

Identity answers who the person is. The health card answers what the caregiver needs to know. They are stored apart.

### Customers, in two levels

Level 1 is enough for a first ordinary helper booking: OTP, an ID, and selfie liveness. Level 2 is the full four-step video. Level 2 is required before a nurse visit, a doctor visit, an overnight shift, a high-value booking, or any account ops has flagged. Measure drop-off at each step and adjust Level 1 only after real bookings. Providers do not get a light tier.

### The four steps

1. **Location.** GPS, a draggable pin, and a typed address. The patient pin is the destination for the fare. The provider’s registered base is used only when their live GPS is older than 15 minutes.
2. **ID proof.** Passport, driving licence, voter ID, or PAN, from DigiLocker when the person consents, otherwise a photo of the original. One vendor does OCR and the database check, behind a `KycProvider` interface. The shortlist is HyperVerge, IDfy, Signzy, Perfios (Karza), Digio, and Surepass. Public roundups put a full check roughly in the ₹10–40 range. Pricing is quote-based. Do not store a full Aadhaar number. If an Aadhaar image is uploaded, mask it and refuse to write the number into the application database. A vendor may use an authorised offline-verification route. The app does not.
3. **Live video.** A blink, plus a random second challenge in the same clip: a head turn, or a 4-digit code that changes every session. The vendor’s anti-spoof score runs as well. A blink alone is not enough. A still photo fails.
4. **ID and face in one frame.** The clip continues. The person holds the same document beside their face. Face-match must agree with the ID photo and with step 2. A face video plus a separate photo of an ID fails on purpose.

A reviewer approves every provider video before the first payout. The vendor score only sorts the queue. A failed attempt is kept. Video uploads go straight from the phone to a private, encrypted bucket in AWS Mumbai. Access is logged. The starting retention is 180 days after approval or rejection, unless counsel sets another period. A caregiver cannot download the patient’s KYC video.

This copies the habits of RBI video KYC (live capture, liveness, a geo-tag, consent, a human who can reject). It is not RBI video KYC, and the product should not be described as that. Those directions apply to banks and other regulated entities.

### Provider gates beyond the four steps

| Role | Extra gate |
| --- | --- |
| Helper | A reference, a skills check, and a bank penny-drop. No clinical catalogue items |
| Nurse | State nursing-council or Indian Nursing Council registration, checked by a person. ABDM’s Healthcare Professionals Registry is a helper, with a manual fallback, because coverage is incomplete |
| Doctor | National Medical Commission registration, checked against the public register |
| All caregivers | Account name equals KYC name. Annual re-verification. Suspension on a serious incident or a rating floor |

A background check is required before the first solo visit.

### Health card

Collected after identity, with its own consent naming who will see it: the assigned caregiver for the active booking, a doctor on that case, and ops during a safety review.

Fields: conditions, allergies, current medicines, mobility, cognitive status, infection precaution, language, caregiver gender preference, the prescribing doctor’s contact, emergency contacts, and an optional photo of a prescription. Use structured fields. Store them apart from identity data, with field-level encryption. The caregiver sees a summary before accepting and the detail only after acceptance. The card hides when the booking ends. Marketing, analytics, and matching do not read free-text diagnoses. Every read is written to an audit log. A minor needs a guardian’s verifiable consent.

Build to the Digital Personal Data Protection Act now. Consent-manager provisions started on 13 November 2026. The main obligations start on 13 May 2027. Until then the 2011 SPDI Rules remain in force. Sign data-processing agreements with the KYC, payment, and cloud vendors.

---

## 6. Travel fee

Locked.

- Distance is **driving distance**, one way, from the caregiver’s GPS at the moment they accept to the patient’s verified pin.
- If that GPS fix is older than 15 minutes, use the caregiver’s registered base.
- If the distance is 5.0 km or under, the fee is ₹0.
- If the distance is over 5 km, the fee is ₹20 times the full distance, rounded up to the next 0.5 km.
- The all-in price, including travel, is shown on each candidate before the customer pays.
- The quote locks when that caregiver accepts. A different caregiver produces a new quote, and the customer re-confirms if the fee rises.
- There is no city maximum that blocks the booking. When the travel fee is over ₹300, the customer must tap a second confirmation that states the rupee amount.
- The platform takes none of this fee.

| Distance | Fee |
| --- | --- |
| 4.9 km | ₹0 |
| 5.1 km | ₹102 |
| 8.0 km | ₹160 |
| 12.0 km | ₹240 |
| 15.0 km | ₹300 |
| 20.0 km | ₹400 |

The jump between 5.0 km and 5.1 km is real, and families will argue about it. The receipt and the second confirmation are the mitigation. They do not change the formula.

Prove the trip before the travel payout: GPS breadcrumbs while en route, an arrival geofence of about 150 metres, and the customer’s door OTP before the clock starts. If those checks fail, ops holds the travel line. Suggestions are ranked by ETA, rating, and total price, so a nearer caregiver surfaces first. A farther caregiver stays selectable.

Mappls is the primary routing API. Google Routes is the fallback. Cache every quote. Google’s India Essentials tier has a large free monthly route quota; confirm the live price, which has been on the order of $1.50 per 1,000 routes after the free tier.

---

## 7. Day-one India

The product does not switch cities off. A family anywhere in India can register, finish the KYC level the booking requires, and request a helper, a nurse, or a doctor.

When no qualified caregiver is inside the radius they asked for, the app says so. It does not invent a listing. It offers a wider radius with the travel fee recalculated, a phone callback, and a notify-me for that pin code. Ops can place a backup-pool nurse only in the cities where that pool actually exists.

Recruiting still has to start where nurses and hospitals already are, or the national map is an honest empty screen. The first hiring push, running while the app is already open everywhere, covers Delhi-NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, and Pune: nursing colleges, hospital alumni, and bureaus. The goal is 60 to 100 verified providers in each of those metros. That number is a hiring target. It is not a lock on the city.

Languages on day one are **English and Hindi**. Bengali, Marathi, Tamil, Telugu, and Kannada follow as those cities start producing visits. The caregiver app cannot ship in English only.

A national ops desk verifies videos, dispatches, and calls the family on early visits. City captains are added when a city has real volume.

Clinical work has a provider-level gate, not a customer-level city block. A nurse can accept a clinical job only after counsel has cleared the rules of the state council they are registered with. Until then they do not appear on clinical jobs. Customers in that state can still book a helper or request a callback. State clinical-establishment laws differ. Operating nationally means those reviews are queued by the states where providers actually join, starting with the seven metros.

---

## 8. The visit

States: Requested, Matched, Accepted, En route, Arrived, In progress, Completed, Paid out. Side paths: Cancelled, No-show, Disputed, Reassigned.

Arrived means the caregiver is inside the geofence and the customer has read the door OTP. The clock starts then.

Configure, rather than hard-code: a minimum billable block (one hour for helpers; a per-procedure price for a short nurse visit such as an injection), extensions in 30-minute steps, cancellation windows, and night or holiday multipliers. Every catalogue item has exactly one allowed role. Clinical items require the prescription on the booking.

Safety in the first release: the door OTP, live location only while the visit is active, an SOS that alerts the emergency contact and the ops hotline, call masking, an incident report that can freeze a payout, and a photo identity card with a booking PIN the family can match. The first release does not call an ambulance by itself.

---

## 9. Technology

One TypeScript system. Two phone apps. An ops site. A modular monolith, not a set of microservices.

| Layer | Choice | Why |
| --- | --- | --- |
| Android and iOS | React Native with Expo, two store listings from one monorepo | Camera, push, and en-route location. Doctors use the provider app. Flutter only if the team already writes Dart |
| Web | Next.js | The public site, desktop booking for a payer at work, and the ops console |
| API | NestJS modular monolith | Identity, KYC, catalogue, booking, matching, pricing, payments, payouts, visits, notifications, admin. Shared types with the apps |
| Database | PostgreSQL 16 and PostGIS | Bookings are relational. “Who is near this pin” is a spatial query |
| Jobs | Redis and BullMQ | OTP, dispatch locks, webhook retries, WhatsApp and SMS |
| Files | S3 in ap-south-1, SSE-KMS, direct upload | KYC video does not pass through the API server |
| Live updates | WebSockets, FCM, APNs | Visit status and the en-route map |
| Messages | WhatsApp Business API, DLT-registered SMS, email | WhatsApp is how Indian families confirm a booking. Email matters for a payer abroad |
| Maps | Mappls, Google as fallback | Indian addresses and a cached driving distance |
| Payments | Razorpay Route and Subscriptions behind an interface | Cashfree or PayU can replace it without a rewrite |
| KYC | One vendor SDK behind an interface | Switch on price or pass rate |
| Cloud | AWS Mumbai: ECS Fargate, RDS Multi-AZ, CloudFront and WAF on the public site, Secrets Manager, Terraform, GitHub Actions | Identity and health data stay in India |
| Observability | Sentry, OpenTelemetry, Grafana or CloudWatch, product analytics, Metabase on a read replica | Errors, funnels, and the investor counters |

A few hundred dollars a month of cloud is a fair planning figure while users are in the low thousands. A national open raises maps, KYC, and WhatsApp spend with actual bookings, not with the number of states that are merely available.

Scale in three steps. Until about 10,000 active users: one API, one database, one worker. From there to a few hundred thousand: a read replica, a separate worker for notifications and payment webhooks, autoscaling, and partitioned location history. After that: matching and payments as their own services, an event stream, and a second region. Location pings exist only during an active visit. A thousand concurrent visits reporting every 15 seconds is on the order of 70 writes a second. That is not the hard problem. The hard problem is a verified nurse near the pin. Load-test with k6 before the public open.

Security and the store review: encryption in transit and at rest, field-level encryption for health and identity, a separate bucket for KYC, an audit log on every health read, MFA for staff, tested backups, a penetration test before launch, and a breach runbook. Versioned consent, a deletion job, and data in India. Google Play requires a health-app declaration and a justification for background location. Apple reviews KYC video and health data. A membership sold inside the iOS or Android app may fall under in-app purchase rules. Confirm that before the paywall is designed.

Minimum team: a technical lead, one backend engineer, one or two mobile engineers, part-time design and QA, a national ops lead, and verification executives. If an agency builds the first release, the company owns the code and keeps a technical lead.

---

## 10. First release, and what is for the round

### In the first release

1. OTP login, role selection, and separate payer and patient profiles.
2. Tiered customer KYC and full provider KYC, including the council or NMC check, the penny-drop, and the review queue.
3. The health card, with consent.
4. A catalogue of hourly help, hourly nursing, 12-hour versions of both, and a doctor visit. Role tags and a price band per city.
5. Matching that can return nobody, a locked travel quote, and a second confirmation above ₹300 of travel.
6. Split payments, first in sandbox and then live. Refunds, caregiver statements, and membership billing.
7. The visit: accept, en route, door OTP, live location, check-out, notes.
8. Ratings, reviews, and a dispute path.
9. Push, WhatsApp, and SMS. English and Hindi.
10. SOS, incident freeze, and an ops console with the ledger and the KPI dashboard.

A useful early picture, once the seven metros are actually staffed, is on the order of 60 to 100 verified caregivers in each of those cities and several hundred completed paid visits, with every payout matching the receipt and a person deciding every provider video. The app is already open outside those cities. Empty pin codes are an expected result, not a bug.

### After the first paid visits

Recurring 12-hour rosters. Family accounts. Vitals and a medication log. Membership perks. A referral programme. A caregiver earnings screen and faster payouts. Prescription checks. One hospital discharge desk and a housing-society pilot in a city that already has density. ABHA linking and the Healthcare Professionals Registry through the ABDM sandbox. Teleconsults. An export a family can hand to an insurer. A helper training track, using the NSDC certification pattern as the model. A Care Passport: a consented record of visits that a child in another city, or abroad, can open.

AI can draft a visit summary later. A clinician reviews it. It does not diagnose, and it does not see the health card without the same consent as a person.

### What investors are actually buying

Verified supply, a repeat booking, a take rate that survives gateway fees and support, and a visit that can be proved. The counters from day one: provider activation, time to first booking, fill rate, share of requests with no provider, time to match, completion, no-shows, repeat rate at 30 days, NPS, take rate, contribution margin per booking, incidents per 1,000 visits, KYC drop-off by step, off-platform leakage, payout accuracy, and acquisition cost by channel.

Differentiators that belong in the seed story: the scope ladder, the verified visit (GPS, OTP, time, checklist), the NRI payer with an international card, and a travel fee the family can see before they pay.

### Money and support

Incorporate a private limited company and get DPIIT recognition. A 4 February 2026 notification updated the recognition rules. Recognition is also the door to a fee rebate on trademarks. Then:

- Startup India Seed Fund, through an approved incubator: up to ₹20 lakh as a grant for a prototype, and up to ₹50 lakh as debt or convertible debentures for market entry. One secondary source said applications closed on 31 May 2026. Verify whether a window is open.
- Credit Guarantee Scheme for Startups, after there is revenue. Cover can go up to ₹20 crore. It is not POC money.
- Fund of Funds via SEBI-registered venture funds. Indirect.
- Healthtech angels and seed funds. Confirm current cheque size and focus.
- Cloud, maps, gateway, and KYC startup credits.
- ABDM incentive schemes only if one is actually open to this product.

Planning ranges, to be replaced with quotes:

- Product build: ₹15–35 lakh, depending on an in-house team or an agency.
- Cloud, maps, messaging, KYC, and tools: ₹60,000–2 lakh a month at low volume, higher once seven metros are producing visits.
- Each active verification and ops desk: ₹2–4 lakh a month.
- Legal, a CA, insurance, trademarks, and a penetration test: ₹3–8 lakh up front.
- Provider incentives and marketing to open: ₹5–10 lakh, and more if seven metros are recruited together.

The software cost does not multiply by the number of states. The recruiter and verifier cost does. A six-month national open with real hiring in seven metros is larger than a one-city budget of ₹50 lakh to ₹1 crore. A seed-fund grant, if the window is open, covers a slice of the build, not the national recruiting bill.

Care24 is the category precedent for seed scale: on the order of $350,000 from India Quotient, then about $4 million with SAIF.

---

## 11. Names

Checked on 29 November 2026. RDAP returned not-found, and public DNS had no nameservers, for `.com`, `.in`, and `.co.in`. That is not a trademark clearance and not a hold at a registrar. Search classes 35, 44, 9, and 42. Say the name in Hindi and in English. Check the Play Store, the App Store, and the MCA company-name search. Then buy `.com` and `.in` together.

| Name | Reading | Fit for a national brand |
| --- | --- | --- |
| **Gharvaid** | Ghar + vaidya | Recommended working name. Immediately clear in Hindi-speaking India. Weaker in the south, which matters because launch is national |
| Palanya | From *palan*, nurturing | The better national word if a spoken test in Chennai, Hyderabad, or Bengaluru fails |
| Homvaid | Home + vaidya | Easiest Latin spelling in an app store |
| Setuvaid | Bridge + vaidya | Strong if hospital discharge becomes the wedge |
| Doorvaid | Doorstep + vaidya | Literal, slightly generic |
| Grihvaid, Nestvaid | Sanskrit home, or nest, plus vaidya | Free that day. Harder to say, or less obvious |

Also free that day, and weaker as the long-term name: Parivaid, Bedsaathi, Hourvaid, Hoursaathi, Dutysaathi. Bedsaathi and Hourvaid describe one tier or one price.

Dekhbhal, NurseJi, CuraGhar, Apnapan, CareWale, Dhyaan, and Khayal were suggested as words and were **not** availability-checked. CareNaal is a regional name and is not the national brand. Do not sit next to Care24, Careait, CareSync, Carevia, Nightingales, Portea, Zoctr, Emoha, Tribeca Care, or LegUp.

---

## 12. Compliance

- Private limited company, GST, Shops and Establishment, PAN, TAN, and a trademark filing in classes 35, 44, 9, and 42, confirmed by an attorney.
- The Code on Social Security, 2020, in force from 21 November 2025. Aggregators contribute 1–2% of annual turnover, capped at 5% of what they pay gig and platform workers, and must register those workers. Central draft rules appeared on 30 December 2025. Confirm what is actually notified, and budget it inside the take rate. Providers choose hours inside the band and may work elsewhere. That classification has to stay true in the product, not only in the contract.
- Scope of practice. Injections, IV lines, catheters, and wound care need a prescription on the booking. No medicine retail without a licence. Sharps and infection control for care delivered in a house.
- Clinical-establishment and nursing-council rules are state laws. A provider accepts clinical work only after the state they are registered in has been reviewed. Customers are not blocked.
- Insurance: professional indemnity for clinicians, personal accident cover for providers, and a platform liability policy. Consumer Protection Act and the e-commerce rules: a grievance officer, and disclosures about who the provider is.
- Data protection as in section 5. Aadhaar only through an authorised vendor route. Payments only through a licensed marketplace product.
- Documents before launch: customer terms, a provider agreement as an independent professional, a cancellation and refund policy, a code of conduct, a privacy notice, and versioned consent screens.

---

## 13. Risks

| Risk | What the product does about it |
| --- | --- |
| A family opens the app and nobody is nearby | Say so. Offer a wider radius with the fee updated, a callback, and a notify-me. Recruit hard in seven metros while the rest of the country stays open |
| The 5 km cliff, and a 20 km caregiver costing ₹400 before care starts | Show the fee on the card and again above ₹300. Hold the travel payout if GPS and the door OTP do not agree |
| Clinical harm | Scope ladder, prescription gate, insurance, a clinical advisor, and a review of the first ten visits of every nurse |
| The caregiver and the family move the job to cash | Contact details stay in the app until payment. Guarantees apply only on the platform. Repeat in-app work pays a lower commission |
| Payment-aggregator rules | Licensed split with a hold. No manual pool of customer money. A lawyer signs off the live product |
| A health or identity leak | Encryption, no Aadhaar numbers in the app database, short video retention, a penetration test, and a breach runbook |
| State law multiplying because the app is national | Provider-level council gate. Helper bookings and callbacks still work |
| Gig-worker contribution and GST landing higher than the model | CA review before the price card is public. Tax category on every ledger line |
| Low early trust | Verified badges, visit proof a remote child can see, a refund when the caregiver does not arrive, and a hospital or doctor who will put their name on the first metro |

---

## 14. What this plan does not decide for you

These need a person, not another version of the document.

- The CA’s view on GST by role, and on section 194-O.
- Whether Route, Cashfree, or PayU wins the sandbox comparison.
- Which KYC vendor wins on price and pass rate.
- The trademark search on Gharvaid, Palanya, and Homvaid.
- Whether a Seed Fund window is open.
- The clinical advisor who signs the nurse skill list.
