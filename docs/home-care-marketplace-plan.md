# Home care marketplace — market and product plan

**Working name:** Gharvaid  
**Market:** India, INR, families booking care at home  
**Date:** 29 November 2026 (Asia/Kolkata)  
**Status:** Plan only. No product has been built.

This is the plan for a role-based platform — helper, nurse, doctor, and the family or patient who books them — that charges for time, verifies identity, and adds a distance fee when the caregiver is more than 5 km away.

---

## 1. What to build, in one page

Families in Indian cities already hire ayahs, attendants, and nurses. Most of that spend is cash, a WhatsApp introduction, or a hospital referral. The organized platforms that exist either employ the staff themselves or sell monthly packages. Few of them are a transparent hourly marketplace with money that lands in the caregiver’s own bank account.

Gharvaid should be that marketplace, with a hard limit on scope:

- One city first. Kolkata is the default because the founder is there and caregiver supply has to be recruited in person. This is an assumption, not a decision.
- Three supply roles with different permissions: helper (daily living), nurse (clinical tasks matched to a verified licence and skill list), doctor (a visit, not a shift).
- One demand role that can be split in two: the **patient** who receives care, and the **payer** (often an adult child in another city) who holds the account, pays, and reads visit notes.
- The customer pays the platform once. After the visit is completed, the caregiver’s share and the full travel fee are paid out to the caregiver’s verified bank account. Subscription fees never enter that split. They settle only to the platform.
- Identity is checked before the first booking and before the first payout. Health conditions are a separate, consented record. They are not “KYC”.
- Road distance above 5 km is billed at ₹20 per kilometre on the customer’s invoice and passed through to the caregiver. At 5 km or under, the travel line is ₹0.

The business that can be funded is a dense, trusted booking layer in one city. It is not a pan-India employed nursing company. Portea’s filings are the cautionary number: ₹160 crore of operating revenue in FY25, still a ₹19 crore loss, and ₹1.12 spent to earn ₹1 (Entrackr, from RoC filings). Headline market sizes of $6–12 billion describe a category that is still mostly informal.

---

## 2. Market

### Demand

India had **149 million people aged 60 or older in 2022**, about 10.5% of the population. UNFPA’s India Ageing Report 2023 projects **347 million by 2050** (20.8%). NITI Aayog’s February 2024 senior-care paper, citing LASI, says **75% of elderly people have one or more chronic conditions**, and it quotes a 2020 home-healthcare market of **$6.2 billion** on the way to **$21.3 billion by 2027** (NITI Aayog investment note, 2021, as cited there). Other write-ups of chronic disease in the same population cite lower shares for a single named condition. Use NITI’s 75% as the policy figure for “at least one chronic condition”, and treat it as a demand signal, not a count of people who will pay for a nurse.

The practical buyer is often not the patient. It is a son or daughter, sometimes living in another city or abroad, who needs someone at the house today and wants proof of who walked in. Accounts should assume **payer and patient are different people**.

### How big the market actually is

Published 2024–2025 estimates do not agree, because they count different things.

| Source | Figure | What it appears to count |
| --- | --- | --- |
| NITI Aayog citation of a 2021 investment note | $6.2 billion in 2020, $21.3 billion by 2027 | Home healthcare, as used in the senior-care paper |
| Grand View Research | $6.4 billion in 2025, $7.2 billion in 2026, $16.8 billion by 2033, 12.9% CAGR | Equipment and services. Services were 84% of 2025 revenue in their cut |
| TechSci Research | $9.07 billion in 2024, $15.51 billion by 2030, 9.35% CAGR | Home healthcare |
| Ken Research | $11.98 billion in 2025, $28.5 billion by 2032, 13.2% CAGR | Skilled nursing, rehab, physician and diagnostic visits, equipment-supported care, remote monitoring, palliative care, organized attendant care. Excludes unpaid family care |
| Mordor Intelligence | $11.90 billion in 2025, $27.38 billion by 2030, 18.13% CAGR | Home healthcare, low concentration |

Read the base year as a **band of about $6–12 billion in 2025**, with published growth of roughly **9–18% a year**. Ken’s note that the top names are Apollo HomeCare, Portea, HCAH, Max@Home, and India Home Health Care matches the companies families actually encounter. Grand View adds that HCAH acquired Nightingales (their report dates the deal to November 2024; other profiles date it to 2023). Care24 is described there as acquired by Human Life Management and run as an on-demand caregiver marketplace.

