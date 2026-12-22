"use client";

import { useState } from "react";
import { currentCampaign } from "./Campaign";
import DocIntelWorkspaceLink from "./DocIntelWorkspaceLink";

const fields = [
  ["Payer", "Aster Works", "Aster Works must make the payment."],
  ["Payee", "Fern Supply", "Fern Supply receives the payment."],
  ["Amount", "GBP 4,800", "Keep the currency and amount together."],
  ["Deadline", "30 June 2027", "The word “by” identifies the payment deadline."],
];

export default function DocIntelExample() {
  const [active, setActive] = useState(0);

  function trackDownload() {
    const { plausible } = window as Window & {
      plausible?: (name: string, options: { props: Record<string, string> }) => void;
    };
    plausible?.("DocIntel Sample Click", { props: Object.fromEntries(currentCampaign()) });
  }

  function phrase(index: number) {
    return <span className={active === index ? "whitespace-nowrap rounded bg-violet-200 text-violet-950 underline decoration-violet-600 underline-offset-4" : "whitespace-nowrap"}>{fields[index][1]}</span>;
  }

  return (
    <section aria-label="Interactive contract example" className="mx-auto my-8 max-w-4xl text-left">
      <div className="overflow-hidden rounded-3xl border border-[var(--p8-border)] bg-[var(--p8-surface)] shadow-sm">
        <div className="grid md:grid-cols-2">
          <div className="flex flex-col gap-5 bg-[var(--p8-hover)] p-5 sm:p-8">
            <h2 className="text-sm font-semibold">Payment agreement · Sample PDF</h2>
            <blockquote className="font-serif text-2xl leading-relaxed sm:text-3xl sm:leading-relaxed">
              {phrase(0)} shall pay {phrase(1)} {phrase(2)} by {phrase(3)}.
            </blockquote>
            <p aria-live="polite" className="mt-auto min-h-10 text-sm">{fields[active][2]}</p>
          </div>
          <div className="p-5 sm:p-8">
            <h2 className="font-semibold">Illustrative fields</h2>
            <p className="mb-3 mt-1 text-sm text-[var(--p8-muted)]">Select a field to highlight its source.</p>
            {fields.map(([label, value], index) => (
              <button key={label} type="button" aria-pressed={active === index}
                onClick={() => setActive(index)}
                className="flex min-h-12 w-full cursor-pointer flex-wrap items-center justify-between gap-1 rounded-xl border border-transparent px-3 text-sm hover:bg-[var(--p8-hover)] aria-pressed:border-[var(--p8-accent)] aria-pressed:bg-[var(--p8-hover)]">
                <span>{label}</span><strong>{value}</strong>
              </button>
            ))}
          </div>
        </div>
        <div className="border-t border-[var(--p8-border)] p-5 sm:p-7">
          <p className="text-sm text-[var(--p8-muted)]">This fictional example is hand-labelled. To compare it with a live extraction, download the PDF, sign in to the free sandbox, upload the file and select <strong>Extract</strong>. Results may vary.</p>
          <div className="mt-5 flex flex-col gap-3 text-center text-sm font-semibold sm:flex-row">
            <a href="/samples/payment-agreement.pdf" download onClick={trackDownload} className="rounded-full border border-[var(--p8-accent)] px-6 py-3 hover:bg-[var(--p8-hover)]">Download sample PDF ↓</a>
            <DocIntelWorkspaceLink view="playground" className="rounded-full bg-[var(--p8-button)] px-6 py-3 text-white hover:opacity-90">Open DocIntel →</DocIntelWorkspaceLink>
          </div>
        </div>
      </div>
    </section>
  );
}
