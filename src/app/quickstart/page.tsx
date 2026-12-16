import type { Metadata } from "next";
import { FACTS as F } from "@/lib/facts";
import Link from "next/link";
import CopyButton from "@/components/CopyButton";
import { ClassicShell } from "@/components/revamp/BrandShell";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Install Purple8 - Docker Quickstart",
  description:
    "Install Purple8 AI Engine in one command. The one-click script installs Docker if needed, pulls the Developer image, starts the container, and opens the admin console. Manual Docker steps included.",
  path: "/quickstart",
});

/**
 * Developer / Docker install page - the destination for "Full quickstart →" on
 * the activation success screen and in the license-delivery email
 * (_DEVELOPER_QUICKSTART_URL in purple8-command-center).
 *
 * Server component (mostly static) so it exports cleanly to the GitHub Pages
 * static build; the only client island is <CopyButton>.
 */

const INSTALL_SH = "curl -fsSL https://www.purple8.ai/install.sh | bash";
const INSTALL_PS1 = "irm https://www.purple8.ai/install.ps1 | iex";
const PULL_CMD = "docker pull ghcr.io/purple8-technologies/purple8-graph:developer";
const RUN_CMD = `docker run -d \\
  --name purple8 \\
  -p 8100:8100 \\
  -v purple8-data:/data \\
  ghcr.io/purple8-technologies/purple8-graph:developer`;

// DocIntel - free Community edition (no license key). Needs an LLM key for the
// extraction pipeline, and points its emit callback at your Purple8 graph.
const DOCINTEL_RUN_CMD = `docker run -d \\
  --name purple8-docintel \\
  -p 8200:8200 \\
  -e LLM__API_KEY="sk-..." \\
  -e GRAPH__BASE_URL="http://host.docker.internal:8100" \\
  ghcr.io/purple8-technologies/purple8-docintel:developer`;

const CURL_MCP = `curl -X POST http://localhost:8100/mcp \\
  -H "X-API-Key: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "jsonrpc": "2.0",
    "method": "tools/call",
    "id": 1,
    "params": {
      "name": "graph.counts",
      "arguments": {}
    }
  }'`;

const CLAUDE_CODE_CMD = `claude mcp add purple8 --transport http "http://localhost:8100/mcp?profile=starter" \\
  --header "X-API-Key: YOUR_API_KEY"`;

const CLAUDE_DESKTOP_CFG = `{
  "mcpServers": {
    "purple8-graph": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "http://localhost:8100/mcp?profile=starter",
        "--header",
        "X-API-Key:YOUR_API_KEY"
      ]
    }
  }
}`;

const CURSOR_CFG = `{
  "mcpServers": {
    "purple8-graph": {
      "url": "http://localhost:8100/mcp?profile=starter",
      "headers": { "X-API-Key": "YOUR_API_KEY" }
    }
  }
}`;

const VSCODE_CFG = `{
  "servers": {
    "purple8-graph": {
      "type": "http",
      "url": "http://localhost:8100/mcp?profile=starter",
      "headers": { "X-API-Key": "YOUR_API_KEY" }
    }
  }
}`;

const CODEX_CFG = `[mcp_servers.purple8]
url = "http://localhost:8100/mcp?profile=starter"
http_headers = { "X-API-Key" = "YOUR_API_KEY" }`;

function CommandBlock({ code }: { code: string }) {
  return (
    <div className="group relative mt-3">
      <pre className="overflow-x-auto rounded-lg border border-gray-700 bg-black px-4 py-3 pr-24 text-sm text-purple-200">
        <code>{code}</code>
      </pre>
      <div className="absolute right-2 top-2">
        <CopyButton text={code} />
      </div>
    </div>
  );
}

