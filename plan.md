# CareVia — Full-Fledged Product, Business, Technical & Execution Plan

**Document type:** Master Product & Execution Blueprint  
**Version:** 1.0  
**Prepared:** 3 December 2026  
**Product:** CareVia  
**Initial market:** India  
**Status:** The proof of concept below is built. The rest of this document is the later India-wide plan and is not what the current apps do.

---

## Document purpose

This document consolidates the CareVia product vision, business model, market positioning, user roles, functional requirements, operating model, KYC and safety workflows, payment architecture, location pricing, technical architecture, data model, API plan, security, compliance workstreams, delivery phases, testing, launch strategy, KPIs, risks, and open founder decisions.

It is intended to be reviewed as a working product specification. It is not a legal opinion, medical protocol, payment-provider approval, or final vendor quotation. Regulatory obligations and vendor capabilities must be validated with qualified Indian counsel and the selected providers before production launch.

## What is built (4 December 2026)

The running product is a Tricity proof of concept. Django owns pricing, quotes, booking state, and the ledger. The website (`apps/web`) and the Expo app (`apps/mobile`) send intent and render what the server returns. They do not calculate prices.

| Decision | What the apps do now |
|---|---|
| Name | CareVia on screen. Code paths, the CSS files, the `carevia-color-mode` setting, and the `carevia` database keep the existing spelling. |
| Cities | Chandigarh, Mohali, and Panchkula only. |
| Services | Home nursing, elderly care, and general caregiving. No doctors and no online consults in this build. |
| Professionals | Simran Kaur (Chandigarh, home nursing, ₹450/hour, slug `simran`) and Ananya Sharma (Chandigarh, elderly care and general caregiving, ₹350/hour, slug `ananya`). A pending Mohali nurse is not listed. |
| Demo people | Customer slug `riya` (Riya Kapoor). Professional slug `simran`. |
| Travel | First 5 km free, then ₹20 per extra kilometre, paid to the caregiver. |
| Commission | 15% of the service fee comes out of the caregiver payout. It is never added to the customer total. |
| Customer total | Service fee plus travel fee, stored in integer paise. |
| Payment | Sandbox only. The stored amount is the server quote total. |
| Booking states | QUOTED, then PAYMENT_PENDING, PAID, ACCEPTED, EN_ROUTE, ARRIVED, IN_PROGRESS, COMPLETED. A visit is confirmed only after sandbox payment and professional acceptance. A decline after payment writes a full refund. Payment stays open for 15 minutes. |
| Visit date | The preferred date is stored as `preferred_on`. A blank date is allowed. |
| Care circle and support | Honest empty states. Nothing is stored yet. |
| Invoice export | Not built. |
| Dark theme | Website and phone app. The website remembers the choice before the first paint. |
| Run | `docker compose up --build` starts Postgres, the API, the website, and the phone app in the browser. The README also has one terminal per app. |

Section 1.1 below is the earlier draft for a later India-wide product. It is not a description of this build.

## 1. Executive summary

CareVia is an India-first, multi-city digital marketplace connecting customers and patients with independent, verified nurses, caregivers/helpers, and doctors for home-based care and online medical consultations.

The platform will support:

- Customer accounts that can manage one or more patient profiles.
- Independent professional accounts for nurses, helpers/caregivers, and doctors.
- Hourly, shift-based, and monthly care bookings.
- Doctor home visits and online consultations.
- Four-stage customer identity verification as a product requirement.
- Professional identity, qualification, registration, background and bank-account checks.
- Search and matching by service, city, service zone, availability, qualifications, price and distance.
- Transparent travel pricing: first 5 km free, then ₹20 for each additional kilometre or part thereof, based on the agreed one-way road distance.
- Marketplace payments, commission calculation, refunds, provider settlements and separate CareVia subscription revenue.
- Booking-linked location, arrival, check-in/check-out and service completion.
- Admin and operations tools for verification, disputes, support, financial reconciliation and city activation.

### 1.1 Earlier draft decisions (not the current build)

| Area | Decision |
|---|---|
| Initial geography | Multiple Indian cities from day one |
| Marketplace model | Pure marketplace; professionals work independently |
| Provider payment | Split settlement after each completed booking |
| Booking types | Hourly, shifts and monthly care packages |
| Customer verification | All four proposed verification stages required |
| Doctor services | Home visits and online consultations |
| Mobile strategy | Customer and professional apps together |
| Development capacity | Founder developing independently |
| Existing design | Partial demo UI already exists |
| Product name | CareVia |

### 1.2 Strategic recommendation

Make the software multi-city capable from the first release, but activate cities and service categories only when CareVia has sufficient verified supply, local operating support, customer support, emergency escalation and legal/operational readiness.

A database capable of supporting multiple cities is not the same as an operationally ready multi-city healthcare service.

Use a **modular monolith** initially. Avoid microservices and Kubernetes until measured scale or team structure justifies them.

## 2. Product vision, mission and positioning

### 2.1 Vision

Make reliable home healthcare and caregiving easier to discover, book, coordinate and monitor.

### 2.2 Mission

Connect families with appropriately qualified and verified independent care professionals through a transparent, safe and convenient digital marketplace.

### 2.3 Positioning

**CareVia — Trusted Care, Right Where You Need It.**

CareVia should compete on trust, transparent pricing, verified supply, family coordination, dependable bookings and clear accountability—not solely on low prices.

### 2.4 Core value propositions

**For customers and families**
- Discover suitable professionals.
- Compare service details, availability and transparent prices.
- Book care for themselves or another patient.
- Receive arrival and visit updates.
- Manage recurring care and payment history.
- Contact support and report safety concerns.

**For professionals**
- Create a verified professional profile.
- Define services, service areas, pricing and availability.
- Receive booking requests.
- Manage schedules and visits.
- Track earnings, deductions and settlements.
- Build reputation through completed bookings and reviews.

**For CareVia**
- Earn a transparent marketplace commission.
- Offer optional customer or professional subscriptions later.
- Develop hospital, employer and institutional partnerships.
- Build operational insight into service demand, quality and supply.

## 3. Market and competitor research workstream

The Indian home healthcare market contains managed-service providers, hospital-affiliated providers and marketplace-like service models. Examples to benchmark include:

- Portea Medical — https://www.portea.com/
- HCAH — https://www.hcah.in/
- Care24 — https://care24.co.in/
- Apollo HomeCare — https://www.apollohomecare.com/
- Max Healthcare / MAX@Home — https://www.maxhealthcare.in/

These companies are not necessarily direct equivalents to CareVia. Their service mix, staffing model, geography, pricing, quality controls and booking processes differ. Their current offerings and prices must be rechecked before using them in investor material.

### 3.1 Competitor research template

For each competitor, record:

1. Cities served.
2. Services offered.
3. Nurse/helper/doctor categories.
4. Hourly, shift, daily and monthly pricing.
5. Booking journey.
6. Whether customers can choose a specific professional.
7. Whether the provider is employed, contracted or independently listed.
8. Commission, margin or subscription model, if publicly disclosed.
9. Professional onboarding and verification.
10. Cancellation and replacement policy.
11. Payment methods and refund handling.
12. App ratings and recurring customer complaints.
13. Strengths, weaknesses and CareVia differentiation.

Do not infer undisclosed commission rates from public booking prices.

### 3.2 Research questions

- Which services have the strongest demand in each target city?
- What is the local hourly and shift-based price range?
- What do customers value most: price, trust, availability, continuity or clinical capability?
- What professional supply exists in each city?
- What is the customer acquisition cost by channel?
- How frequently do customers need repeat visits?
- What are the reasons for cancellation and provider churn?
- Which local hospitals, clinics, nursing colleges and elder-care organisations could be partners?

### 3.3 Bottom-up market sizing

Build a city-level estimate rather than relying only on broad industry reports.

For each city:

`Serviceable customers × average monthly bookings per customer × average booking value × 12`

Then estimate CareVia revenue:

`Completed service GMV × effective take rate + subscription revenue + partnership revenue`