A 2022 Portea draft prospectus, quoted by Mint and citing Frost & Sullivan, put organized out-of-hospital care at **3.2%** of a ₹38,071 crore market, with a hope of 6.6% by 2027. Portea’s own FY25 revenue of ₹160 crore (about $19 million) is the reality check. A leading brand is still small next to the headline, and more than a third of that revenue was equipment, not visits (₹56 crore of product sales versus ₹95 crore of services, Entrackr).

**What this means for the product:** do not raise or plan against the $12 billion figure. Plan against paid, completed visits in one city. The opening is trust, speed, and a caregiver who is paid on time. It is not “the market is huge, so an app will be huge”.

### What families pay today

These are published 2026 ranges, not Gharvaid prices. Hourly rates are higher than the implied hourly rate of a 12-hour shift, because a shift includes idle time and a meal.

**Bengaluru, Auscult Health, June–August 2026**

| Care | Shift | Published range |
| --- | --- | --- |
| Attendant / caretaker | 12 hours | ₹900–1,300 |
| Qualified nurse (ANM / GNM / BSc) | 12 hours | ₹1,100–2,000 |
| Live-in caregiver | 24 hours | ₹2,000–3,500 |
| ICU-level nursing | 24 hours | ₹2,800–4,500+ |
| Long-term elderly package | Month | ₹27,000–55,000 |

**Delhi, Cozy Healthcare, published shift card**

| Care | Shift | Published range |
| --- | --- | --- |
| Attendant | 12 hours | ₹900–1,100 |
| GNM / BSc nurse | 12 hours | ₹1,400–1,800 |
| Live-in caretaker | 24 hours | ₹1,500–1,900 |
| Critical ICU nurse | 24 hours | ₹2,800–3,800 |

**Other published points**

- Care24’s booking page (retrieved 29 November 2026): attendant from ₹780/day, nurse from ₹1,560/day, physiotherapist from ₹750/day. A ₹100 token locks a callback. The cart copy mentions a support fee and a finder’s fee.
- Kareverse, Bengaluru, November 2026 price list: nurse **₹800 per hour** (₹640 for care-plan members), injection visit ₹550, caretaker about ₹1,600–2,000 per day.
- A local Bengaluru agency (Shri Manjunatha, April 2026 page): nurse visit ₹400–700, 8-hour nurse ₹1,200–2,000, 8-hour caretaker ₹700–1,200, live-in nurse ₹35,000–65,000 a month.

**Suggested opening price card for the first city** (to be replaced with local quotes before launch):

| Role | Unit | Opening customer price | Notes |
| --- | --- | --- | --- |
| Helper | Hour | ₹120–160 | Bathing, feeding, mobility, companionship, medicine reminders. No injections, no catheters, no dressings |
| Helper | 12-hour shift | ₹1,000–1,400 | Cheaper per hour than the hourly card |
| Nurse | Hour | ₹220–350 | Short bookings only. Skill tags required |
| Nurse | 12-hour shift | ₹1,400–2,000 | This is where repeat revenue will sit |
| Doctor | Visit | ₹1,000–2,000 | Consultation at home. Procedures stay out of the proof of concept |

The hourly card is the product story. The 12-hour shift is the business. Ship both in the proof of concept, or the demo will not match how families actually buy.

### Why earlier companies struggled

Portea (Healthvista) proved demand and also proved the trap.

- It scaled across many cities, then pulled back. The Ken (May 2019) reported quality complaints from a hospital partner and a retreat from some cities. A senior executive quoted there said families were sometimes sent under-qualified staff.
- Caregivers were a cost of delivery. Mint, writing on the 2022 IPO draft, noted attrition above 60% among on-roll healthcare staff for four straight years, and that software was about 1% of expenses. This was an operations company with an app in front.
- FY23 operating revenue was about ₹145 crore and the company spent ₹1.42 to earn ₹1 (Entrackr). FY25 improved to ₹160 crore of operating revenue, a ₹19 crore loss, and ₹1.12 per rupee, with employee costs and consultancy still the core (Entrackr, RoC).
- Equipment sales padded revenue and tied up cash. They are a later attachment, not the wedge.

The lesson for this product: **verify and match independent caregivers, keep a small backup pool for no-shows, and do not put the whole workforce on payroll.** Quality still has to be operated — licence checks, skill tags, a human who watches the first ten visits of every new nurse. Technology does not replace that.

---

## 3. How platforms make money

