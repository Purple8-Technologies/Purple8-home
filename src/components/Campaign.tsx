"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

let campaign = new URLSearchParams();

export function currentCampaign() {
  const query = new URLSearchParams(window.location.search);
  const tags = new URLSearchParams();
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
    const value = query.get(key);
    if (value && /^[a-z0-9_-]{1,64}$/i.test(value)) tags.set(key, value);
  }
  return tags.size ? tags : campaign;
}

// Retain campaign codes only during client-side navigation. No cookies or storage.
export default function Campaign() {
  const path = usePathname();
  useEffect(() => { campaign = currentCampaign(); }, [path]);
  return null;
}