Separate:
- TAM: broad addressable market.
- SAM: cities, services and customer groups CareVia can serve.
- SOM: realistic share obtainable within a defined period.

Label assumptions clearly and validate them through customer and provider interviews.

## 4. Business model and monetisation

### 4.1 Primary model: independent-professional marketplace

CareVia facilitates discovery, verification workflows, booking, payment, coordination, support and reviews. Professionals operate independently, subject to contractual terms and applicable law.

The platform must not imply that a professional is employed by CareVia if that is not the actual legal relationship. Contract wording must match real operational practices.

### 4.2 Revenue streams

**A. Booking commission**
- Proposed initial planning assumption: 10–15%.
- Suggested modelling baseline: 15%.
- Must be configurable by service category, city, professional plan and effective date.
- Do not hardcode rates in application code.

**B. Customer subscription**
- Optional membership with benefits such as family coordination, recurring booking tools or priority support.
- Proposed exploration range: ₹199–₹499/month.
- Do not make subscription mandatory for basic access until willingness to pay is proven.

**C. Professional subscription**
- Optional premium profile, analytics or business tools.
- Proposed exploration range: ₹299–₹599/month.
- Do not charge professionals simply to receive basic access to work during initial supply acquisition.

**D. Partnerships**
- Hospitals, discharge coordinators, employers, senior-living communities, insurers and care organisations.
- Commercial terms should be negotiated separately.

### 4.3 Marketplace pricing principles

- Show service fee, travel fee, discounts and applicable taxes separately.
- Show CareVia/platform fees if charged to customers.
- Show provider earnings and deductions in the professional app.
- Generate a server-side quote and preserve a price snapshot.
- Store the pricing-rule version used for every booking.
- Never silently change a confirmed quote.
- Clearly disclose cancellation, no-show, refund and replacement rules.

### 4.4 Unit economics

Track per booking:

- Gross booking value (GBV/GMV).
- Customer payment collected.
- Provider gross payable.
- CareVia commission.
- Gateway fee.
- Refunds and chargebacks.
- Applicable taxes and statutory deductions.
- Support and verification variable costs.
- Contribution margin.

A ₹1,000 service with a 15% commission gives ₹150 gross platform commission before payment costs, taxes, refunds, support, promotions and other costs. It is not ₹150 net profit.

## 5. User roles, accounts and permissions

### 5.1 Roles

1. Customer / booking organiser.
2. Patient / care recipient.
3. Nurse.
4. Helper / caregiver.
5. Doctor.
6. Operations agent.
7. KYC reviewer.
8. Finance operator.
9. Support agent.
10. City manager.
11. Super administrator.

Customer and patient must be separate concepts. The person booking and paying may not be the person receiving care.

A single login may have more than one role, but role activation and permissions must be explicitly approved.

### 5.2 Account and profile model

- `User`: authentication identity and common contact details.
- `UserRole`: one or more assigned roles.
- `CustomerProfile`: booking organiser information.
- `PatientProfile`: person receiving care.
- `ProfessionalProfile`: common provider profile.
- `NurseProfile`, `CaregiverProfile`, `DoctorProfile`: category-specific attributes.
- `ProfessionalCredential`: qualification, registration and validity.
- `Address`: saved service and contact addresses.
- `ConsentRecord`: consent purpose, text/version, timestamp and withdrawal.
- `EmergencyContact`: authorised emergency contact.

### 5.3 Permission principles

- Deny access by default.
- Enforce role and object-level permissions on the backend.
- Do not rely on hiding frontend buttons.
- A professional may only access assigned bookings and necessary patient information.
- A patient record must only be accessed by authorised users for an approved purpose.
- Finance operators should not need unrestricted medical-record access.
- KYC reviewers should access only the documents and metadata required for review.
- Log sensitive record access and privileged changes.

## 6. Customer and patient requirements

### 6.1 Customer onboarding

- Mobile OTP and/or email verification.
- Terms and privacy notice acceptance.
- Customer profile.
- Four-stage verification workflow.
- Saved addresses.
- Emergency contact.
- Account recovery and secure session management.

### 6.2 Patient profiles

One customer may create multiple patient profiles.

Fields, subject to necessity and consent:
- Name.
- Date of birth or age.
- Relevant demographic details.
- Medical conditions.
- Allergies.
- Current medications.
- Mobility and assistance needs.
- Previous surgeries where relevant.
- Care instructions.
- Emergency contact.
- Relevant medical documents.
- Consent/representative authority.

Do not collect medical information merely because a field is available. Define why each field is needed, who can see it, how long it is retained and how it can be corrected or deleted.

### 6.3 Family and representative access

Support:
- Parent/guardian or authorised representative.
- Booking for another person.
- Patient consent where the patient can provide it.
- Representative authority where the patient cannot independently consent.
- Revocation of access.
- Audit history of who accessed or changed patient information.

Do not assume that a person who pays for a booking automatically has unrestricted access to all patient health information.

## 7. Professional onboarding and requirements

### 7.1 Common professional onboarding

- Mobile/email verification.
- Identity verification.
- Address and service area.
- Profile photograph.
- Experience and skills.
- Service categories.
- Availability.
- Pricing.
- Bank account verification.
- Background screening as appropriate.
- Agreement to marketplace terms and code of conduct.
- Admin approval.

### 7.2 Nurse-specific checks

- Nursing qualification.
- Institution and completion details.
- Applicable state nursing council registration.
- Registration validity and verification.
- Work experience.
- Permitted services and competency evidence.
- Reference checks where appropriate.

### 7.3 Helper/caregiver-specific checks

- Identity and address.
- Background verification.
- Experience.
- Training and skill assessment.
- Permitted non-clinical services.
- Language and communication.
- References where appropriate.

Helpers must not be presented as qualified nurses or permitted to perform clinical procedures outside their training and legal scope.

### 7.4 Doctor-specific checks

- Medical qualification.
- Registration with the relevant medical council/NMC register.
- Registration validity.
- Specialisation and experience.
- Home-visit and teleconsultation availability.
- Professional insurance/indemnity where appropriate.
- Applicable telemedicine requirements.

### 7.5 Professional status lifecycle

`REGISTERED → DOCUMENTS_PENDING → AUTOMATED_CHECKS → MANUAL_REVIEW → APPROVED → ACTIVE`

Other states:
- Rejected.
- More information required.
- Suspended.
- Expired credentials.
- Under investigation.
- Deactivated.

Expired or suspended credentials must prevent the relevant professional from accepting affected bookings.

## 8. Customer four-stage verification

Founder requirement: all four stages are mandatory for every customer before the first paid booking.

### Stage 1 — Location verification

- Request location permission with clear explanation.
- Capture device coordinates only with permission.
- Allow manual address entry and map pin adjustment.
- Geocode and validate the service address.
- Confirm address through an appropriate OTP or verification step.
- Distinguish saved address from current device location.
- Do not make GPS permission a blanket requirement for account creation if manual address verification can serve the purpose.

### Stage 2 — Identity document

- Offer legally appropriate accepted identity documents.
- Do not make Aadhaar the only accepted document without a legal basis.
- Use a verification provider for document capture/OCR/authenticity checks where available.
- Compare relevant identity attributes.
- Mask sensitive identifiers.
- Avoid storing full Aadhaar numbers or copies unless specifically lawful and necessary.
- Store provider reference, result, document type, timestamps and review metadata.

### Stage 3 — Live face/liveness

- Capture live selfie or video through a suitable provider SDK.
- Perform liveness/anti-spoof checks.
- Compare against the document photograph where legally permitted and supported.
- Provide accessible alternative/manual review for users unable to perform gestures.
- Obtain explicit consent and explain processing.

Blinking alone is not robust proof of liveness. Do not represent this process as RBI V-CIP unless CareVia is eligible and the complete regulated process is implemented under the applicable rules.

### Stage 4 — Simultaneous face and ID capture

- Capture face and identity document in one live session.
- Check image quality and document visibility.
- Compare identity data with earlier stages.
- Detect mismatches and route to manual review.
- Store only the minimum evidence necessary under a documented retention policy.

### Verification states

