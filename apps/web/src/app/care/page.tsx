import Link from "next/link";
import { Shell } from "@/components/chrome";

const rows = [
  {
    role: "Helper",
    card: "card card-helper",
    does: "Bathing, meals, mobility, company, medicine reminders.",
    doesNot: "Injections, IV lines, catheters, dressings.",
  },
  {
    role: "Nurse",
    card: "card card-nurse",
    does: "Clinical tasks that match a verified licence and a prescription on the booking.",
    doesNot: "Work a helper was asked to do, or anything off the skill list.",
  },
  {
    role: "Doctor",
    card: "card card-doctor",
    does: "A home visit. The commission is about 10%, and never more than ₹149.",
    doesNot: "A 12-hour bedside shift.",
  },
];

export default function CarePage() {
  return (
    <Shell>
      <main className="page section">
        <p className="eyebrow">For caregivers</p>
        <h1 className="display-lg mt-3 max-w-3xl">You see the split before you accept.</h1>
        <p className="body-lg muted mt-4 max-w-2xl">
          Helpers keep about 88% of the care fee. Nurses keep 85%. Doctors keep all but a small flat fee. The travel rupees are yours in full. Oluren does not take a subscription from you.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rows.map((row) => (
            <article key={row.role} className={row.card}>
              <h2 className="card-title">{row.role}</h2>
              <p className="body-sm mt-4">{row.does}</p>
              <p className="body-sm mt-3 opacity-80">{row.doesNot}</p>
            </article>
          ))}
        </div>
        <div className="card mt-12" style={{ borderRadius: 24, padding: 48 }}>
          <p className="body-lg">The phone app uses the same rules on Android and iOS.</p>
          <Link href="/book" className="btn btn-primary mt-6">
            See the family side
          </Link>
        </div>
      </main>
    </Shell>
  );
}