Three models are already in market. The right design uses two of them and refuses the third as a default.

### A. The family pays the company. The company pays the caregiver.

This is Portea, Nightingales / HCAH, and Apollo HomeCare.

- The family buys a shift, a package, or a monthly plan.
- Nurses are employees or long-standing consultants. Portea’s caregiver site advertises a monthly in-hand salary, insurance, food, and stay. Care24 tells caregivers to expect about ₹18,000–25,000 a month, paid weekly, and asks for Aadhaar, PAN or voter ID, a bank passbook, and an electricity bill.
- Nightingales’ public model is recurring nursing and physiotherapy, equipment rental with a deposit, diagnostics, and annual care plans (company profile compiled by Akta from the public site).
- The platform’s margin is the spread between the family rate and the caregiver’s pay, plus equipment. The spread is rarely shown to either side.

This model can deliver clinical control. It also creates the fixed cost that kept Portea unprofitable. Use it only for a **backup pool** of a handful of nurses who cover no-shows.

### B. Commission on the job, sometimes plus a fee on the customer.

This is the Urban Company pattern, and the closest public benchmark. Urban Company is a home-services marketplace, not a nursing company. The numbers are still the ones investors will quote.

- Partners keep the job value minus commission and fees. In the H1 FY27 BSE filing, **commissions and fees were 28.6% of average gross earnings** across professionals. Net in-hand for the average professional was ₹30,708 a month. An earlier investor overview (November 2025) showed 28.0% and ₹26,407 net.
- Beauty commissions were cut in 2021 from a top slab of 30% to a band of **8.5–25%**, with the company saying the average would land around 20–22% (Urban Company blog).
- Customers have also paid a convenience or safety fee. Inc42’s marketplace write-up notes that Urban Company earns from both sides, and that the 28% figure is a partner-economics ratio, not automatically the company’s consolidated take rate.
- Cash jobs are the leak. Urban Company has historically settled commission out of online payments, while the partner kept cash. A care marketplace that allows cash will collect the travel story and lose the fee.

Care24 is a hybrid: day-rate cards, a token, a support fee, and a finder’s fee, with caregivers paid by the company weekly. Kareverse is the cleanest membership example in elder care: a care plan cuts service prices (20% off the public nurse rate) so the subscription is what the company is really selling.

### C. Subscription as the platform’s own revenue

Use this for the **family**, not as a toll on the caregiver.

| Product | Who pays | Where the money settles | What they get |
| --- | --- | --- | --- |
| Job commission, 15–20% of the care fee | Included in the customer price | Platform ledger | Matching, support, replacement, insurance pool |
| Travel fee | Customer | 100% to the caregiver | The kilometres past the free radius |
| Family Care plan, suggested ₹499–999 / month | The payer | Platform only | Priority matching, a named care coordinator, visit notes history, one free replacement a month |
| Caregiver “pro” subscription | — | — | Do not sell this in the proof of concept. Partner subscriptions in home services have a reputation problem, and nurses will compare you with agencies that already take a large spread |

Doctors should not sit in the same commission band as a 12-hour nurse. Practo’s history with clinics is the warning: high, opaque commissions push the best supply off the platform. Charge doctors a **flat convenience fee** (suggested ₹100–150 per accepted visit) or a take of about 10%, and show it before they accept.

### Recommended take rate

| Line | Platform share | Caregiver share |
| --- | --- | --- |
| Helper care fee | 15% | 85% |
| Nurse care fee | 18% | 82% |
| Doctor visit | Flat ₹149 or 10%, whichever is lower in the first city | The rest |
| Travel fee | 0% | 100% |
| Family subscription | 100% | 0% |
| Payment-gateway fee | Paid from the platform share | Not deducted from the caregiver |

A blended take rate above 20% of the care fee will lose nurses to WhatsApp and to agencies that at least promise a monthly amount. Urban Company’s 28% is a mature, high-frequency beauty and repair marketplace with its own training machine. A new clinical marketplace does not have that leverage.

### Worked example — the user’s distance rule

A GNM nurse, 3 hours at ₹250/hour, assigned 8.0 km by road from the patient’s address.

| Line | Amount |
| --- | --- |
| Care, 3 × ₹250 | ₹750 |
| Travel, 8 × ₹20, because distance is over 5 km | ₹160 |
| Customer pays | ₹910 |
| Platform commission, 18% of ₹750 | ₹135 |
| Nurse care payout | ₹615 |
| Travel payout to the nurse | ₹160 |
| Nurse bank credit after the visit | ₹775 |
| Platform before gateway cost | ₹135 |

