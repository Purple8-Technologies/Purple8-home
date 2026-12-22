import Link from "next/link";
import BrandShell from "@/components/revamp/BrandShell";
import DocIntelWorkspaceLink from "@/components/DocIntelWorkspaceLink";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Extract entities and relationships from PDF contracts",
  path: "/products/docintel/entity-extraction/",
  description: "Follow a sample contract from PDF text to named parties, dates and payment relationships. Try DocIntel in your browser or explore its API.",
});

export default function EntityExtraction() {
  return (
    <BrandShell>
      <article className="mx-auto max-w-4xl px-5 py-16">
        <Link href="/products/docintel/" className="text-[var(--p8-accent)]">← DocIntel</Link>
        <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl">Extract entities and relationships from PDF contracts</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">A contract might name two companies and one amount. To build a payment reminder, you also need to know who owes whom, how much and when.</p>
        <div className="my-8 grid gap-4 sm:grid-cols-2">
          <section className="rounded-2xl border border-[var(--p8-border)] p-6">
            <h2 className="font-semibold text-[var(--p8-accent)]">Sample clause</h2>
            <blockquote className="mt-5 font-serif text-2xl leading-relaxed">“Aster Works shall pay Fern Supply GBP 4,800 by 30 June 2027.”</blockquote>
          </section>
          <section className="rounded-2xl bg-[var(--p8-hover)] p-6">
            <h2 className="font-semibold">Illustrative review fields</h2>
            <dl className="mt-3">
              {Object.entries({Payer: "Aster Works", Payee: "Fern Supply", Amount: "GBP 4,800", Deadline: "30 June 2027"}).map(([label, value]) => (
                <div key={label} className="flex flex-wrap justify-between gap-2 border-b border-[var(--p8-border)] py-2"><dt>{label}</dt><dd className="font-semibold">{value}</dd></div>
              ))}
            </dl>
          </section>
        </div>
        <p className="text-sm text-[var(--p8-muted)]">This fictional example shows what to check. Actual entity labels and relationships vary with the document and model.</p>
        <h2 className="mt-10 text-2xl font-semibold">Try the clause in DocIntel</h2>
        <ol className="my-5 list-decimal space-y-3 pl-5 leading-relaxed">
          <li>Save the clause as a PDF. Sign in to the free sandbox and upload the file.</li>
          <li>Review the returned entities. Check that the currency stays with the amount and the date refers to the payment deadline.</li>
          <li>Check the relationship direction against the clause. Swap the company names and run it again. The payer and payee should switch.</li>
        </ol>
        <p>For real contracts, check amendments, exceptions and conditional language with a reviewer before using extracted fields in a workflow.</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <DocIntelWorkspaceLink view="playground" className="rounded-full bg-[var(--p8-button)] px-6 py-3 font-semibold text-white">Open DocIntel</DocIntelWorkspaceLink>
          <Link href="/products/docintel/api/" className="underline">Explore the extraction API</Link>
        </div>
      </article>
    </BrandShell>
  );
}
