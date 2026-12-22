import DocIntelExample from "@/components/DocIntelExample";
import Link from "next/link";
import BrandShell from "@/components/revamp/BrandShell";
import DocIntelWorkspaceLink from "@/components/DocIntelWorkspaceLink";

export default function TryDocIntelPage() {
  return (
    <BrandShell>
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <Link href="/products/docintel/" className="text-sm text-[var(--p8-accent)]">← About DocIntel</Link>
        <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">Try DocIntel in your browser</h1>
        <p className="mt-3 text-[var(--p8-muted)]">Explore a payment clause without an account. Sign in to process a non-confidential file in the sandbox. No API key or subscription required.</p>
        <DocIntelExample />
        <div className="mt-10 rounded-2xl border border-[var(--p8-border)] bg-[var(--p8-surface)] p-6">
          <h2 className="font-semibold">Your documents, your choice</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--p8-muted)]">
            Hosted document content and extraction results are held in memory for the processing
            session, not saved to document storage. Account, job, and billing metadata are retained
            separately. Selected AI providers may process content under their own policies.
            Use synthetic, non-confidential documents in the sandbox and download results before the session ends.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-[var(--p8-accent)]">
            <Link href="/legal/privacy/">Privacy policy</Link>
            <Link href="/legal/terms/">Terms</Link>
            <Link href="/quickstart/#add-docintel">Self-host DocIntel</Link>
          </div>
        </div>
        <p className="mt-6 text-sm text-[var(--p8-muted)]">
          Already have an emailed or integration key?{" "}
          <DocIntelWorkspaceLink view="api" className="text-[var(--p8-accent)] underline">
            Connect your existing key
          </DocIntelWorkspaceLink>
          .
        </p>
      </section>
    </BrandShell>
  );
}