`NOT_STARTED → IN_PROGRESS → SUBMITTED → AUTOMATED_REVIEW → MANUAL_REVIEW (if needed) → VERIFIED / REJECTED / RESUBMISSION_REQUIRED`

### Provider integration strategy

Evaluate providers such as HyperVerge, IDfy and Signzy. Confirm:
- Supported document types.
- Liveness capabilities.
- Face matching.
- Video and simultaneous ID capture support.
- India data handling and subprocessors.
- Retention/deletion controls.
- API/SDK support for React Native.
- Pricing per check.
- Manual review console.
- SLA and support.
- Contractual responsibilities and legal fit.

Build a provider adapter so the platform is not tightly coupled to one vendor.

## 9. Healthcare, safety and clinical boundaries

CareVia is a healthcare-adjacent marketplace and must define clear service boundaries.

| Service | Suitable provider |
|---|---|
| Companionship | Trained caregiver |
| Daily living assistance | Trained caregiver/helper |
| Mobility assistance | Appropriately trained caregiver |
| Nursing procedures | Qualified nurse within scope |
| Clinical assessment | Qualified healthcare professional |
| Diagnosis/prescription | Registered medical practitioner |
| Online consultation | Eligible registered medical practitioner under applicable rules |

### 9.1 Patient safety controls

- Professional credential verification.
- Booking-specific patient-care instructions.
- Emergency contact information.
- Arrival/check-in verification.
- Incident reporting.
- Customer complaints and escalation.
- Professional suspension workflow.
- Documented replacement process.
- Insurance and liability review.
- No unsupported diagnosis or automated clinical decision-making.

### 9.2 Emergency handling

CareVia is not an emergency response service unless it has specifically built and legally/operationally established one.

- Display local emergency guidance.
- Provide an SOS/contact support workflow.
- Escalate serious incidents to appropriate emergency services and authorised contacts.
- Do not promise that a CareVia support agent or professional will always be able to respond immediately.
- Record incident facts, actions and timestamps.
- Restrict incident records to authorised personnel.

### 9.3 Doctor teleconsultation

Use a managed video provider initially. Requirements:
- Appointment booking.
- Doctor availability.
- Secure meeting token.
- Consent.
- Waiting room.
- Consultation status.
- Appropriate medical documentation.
- Prescription workflow where permitted.
- Follow-up booking.
- Audit and retention policy.

Do not build custom video infrastructure for the MVP.

## 10. Service catalogue and booking engine

### 10.1 Service categories

Initial catalogue:
- Home nursing.
- Elderly care.
- General caregiving.
- Doctor home visits.
- Doctor online consultations.

Each service should define:
- Category and subcategory.
- Description.
- Required professional type.
- Required qualification/competency.
- Permitted service area.
- Minimum duration.
- Booking model.
- Price unit.
- Cancellation policy.
- Safety notes.
- Whether patient assessment is required before booking.

### 10.2 Hourly booking

Flow:
1. Select patient.
2. Select service.
3. Enter address.
4. Select date and time.
5. Choose duration.
6. Search eligible professionals.
7. Review profiles and availability.
8. Generate price quote.
9. Pay.
10. Professional accepts/assignment is confirmed.
11. Visit occurs.
12. Completion is verified.
13. Settlement is processed.

### 10.3 Shift booking

Support configurable shifts, such as:
- 8 hours.
- 12 hours.
- 24 hours, only where operationally and legally appropriate.

Do not assume a single professional can safely or legally provide continuous 24-hour work. Define rest, handover, staffing and shift limits with qualified operational/legal input.

### 10.4 Monthly care package

Use:
- Parent `CarePackage`/`BookingContract`.
- Individual `ScheduledVisit` records.
- Attendance per visit.
- Missed/cancelled visit reason.
- Replacement professional.
- Per-visit payable calculation.
- Monthly statement.
- Refund/credit handling.
- Renewal and cancellation rules.

Avoid paying the entire monthly amount to a professional before services are delivered unless the approved commercial and payment structure explicitly supports it.

### 10.5 Booking state machine

Primary states:
- DRAFT.
- QUOTED.
- PAYMENT_PENDING.
- PAID.
- ASSIGNMENT_PENDING.
- ACCEPTED.
- SCHEDULED.
- ARRIVED.
- IN_PROGRESS.
- COMPLETION_PENDING.
- COMPLETED.
- SETTLEMENT_PENDING.
- SETTLED.

Exception states:
- PAYMENT_FAILED.
- EXPIRED.
- REJECTED.
- CANCELLED_BY_CUSTOMER.
- CANCELLED_BY_PROVIDER.
- NO_SHOW.
- DISPUTED.
- REFUND_PENDING.
- PARTIALLY_REFUNDED.
- REFUNDED.

Transitions must be validated on the server. Do not allow arbitrary status updates.

### 10.6 Matching and assignment

Initial deterministic matching:
1. Professional is active and approved.
2. Professional has the required service and qualifications.
3. Professional covers the service zone.
4. Professional is available for the requested interval.
5. Professional has no conflicting booking.
6. Professional is within permitted service radius.
7. Professional meets any customer-selected filters.
8. Rank by suitable factors such as availability, distance, experience and rating.

Do not use ratings alone to rank professionals. Avoid discriminatory or clinically unsafe matching criteria.

For the POC, start with customer selection from eligible professionals and admin-assisted fallback. Add automated dispatch later.

## 11. Travel fee and location engine

### 11.1 Confirmed pricing rule

- First 5 km: free.
- Beyond 5 km: ₹20 per additional kilometre or part thereof.
- Distance basis: one-way road distance.
- Suggested rounding: round chargeable distance up to the next whole kilometre.

Formula:

`Travel fee = CEILING(MAX(0, road_distance_km - 5)) × ₹20`

Examples:

| Road distance | Chargeable distance | Fee |
|---:|---:|---:|
| 3.0 km | 0 km | ₹0 |
| 5.0 km | 0 km | ₹0 |
| 5.2 km | 1 km | ₹20 |
| 6.0 km | 1 km | ₹20 |
| 8.4 km | 4 km | ₹80 |
| 10.0 km | 5 km | ₹100 |
| 15.0 km | 10 km | ₹200 |

### 11.2 Origin point — open business decision

The product must decide whether the professional's origin is:
- Registered service address.
- Declared starting location at booking acceptance.
- Current GPS location at a defined point in time.

Recommended initial approach: use a professional-declared service/start location, validated through an appropriate location check. Do not expose a professional's private home address to customers.

The origin and route must be frozen in the quote so the price cannot silently change.

### 11.3 Maps technology

Evaluate Google Maps Routes API and alternatives. Use:
- Geocoding/address validation.
- Route distance.
- Map display.
- Navigation handoff.
- Geospatial queries using PostGIS.

The backend must calculate and store the distance and fee. Never trust a distance or price supplied by the mobile client.

### 11.4 Visit location and attendance

- Location tracking only for an active booking and with appropriate notice/consent.
- Check-in near the agreed service address.
- Booking-specific OTP or customer confirmation.
- GPS accuracy and spoofing checks proportionate to risk.
- Check-out and duration.
- Exception workflow for poor GPS or indoor locations.
- Do not continuously track professionals outside active work.

## 12. Payment, commission and settlement architecture

### 12.1 Provider shortlist

Evaluate:
- Razorpay Route — https://razorpay.com/route/
- Cashfree Easy Split — https://www.cashfree.com/easy-split/

These are candidates, not confirmed approvals. Obtain written confirmation that the exact marketplace, healthcare categories, independent provider model, split settlement, settlement timing, refunds, disputes and onboarding flow are supported.

### 12.2 Two different payment flows

**A. Service booking**
- Customer pays for a specific booking.
- Payment is confirmed by a signed gateway webhook.
- Booking is fulfilled.
- Provider payable and CareVia commission are calculated from a frozen financial snapshot.
- Settlement instruction is issued through the approved marketplace product after completion and applicable checks.

**B. CareVia subscription**
- Customer or professional pays for a CareVia subscription.
- Subscription revenue is recorded separately.
- It is not included in a professional's service payout.