A card MDR near 2% of ₹910 is about ₹18 and comes out of the ₹135, leaving about ₹117. UPI is cheaper. These MDR figures are illustrative; the live rate is whatever Razorpay contracts. The rule that matters is that **gateway cost is the platform’s cost**.

The same booking with a family subscription does not change the nurse payout. The ₹499–999 subscription is a separate charge on the platform merchant account.

### The 5 km cliff

The rule as stated: at 5 km or below, travel is free; above 5 km, charge ₹20 for each kilometre of the trip.

| Road distance | Fee under the stated rule | Fee if only the kilometres past 5 km are billed |
| --- | --- | --- |
| 4.9 km | ₹0 | ₹0 |
| 5.1 km | ₹102 | ₹2 |
| 8.0 km | ₹160 | ₹60 |
| 15.0 km | ₹300 | ₹200 |

The stated rule is a cliff. A caregiver 200 metres past the line adds about ₹100. Section 12 records this as an open decision. Until it is changed, the spec uses the stated rule: `if km <= 5 then 0 else round(km × 20)`.

Definition to lock with that decision:

- Distance is **driving distance**, from the caregiver’s GPS at the moment of assignment to the patient’s verified address. If GPS is older than 15 minutes, use the caregiver’s registered base.
- The quote is **one way**, and it is frozen when the caregiver accepts. A later caregiver gets a new quote, and the customer re-confirms if the fee rises.
- Auto-match stops at 25 km. Farther trips are a phone booking.
- If the family cancels after the caregiver has started travelling, the travel fee is still paid to the caregiver and the care fee is refunded. If the caregiver no-shows, both lines are refunded or the visit is reassigned at the original fee.

---

## 4. Payments

The customer should not pay the nurse by a side UPI. A side payment cannot be refunded, split, taxed, or used to fund a subscription, and it trains both sides to leave the app. “The money goes to the nurse’s account” is a **payout after a successful visit**, not a second checkout.

### What the customer sees

One Razorpay checkout in INR: care + travel + any visible platform line. UPI first, then cards and netbanking. Show the split before pay: “Nurse receives ₹775. Gharvaid retains ₹135.”

### What happens to the money

**Proof of concept, before the company has ₹40 lakh of turnover**

Razorpay Route is the right long-term split product, and it is the wrong dependency on day one. Razorpay’s Route docs, reflecting RBI payment-aggregator directions from September 2025, require domestic turnover above **₹40 lakh** (GST-3B) or export receipts above ₹5 lakh before Route can be used. A new company will not clear that.

So the first version is:

1. The platform is the merchant. Razorpay Orders capture the full customer payment into the platform account.
2. The visit is the hold. Nothing is paid to the caregiver until check-out, or until ops marks the visit complete.
3. RazorpayX Payouts (or Cashfree Payouts if the commercial terms are better) send the caregiver share plus the full travel fee to a bank account whose name matches the KYC name.
4. Razorpay Subscriptions bill the family plan on the same merchant. Those charges are never included in a caregiver payout.
5. Refunds go back to the original instrument. A payout that already left is recovered from the caregiver’s next payout, not by asking them to UPI it back.

**After the turnover threshold**

Move job payments to **Razorpay Route** linked accounts, or to **Cashfree Easy Split** if Route is still unavailable. Route can hold a transfer until the visit is done (`on_hold`) and can reverse a transfer if the customer is refunded. Cashfree can defer a vendor settlement, with a hard window (their docs cap a deferred hold at 45 days, after which an unsplit amount settles to the merchant). Route’s hold is the better fit for a visit that might be disputed. Cashfree’s public comparison points also note a cap of five vendors on a single split, which is fine here: one caregiver per booking.

Either way:

- Create the caregiver as a linked account / vendor only after KYC and a penny-drop on the bank account.
- Route linked accounts have a cooling period of about 24 hours before the first transfer. Design onboarding so the first payout is not the same evening as approval.
- UPI settlement has an NPCI cap of ₹1,00,000 per transfer. Bank settlement is the default. A 24-hour ICU booking can exceed a single VPA limit.
- Webhooks (`payment.captured`, `transfer.processed`, `payout.processed`, `subscription.charged`) are the ledger. Do not mark a payout “paid” because the API accepted the request.

### Ledger

