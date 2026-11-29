"use client";

import { useState } from "react";

const steps = [
  {
    title: "Location",
    body: "A pin and a typed address. This pin is what the travel fee is measured from.",
  },
  {
    title: "ID proof",
    body: "Passport, driving licence, voter ID, or PAN. An Aadhaar number is not stored.",
  },
  {
    title: "Live video",
    body: "A blink, plus a second challenge that changes every session: a head turn, or four digits read aloud.",
  },
  {
    title: "Same frame",
    body: "The clip continues with that same ID held beside the face. A separate photo of the card does not pass.",
  },
];

export function KycFlow() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const current = steps[step];

  if (done) {
    return (
      <div className="card max-w-2xl" style={{ padding: 32 }}>
        <p className="eyebrow">Recorded</p>
        <h2 className="headline mt-3">A person still reviews every caregiver.</h2>
        <p className="body-lg muted mt-4">
          A first helper booking can start with a lighter check. A nurse, a doctor, or an overnight stay needs all four steps before anyone is sent to the house. Video stays in a private store in Mumbai.
        </p>
      </div>
    );
  }

  return (
    <div>
      <ol className="flex flex-wrap gap-2">
        {steps.map((item, index) => (
          <li key={item.title} className={index === step ? "pill pill-on" : "pill"}>
            {index + 1}. {item.title}
          </li>
        ))}
      </ol>
      <div className="mt-10 max-w-xl">
        <h2 className="display-md">{current.title}</h2>
        <p className="body-lg muted mt-4">{current.body}</p>
        <button
          type="button"
          onClick={() => {
            if (step === steps.length - 1) setDone(true);
            else setStep(step + 1);
          }}
          className="btn btn-primary mt-8"
        >
          {step === steps.length - 1 ? "Finish this check" : "This step is done"}
        </button>
      </div>
    </div>
  );
}