### 12.3 Settlement timing

Founder preference: direct split settlement after each completed booking.

Implementation must still respect:
- Provider gateway onboarding.
- Settlement eligibility.
- Dispute/refund window.
- Gateway settlement schedule.
- Bank holidays and provider rules.
- Tax and statutory deductions.
- Risk review and chargeback handling.

Do not promise instantaneous bank credit unless the gateway contract and product actually guarantee it.

### 12.4 Financial records

Maintain separate records for:
- Payment intent/order.
- Payment transaction.
- Gateway fees.
- Booking financial snapshot.
- Provider payable.
- Platform commission.
- Payout/transfer.
- Refund.
- Chargeback/dispute.
- Subscription invoice/payment.
- Tax and statutory deduction.
- Reconciliation entry.

Use an auditable double-entry-style ledger or an equivalent immutable transaction journal. Financial records should be append-only; corrections should be represented by reversals/adjustments rather than destructive edits.

### 12.5 Payment security

- Verify webhook signatures.
- Use idempotency keys.
- Never trust frontend payment success.
- Prevent duplicate settlement.
- Store gateway references, not card data.
- Use hosted/tokenised gateway checkout.
- Reconcile gateway reports with internal records.
- Restrict refund and payout permissions.
- Audit all finance operations.

### 12.6 Monthly package settlement

Recommended:
1. Customer buys a defined package under disclosed terms.
2. Individual visits are generated.
3. Attendance is verified for each visit.
4. Provider earnings accrue per completed visit.
5. Payout is initiated per visit or on an agreed batch schedule supported by the gateway.
6. Refunds/credits are calculated against unfulfilled visits according to contract and law.

## 13. Subscriptions

Subscriptions are not required to validate the initial marketplace. Build the data model so they can be introduced later.

Potential plans:
- Customer Family plan.
- Professional Plus plan.
- Institutional/Corporate plan.

Each subscription needs:
- Plan.
- Billing period.
- Price.
- Entitlements.
- Start/end date.
- Renewal status.
- Cancellation.
- Failed payment handling.
- Invoice/receipt.
- Refund policy.

Do not make a subscription a prerequisite for essential safety, access to a patient's information, or basic ability to find care unless there is a defensible and clearly disclosed product reason.

## 14. Final recommended technology stack

### 14.1 Frontend

**Customer web and admin**
- Next.js.
- React.
- TypeScript.
- Tailwind CSS.
- Accessible component system.
- React Query/TanStack Query or equivalent server-state library.
- Form validation with a shared schema approach.

**Mobile**
- React Native with Expo, subject to validating required native SDK support.
- TypeScript.
- Separate Customer and Professional apps.
- Shared packages for API client, UI primitives, validation, auth and notifications.
- Native modules/configuration where background location, camera, liveness SDK or push requirements demand them.

Do not assume every identity-verification SDK works in Expo managed mode. Test the selected provider SDK in a small technical spike before committing to the mobile architecture.

### 14.2 Backend

- Python 3.12+ (select a supported version at implementation time).
- Django.
- Django REST Framework.
- OpenAPI/Swagger documentation.
- Celery for asynchronous tasks.
- Redis for cache and broker where appropriate.
- Django Admin for internal operational tooling initially.

### 14.3 Data and storage

- PostgreSQL.
- PostGIS.
- Redis.
- S3-compatible object storage.
- Encryption and signed URLs for private documents.
- Managed database backups and point-in-time recovery where available.

### 14.4 Infrastructure

Start with:
- Docker.
- AWS ECS/Fargate or a similarly managed container platform.
- Managed PostgreSQL (RDS).
- Redis managed service.
- S3.
- CloudFront where appropriate.
- Secrets Manager.
- CloudWatch.
- GitHub Actions.
- Sentry or equivalent error monitoring.

Do not begin with Kubernetes, service mesh or multi-region infrastructure.

### 14.5 Integrations

- Payment: Razorpay Route / Cashfree Easy Split evaluation.
- KYC: HyperVerge / IDfy / Signzy evaluation.
- Maps: Google Maps Platform or suitable alternative.
- SMS/OTP: approved Indian provider.
- Email: transactional email service.
- Push: FCM and APNs.
- Video consultation: managed video SDK.
- Analytics: privacy-conscious product analytics.

## 15. High-level system architecture

```text
CUSTOMER WEB        CUSTOMER APP       PROFESSIONAL APP       ADMIN WEB
     |                   |                    |                   |
     +-------------------+--------------------+-------------------+
                                 |
                           HTTPS / REST
                                 |
                     API / Authentication Layer
                                 |
                       DJANGO MODULAR MONOLITH
                                 |
  +------------------------------+--------------------------------+
  | Identity & Access            | Customer & Patient              |
  | Professional Profiles        | KYC & Verification               |
  | Service Catalogue            | Cities & Service Zones           |
  | Availability                 | Search & Matching                |
  | Booking Engine               | Pricing Engine                   |
  | Payments & Ledger            | Settlements                      |
  | Location & Attendance        | Medical Records                  |
  | Consultations                | Notifications                    |
  | Reviews & Support            | Disputes & Audit                 |
  +------------------------------+--------------------------------+
                                 |
       +-------------------------+--------------------------+
       |                         |                          |
  PostgreSQL/PostGIS           Redis                    S3 Storage
       |                         |                          |
  Core records              Cache/queues             Private documents
                                 |
                           Celery Workers
                                 |
     +---------------------------+-----------------------------+
     |                           |                             |
 Payment Gateway             KYC Provider                  Maps API
     |                           |                             |
 SMS / Email / Push         Video SDK                    Geocoding/Routes
```

### 15.1 Architectural principles

- Modular monolith, domain-oriented modules.
- Clear separation of business logic and HTTP controllers.
- Provider adapters for external integrations.
- Database transactions for critical booking/financial operations.
- Asynchronous work for non-blocking notifications and checks.
- Idempotent webhook and payout handlers.
- Explicit state machines.
- Audit logs for sensitive actions.
- Versioned APIs.
- Backward-compatible schema changes.
- Observability from the first environment.

## 16. Backend repository structure

```text
carevia/
├── backend/
│   ├── config/
│   │   ├── settings/
│   │   ├── urls.py
│   │   ├── celery.py
│   │   └── logging.py
│   ├── apps/
│   │   ├── identity/
│   │   ├── access_control/
│   │   ├── customers/
│   │   ├── patients/
│   │   ├── professionals/
│   │   ├── credentials/
│   │   ├── verification/
│   │   ├── consent/
│   │   ├── medical_records/
│   │   ├── service_catalog/
│   │   ├── geography/
│   │   ├── availability/
│   │   ├── marketplace/
│   │   ├── matching/
│   │   ├── bookings/
│   │   ├── pricing/
│   │   ├── payments/
│   │   ├── ledger/
│   │   ├── settlements/
│   │   ├── subscriptions/
│   │   ├── attendance/
│   │   ├── consultations/
│   │   ├── notifications/
│   │   ├── reviews/
│   │   ├── support/
│   │   ├── disputes/
│   │   └── audit/
│   ├── integrations/
│   │   ├── payments/
│   │   ├── identity_verification/
│   │   ├── maps/
│   │   ├── messaging/
│   │   └── video/
│   ├── tests/
│   ├── Dockerfile
│   └── pyproject.toml
├── customer-web/
├── admin-web/
├── mobile/
│   ├── apps/
│   │   ├── customer/
│   │   └── professional/
│   └── packages/
│       ├── api-client/
│       ├── auth/
│       ├── shared-ui/
│       ├── validation/
│       ├── notifications/
│       └── shared-types/
├── infrastructure/
├── docs/
│   ├── product/
│   ├── architecture/
│   ├── api/
│   ├── security/
│   ├── operations/
│   └── decisions/
└── README.md
```

## 17. Initial database design

This is a domain-level entity inventory, not yet the final ERD. Exact columns, constraints and indexes should be designed in the database-design phase.

### 17.1 Identity and access