Every booking has four immutable lines: customer capture, platform commission, caregiver earnings, travel pass-through. Subscriptions are a fifth stream with no caregiver line. GST, if any, is its own line. Support can explain a payout without opening a spreadsheet.

### Tax, as a design constraint

Healthcare services by a clinical establishment, an authorised medical practitioner, or paramedics are exempt under Notification 12/2017, entry 74. A Kerala AAR (Arden Health Care, 2021) held that qualified nurses sent to a patient’s home by a registered paramedical institution were exempt. A marketplace commission, a convenience fee, and non-clinical companionship can still be taxable at 18%.

The invoice should be able to show two supplies: the care, and the platform service. Whether the company is the provider of care or only an intermediary changes the answer. That is a chartered-accountant and counsel question before the first paid visit, not a guess to bake into the price. The data model should store tax category per line so the invoice can change without a rewrite.

Caregiver payouts need PAN. Above the TDS thresholds that apply to the arrangement counsel confirms, deduct and file. Collect PAN during caregiver onboarding, not after the first month of payouts.

---

## 5. KYC and the health record

These are two products that happen to sit in one onboarding flow.

KYC answers “who is this person, and are they at this address?”  
The health record answers “what does the caregiver need to know to be safe and useful?”

### The four steps you described

Run them for **both** the payer/patient and the caregiver. The caregiver’s bar is higher, because they enter a home.

**Step 1 — Location.**  
Capture GPS, a draggable pin, and a typed address. Reverse-geocode with Mappls or Google. The patient pin is the destination for the 5 km rule. The caregiver pin is their base, used when live GPS is stale. Store coordinates, the geocoder’s formatted address, and the timestamp. A location by itself is not an identity document.

**Step 2 — ID proof.**  
Accept passport, driving licence, voter ID, or PAN, pulled from **DigiLocker** where the user consents, otherwise a photo of the original. Run OCR and a government-database check through a licensed vendor (HyperVerge or IDfy).  

Do **not** store a full Aadhaar number. UIDAI requires Aadhaar numbers and e-KYC XML to live only in an Aadhaar Data Vault with an HSM, and only for entities allowed to hold them. A startup marketplace should not build that. If a user uploads an Aadhaar card, mask the number immediately, refuse to put it in the application database, and ask for a second ID. Name, photo, date of birth, and a document identifier from passport, DL, voter ID, or PAN are enough.

**Step 3 — Blink, inside a live video.**  
A blink proves the face is present. It does not, by itself, prove the video is live. Add a second random challenge in the same clip: turn the head, or read a four-digit code that changes every session. Passive liveness from the vendor runs in parallel, because a printed photo and a simple face-swap can beat a blink-only check. HyperVerge and IDfy both sell this. Building blink detection in-house is a science project and a fraud hole.

Record consent on the same screen, in the language of the city, before the camera opens.

**Step 4 — ID and face in the same frame.**  
The clip continues. The user holds the same document beside the face. The vendor face-matches the live frame to the ID photo and to the blink frame. OCR on the document in the frame must match step 2. A video of a face plus a separate photo of an ID fails this step on purpose.

Store the video in a private, encrypted bucket in AWS Mumbai. Access is logged. Retention should be set with counsel; 180 days after approval or rejection is a reasonable starting policy, with the ability to hold a file longer if there is a dispute. Do not keep videos on the phone, and do not let a caregiver download the patient’s KYC video.

RBI’s video-KYC master direction applies to banks and other regulated entities. Copy its habits (live capture, liveness, geo-tag, consent, a human able to reject). Do not describe the product as RBI video-KYC.

### Extra gates by role

| Role | Beyond the four steps |
| --- | --- |
| Patient / payer | Health record below. Emergency contact. Relationship of the payer to the patient |
| Helper | Address document, one reference, bank penny-drop. No clinical jobs until a nurse has signed off a skill, and even then only the skills on the tag list |
| Nurse | State nursing-council registration (or the Indian Nursing Council number where that is the right registry), photo of the certificate, a manual check against the council register, skill tags (vitals, wound care, injection, catheter, dementia) |
| Doctor | National Medical Commission registration, checked against the public register. Home visit only. No prescription marketplace in the proof of concept |
| All caregivers | Account name equals KYC name. A rejected video cannot be overwritten; it stays as a failed attempt |

A person reviews every video before the first payout. The vendor score is a queue priority, not an automatic pass. Budget for that review in the ops console. It is part of the product.

