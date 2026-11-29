"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { inr, type Quote, type Provider } from "@oluren/domain";

const STORAGE_KEY = "oluren-booking";
const states = ["Requested", "Accepted", "En route", "Arrived", "Completed"] as const;

type Booking = {
  provider: Provider;
  serviceTitle: string;
  hours: number;
  quote: Quote;
  city: string;
  state: (typeof states)[number];
};

export function VisitView() {
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    setBooking(JSON.parse(raw) as Booking);
  }, []);

  const advance = () => {
    if (!booking) return;
    const index = states.indexOf(booking.state);
    const next = states[Math.min(index + 1, states.length - 1)];
    const updated = { ...booking, state: next };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setBooking(updated);
  };

  if (!booking) {
    return (
      <div className="card max-w-xl">
        <p className="headline">No visit yet.</p>
        <p className="body-sm muted mt-3">Book a caregiver and the receipt will land here.</p>
        <Link href="/book" className="btn btn-primary mt-6">
          Book a visit
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_320px]">
      <div>
        <p className="body-sm muted">
          {booking.serviceTitle} · requested in {booking.city}
        </p>
        <h2 className="display-md mt-2">{booking.provider.name}</h2>
        <ol className="mt-8 flex flex-wrap gap-2">
          {states.map((state) => {
            const reached = states.indexOf(state) <= states.indexOf(booking.state);
            return (
              <li key={state} className={reached ? "pill pill-on" : "pill"}>
                {state}
              </li>
            );
          })}
        </ol>
        <p className="body-sm muted mt-6 max-w-lg">
          Arrived means the caregiver is inside about 150 metres of the house and you have read them a door code. Live location runs only while they are on the way.
        </p>
        <button type="button" onClick={advance} className="btn btn-primary mt-6">
          Advance the visit
        </button>
      </div>
      <aside className="card" style={{ padding: 32 }}>
        <p className="eyebrow">Paid</p>
        <p className="headline mt-3">{inr(booking.quote.customerPaysInr)}</p>
        <p className="body-sm muted mt-4">Caregiver receives {inr(booking.quote.caregiverReceivesInr)}</p>
        <p className="body-sm muted">Travel included {inr(booking.quote.travelInr)}</p>
        <p className="body-sm muted">Oluren keeps {inr(booking.quote.platformKeepsInr)}</p>
      </aside>
    </div>
  );
}