- `users`
- `user_roles`
- `sessions` or token/session records as required
- `customer_profiles`
- `professional_profiles`
- `professional_category_profiles`
- `addresses`
- `emergency_contacts`
- `consent_records`
- `terms_acceptances`

### 17.2 Patient and medical data

- `patient_profiles`
- `patient_representatives`
- `patient_conditions`
- `patient_allergies`
- `patient_medications`
- `patient_care_requirements`
- `medical_documents`
- `medical_record_access_logs`

### 17.3 Verification and credentials

- `verification_cases`
- `verification_steps`
- `verification_provider_events`
- `verification_documents`
- `professional_credentials`
- `professional_registrations`
- `background_checks`
- `bank_account_verifications`
- `admin_reviews`

Keep highly sensitive document data outside ordinary profile tables and restrict access.

### 17.4 Geography and catalogue

- `countries`
- `states`
- `cities`
- `service_zones`
- `service_categories`
- `services`
- `city_service_availability`
- `professional_service_areas`
- `city_pricing_rules`
- `commission_rules`

### 17.5 Availability and booking

- `professional_availability`
- `availability_exceptions`
- `service_quotes`
- `bookings`
- `booking_assignments`
- `booking_events`
- `care_packages`
- `scheduled_visits`
- `cancellations`
- `replacement_requests`
- `attendance_records`
- `location_events`

Use database constraints and transaction-safe availability checks to prevent double booking.

### 17.6 Financial domain

- `payment_orders`
- `payment_transactions`
- `payment_webhook_events`
- `booking_financial_snapshots`
- `ledger_accounts`
- `ledger_entries`
- `commission_records`
- `provider_payables`
- `settlement_transfers`
- `refunds`
- `chargebacks`
- `gateway_fees`
- `tax_records`
- `subscription_plans`
- `subscriptions`
- `subscription_invoices`

Use integer minor currency units (paise) or a robust decimal strategy. Never use binary floating point for money.

### 17.7 Communication and quality

- `notifications`
- `notification_preferences`
- `conversations`
- `messages`
- `reviews`
- `support_tickets`
- `incidents`
- `disputes`
- `audit_logs`

### 17.8 Important database rules

- Use UUIDs or another non-sequential public identifier strategy.
- Use foreign keys and database constraints.
- Add indexes for common search and booking queries.
- Use PostGIS geography for location queries.
- Store timestamps in UTC and render in the relevant local timezone.
- Store currency and pricing-rule version with financial snapshots.
- Preserve financial audit history.
- Define retention and deletion rules for sensitive data.
- Consider row-level controls or carefully enforced service-layer access for sensitive records.
- Never expose internal sequential database IDs as security controls.

## 18. API specification plan

Use versioned REST APIs under `/api/v1/`. Publish OpenAPI documentation.