### Health record

Collected after identity, with a separate consent that names who will see it: the assigned caregiver for the active booking, a doctor on that case, and ops during a safety review.

Fields for the proof of concept:

- Conditions the family chooses to share (diabetes, stroke, dementia, wound, post-surgery, bedridden, incontinence, infection precaution)
- Mobility (independent, walks with help, bedridden)
- Allergies and current medicines as free text plus a photo of the prescription the family wants to share
- Language and gender preference of the caregiver
- What the caregiver must not do

This is personal health information under the Digital Personal Data Protection Act, 2023. The product needs a stated purpose, a way to withdraw consent, encryption, and an audit log. It does not need a hospital information system.

The caregiver app shows the health card only after they accept the booking, and it hides the card when the booking is over. Marketing, analytics, and the recommendation engine do not read free-text diagnoses.

---

## 6. Roles and the visit

| | Family app | Caregiver app | Ops web |
| --- | --- | --- | --- |
| Helper | Books, pays, rates | Sees ADL jobs inside their radius | Can suspend |
| Nurse | Same | Sees jobs that match licence and skill tags | Must verify the council number |
| Doctor | Books a visit window | Accepts or declines a visit | Verifies NMC number |
| Patient | May be a profile under the payer, with their own KYC and health card | Sees first name, age, address, and the health card for the active visit | Can read the audit log |

Visit states: `draft → quoted → paid → assigned → en_route → checked_in → completed → payout_released`, plus `cancelled` and `reassigned`.

Check-in is a geofence of about 150 metres around the patient pin, with a photo-less “I have arrived” and a timestamp. Check-out asks for hours worked, a short note, and any incident flag. Payout waits for check-out or for ops to confirm a family complaint window of a few hours. Keep that window short. Caregivers talk, and a payout that takes a week will send them back to cash.

Live location during `en_route` is for the family map and for safety. It stops at check-out. It is not a standing trace of the caregiver’s day. Consent for that leg is part of accepting the job.

SOS on both apps calls the emergency contact and opens an ops ticket. It does not call an ambulance automatically in the proof of concept. That is a clinical and liability decision.

---

## 7. Names and domains

Checked on **29 November 2026** by RDAP (`rdap.org`, HTTP 404 treated as unregistered) and by public DNS (no nameservers). This is not a registrar hold and not a trademark search. Class 44 (medical) and class 42 (software) should be searched, and the `.com` and `.in` should be bought together, before the name is printed on a nurse uniform.

### Shortlist that was free on `.com`, `.in`, and `.co.in`

| Name | Meaning | Why it is on the list |
| --- | --- | --- |
| **Gharvaid** | Ghar + vaidya, “care at home” | **Recommended working name.** Understandable in Hindi heartland cities, including Kolkata’s Hindi-speaking families, and it says medical care without saying “nursing agency” |
| Palanya | From *palan*, nurturing | The softer consumer brand, if the company wants to cover doctors and membership without sounding like a local bureau |
| Setuvaid | Setu, a bridge, + vaidya | Best if the wedge is hospital discharge: the bridge from the ward to the house |
| Doorvaid | Doorstep + vaidya | Literal, easy to explain, slightly generic |
| Homvaid | Home + vaidya | Easiest Latin spelling for an app store |
| Grihvaid | Sanskrit *grih* + vaidya | Same idea as Gharvaid, harder to spell |
| Parivaid | Around the family + vaidya | Free, easier to misread |
| Nestvaid | Nest + vaidya | Warm, less obvious |
| Bedsaathi | Bedside companion | Clear for attendants, and it boxes the brand into non-clinical care |
| Hourvaid | Hour + vaidya | Describes the price and will feel small once shifts and memberships matter |
| Hoursaathi | Hourly companion | Long, and the same box as Hourvaid |
| Dutysaathi | Duty companion | Sounds like a staffing agency. Accurate, and not a brand |
| Saathihour | Companion + hour | Free, awkward to say |
| Aaramhour | Comfort + hour | Free, sounds like a spa |

Names checked and **not** recommended because `.com` or `.in` is already taken include Sannidhi, Aaramly, Kinora, Vaidly, Upchaar, Nyrah, Nestora, Homora, Bandhavi, Prananest, Lumaid, Kinaara, Hearthly, Nursora, Gharnest, and Vaidora. Several of those are good words. They are not good domains.

