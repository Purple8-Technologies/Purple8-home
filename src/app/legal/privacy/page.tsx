import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Purple8, Inc. collects, uses, shares, retains, and protects information across purple8.ai, self-hosted software, Cloud Sandbox, and MCP integrations.",
  path: "/legal/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalDoc
      title="Privacy Policy"
      subtitle="How Purple8, Inc. handles information for purple8.ai, Purple8 software, Cloud Sandbox, and MCP integrations."
      effective="December 15, 2026"
      version="1.2"
    >
      <blockquote>
        <strong>The short version.</strong> Purple8 has two deployment models.
        With self-hosted Purple8, your operational data stays inside your own
        deployment. With Purple8 Cloud Sandbox or another hosted service we
        operate, the content you choose to store is processed in an isolated
        tenant to provide that service. We do not sell personal information or
        use your content to train foundation models.
      </blockquote>

      <h2>1. Who we are</h2>
      <p>
        This Privacy Policy is issued by Purple8, Inc., a Delaware corporation
        (&ldquo;Purple8&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
        &ldquo;our&rdquo;). It applies to purple8.ai, Purple8-operated hosted
        services, Cloud Sandbox, and our MCP integrations (together, the
        &ldquo;Services&rdquo;).
      </p>

      <h2>2. Operational data and deployment models</h2>
      <p>
        <strong>Self-hosted software.</strong> Purple8 AI Engine and Purple8
        DocIntel run in your own environment. The content you ingest, index, and
        query is processed inside that deployment. Purple8 does not receive or
        have access to that operational data. If you configure a third-party
        model provider, data flows directly from your deployment to that
        provider under its terms.
      </p>
      <p>
        <strong>Cloud Sandbox and hosted services.</strong> When you use a
        Purple8-operated sandbox or hosted tenant, we process the graph data,
        documents, prompts, tool inputs, and query results you choose to send or
        store so we can provide the service. This includes anonymous MCP agent
        sandboxes. Hosted sandbox data is isolated by tenant and is not used to
        train foundation models.
      </p>
      <p>
        <strong>MCP clients.</strong> When you use Purple8 through ChatGPT,
        Codex, or another MCP client, that client processes your prompts and
        tool calls under its own privacy terms. Purple8 receives only the data
        the client sends to the MCP server and returns only the data needed for
        the requested tool operation.
      </p>

      <h2>3. Categories of personal data we collect</h2>
      <ul>
        <li>
          <strong>Account and registration data</strong> - name, work email,
          company, and selected plan.
        </li>
        <li>
          <strong>Sandbox identity data</strong> - verified email when you claim
          a sandbox, a generated agent identity for anonymous sessions, tenant
          identifiers, IP address, user agent, and session metadata.
        </li>
        <li>
          <strong>User content</strong> - graph records, documents, embeddings,
          prompts, tool inputs, and query results that you choose to process or
          store in a hosted service.
        </li>
        <li>
          <strong>Billing data</strong> - transaction confirmation and limited
          billing metadata. Stripe processes payment details; we do not store
          full card numbers.
        </li>
        <li>
          <strong>Licence and activation data</strong> - licence key, tier,
          expiry, and non-content metadata needed to validate entitlement.
        </li>
        <li>
          <strong>Support and communications</strong> - messages you send us
          and our replies.
        </li>
        <li>
          <strong>Usage and security data</strong> - pages viewed, approximate
          region, request logs, and security events used to operate and protect
          the Services.
        </li>
      </ul>

      <h2>4. Purposes for using personal data</h2>
      <ul>
        <li>To provide, authenticate, secure, and maintain the Services.</li>
        <li>To execute the MCP tools and workflows you request.</li>
        <li>To create and manage accounts, tenants, API keys, and licences.</li>
        <li>To process payments and provide receipts.</li>
        <li>To prevent abuse, investigate security incidents, and enforce limits.</li>
        <li>To provide support and send service or transactional messages.</li>
        <li>To meet legal, tax, and accounting obligations.</li>
      </ul>
      <p>
        We do not sell personal information, use it for advertising profiles,
        or use hosted customer content to train foundation models.
      </p>

      <h2>5. Categories of recipients</h2>
      <p>
        We share personal data only as needed to operate the Services and meet
        legal obligations, with appropriate contractual protections:
      </p>
      <ul>
        <li>
          <strong>Infrastructure providers</strong> - Amazon Web Services for
          hosted compute, storage, and logs; GitHub Pages for static website
          hosting; and Fly.io for the Command Center, including sandbox
          registration and hosted account services.
        </li>
        <li>
          <strong>Payment providers</strong> - Stripe for billing and fraud
          prevention.
        </li>
        <li>
          <strong>Email and support providers</strong> - providers that deliver
          transactional email and host support communications.
        </li>
        <li>
          <strong>Model providers</strong> - only when you configure or invoke
          them, such as Amazon Bedrock, OpenAI, Anthropic, or Google. Their
          processing is governed by their own terms.
        </li>
        <li>
          <strong>Professional advisers and authorities</strong> - where needed
          for legal process, to protect rights and safety, or to meet legal
          obligations.
        </li>
      </ul>

      <h2>6. Legal bases</h2>
      <p>
        Where applicable law requires a legal basis, we rely on performance of a
        contract, our legitimate interests in securing and improving the
        Services, consent where requested, and compliance with legal obligations.
      </p>

      <h2>7. International transfers</h2>
      <p>
        Purple8 is based in the United States. Where personal data is
        transferred internationally, we use appropriate safeguards, such as
        Standard Contractual Clauses where required.
      </p>

      <h2>8. Data retention timelines</h2>
      <ul>
        <li>
          <strong>Cloud Sandbox and MCP sandboxes</strong> - live data is
          scheduled for deletion 30 days after creation while on the free
          sandbox plan, including graph data and associated API keys. This
          applies whether or not the sandbox has been claimed.
        </li>
        <li>
          <strong>Paid hosted tenants</strong> - hosted documents and graph
          data are retained while the subscription is active and after
          cancellation until you delete the content or request account
          deletion. Cancellation alone does not delete them. We may retain
          specific records longer where required by law or subject to a legal
          hold.
        </li>
        <li>
          <strong>Hosted backups</strong> - encrypted daily snapshots are
          retained for 14 days for disaster recovery. After data is deleted
          from live storage, residual copies remain only in snapshots already
          created and age out within 14 days. As a result, free sandbox data is
          normally removed from live storage within 30 days and from backups
          within 44 days of creation.
        </li>
        <li>
          <strong>Hosted security and request logs</strong> - retained for up
          to 90 days unless needed for an active security investigation.
        </li>
        <li>
          <strong>Account, licence, and billing records</strong> - retained
          while the account is active and as needed for legal, tax, and
          accounting requirements, then deleted or anonymised.
        </li>
        <li>
          <strong>Support communications</strong> - retained while needed to
          resolve the request and maintain an appropriate service history.
        </li>
      </ul>

      <h2>9. Your controls and rights</h2>
      <p>
        Depending on where you live, you may have rights to access, correct,
        delete, or port your personal information, object to or restrict certain
        processing, and withdraw consent. You can also revoke API keys, reset a
        sandbox, delete hosted content, or request account deletion. Contact{" "}
        <a href="mailto:privacy@purple8.ai">privacy@purple8.ai</a> to exercise
        these controls. You may also complain to your local data protection
        authority.
      </p>

      <h2>10. Security</h2>
      <p>
        We use technical and organisational measures appropriate to the data we
        hold, including tenant isolation, encryption at rest, RBAC, audit
        controls, and scoped API keys. You remain responsible for configuring
        access controls and for the content you choose to send to a hosted
        service or third-party model provider.
      </p>

      <h2>11. Children</h2>
      <p>
        The Services are not directed to children under 16, and we do not
        knowingly collect personal information from them.
      </p>

      <h2>12. Changes</h2>
      <p>
        We may update this policy and will post the revised version here with a
        new effective date. Material changes will be communicated where
        appropriate.
      </p>

      <h2>13. Contact</h2>
      <p>
        Questions about this policy or your information? Contact{" "}
        <a href="mailto:privacy@purple8.ai">privacy@purple8.ai</a>.
      </p>
    </LegalDoc>
  );
}