### 18.1 Authentication

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/otp/request`
- `POST /api/v1/auth/otp/verify`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/token/refresh`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`

### 18.2 Customer and patient

- `GET /api/v1/customers/me`
- `PATCH /api/v1/customers/me`
- `POST /api/v1/patients`
- `GET /api/v1/patients`
- `GET /api/v1/patients/{patient_id}`
- `PATCH /api/v1/patients/{patient_id}`
- `POST /api/v1/patients/{patient_id}/medical-information`
- `POST /api/v1/patients/{patient_id}/representatives`

### 18.3 KYC

- `POST /api/v1/verification/customer/start`
- `POST /api/v1/verification/customer/location`
- `POST /api/v1/verification/customer/document`
- `POST /api/v1/verification/customer/liveness`
- `POST /api/v1/verification/customer/face-id`
- `GET /api/v1/verification/customer/status`
- `POST /api/v1/verification/professional/start`
- `POST /api/v1/verification/professional/credentials`
- `GET /api/v1/verification/professional/status`

Use short-lived upload URLs or provider SDK sessions. Avoid sending large identity videos through ordinary application API servers unless required by the vendor architecture.

### 18.4 Professionals

- `POST /api/v1/professionals/register`
- `GET /api/v1/professionals/me`
- `PATCH /api/v1/professionals/me`
- `POST /api/v1/professionals/credentials`
- `POST /api/v1/professionals/services`
- `PUT /api/v1/professionals/service-areas`
- `GET /api/v1/professionals/earnings`
- `GET /api/v1/professionals/settlements`

### 18.5 Marketplace and discovery

- `GET /api/v1/services`
- `GET /api/v1/cities`
- `GET /api/v1/service-zones`
- `GET /api/v1/professionals/search`
- `GET /api/v1/professionals/{professional_id}`
- `GET /api/v1/professionals/{professional_id}/availability`

### 18.6 Booking and pricing

- `POST /api/v1/quotes`
- `GET /api/v1/quotes/{quote_id}`
- `POST /api/v1/bookings`
- `GET /api/v1/bookings`
- `GET /api/v1/bookings/{booking_id}`
- `POST /api/v1/bookings/{booking_id}/accept`
- `POST /api/v1/bookings/{booking_id}/reject`
- `POST /api/v1/bookings/{booking_id}/cancel`
- `POST /api/v1/bookings/{booking_id}/check-in`
- `POST /api/v1/bookings/{booking_id}/check-out`
- `POST /api/v1/bookings/{booking_id}/complete`
- `POST /api/v1/bookings/{booking_id}/dispute`

### 18.7 Payments and subscriptions

- `POST /api/v1/payments/orders`
- `GET /api/v1/payments/{payment_id}`
- `POST /api/v1/webhooks/payments/{provider}`
- `GET /api/v1/transactions`
- `GET /api/v1/settlements`
- `GET /api/v1/subscription-plans`
- `POST /api/v1/subscriptions`
- `POST /api/v1/subscriptions/{subscription_id}/cancel`

Webhook endpoints must validate signatures and be idempotent. Do not expose an endpoint that lets a client directly mark a payment or settlement successful.

### 18.8 Admin

- `GET /api/v1/admin/verifications`
- `POST /api/v1/admin/verifications/{id}/approve`
- `POST /api/v1/admin/verifications/{id}/reject`
- `GET /api/v1/admin/bookings`
- `GET /api/v1/admin/transactions`
- `GET /api/v1/admin/disputes`
- `POST /api/v1/admin/professionals/{id}/suspend`
- `POST /api/v1/admin/cities`
- `POST /api/v1/admin/service-zones`

Admin APIs require stronger permissions, audit trails and potentially step-up authentication.

## 19. Web and mobile application structure

### 19.1 Customer web

- Public landing page.
- Service catalogue.
- City/service availability.
- Registration and login.
- KYC.
- Patient and family profiles.
- Professional search.
- Professional details.
- Booking and checkout.
- Booking tracking.
- Care package management.
- Booking history.
- Payments and invoices.
- Support and account settings.

### 19.2 Customer mobile app

- Onboarding.
- Login.
- KYC.
- Home/search.
- Patient profiles.
- Professional discovery.
- Booking.
- Checkout.
- Booking status.
- Visit tracking.
- Notifications.
- Family care updates.
- History and support.

### 19.3 Professional mobile app

- Professional onboarding.
- Credential upload.
- Verification status.
- Profile and service configuration.
- Availability calendar.
- Booking requests.
- Booking details.
- Navigation.
- Check-in/check-out.
- Visit notes within permitted scope.
- Earnings.
- Settlements.
- Reviews.
- Support.

### 19.4 Admin web

- Dashboard.
- Verification queue.
- Professional directory.
- Customer/patient support tools with restricted access.
- Booking operations.
- City/service configuration.
- Financial reconciliation.
- Disputes and incidents.
- Reports.
- Role and permission management.
- Audit logs.

### 19.5 Design system

Before integrating screens:
- Inventory existing screens.
- Identify design tokens.
- Standardise spacing, typography, colours and components.
- Define responsive breakpoints.
- Define empty, loading, error and offline states.
- Define accessibility standards.
- Ensure customer and professional app branding is consistent.
- Avoid building separate one-off components for every screen.

## 20. Security, privacy and compliance workstream

This section is a release blocker, not a later enhancement.

### 20.1 Privacy and data protection

Obtain Indian legal advice on the Digital Personal Data Protection Act, 2023, DPDP Rules, 2025 and their commencement/transition provisions.

Design for:
- Clear purpose-specific notices.
- Valid consent where required.
- Consent withdrawal.
- Data minimisation.
- Data accuracy and correction.
- Access and grievance workflows.
- Retention and deletion schedules.
- Processor/vendor contracts.
- Security safeguards.
- Breach response.
- Children's data requirements if minors can be patients.
- Representative/guardian workflows.

Health information and identity documents deserve heightened protection even where a particular law does not label them as a separate special category.

### 20.2 Healthcare regulations

Get advice on:
- Applicable state Clinical Establishments Act and rules.
- Professional registration and scope-of-practice requirements.
- Telemedicine Practice Guidelines.
- Consumer Protection and e-commerce obligations.
- Medical records and retention expectations.
- Advertising and medical claims.
- Professional indemnity and public liability insurance.
- Incident handling and duty-of-care arrangements.

### 20.3 Payments and tax

Obtain advice on:
- Payment aggregator marketplace terms.
- Whether the proposed fund flow is permitted.
- GST treatment of each service and platform fee.
- TDS or other statutory deductions, if applicable.
- Invoicing responsibility.
- Refunds and chargebacks.
- Professional tax/commercial obligations where applicable.
- Contractual treatment of independent professionals.

### 20.4 Security baseline

- TLS everywhere.
- Encryption at rest.
- Managed secrets.
- Least-privilege IAM.
- Strong admin authentication.
- Short-lived signed document URLs.
- Secure refresh-token rotation.
- Rate limiting.
- Input validation.
- Dependency and container scanning.
- Audit logs.
- Backups and restore tests.
- Vulnerability management.
- Incident response runbook.
- Penetration test before launch.

## 21. Notifications and communication

Events to support:
- OTP.
- KYC started/completed/rejected.
- Professional approved.
- Booking request.
- Booking accepted/rejected.
- Payment confirmed/failed.
- Upcoming visit reminder.
- Professional en route/arrived.
- Check-in/check-out.
- Visit completed.
- Refund/settlement update.
- Subscription renewal/failure.
- Support ticket update.
- Incident escalation.

Channels:
- Push notifications.
- SMS for critical events/OTP.
- Email for receipts and formal communication.
- In-app notification centre.

WhatsApp may be evaluated later, subject to opt-in and provider/business messaging rules.

Do not include unnecessary medical details in push or SMS content.

## 22. Admin and operating procedures

A marketplace needs people and processes, not only APIs.

### 22.1 Daily operations

- Review new professional applications.
- Resolve KYC exceptions.
- Monitor unassigned bookings.
- Handle provider cancellations.
- Support customers.
- Escalate safety incidents.
- Review payment failures.
- Reconcile settlements.
- Monitor city/category supply.
- Review complaints and suspicious activity.

### 22.2 Professional replacement

If a professional cancels:
1. Notify customer.
2. Search eligible replacements.
3. Offer replacement options.
4. Confirm any price difference before acceptance.
5. Process refund/credit if no replacement is accepted.
6. Record cancellation reason and provider reliability metric.

### 22.3 Dispute handling

Define:
- Complaint categories.
- Evidence required.
- Response windows.
- Refund authority.
- Escalation levels.
- Medical incident escalation.
- Appeal process.
- Audit trail.

Do not let a basic customer-support agent independently adjudicate complex clinical incidents.

## 23. Analytics and KPIs

### Marketplace metrics
- Registered customers.
- KYC completion rate.
- Verified professionals by city/category.
- Search-to-booking conversion.
- Booking acceptance rate.
- Booking completion rate.
- Time to professional assignment.
- Repeat booking rate.
- Professional utilisation.
- Cancellation and no-show rate.

### Financial metrics
- GMV.
- Average booking value.
- Effective take rate.
- Gross platform commission.
- Net revenue.
- Gateway costs.
- Refund rate.
- Chargeback rate.
- Provider payout time.
- Contribution margin.
- Customer acquisition cost.
- Customer lifetime value.

### Safety and quality metrics
- Credential expiry rate.
- KYC exception rate.
- Complaints per 100 bookings.
- Incident rate.
- Late arrival rate.
- Replacement rate.
- Patient satisfaction.
- Professional satisfaction.

Do not optimise only for booking volume. Patient safety and service quality must be first-class operational metrics.

## 24. Delivery roadmap for a solo founder

Indicative planning horizon: approximately 6–9 months for a production-oriented first launch, depending on existing UI quality, vendor onboarding, compliance work and available development time. This is not a guaranteed schedule.

### Phase 0 — Discovery and product definition
**Indicative duration: 1–2 weeks**

Tasks:
- Audit existing UI.
- Interview potential customers and professionals.
- Research competitors and city pricing.
- Select initial service categories.
- Define booking policies.
- Define legal entity and contracting approach with counsel.
- Confirm initial payment/KYC vendor feasibility.
- Create PRD and risk register.

Deliverables:
- Approved PRD.
- User journeys.
- Product backlog.
- Competitor matrix.
- Vendor shortlist.
- Initial operating assumptions.

### Phase 1 — Architecture and foundation
**Indicative duration: 2–4 weeks**

Tasks:
- Repository and branching strategy.
- Django setup.
- Next.js setup.
- React Native monorepo.
- PostgreSQL/PostGIS.
- Redis and Celery.
- Docker.
- Environment configuration.
- CI/CD.
- Authentication.
- Roles and permissions.
- API documentation.
- Logging and monitoring.

Deliverables:
- Running development/staging environments.
- Authentication APIs.
- Initial database migrations.
- Architecture decision records.

### Phase 2 — Profiles, verification and geography
**Indicative duration: 3–5 weeks**

Tasks:
- Customer profiles.
- Patient profiles.
- Professional profiles.
- Credential management.
- Four-stage customer verification.
- Professional verification.
- Consent records.
- City and service-zone management.
- Admin review queue.
- Private document storage.

Deliverables:
- Customer and professional onboarding.
- Verification state machines.
- Multi-city configuration.

### Phase 3 — Catalogue, discovery and availability
**Indicative duration: 2–4 weeks**

Tasks:
- Service catalogue.
- City/category activation.
- Professional service areas.
- Availability calendar.
- Search filters.
- Geospatial search.
- Eligibility checks.
- Admin catalogue management.

Deliverables:
- Searchable marketplace.

### Phase 4 — Booking and pricing
**Indicative duration: 3–5 weeks**

Tasks:
- Quote engine.
- Hourly bookings.
- Shift bookings.
- Monthly packages.
- Booking state machine.
- Assignment workflow.
- Cancellation and rescheduling.
- Travel fee calculation.
- Customer booking history.
- Professional booking management.

Deliverables:
- End-to-end booking lifecycle without live payouts.

### Phase 5 — Payments and financial operations
**Indicative duration: 3–5 weeks**

Tasks:
- Gateway onboarding.
- Provider linked-account workflow.
- Payment orders.
- Signed webhooks.
- Financial snapshots.
- Commission rules.
- Ledger.
- Refunds.
- Provider settlement workflow.
- Subscription foundation.
- Reconciliation.
- Finance admin screens.

Deliverables:
- Verified test-mode payment and settlement lifecycle, then production approval.

### Phase 6 — Mobile and web integration
**Indicative duration: 4–7 weeks, overlapping earlier phases**

Tasks:
- Customer web.
- Admin web.
- Customer mobile.
- Professional mobile.
- Shared API client.
- Push notifications.
- Location permissions.
- Deep links.
- Offline/error states.
- App store preparation.

Deliverables:
- Integrated multi-platform applications.

### Phase 7 — Doctor services and advanced operations
**Indicative duration: 2–4 weeks**

Tasks:
- Doctor home visits.
- Teleconsultation scheduling.
- Managed video SDK.
- Consultation consent and records.
- Prescription workflow where permitted.
- Incident management.
- Professional replacement.
- Advanced reporting.

Deliverables:
- Doctor service workflows and improved operations.

### Phase 8 — QA, security and controlled launch
**Indicative duration: 3–5 weeks**

Tasks:
- Full test suite.
- Payment and payout reconciliation.
- Security assessment.
- Privacy review.
- Load testing.
- Backup restore testing.
- App store review.
- Provider training.
- Customer support readiness.
- City launch checklist.
- Controlled pilot.

Deliverables:
- Production release for approved city/category cohorts.

Phases overlap; the durations should not simply be added as a fixed commitment. Vendor onboarding, regulatory review and app-store approval can change the schedule.

## 25. POC versus MVP versus later releases

### POC

Prove the core business journey:
- Customer and professional registration.
- Professional verification workflow.
- Service catalogue.
- Professional discovery.
- One booking type.
- Quote and travel fee.
- Test payment.
- Admin review.
- Booking completion.

Use sandbox payment and KYC integrations where appropriate. Do not process real patient bookings until safety, legal, operational and payment controls are ready.

### MVP / first commercial release

- Customer four-step verification.
- Professional credential verification.
- Patient profiles and consent.
- Hourly and shift booking.
- Monthly package foundation or controlled release.
- Multi-city configuration.
- Search and availability.
- Payment and approved split settlement.
- Location and attendance.
- Refund and cancellation workflows.
- Customer and professional apps.
- Admin operations.
- Customer support.
- Audit and monitoring.

### Later releases

- Advanced matching.
- Family subscription.
- Professional subscription.
- Hospital partnerships.
- Employer plans.
- ABDM interoperability exploration.
- Advanced analytics.
- Additional languages.
- More automated operations.
- Insurance partnerships.
- Carefully governed AI-assisted operations.

## 26. Testing and quality strategy

### Unit tests
- Pricing.
- Commission.
- Travel fee.
- Booking state transitions.
- Availability conflicts.
- Permissions.
- Subscription entitlements.
- Refund calculations.

### Integration tests
- Database transactions.
- KYC provider adapter.
- Payment provider adapter.
- Signed webhook processing.
- Maps integration.
- Notifications.
- S3 access.

### End-to-end tests
- Customer registration and verification.
- Professional onboarding.
- Search and booking.
- Payment success/failure.
- Provider acceptance.
- Check-in/check-out.
- Completion and settlement.
- Cancellation/refund.
- Monthly package visit.

### Security tests
- Broken object-level authorisation.
- Role escalation.
- Sensitive data leakage.
- Insecure document URLs.
- Webhook replay.
- Duplicate payout.
- Rate-limit bypass.
- Session/token abuse.
- Admin privilege misuse.

### Performance tests
- Nearby professional search.
- Concurrent booking requests.
- Availability contention.
- Payment webhook bursts.
- Notification queue backlog.
- Database connection saturation.

### Mobile tests
- Camera permissions.
- Location permissions.
- Background/foreground behaviour.
- Push notifications.
- Network interruption.
- App restart during payment.
- Low-end Android devices.
- iOS permission and app-review requirements.

## 27. DevOps and environments

Maintain separate:
- Local development.
- Shared development.
- Staging.
- Production.

Production data must never be copied into development casually. Use synthetic or properly de-identified test data.

### CI/CD pipeline

1. Formatting and lint.
2. Static analysis.
3. Dependency/security scan.
4. Unit tests.
5. Integration tests.
6. Build Docker image.
7. Deploy to staging.
8. Run migrations safely.
9. Smoke tests.
10. Manual production approval.
11. Deploy production.
12. Monitor errors and rollback if required.

### Operational requirements

- Centralised logs.
- Error monitoring.
- Metrics and alerts.
- Database backups.
- Restore drills.
- Incident response.
- Secrets rotation.
- Dependency updates.
- Deployment rollback plan.
- Availability and recovery objectives.

## 28. Cost planning

All figures below are rough planning placeholders, not quotations.

| Cost area | Planning approach |
|---|---|
| Domain and brand | Small one-time/annual expense |
| Cloud infrastructure | Start with a modest managed environment; scale from measured usage |
| Maps | Usage-based; monitor API calls and set quotas |
| KYC | Per verification/session or contract pricing |
| Background checks | Per professional and scope |
| Payment gateway | Transaction and product-specific pricing |
| SMS/OTP | Per message/provider pricing |
| Email | Usage-based |
| Video consultation | Per minute/session or subscription |
| Security assessment | Scope-dependent |
| Legal and compliance | Obtain specialist quotation |
| Insurance | Depends on model, coverage and city |
| Provider acquisition | City-specific operating budget |
| Customer support | Staffing and tooling |
| App store accounts | Current platform fees and terms |

For a solo founder, the main cash risks may be professional acquisition, verification, legal advice, insurance, support and operations—not only server costs.

## 29. Funding and investor strategy

### 29.1 Before fundraising

Prove:
- Customer willingness to pay.
- Professional willingness to join.
- Completed and repeated bookings.
- Acceptable cancellation and incident rates.
- Sustainable contribution margin.
- Reliable provider settlement.
- Repeat monthly care demand.

### 29.2 Investor deck

Suggested 12-slide structure:
1. Problem.
2. Market.
3. Solution.
4. Product demo.
5. Customer segments.
6. Competitor landscape.
7. Business model.
8. Technology and trust architecture.
9. Go-to-market.
10. Traction and unit economics.
11. Financial projections.
12. Funding ask and use of funds.

### 29.3 Use of funds

Potential categories:
- Product engineering.
- Security and compliance.
- Professional onboarding.
- City operations.
- Customer acquisition.
- Customer support.
- Insurance and risk management.
- Working capital.

Do not claim market share or revenue projections without a documented bottom-up model.

## 30. Multi-city launch strategy

### 30.1 Software readiness

From the first schema:
- Multiple cities.
- Multiple service zones per city.
- City-specific pricing.
- City-specific commission.
- Category activation.
- Professional service areas.
- Timezone-aware schedules.
- City-level analytics.
- City-level operational roles.

### 30.2 Operational launch gates

A city/category should not be activated until:
- Local professional supply is verified.
- Adequate availability exists.
- Customer support coverage is defined.
- Emergency escalation is documented.
- Payment and tax flows are reviewed.
- Local legal requirements are assessed.
- Service quality and replacement process are ready.
- Insurance/contract coverage is confirmed.

### 30.3 Suggested rollout

- Technical capability: multi-city from day one.
- Commercial pilot: limited initial city cohorts.
- Expansion: add cities only after operational gates are met.
- Do not advertise service availability in a city just because its record exists in the database.

## 31. Risk register

| Risk | Impact | Mitigation |
|---|---|---|
| Unverified professional | Patient safety | Credential checks, background screening, suspension |
| Identity fraud | Trust and payment risk | Vendor verification, manual review, audit |
| Medical data exposure | Severe privacy harm | Least privilege, encryption, access logs |
| Incorrect clinical service | Patient harm | Scope-of-practice controls and clear service catalogue |
| Provider no-show | Customer harm and churn | Attendance, reliability monitoring, replacement |
| Payment double-processing | Financial loss | Idempotency, ledger, reconciliation |
| Payout before dispute | Financial loss | Settlement eligibility rules |
| Fake GPS | Fraud | Server-side checks, OTP, risk review |
| Booking conflict | Service failure | Transaction-safe availability |
| Multi-city operational overload | Poor service | City activation gates |
| Vendor dependency | Delivery risk | Provider adapters and exit strategy |
| Regulatory non-compliance | Legal and operational risk | Specialist counsel and compliance release gates |
| Solo-founder capacity | Delayed delivery | Strict MVP scope and phased execution |
| Poor unit economics | Unsustainable model | Cohort metrics and contribution margin |

## 32. Open decisions requiring founder approval

The following are not yet final product decisions.

| Topic | Proposed default | Founder decision needed |
|---|---|---|
| First operational cities | Choose a small initial cohort | Which cities? |
| Initial service categories | Nursing, elderly care, general caregiving | Confirm exact catalogue |
| Commission | Model at 15%, configurable | Approve or change |
| Customer subscription | Defer until demand is proven | Confirm |
| Professional subscription | Optional later | Confirm |
| Travel origin | Declared service/start location | Confirm |
| Travel rounding | Round chargeable km up | Confirm |
| Monthly payment | Collect package payment; accrue provider earnings per completed visit | Confirm |
| Professional selection | Customer selection plus admin fallback | Confirm |
| Cancellation policy | Time-based and category-configurable | Define |
| Replacement | Admin-assisted initially | Confirm |
| KYC alternative | Manual/accessibility review with equivalent assurance | Confirm |
| Customer representative | Guardian/authorised representative workflow | Confirm |
| Booking confirmation | Payment plus professional acceptance | Confirm |
| Completion dispute window | Define per service category | Set duration |
| Professional payout | After completion and applicable checks, as gateway permits | Confirm gateway capability |
| Video provider | Managed SDK | Select after technical spike |
| Identity provider | Competitive vendor evaluation | Select after demo/security review |

## 33. Immediate execution checklist

### Product and research
- [ ] Collect current UI screenshots/Figma/repository.
- [ ] Audit existing screens.
- [ ] Interview customers and care professionals.
- [ ] Complete competitor matrix.
- [ ] Select initial operational city cohort.
- [ ] Finalise service catalogue.
- [ ] Finalise cancellation and replacement policies.
- [ ] Review marketplace legal structure.

### Architecture
- [ ] Approve modular monolith.
- [ ] Approve repository structure.
- [ ] Create architecture diagram.
- [ ] Create database ERD.
- [ ] Create role-permission matrix.
- [ ] Create booking state machine.
- [ ] Create payment state machine.
- [ ] Create API standards.
- [ ] Define privacy and retention model.

### Vendors
- [ ] Request payment provider marketplace assessment.
- [ ] Request KYC vendor demonstrations.
- [ ] Validate React Native SDK compatibility.
- [ ] Compare maps pricing and coverage.
- [ ] Select OTP/SMS and email vendors.
- [ ] Evaluate managed video SDK.

### Engineering
- [ ] Create repositories.
- [ ] Set up development and staging.
- [ ] Configure CI/CD.
- [ ] Implement authentication.
- [ ] Implement profiles and permissions.
- [ ] Implement city and service configuration.
- [ ] Implement onboarding and verification adapters.
- [ ] Implement marketplace and booking.
- [ ] Implement pricing and payment ledger.
- [ ] Integrate customer and professional apps.

### Launch readiness
- [ ] Complete legal and compliance review.
- [ ] Complete professional credential verification.
- [ ] Complete payment reconciliation tests.
- [ ] Complete security assessment.
- [ ] Complete backup restore test.
- [ ] Prepare customer support.
- [ ] Prepare emergency escalation.
- [ ] Approve launch cities/categories.
- [ ] Run controlled pilot.

## 34. Recommended order of product documentation

Before substantial feature coding, produce these artefacts in this order:

1. Master PRD — this document, after founder review.
2. UI inventory and gap analysis — based on existing screens.
3. User journey diagrams — customer, patient representative, nurse, helper, doctor and admin.
4. Role/permission matrix.
5. System architecture document.
6. Database ER diagram and data dictionary.
7. Booking, pricing and payment state machines.
8. API contract/OpenAPI specification.
9. KYC and privacy design.
10. Payment and settlement integration design.
11. Test plan.
12. Deployment and operations runbooks.
13. Sprint backlog with acceptance criteria.

Each artefact should be versioned and updated when a product decision changes.

## 35. Definition of done for the first commercial release

CareVia should not be considered production-ready merely because the screens work.

The first commercial release is ready only when:

- Customers can register and complete required verification.
- Patients can be created with appropriate consent/authority.
- Professionals can register and pass required checks.
- Service eligibility and professional credentials are enforced.
- Approved cities and categories are configured.
- Customers can search and receive accurate quotes.
- Hourly and shift bookings work end to end.
- Monthly packages have a defined visit and settlement model.
- Travel fees are calculated on the backend and disclosed.
- Payments and webhooks are secure and idempotent.
- Provider settlements are approved by the payment provider and reconciled.
- Cancellation, refund and dispute workflows work.
- Attendance and visit completion are verifiable.
- Medical information is access-controlled.
- Customer and professional mobile apps work on supported devices.
- Admin operations and support are ready.
- Security, privacy, legal and operational launch gates are signed off.
- Backup, monitoring and incident response are tested.

---

# Appendix A — Important product principles

1. Patient and booking customer are separate entities.
2. A role is not merely a frontend screen; it is a backend permission boundary.
3. Professional credentials must be verified, not merely uploaded.
4. Helpers must not be represented as nurses.
5. A quote is generated and stored by the backend.
6. Money is represented without floating-point arithmetic.
7. A payment success screen is not proof of payment.
8. A booking completion event is not automatically proof that a payout has settled.
9. A subscription transaction is separate from service booking revenue.
10. Medical data is never exposed merely because a user paid for a booking.
11. GPS collection is limited to a clear, consented purpose.
12. City activation requires operational readiness.
13. Financial and verification history must be auditable.
14. AI does not make autonomous diagnosis or clinical decisions.
15. The initial architecture should be simple enough for one developer to maintain.

# Appendix B — Glossary

| Term | Meaning |
|---|---|
| Customer | Person arranging and/or paying for care |
| Patient | Person receiving care |
| Professional | Independent nurse, helper/caregiver or doctor |
| GMV | Total value of bookings processed |
| Take rate | Platform commission as a proportion of relevant booking value |
| KYC | Identity verification process; exact legal meaning depends on context |
| Liveness | Check that a capture is from a live person rather than a spoof |
| V-CIP | RBI-defined video-based customer identification process for eligible regulated entities |
| Split settlement | Marketplace payment allocation between platform and provider |
| Ledger | Auditable record of financial transactions |
| Service zone | Geographic area in which a service is offered |
| Booking occurrence | Individual visit under a recurring/monthly package |
| RBAC | Role-based access control |
| OIDC | OpenID Connect |
| PostGIS | PostgreSQL spatial/geographic extension |
| Idempotency | Ensuring repeated processing of the same request does not duplicate an operation |

# Appendix C — Official and vendor research starting points

These links are starting points for due diligence. Verify current documentation, product availability, fees, legal requirements and vendor terms before implementation.

### Competitor websites
- Portea: https://www.portea.com/
- HCAH: https://www.hcah.in/
- Care24: https://care24.co.in/
- Apollo HomeCare: https://www.apollohomecare.com/
- Max Healthcare: https://www.maxhealthcare.in/

### Payment providers
- Razorpay Route: https://razorpay.com/route/
- Cashfree Easy Split: https://www.cashfree.com/easy-split/

### Identity verification candidates
- HyperVerge: https://hyperverge.co/
- IDfy: https://www.idfy.com/
- Signzy: https://www.signzy.com/

### Maps
- Google Maps Platform: https://developers.google.com/maps

### Indian regulatory and official resources
- Digital Personal Data Protection Act / MeitY: https://www.meity.gov.in/
- Reserve Bank of India: https://www.rbi.org.in/
- National Medical Commission: https://www.nmc.org.in/
- Ayushman Bharat Digital Mission: https://abdm.gov.in/
- Ministry of Corporate Affairs: https://www.mca.gov.in/
- IP India: https://ipindia.gov.in/
- Central Consumer Protection Authority: https://consumeraffairs.nic.in/

---

## Founder review instructions

Review this document and mark each item as:
- Approved.
- Change required.
- Defer to later release.
- Needs research.

The most important decisions to review first are:
1. Initial operational cities.
2. Exact initial service catalogue.
3. Commission and fee structure.
4. Professional travel-origin rule.
5. Monthly package payment and payout policy.
6. Customer KYC and authorised representative handling.
7. Cancellation, replacement and dispute policy.
8. Payment and KYC vendor selection.

Once the founder review is complete, this document should be converted into a versioned, testable PRD and a prioritised engineering backlog. No major implementation decision should be treated as final solely because it appears as a proposed default in this draft.
"""