**Gharvaid** is the name used in the rest of this plan. Palanya is the alternate if trademark search or a spoken test in Kolkata fails. Say both out loud to ten families and ten nurses before buying ads.

---

## 8. Architecture

Home care will not fail because the API cannot handle Uber-scale traffic. A busy city is a few thousand visits a day. The load that matters is video upload, map calls, payout webhooks, and an ops team that can see a stuck visit. Design a modular monolith that can later split the matcher and the payout worker. Do not start with microservices.

### Clients

| Surface | Choice | Why |
| --- | --- | --- |
| Family phone app and caregiver phone app | **React Native with Expo**, two app-store listings from one codebase | Android is the volume. iOS is the payer in another city. Camera, background location for the en-route leg, and push have to be real. Expo EAS builds both |
| Marketing site, family desktop booking, ops console | **Next.js** (TypeScript, App Router) | Ops is a web product. Families who pay from an office also book on the web. Share types with the API |
| Doctor | The caregiver app, doctor role | A third native app is a later luxury |

Flutter is the serious alternative if the team already writes Dart. It is not a better architecture. Two fully native apps (Kotlin and Swift) cost a second and third client team and do not change the clinical outcome of a proof of concept.

### Backend and data

| Layer | Choice | Why |
| --- | --- | --- |
| API | **NestJS** modular monolith | TypeScript next to Next.js and React Native. Modules: identity, catalog, booking, pricing, payments, payouts, visits, notifications |
| Database | **PostgreSQL + PostGIS** | Bookings are relational. “Caregivers within 5 km” is a spatial query, not a scan |
| Queue | **Redis + BullMQ** | Payout retries, KYC vendor callbacks, WhatsApp sends |
| Files | **S3 in ap-south-1**, private, SSE-KMS, direct upload from the phone | KYC video must not pass through the API server. Mumbai keeps health and identity data in India |
| Realtime | WebSocket on the API for visit status and the en-route map | A managed socket vendor is justified only after the monolith is the bottleneck |
| Maps | **Mappls (MapmyIndia)** for geocoding and driving distance, Google as fallback | Indian addresses and a price that does not surprise a startup. Cache every distance quote |
| KYC | **HyperVerge or IDfy** | Liveness, OCR, face match, DigiLocker. The four-step script is ours; the model is theirs |
| Payments | **Razorpay** Orders, Subscriptions, and RazorpayX. Route later | Section 4 |
| Messages | SMS via MSG91, WhatsApp via a business provider (Gupshup or Interakt) | Indian families confirm bookings on WhatsApp. Push is not enough |
| Observability | OpenTelemetry, Sentry, a payout-reconciliation job every hour | A missed webhook is a nurse who does not get paid |

Deploy the API and the workers in **AWS ap-south-1**. One service and one worker is enough until daily visits make the matcher or the socket process hot. Then extract those two. Add a Postgres read replica when ops dashboards slow the booking path. Put a CDN in front of the marketing site only. Never in front of KYC.

### Scale path, without pretending this is a consumer social app

| Stage | What changes |
| --- | --- |
| Proof of concept | One city, one database, human KYC review, payouts on a schedule after check-out |
| City two | Same software. A new ops pod, a new caregiver supply, a price card. No new architecture |
| Several thousand visits a day | Read replica, Redis cache for caregiver presence, matcher as its own worker, Route or Easy Split instead of manual payout files |
| Hospital and insurer contracts | A partner API and a different invoice. Still the same booking core |

The availability target that families feel is “a nurse accepted in a few minutes and the payout matched the receipt”. Measure that. Do not measure request-per-second.

### Security baseline

- Encryption in transit and at rest. Separate keys for the KYC bucket.
- Role checks on every visit read. A helper token cannot open a doctor’s patients.
- No Aadhaar numbers in logs, analytics, or error reports.
- Payout APIs idempotent on booking id.
- Admin actions written to an audit table: who approved the video, who released the payout, who saw the health card.

---

## 9. Proof of concept, and what is for the round

### In the proof of concept

The demo that can take money and survive a Monday morning in one city:

1. Phone signup for payer, patient profile, helper, nurse, doctor.
2. The four-step KYC, plus licence check for nurse and doctor, plus bank penny-drop.
3. Health card with the fields in section 5.
4. Catalog: hourly helper, hourly nurse, 12-hour versions of both, doctor visit.
5. Map of eligible caregivers, driving kilometres, and the travel fee under the locked rule, shown before pay.
6. Razorpay checkout, then payout after completion, subscription on a separate button.
7. Assign, en-route map, geofenced check-in, check-out note, rating.
8. No-show reassignment by ops, refund to the original instrument.
9. SOS and an emergency contact.
10. Ops console: KYC queue, live visits, payout exceptions.

