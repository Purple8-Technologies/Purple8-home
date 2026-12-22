import DocIntelExample from "@/components/DocIntelExample";
import Link from "next/link";
import BrandShell from "@/components/revamp/BrandShell";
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
        <DocIntelExample />
        <h2 className="mt-10 text-2xl font-semibold">Check your results</h2>
        <ul className="my-5 list-disc space-y-3 pl-5 leading-relaxed">
          <li>Review the returned entities. Check that the currency stays with the amount and the date refers to the payment deadline.</li>
          <li>Check the relationship direction against the clause. Swap the company names and run it again. The payer and payee should switch.</li>
        </ul>
        <p>For real contracts, check amendments, exceptions and conditional language with a reviewer before using extracted fields in a workflow.</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link href="/products/docintel/api/" className="underline">Explore the extraction API</Link>
        </div>
      </article>
    </BrandShell>
  );
}