export default function QuickstartPage() {
  return (
    <ClassicShell>
    <main id="main-content" className="min-h-screen px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-10">
          <a
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-300"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to purple8.ai
          </a>
          <p className="text-sm font-medium uppercase tracking-wide text-purple-400">
            Developers &amp; AI Agents - Cloud Playground, Cloud SaaS ($49/mo HA) &amp; Local Docker
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Start Building with Purple8 in 10 Seconds
          </h1>
          <p className="mt-3 text-gray-400">
            Purple8 AI Engine is your entire application backend in one engine - graph,
            vector, relational tables, document &amp; full-text storage, a built-in RAG pipeline, a{" "}
            {F.mcpTools}-tool MCP server, stateful workflows, auth, and encryption. Connect immediately
            to the <strong className="text-white">Zero-Install Cloud Sandbox ($0)</strong>, launch in production on{" "}
            <strong className="text-white">Purple8 Cloud SaaS with Full HA ($49/mo)</strong>, or run{" "}
            <strong className="text-white">Self-Hosted via Docker</strong> (free up to 50K nodes, no license key required).
          </p>
        </div>

        {/* ── Option 0: Instant Cloud Playground & Cloud SaaS (Zero Docker Install) ── */}
        <section className="mb-10 rounded-2xl border border-purple-600/60 bg-gradient-to-b from-purple-950/40 to-[#11111b] p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-semibold text-white">
              Fastest · 0 Install
            </span>
            <h2 className="text-lg font-semibold text-white">
              Connect an AI Agent Instantly to Purple8 Cloud (No Docker Required)
            </h2>
          </div>
          <p className="mt-3 text-sm text-gray-300">
            Point Claude Code, Cursor, VS Code Copilot, or OpenAI Codex directly at the hosted Cloud Sandbox MCP endpoint.
            Mint a server-issued sandbox key, then configure your MCP client with it. Discovery methods are public; tool calls require OAuth 2.1 or the dedicated key:
          </p>
          <div className="mt-4">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
              1. Dedicated Sandbox Key + Authenticated MCP Endpoint
            </p>
            <CommandBlock
              code={`# Mint a dedicated 30-day sandbox API key (p8g_...) in <50ms with zero email wait:
curl -s -X POST https://core.purple8.ai/sandbox/instant

# Connect Claude Code with the returned server-issued key:
claude mcp add purple8 --transport http "https://core.purple8.ai/mcp?profile=starter" \
  --header "X-API-Key: <api_key>"`}
            />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/try/graph/"
              className="rounded-full bg-purple-600 px-5 py-2 text-xs font-semibold text-white hover:bg-purple-500"
            >
              Open Cloud Sandbox →
            </Link>
            <Link
              href="/pricing/"
              className="rounded-full border border-purple-500 px-5 py-2 text-xs font-semibold text-purple-300 hover:bg-purple-950/50"
            >
              Upgrade to Builder ($39/mo) or Production ($149/mo HA) →
            </Link>
            <a
              href="/mcp-tools.json"
              className="rounded-full border border-gray-700 px-5 py-2 text-xs font-semibold text-gray-300 hover:border-purple-500"
            >
              View All {F.mcpTools} MCP Tool Schemas (JSON) →
            </a>
          </div>
        </section>

        {/* ── One-click local install ── */}
        <section className="mb-12 rounded-2xl border border-purple-700/50 bg-gradient-to-b from-purple-950/30 to-[#11111b] p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-purple-600 px-3 py-0.5 text-xs font-semibold text-white">
              Self-Hosted Local Dev ($0)
            </span>
            <h2 className="text-lg font-semibold text-white">One-click local Docker install (Up to 50K nodes free)</h2>
          </div>
          <p className="mt-3 text-sm text-gray-400">
            One command does everything: it installs Docker if you don&rsquo;t
            have it, pulls the image, starts the container, and opens the console.
            Safe to re-run - it never deletes your data.
          </p>

          <div className="mt-5">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
              macOS &amp; Linux
            </p>
            <CommandBlock code={INSTALL_SH} />
          </div>

          <div className="mt-5">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
              Windows (PowerShell)
            </p>
            <CommandBlock code={INSTALL_PS1} />
          </div>

          {/* What the script does - flow diagram */}
          <div className="mt-7">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
              What the script does
            </p>
            <div className="mt-3 overflow-x-auto">
              <svg
                viewBox="0 0 720 96"
                role="img"
                aria-label="Install flow: install Docker, pull image, run container, open console"
                className="h-auto w-full min-w-[640px]"
              >
                <defs>
                  <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                    <path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed" />
                  </marker>
                </defs>
                {[
                  { x: 8, t: "1 · Install", s: "Docker" },
                  { x: 188, t: "2 · Pull", s: "image" },
                  { x: 368, t: "3 · Run", s: "container :8100" },
                  { x: 548, t: "4 · Open", s: "console" },
                ].map((n, i) => (
                  <g key={n.t}>
                    <rect
                      x={n.x}
                      y={20}
                      width={156}
                      height={56}
                      rx={12}
                      fill="#11111b"
                      stroke={i === 3 ? "#7c3aed" : "#3f3f46"}
                    />
                    <text x={n.x + 78} y={46} textAnchor="middle" fill="#e4e4e7" fontSize="13" fontWeight="600">
                      {n.t}
                    </text>
                    <text x={n.x + 78} y={64} textAnchor="middle" fill="#a1a1aa" fontSize="12">
                      {n.s}
                    </text>
                    {i < 3 && (
                      <line
                        x1={n.x + 156}
                        y1={48}
                        x2={n.x + 180}
                        y2={48}
                        stroke="#7c3aed"
                        strokeWidth="2"
                        markerEnd="url(#arrow)"
                      />
                    )}
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <p className="mt-5 text-xs text-gray-500">
            Prefer to read before you run?{" "}
            <a
              href="https://www.purple8.ai/install.sh"
              className="text-purple-400 underline"
              target="_blank"
              rel="noreferrer"
            >
              View install.sh
            </a>{" "}
            ·{" "}
            <a
              href="https://www.purple8.ai/install.ps1"
              className="text-purple-400 underline"
              target="_blank"
              rel="noreferrer"
            >
              View install.ps1
            </a>
            . The script only pulls the public image - nothing phones home.
          </p>
        </section>

        {/* ── Architecture diagram ── */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-white">One container, your whole backend</h2>
          <p className="mt-2 text-sm text-gray-400">
            Everything below runs inside the single <code className="text-purple-200">purple8</code>{" "}
            container on port <code className="text-purple-200">8100</code> - replacing the stack
            you&rsquo;d normally wire together yourself.
          </p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-gray-800 bg-[#0c0c14] p-5">
            <svg
              viewBox="0 0 720 300"
              role="img"
              aria-label="Purple8 architecture: your frontend talks to one Purple8 container that replaces 20+ services"
              className="h-auto w-full min-w-[660px]"
            >
              <defs>
                <marker id="arrow2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#a855f7" />
                </marker>
              </defs>

              {/* Your frontend */}
              <rect x="12" y="118" width="150" height="64" rx="12" fill="#11111b" stroke="#3f3f46" />
              <text x="87" y="146" textAnchor="middle" fill="#e4e4e7" fontSize="14" fontWeight="600">Your frontend</text>
              <text x="87" y="166" textAnchor="middle" fill="#a1a1aa" fontSize="12">React · Vue · any</text>

              {/* Arrow to container */}
              <line x1="162" y1="150" x2="214" y2="150" stroke="#a855f7" strokeWidth="2" markerEnd="url(#arrow2)" />
              <text x="188" y="140" textAnchor="middle" fill="#71717a" fontSize="10">HTTP / MCP</text>

              {/* Purple8 container */}
              <rect x="220" y="26" width="488" height="248" rx="18" fill="#160f24" stroke="#7c3aed" strokeWidth="1.5" />
              <text x="240" y="52" fill="#c4b5fd" fontSize="13" fontWeight="700">Purple8 · one container · :8100</text>

              {[
                "Graph engine", "Vector search", "Document store",
                "Full-text", "Hybrid RAG", "Journey / workflows",
                `MCP server (${F.mcpTools})`, "Auth + RBAC", "AES-256 encryption",
                "LCNC console", "Multi-tenancy", "Durable writes",
              ].map((label, i) => {
                const col = i % 3;
                const row = Math.floor(i / 3);
                const x = 240 + col * 156;
                const y = 68 + row * 46;
                return (
                  <g key={label}>
                    <rect x={x} y={y} width={144} height={34} rx={8} fill="#1e1633" stroke="#4c1d95" />
                    <text x={x + 72} y={y + 22} textAnchor="middle" fill="#ddd6fe" fontSize="11.5">{label}</text>
                  </g>
                );
              })}

              {/* Replaces strip */}
              <text x="12" y="238" fill="#71717a" fontSize="11" fontWeight="600">Replaces</text>
              <text x="12" y="258" fill="#52525b" fontSize="11">Postgres · Pinecone · Neo4j</text>
              <text x="12" y="274" fill="#52525b" fontSize="11">LangChain · Airflow · Auth0 · Elastic</text>
            </svg>
          </div>
        </section>

        {/* ── Manual install ── */}
        <section className="mb-6">
          <h2 className="text-xl font-semibold text-white">Prefer to do it by hand?</h2>
          <p className="mt-2 text-sm text-gray-400">
            Three commands. You just need Docker 20.10+ (Docker Desktop on
            macOS/Windows, Docker Engine on Linux) and ~2&nbsp;GB free RAM.
          </p>
        </section>

        <section className="mb-8">
          <h3 className="text-base font-semibold text-white">
            <span className="mr-2 text-purple-400">1.</span> Pull the image
          </h3>
          <CommandBlock code={PULL_CMD} />
        </section>

        <section className="mb-8">
          <h3 className="text-base font-semibold text-white">
            <span className="mr-2 text-purple-400">2.</span> Start the container
          </h3>
          <p className="mt-2 text-sm text-gray-400">
            Port <code className="text-purple-200">8100</code> serves the REST API,
            MCP server, and admin console; the volume persists your data across
            restarts. The free Developer edition runs up to 50,000 nodes with{" "}
            <strong className="text-white">no license key required</strong> (only pass{" "}
            <code className="text-purple-300">-e PURPLE8_LICENSE_JWT=&quot;...&quot;</code> when
            unlocking a Commercial or Enterprise license).
          </p>
          <CommandBlock code={RUN_CMD} />
        </section>

        <section className="mb-8">
          <h3 className="text-base font-semibold text-white">
            <span className="mr-2 text-purple-400">3.</span> Open the console
          </h3>
          <p className="mt-2 text-sm text-gray-400">
            Once the container is healthy, open the built-in admin console:
          </p>
          <CommandBlock code={"http://localhost:8100/lcnc"} />
          <p className="mt-3 text-sm text-gray-400">
            Check it&rsquo;s running with{" "}
            <code className="text-purple-200">docker logs -f purple8</code>, or hit{" "}
            <code className="text-purple-200">http://localhost:8100/health</code>.
          </p>
        </section>

        {/* ── Step 4 - MCP / agent connection ── */}
        <section id="connect-agent" className="mb-12 scroll-mt-24">
          <h3 className="text-base font-semibold text-white">
            <span className="mr-2 text-purple-400">4.</span> Connect an AI agent or coding tool
          </h3>
          <p className="mt-2 text-sm text-gray-400">
            Purple8 exposes an MCP server at{" "}
            <code className="text-purple-200">http://localhost:8100/mcp</code>.
            No separate SDK or plugin needed - any MCP-capable client connects
            with that URL and an API key. You can also call the {F.mcpTools} tools directly
            from your browser without any client at all.
          </p>

          {/* Get an API key callout */}
          <div className="mt-4 rounded-xl border border-purple-900/40 bg-purple-950/20 px-4 py-3 text-sm text-gray-400">
            <span className="font-semibold text-purple-300">Get your API key first -</span>{" "}
            open the admin console at{" "}
            <code className="text-purple-200">http://localhost:8100/lcnc/api-keys</code>,
            create a key, and copy it. Paste it in place of{" "}
            <code className="text-purple-200">YOUR_API_KEY</code> in every snippet below.
          </div>

          {/* Sub-sections */}
          <div className="mt-8 space-y-8">

            {/* 4a - Try it directly in the browser */}
            <div>
              <p className="text-sm font-semibold text-white mb-1">
                Option A - Try it directly in your browser
              </p>
              <p className="text-sm text-gray-400 mb-3">
                The MCP Console is built into every Purple8 container. Open it,
                pick any of the {F.mcpTools} tools, fill in the arguments, and run - no
                client installation, no code.
              </p>
              <div className="rounded-xl border border-purple-700/40 bg-[#0d0d16] px-4 py-3 text-sm">
                <span className="text-purple-300 font-mono">http://localhost:8100/lcnc</span>
                <span className="text-gray-500"> → </span>
                <span className="text-gray-300">MCP Console → Try It</span>
              </div>
              <p className="mt-3 text-sm text-gray-500">
                Or call any tool directly over HTTP with{" "}
                <code className="text-purple-200">curl</code>:
              </p>
              <CommandBlock code={CURL_MCP} />
              <p className="mt-2 text-xs text-gray-600">
                A successful response returns a JSON object with a{" "}
                <code className="text-gray-400">result</code> field containing
                node and edge counts. If you see that, the MCP server is live.
              </p>
            </div>

            {/* 4b - Claude Code */}
            <div>
              <p className="text-sm font-semibold text-white mb-1">
                Option B - Claude Code (CLI)
              </p>
              <p className="text-sm text-gray-400 mb-3">
                One command registers Purple8 as an MCP server in your Claude
                Code session. After this, Claude can call all {F.mcpTools} tools from any
                conversation.
              </p>
              <CommandBlock code={CLAUDE_CODE_CMD} />
              <p className="mt-2 text-xs text-gray-600">
                Verify it worked: ask Claude{" "}
                <em>&ldquo;Call graph.counts and tell me how many nodes are in the database.&rdquo;</em>
              </p>
            </div>

            {/* 4c - Claude Desktop */}
            <div>
              <p className="text-sm font-semibold text-white mb-1">
                Option C - Claude Desktop
              </p>
              <p className="text-sm text-gray-400 mb-3">
                Connect Claude Desktop to your running container or Cloud Sandbox using{" "}
                <code className="text-purple-200">mcp-remote</code> in{" "}
                <code className="text-purple-200">claude_desktop_config.json</code>, or use{" "}
                <strong className="text-gray-400">Settings → Connectors → Add custom connector</strong>{" "}
                with your <code className="text-purple-200">https://&lt;host&gt;/mcp?profile=starter</code> URL.
              </p>
              <div className="mb-2 rounded-md bg-[#0d0d16] border border-gray-800 px-3 py-2 text-xs text-gray-500">
                <span className="font-semibold text-gray-400">macOS: </span>
                <code>~/Library/Application Support/Claude/claude_desktop_config.json</code>
                <br />
                <span className="font-semibold text-gray-400">Windows: </span>
                <code>%APPDATA%\Claude\claude_desktop_config.json</code>
              </div>
              <CommandBlock code={CLAUDE_DESKTOP_CFG} />
            </div>

            {/* 4d - Cursor */}
            <div>
              <p className="text-sm font-semibold text-white mb-1">
                Option D - Cursor
              </p>
              <p className="text-sm text-gray-400 mb-3">
                Add to your Cursor MCP config file (
                <code className="text-purple-200">~/.cursor/mcp.json</code>
                ) or via Cursor Settings → MCP → Add Server:
              </p>
              <CommandBlock code={CURSOR_CFG} />
            </div>

            {/* 4e - VS Code (GitHub Copilot) */}
            <div>
              <p className="text-sm font-semibold text-white mb-1">
                Option E - VS Code / GitHub Copilot
              </p>
              <p className="text-sm text-gray-400 mb-3">
                Add to your VS Code{" "}
                <code className="text-purple-200">.vscode/mcp.json</code>{" "}
                (workspace) or{" "}
                <code className="text-purple-200">settings.json</code>{" "}
                (user-level):
              </p>
              <CommandBlock code={VSCODE_CFG} />
              <p className="mt-2 text-xs text-gray-600">
                After adding, open the Copilot Chat panel, switch to{" "}
                <strong className="text-gray-400">Agent mode</strong>, and Purple8
                tools will appear in the tool list.
              </p>
            </div>

            {/* 4f - OpenAI Codex */}
            <div>
              <p className="text-sm font-semibold text-white mb-1">
                Option F - OpenAI Codex
              </p>
              <p className="text-sm text-gray-400 mb-3">
                Codex reads MCP servers from{" "}
                <code className="text-purple-200">~/.codex/config.toml</code>.
                Add the Purple8 bridge there:
              </p>
              <CommandBlock code={CODEX_CFG} />
              <p className="mt-2 text-xs text-gray-600">
                Restart Codex after saving. Purple8&rsquo;s {F.mcpTools} tools will be
                available in every Codex session automatically.
              </p>
            </div>

          </div>

          {/* Remote deployment note */}
          <div className="mt-6 rounded-xl border border-gray-800 bg-[#0d0d16] px-4 py-3 text-sm text-gray-500">
            <span className="font-semibold text-gray-400">Hosted on AWS, Fly, Kubernetes, or Purple8 SaaS?</span>{" "}
            Replace <code className="text-gray-400">http://localhost:8100</code> with
            your instance&rsquo;s HTTPS URL (e.g.{" "}
            <code className="text-gray-400">https://graph.acme.com/mcp</code>) and use an
            API key created on <em>that</em> instance (<code className="text-gray-400">/lcnc/api-keys</code>).
            Nothing is installed locally for URL-based clients; for the stdio bridge, pass{" "}
            <code className="text-gray-400">--url https://graph.acme.com</code>. Self-hosting? Set{" "}
            <code className="text-gray-400">P8G_PUBLIC_URL</code>, terminate TLS, disable proxy
            buffering on <code className="text-gray-400">/mcp</code>, and raise LB idle timeouts to ≥300&nbsp;s.{" "}
            <Link href="/quickstart/docker-quickstart/" className="text-purple-400 underline">
              Cloud deploy guide →
            </Link>
          </div>
        </section>

        {/* What you get */}
        <section className="mb-10 rounded-2xl border border-purple-900/40 bg-[#11111b] p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-white">
            What&rsquo;s in the Developer edition
          </h2>
          <div className="mt-4 grid gap-3 text-sm text-gray-400 sm:grid-cols-2">
            <div>• Graph + vector + document + full-text engine</div>
            <div>• Built-in RAG pipeline (hybrid retrieval)</div>
            <div>• MCP server - {F.mcpTools} tools</div>
            <div>• Journey Engine (workflows, SLA, HITL, audit)</div>
            <div>• LCNC admin console</div>
            <div>• AES-256-GCM encryption at rest</div>
            <div>• 50K nodes, 1 MCP agent (free tier)</div>
            <div>• Perpetual license - no expiry</div>
          </div>
        </section>

        {/* ── Add DocIntel (optional) ── */}
        <section id="add-docintel" className="mb-10 rounded-2xl border border-violet-900/40 bg-gradient-to-b from-violet-950/20 to-[#11111b] p-6 sm:p-8 scroll-mt-24">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-violet-600 px-3 py-0.5 text-xs font-semibold text-white">
              Optional
            </span>
            <h2 className="text-lg font-semibold text-white">
              Add Purple8 DocIntel - turn any document into graph knowledge
            </h2>
          </div>
          <p className="mt-3 text-sm text-gray-400">
            DocIntel is a separate microservice that parses {F.docFormats} formats (PDF,
            Office, HTML, images, CAD &amp; BIM), extracts entities and
            relationships, and emits them straight into your Purple8 graph. The{" "}
            <span className="text-violet-300">Community edition is free</span> -
            no license key, no expiry. It only needs an LLM API key for the
            extraction pipeline.
          </p>

          <div className="mt-5">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
              Run DocIntel (Community edition)
            </p>
            <CommandBlock code={DOCINTEL_RUN_CMD} />
            <p className="mt-3 text-sm text-gray-400">
              Port <code className="text-violet-200">8200</code> serves the
              document API. <code className="text-violet-200">GRAPH__BASE_URL</code>{" "}
              points DocIntel&rsquo;s emit callback at the Purple8 container you
              started above (<code className="text-violet-200">host.docker.internal</code>{" "}
              reaches your host from inside Docker Desktop; on Linux use{" "}
              <code className="text-violet-200">--network host</code> or the
              container IP). Check health at{" "}
              <code className="text-violet-200">http://localhost:8200/health</code>.
            </p>
          </div>

          <div className="mt-6">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
              Send it a document
            </p>
            <CommandBlock
              code={
                "curl -X POST http://localhost:8200/process -F \"file=@contract.pdf\""
              }
            />
            <p className="mt-3 text-sm text-gray-400">
              Extracted entities land in your graph automatically. Contact{" "}
              <a href="mailto:sales@purple8.ai?subject=DocIntel%20Licensing" className="text-violet-400 underline">
                sales@purple8.ai
              </a>{" "}
              for Commercial and Enterprise self-hosted connectors (SharePoint, Confluence, S3).
            </p>
          </div>
        </section>

        {/* ── Complete 194-Tool MCP Catalog & App-Building Reference (For AI Agents & Developers) ── */}
        <section id="mcp-tool-catalog" className="mb-12 rounded-2xl border border-purple-800/40 bg-[#11111b] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
            Complete MCP Tool Catalog (194 Tools · 22 Namespaces)
          </p>
          <h2 className="mt-2 text-xl font-bold text-white">
            Inspect Every MCP Tool &amp; Schema (Even Without a Connected MCP Client)
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            AI agents and developers evaluating Purple8 can fetch the complete{" "}
            <code className="text-purple-200">tools/list</code> JSON Schema manifest over plain HTTP{" "}
            <code className="text-purple-200">GET</code> at{" "}
            <a href="/mcp-tools.json" className="font-mono text-purple-300 underline">
              https://www.purple8.ai/mcp-tools.json
            </a>{" "}
            or{" "}
            <a
              href="https://docs.graph.purple8.ai/guides/mcp"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-300 underline"
            >
              https://docs.graph.purple8.ai/guides/mcp
            </a>
            , or query the live Cloud Sandbox immediately at{" "}
            <code className="text-purple-200">https://core.purple8.ai/mcp?profile=starter</code>{" "}
            (no key required for <code className="text-purple-200">initialize</code> and{" "}
            <code className="text-purple-200">tools/list</code>; <code className="text-purple-200">tools/call</code>{" "}
            requires OAuth 2.1 or a server-issued key from{" "}
            <code className="text-purple-200">POST /sandbox/instant</code>).
          </p>

          <div className="mt-6 overflow-x-auto">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              How Application Features Map Directly to Purple8 MCP Tools (Zero Custom Backend Glue)
            </p>
            <table className="w-full text-left text-xs text-gray-300">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400">
                  <th className="py-2 pr-3">Application Capability</th>
                  <th className="py-2 px-3">Purple8 MCP Tools &amp; REST Endpoints</th>
                  <th className="py-2 pl-3">How Business Rules &amp; Security Are Enforced</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/70">
                <tr>
                  <td className="py-2 pr-3 font-medium text-white">Accounts, Contacts, Invoices &amp; Tasks (Transactional CRUD &amp; Tables)</td>
                  <td className="py-2 px-3 font-mono text-purple-200">
                    schema.define_node_type, schema.define_edge_type, schema.validate, graph.add_node, graph.update_node, graph.add_edge, graph.query, data.commit, data.get_table, data.query_table_rows
                  </td>
                  <td className="py-2 pl-3">
                    Required fields, data types, enums, and <code>immutable_properties</code> enforced at write time (<code>HTTP 422</code>) with WAL <code>fdatasync</code> durability.
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium text-white">Account Briefs, Grounded Search &amp; Citations</td>
                  <td className="py-2 px-3 font-mono text-purple-200">
                    graph.hybrid_search, graph.vector_search, graph.traverse, graph.semantic_query, rag.hybrid_query, rag.profile_collection, rag.tune_collection
                  </td>
                  <td className="py-2 pl-3">
                    Automatic Vector + BM25 Reciprocal Rank Fusion + multi-hop graph traversal scoped strictly to the caller&apos;s tenant and record permissions.
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium text-white">Follow-Up Workflows, SLAs &amp; Human Confirmation Gates</td>
                  <td className="py-2 px-3 font-mono text-purple-200">
                    journey.define, journey.start, journey.advance, journey.status, journey.sla_alerts, journey.list_hitl, journey.resolve_hitl, journey.audit
                  </td>
                  <td className="py-2 pl-3">
                    Stages with <code>requires_hitl: true</code> halt execution until a human approves via <code>journey.resolve_hitl</code>; every transition writes an immutable <code>ADVANCED_TO</code> audit edge.
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium text-white">Due-Date Reminders, Email &amp; Webhook Integrations</td>
                  <td className="py-2 px-3 font-mono text-purple-200">
                    scheduler.add_trigger, scheduler.list_triggers, egress.add_sink, egress.list_sinks, admin.smtp_status, admin.smtp_configure, data.ingest_file, data.ingest_text
                  </td>
                  <td className="py-2 pl-3">
                    Built-in cron/interval/CDC triggers, outbound SMTP email, HMAC-SHA256 signed webhooks with exponential backoff, and 70+ format document/email parsing via DocIntel.
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium text-white">Tenant Isolation, Scoped Agent Keys &amp; Compliance</td>
                  <td className="py-2 px-3 font-mono text-purple-200">
                    guardrails.evaluate, admin.audit_verify, admin.hold_place, admin.retention_set, admin.retention_sweep, admin.kms_status, admin.storage_scrub, soc.stats
                  </td>
                  <td className="py-2 pl-3">
                    Cryptographic per-tenant storage isolation, 4-tier RBAC, per-key <code>allowed_tools</code> &amp; <code>allowed_labels</code> allowlists, AES-256-GCM KMS, S3/GCS/Azure backups, and JSON/CSV/GraphML/N-Quads export.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer links */}
        <div className="flex flex-col items-center gap-4 border-t border-gray-800 pt-8 text-center">
          <p className="text-sm text-gray-400">
            Evaluate in the Cloud Sandbox:{" "}
            <Link href="/try/graph/" className="text-purple-400 underline">
              Try AI Engine
            </Link>{" "}
            ·{" "}
            <Link href="/try/docintel/" className="text-purple-400 underline">
              Try DocIntel
            </Link>
          </p>
          <p className="text-sm text-gray-400">
            Ready for VPC, On-Premise, Air-Gapped, or Cloud Marketplace licensing?{" "}
            <a href="mailto:sales@purple8.ai?subject=Purple8%20Licensing" className="text-purple-400 underline">
              Contact Us (sales@purple8.ai)
            </a>
          </p>
          <p className="text-xs text-gray-600">
            Lost your key?{" "}
            <Link href="/register/" className="text-purple-400 underline">
              Recover it here
            </Link>{" "}
            · Need help?{" "}
            <a href="mailto:support@purple8.ai" className="text-purple-400 underline">
              support@purple8.ai
            </a>
          </p>
        </div>
      </div>
    </main>
    </ClassicShell>
  );
}