Success, measured on real visits: on the order of **40 verified caregivers**, **100 completed paid visits**, payout lines that match the receipt every time, and a human decision on every KYC video. Repeat bookings matter more than downloads. A healthy early signal is that about a quarter of paying families book again.

### Worth putting in the seed story, built right after the first 100 visits

- Recurring 12-hour shifts and a weekly roster. This is the retention product.
- A named care coordinator on the family plan.
- Skill badges that change who can accept a wound or a dementia visit.
- Women-caregiver preference as a hard filter.
- Hindi and the city’s main language in the caregiver app.
- A simple incident form that freezes payout.
- Hospital discharge desk: a ward clerk creates the booking, the family pays. One hospital, not a network.
- Invoices that can split exempt care and taxable platform fees once the CA confirms the treatment.

### Later, and easy to overbuild

- ICU-at-home, ventilators, and equipment rental. High trust, high working capital, the part of Portea that complicated the P&L.
- Insurance cashless and TPA integration.
- Continuous vitals devices.
- A caregiver subscription.
- Pan-India launch, paid ads ahead of supply, and a doctor prescription product.

### Funding narrative that matches the numbers

The round is for **density and trust in one city**, not for a national brand campaign.

- Demand is real and mostly unorganized. The ageing numbers and the LASI / NITI chronic-disease figure support a decade of demand. They do not support a national rollout in year one.
- Supply will join if the receipt is transparent and the payout is fast. Publish the 15–18% take rate. Pass travel through at 100%.
- The clinical risk is the product. Licence checks, skill tags, a backup nurse, and a human on the video are the moat. An app that only lists phone numbers will be copied in a week and will also be unsafe.
- Use of funds, in order: caregiver recruiting and verification in one city, the KYC vendor and caregiver insurance, the ops reviewers, a single hospital discharge pilot, and enough float to pay caregivers before the payment-aggregator settlement lands.

Investors will ask for fill rate, time to accept, share of visits inside 5 km, repeat rate at 30 days, contribution margin after gateway and support, incident count, and payout accuracy. Build those counters into the ops console during the proof of concept so the answer is a query.

---

## 10. Risks to design for

- **Clinical scope creep.** A helper who gives an injection is a legal and medical incident. The app must refuse the job, not rely on a terms-of-service sentence.
- **Quality.** Portea’s hospital partner complained about under-qualified staff. The first ten visits of every nurse are reviewed.
- **Cash leakage.** Hide phone numbers until payment. After payment, the family must be able to call. That tradeoff is correct.
- **Aadhaar and health data.** The cheapest KYC shortcut is the one that becomes the incident.
- **The distance cliff.** Section 3. Families will argue about a 5.1 km bill. Decide before launch.
- **GST treatment.** Price lists that assume every rupee is exempt will be wrong if the platform fee is taxable.
- **Route eligibility.** Do not block launch on a product the company cannot use yet.
- **Safety in the home.** Gender preference, a live ops phone during the first month, and a caregiver identity card with a photo and a booking PIN the family can match.

---

## 11. Decisions still open

These change the build. The plan assumes an answer so the rest can be specific. Correct any of them and the affected section should be revised before implementation.

1. **First city.** Assumed Kolkata, because supply is recruited locally and the founder is there. Bengaluru and Pune have more hospital-at-home competitors and more published price cards.
2. **Distance fee.** The spec follows the stated rule: above 5 km, ₹20 times the full one-way driving distance. The alternative is ₹20 times only the kilometres past 5 km, which removes the cliff at 5.1 km. Round trip is a third option and would double every number.
3. **Workforce.** Assumed a marketplace of verified independents, plus a small paid backup pool for no-shows. A fully employed model is Portea’s cost structure.
4. **Clinical line in the first release.** Assumed helpers, general nurses, and a doctor visit. Assumed no ICU, no equipment rental, and no procedures beyond the nurse skill tags that a clinical advisor signs.
5. **Payer.** Assumed the paying account is often an adult child, with the patient as a profile. If every booking is the patient themselves, the dual profile can wait.

Counsel and a chartered accountant still need to confirm GST, TDS on caregiver payouts, and how long KYC video is retained. Those are not product opinions.
