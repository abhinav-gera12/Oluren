import Link from "next/link";
import { quoteVisit, inr } from "@oluren/domain";
import { Shell } from "@/components/chrome";

const sample = quoteVisit({ role: "nurse", hourlyRate: 400, hours: 3, distanceKm: 12 });

const roles = [
  {
    title: "Helper",
    card: "card card-helper",
    body: "Bathing, meals, mobility, company, and medicine reminders. No injections, no dressings.",
  },
  {
    title: "Nurse",
    card: "card card-nurse",
    body: "Vitals, wound care, and injections when a prescription is on the booking.",
  },
  {
    title: "Doctor",
    card: "card card-doctor",
    body: "A consultation at the house. A visit, not a 12-hour shift, and not an ICU.",
  },
];

export default function HomePage() {
  return (
    <Shell>
      <main>
        <section className="page section grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow">Home care across India</p>
            <h1 className="display-xl mt-4 max-w-3xl">Someone qualified, at the door.</h1>
            <p className="body-lg muted mt-6 max-w-xl">
              Oluren is how a family books a helper, a nurse, or a doctor at home. You pay once. After the visit, their share and the full travel fee reach their bank account.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book" className="btn btn-primary">
                Book a visit
              </Link>
              <Link href="/kyc" className="btn btn-secondary">
                See the identity steps
              </Link>
            </div>
            <p className="body-sm muted mt-8 max-w-lg">
              At 5 km or under, travel is free. Above 5 km, you pay ₹20 for every kilometre of the whole one-way drive. That amount is paid in full to the caregiver. A trip over ₹300 asks you to confirm the number again.
            </p>
          </div>
          <aside className="card">
            <p className="eyebrow">A sample receipt</p>
            <h2 className="headline mt-3">Nurse, 3 hours, 12 km</h2>
            <dl className="mt-6 space-y-3">
              <Row label="Care, 3 × ₹400" value={inr(sample.careInr)} />
              <Row label="Travel, 12 × ₹20" value={inr(sample.travelInr)} accent />
              <Row label="Platform fee, 5%" value={inr(sample.platformFeeInr)} />
              <Row label="You pay" value={inr(sample.customerPaysInr)} strong />
              <Row label="Nurse receives" value={inr(sample.caregiverReceivesInr)} />
              <Row label="Oluren keeps" value={inr(sample.platformKeepsInr)} />
            </dl>
            <p className="caption muted mt-6">
              Gateway fees come out of Oluren’s ₹240. A family membership is a separate charge and does not reduce the nurse’s amount.
            </p>
          </aside>
        </section>

        <section className="page section pt-0">
          <p className="eyebrow">Roles</p>
          <h2 className="display-lg mt-3 max-w-3xl">Three kinds of care. One receipt.</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {roles.map((role) => (
              <article key={role.title} className={role.card}>
                <h3 className="card-title">{role.title}</h3>
                <p className="body-sm mt-3">{role.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page section pt-0">
          <div className="card" style={{ borderRadius: 24, padding: 48 }}>
            <p className="eyebrow">Cities</p>
            <h2 className="display-md mt-3 max-w-3xl">Open in every city. Staffed where the nurses are.</h2>
            <p className="body-lg muted mt-4 max-w-2xl">
              A family in any state can request a visit. If nobody verified is close, Oluren says so. The first hiring push is Delhi NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, and Pune.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Delhi NCR", "Mumbai", "Bengaluru", "Hyderabad", "Chennai", "Kolkata", "Pune"].map((city) => (
                <span key={city} className="pill">
                  {city}
                </span>
              ))}
            </div>
            <Link href="/book" className="btn btn-primary mt-8">
              Book a visit
            </Link>
          </div>
        </section>
      </main>
    </Shell>
  );
}

function Row({ label, value, accent, strong }: { label: string; value: string; accent?: boolean; strong?: boolean }) {
  return (
    <div className={`body-sm flex items-baseline justify-between gap-4 ${strong ? "row-line pt-3 text-base font-semibold" : ""}`}>
      <dt className="muted">{label}</dt>
      <dd className={accent ? "font-semibold text-[#14c6cb]" : "text-white"}>{value}</dd>
    </div>
  );
}
