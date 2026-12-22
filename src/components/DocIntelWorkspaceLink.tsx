"use client";

import { currentCampaign } from "./Campaign";
import type { MouseEvent, ReactNode } from "react";

const WORKSPACE_URL = process.env.NEXT_PUBLIC_DOCINTEL_WORKSPACE_URL ||
  "https://docintel.purple8.ai/try";

type Props = {
  children: ReactNode;
  className?: string;
  view?: "playground" | "account" | "connections" | "api" | "billing";
  href?: string;
};

export default function DocIntelWorkspaceLink({ children, className, view, href = WORKSPACE_URL }: Props) {
  const url = new URL(href);
  if (view) url.searchParams.set("view", view);

  function prepareLink(event: MouseEvent<HTMLAnchorElement>) {
    const target = new URL(url.href);
    const theme = document.documentElement.dataset.p8Theme;
    if (theme === "day" || theme === "night") target.searchParams.set("theme", theme);
    if (view === "playground" && target.origin === new URL(WORKSPACE_URL).origin) {
      const tags = currentCampaign();
      tags.forEach((value, key) => target.searchParams.set(key, value));
      if (event.type === "click" || (event.type === "auxclick" && event.button === 1)) {
        const { plausible } = window as Window & {
          plausible?: (name: string, options: { props: Record<string, string> }) => void;
        };
        plausible?.("DocIntel Playground Click", { props: Object.fromEntries(tags) });
      }
    }
    event.currentTarget.href = target.href;
  }

  return (
    <a href={url.href} className={className} rel="noreferrer"
      onClick={prepareLink} onAuxClick={prepareLink} onContextMenu={prepareLink}>
      {children}
    </a>
  );
}
