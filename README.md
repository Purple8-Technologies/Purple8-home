# Purple8 AI Engine and DocIntel

[Try DocIntel](https://www.purple8.ai/try/docintel/?utm_source=github&utm_medium=referral&utm_campaign=readme) to extract entities and relationships from documents. [Follow the AI Engine quickstart](https://www.purple8.ai/quickstart/?utm_source=github&utm_medium=referral&utm_campaign=readme) to build applications with graph, vector and full-text search in one process.

This repository contains the Purple8 marketing website. For agent integrations, start with the hosted MCP endpoints below.

## Hosted MCP servers

Purple8 publishes two hosted MCP servers. The tool counts below track the
product repositories' `main` branches; a live deployment can run a different
build, so its MCP `tools/list` response is authoritative.

| Server | Streamable HTTP endpoint | MCP tools | Source |
|---|---|---|---|
| **Purple8 Hyper Graph / AI Engine (v1.0.14)** | `https://core.purple8.ai/mcp` | 222 across 24 namespaces | [Server manifest](https://github.com/Purple8-Technologies/Purple8-home/blob/main/server.json) · [Discovery manifest](https://github.com/Purple8-Technologies/Purple8-home/blob/main/public/.well-known/mcp.json) |
| **Purple8 DocIntel (v0.12.7)** | `https://docintel.purple8.ai/mcp` | 13 | [DocIntel changelog](https://github.com/Purple8-Technologies/Purple8-DocIntel/blob/main/CHANGELOG.md) · [Hosted service](https://github.com/Purple8-Technologies/Purple8-home/blob/main/README.md#unified-docintel-workspace) |

Both also expose a legacy SSE endpoint at `/mcp/sse`. Hyper Graph accepts
`X-API-Key`, OAuth 2.1, or `Authorization: Bearer`; DocIntel accepts
`X-API-Key` or `Authorization: Bearer`.

## Getting Started

DocIntel Cloud pricing for new subscriptions is $100/month including 10,000
pages, then $0.01 per additional page. Included pages reset each billing month
without rollover. The Stripe usage lookup key is
`docintel_graduated_pages_monthly_v2`; existing subscriptions retain their
contracted prices.
The public pricing cards show the evaluation sandbox, monthly Cloud subscription,
prepaid PAYG at $0.015/page (not yet available), and custom Enterprise deployment.
Legacy Builder, Production and Growth DocIntel licenses are not offered for new
public checkout.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## DocIntel Cloud checkout rehearsal

DocIntel Cloud subscriptions use `docintel-graduated`: a monthly access item plus
graduated metered pages. New purchases require the signed-in DocIntel workspace,
with one subscription covering all projects in the account. Legacy Cloud
checkout links direct customers to that workspace without creating a session.
Stripe is the pricing source of truth; the display and
estimator in `src/lib/pricing.ts` must match its configured prices. The prepaid
usage-only option has no activation CTA until its balance gate is implemented.

The checkout success page uses the fulfilled product returned by Command
Center, not a query parameter, to distinguish Cloud API access from self-hosted
licences. It requires `product_tier` and active access for DocIntel Cloud, shows
`api_base_url` and the API documentation. It opens the unified DocIntel workspace
on that exact fulfilled endpoint, passing the key in a fragment (never a query
parameter). Missing endpoint configuration is shown explicitly.

## Unified DocIntel workspace

The DocIntel product page links to the service-hosted `/try` UI, with Playground,
Your account, Connections, API keys & access, and Usage & billing.
`/try/docintel/` now explains the same sign-in -> upload -> review journey instead
of collecting an email and sending a sandbox key. Existing emailed keys still
work through the secondary key-connection link.
Hyper Graph's start paths are unchanged. `NEXT_PUBLIC_DOCINTEL_WORKSPACE_URL`
can select the rehearsal endpoint at build time; it defaults to
`https://docintel.purple8.ai/try`. Do not point a rehearsal at production processing.
Both current `docintel-graduated` and legacy `docintel-payg` checkout links lead
to signed-in workspace billing; neither starts anonymous Stripe checkout.
The self-hosted Community edition is distinct from the hosted sandbox.

Workspace links carry the selected day/night theme in a non-secret query
parameter. Both sites consume that choice before paint and retain the shared
`p8-theme` preference on their respective origins. No iframe, cross-origin
processing call or relaxed CORS policy is needed.

Deploy the matching DocIntel workspace assets and website together before
exposing Cloud activation. Checkout still requires the Command Center Cloud
endpoint and graduated Stripe prices. Customer sign-in and project/key
provisioning are handled by DocIntel and Command Center. Prepaid payments and an in-workspace billable-usage dashboard remain unavailable.
Invoices, payment-method changes and subscription cancellation use the signed-in
workspace's Stripe billing portal, not a public email-based customer lookup.
Command Center requires a dedicated `STRIPE_DOCINTEL_PORTAL_CONFIGURATION`;
see its README for required features and safe activation. Do not advertise the
portal as deployed until Command Center and the DocIntel relay/UI are released.
Set DocIntel's `SERVER__WORKSPACE_WEBSITE_URL` to this website's origin and
enable `SERVER__WORKSPACE_CHECKOUT_ENABLED` only when checkout is ready.
For other plans, the bootstrap sends the selected theme to Command Center and accepts only
HTTPS Stripe-hosted checkout URLs, preserving their complete fragments.

For browser tests, mock the Command Center response with synthetic keys. Do not
put real keys in screenshots, fixtures, or logs. Local preview origins must be
explicitly allowed by the test billing service's CORS configuration; do not
weaken live CORS for a preview. Browser-supplied Stripe return URLs remain
restricted to the approved website hosts. Subscription cancellation uses the
server-configured Cloud workspace; success uses the configured website.
A local preview does not change those deployment settings.

Validate changes with `npm run build && npm run test:launch`. The latter checks
exported DocIntel pages, plan routing, graduated-price boundaries and self-hosted
vs hosted CTAs. CI and the Pages build run these checks before publishing.
For local browser checks, serve `out/` with an existing static server rather than
`next start`. A successful local build does not deploy the website or complete a
Stripe transaction.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
