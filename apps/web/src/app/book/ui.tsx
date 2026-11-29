"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  catalogue,
  cities,
  inr,
  providersFor,
  quoteVisit,
  type Provider,
} from "@oluren/domain";

const STORAGE_KEY = "oluren-booking";

export function BookFlow() {
  const router = useRouter();
  const [city, setCity] = useState<string>(cities[5]);
  const [serviceId, setServiceId] = useState(catalogue[2].id);
  const [widen, setWiden] = useState(false);
  const [providerId, setProviderId] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const service = catalogue.find((item) => item.id === serviceId) ?? catalogue[0];
  const local = providersFor(service.role, city);
  const list = widen || local.length === 0 ? providersFor(service.role) : local;
  const showingAll = widen || local.length === 0;
  const provider = list.find((item) => item.id === providerId) ?? null;
  const quote = provider
    ? quoteVisit({
        role: provider.role,
        hourlyRate: provider.hourlyRate,
        hours: service.hours,
        distanceKm: provider.distanceKm,
      })
    : null;

  const empty = local.length === 0 && !widen;

  const pay = () => {
    if (!provider || !quote) return;
    if (quote.needsSecondConfirm && !confirmed) return;
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        provider,
        serviceTitle: service.title,
        hours: service.hours,
        quote,
        city,
        state: "Requested",
      }),
    );
    router.push("/visit");
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
      <div>
        <p className="eyebrow">Where</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {cities.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                setCity(name);
                setWiden(false);
                setProviderId(null);
                setConfirmed(false);
              }}
              className={city === name ? "pill pill-on" : "pill"}
            >
              {name}
            </button>
          ))}
        </div>

        <p className="eyebrow mt-12">What</p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {catalogue.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setServiceId(item.id);
                setProviderId(null);
                setConfirmed(false);
              }}
              className={`card text-left ${serviceId === item.id ? "card-lift" : ""}`}
            >
              <span className="card-title block">{item.title}</span>
              <span className="body-sm muted mt-2 block">{item.blurb}</span>
            </button>
          ))}
        </div>

        <p className="eyebrow mt-12">Who</p>
        {empty ? (
          <div className="card mt-3">
            <p className="headline">Nobody verified in {city} yet.</p>
            <p className="body-sm muted mt-3">
              Oluren will not invent a listing. You can look at caregivers in other cities, with the travel fee recalculated, or leave a callback for this pin code.
            </p>
            <button type="button" onClick={() => setWiden(true)} className="btn btn-primary mt-6">
              Show other cities
            </button>
          </div>
        ) : (
          <ul className="card mt-3 divide-y divide-[rgba(178,182,189,0.1)] p-0">
            {showingAll && local.length === 0 ? (
              <li className="body-sm muted px-6 py-4">Showing caregivers outside {city}. The fee uses their road distance.</li>
            ) : null}
            {list.map((person) => (
              <li key={person.id}>
                <ProviderRow
                  person={person}
                  selected={person.id === providerId}
                  onSelect={() => {
                    setProviderId(person.id);
                    setConfirmed(false);
                  }}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      <aside className="card h-fit lg:sticky lg:top-24" style={{ padding: 32 }}>
        <p className="eyebrow">Receipt</p>
        {provider && quote ? (
          <>
            <h2 className="headline mt-3">{provider.name}</h2>
            <p className="body-sm muted">
              {provider.city} · {provider.distanceKm} km · {service.hours} {service.hours === 1 ? "hour" : "hours"}
            </p>
            <dl className="mt-6 space-y-2">
              <Line label="Care" value={inr(quote.careInr)} />
              <Line label={quote.travelInr === 0 ? "Travel, within 5 km" : "Travel, whole distance"} value={inr(quote.travelInr)} accent={service.role} />
              <Line label="Platform fee" value={inr(quote.platformFeeInr)} />
              <Line label="You pay" value={inr(quote.customerPaysInr)} strong />
              <Line label="Caregiver receives" value={inr(quote.caregiverReceivesInr)} />
            </dl>
            {quote.needsSecondConfirm ? (
              <label className="body-sm mt-4 flex items-start gap-2">
                <input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} className="mt-1" />
                <span>I confirm the travel fee of {inr(quote.travelInr)}. It is above ₹300.</span>
              </label>
            ) : (
              <p className="caption muted mt-4">Travel at or under 5 km is ₹0. Above that, ₹20 times the whole one-way distance.</p>
            )}
            <button
              type="button"
              disabled={quote.needsSecondConfirm && !confirmed}
              onClick={pay}
              className={`btn btn-block mt-6 ${service.role === "helper" ? "btn-helper" : service.role === "nurse" ? "btn-nurse" : "btn-doctor"}`}
            >
              Pay {inr(quote.customerPaysInr)}
            </button>
          </>
        ) : (
          <p className="body-sm muted mt-4">Choose a caregiver to see the split before you pay.</p>
        )}
      </aside>
    </div>
  );
}

function ProviderRow({ person, selected, onSelect }: { person: Provider; selected: boolean; onSelect: () => void }) {
  const fee = useMemo(() => quoteVisit({ role: person.role, hourlyRate: person.hourlyRate, hours: 1, distanceKm: person.distanceKm }).travelInr, [person]);
  return (
    <button type="button" onClick={onSelect} className={`flex w-full items-start justify-between gap-4 px-6 py-4 text-left ${selected ? "bg-[#23262c]" : ""}`}>
      <span>
        <span className="block font-semibold">{person.name}</span>
        <span className="body-sm muted mt-1 block">
          {person.role} · {person.years} years · {person.rating} · {person.skills.join(", ")}
        </span>
      </span>
      <span className="body-sm shrink-0 text-right">
        <span className="block">{inr(person.hourlyRate)}/hr</span>
        <span className="block">{fee === 0 ? "No travel fee" : `${inr(fee)} travel`}</span>
        <span className="muted block">{person.distanceKm} km</span>
      </span>
    </button>
  );
}

function Line({ label, value, accent, strong }: { label: string; value: string; accent?: "helper" | "nurse" | "doctor"; strong?: boolean }) {
  const tone = accent === "helper" ? "text-[#00ca8e]" : accent === "nurse" ? "text-[#14c6cb]" : accent === "doctor" ? "text-[#c4a3ef]" : "";
  return (
    <div className={`body-sm flex justify-between gap-4 ${strong ? "row-line pt-2 font-semibold" : ""}`}>
      <dt className="muted">{label}</dt>
      <dd className={tone}>{value}</dd>
    </div>
  );
}
