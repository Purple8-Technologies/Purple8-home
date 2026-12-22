import type { MetadataRoute } from "next";
import { activeRoles } from "@/lib/careers";
import { getAllMeta } from "@/lib/content";
import { SITE_ORIGIN } from "@/lib/seo";

// Force static generation so the sitemap is emitted as a file under
// `output: "export"` (GitHub Pages). Regenerates on every build so career
// routes stay in sync with src/lib/careers.ts.
export const dynamic = "force-static";

/**
 * Indexable marketing/content routes. Transactional & registration routes
 * (/register, /activate, /beta, /download, /checkout/*) are intentionally
 * excluded - they are marked noindex (see issue #8) and must not appear here.
 */
const STATIC_ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/products", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/purple8", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/purple8/agentic-process-automation", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/purple8/workflow-orchestration", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/purple8/rag-pipeline", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/purple8/multi-agent-systems", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/purple8/opinion-engine", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/purple8/scenario-simulation", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/purple8/quantum-optimisation", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/purple8/medical-research", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/purple8/ma-due-diligence", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/docintel", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/docintel/api", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products/hyper-graph", priority: 0.9, changeFrequency: "weekly" },
  { path: "/features", priority: 0.9, changeFrequency: "weekly" },
  { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
  { path: "/benchmarks", priority: 0.8, changeFrequency: "weekly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/try/docintel", priority: 0.8, changeFrequency: "monthly" },
  { path: "/architecture", priority: 0.7, changeFrequency: "monthly" },
  { path: "/products/docintel/entity-extraction", priority: 0.8, changeFrequency: "monthly" },
  { path: "/case-studies", priority: 0.7, changeFrequency: "weekly" },
  { path: "/quickstart", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/careers", priority: 0.6, changeFrequency: "weekly" },
  { path: "/support", priority: 0.5, changeFrequency: "monthly" },
  { path: "/legal/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/legal/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/legal/eula", priority: 0.3, changeFrequency: "yearly" },
  { path: "/legal/developer-agreement", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {

  const staticEntries = STATIC_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: path === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${path}`,
    changeFrequency,
    priority,
  }));

  const careerEntries = activeRoles.map((role) => ({
    url: `${SITE_ORIGIN}/careers/${role.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  const blogEntries = getAllMeta("blog").map((post) => ({
    url: `${SITE_ORIGIN}/blog/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : undefined,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const caseStudyEntries = getAllMeta("case-studies").map((study) => ({
    url: `${SITE_ORIGIN}/case-studies/${study.slug}`,
    lastModified: study.date ? new Date(study.date) : undefined,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const entries = [...staticEntries, ...careerEntries, ...blogEntries, ...caseStudyEntries];
  const unique = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of entries) {
    const url = entry.url.replace(/\/?$/, "/");
    unique.set(url, { ...entry, url });
  }
  return [...unique.values()];
}
