import { createContext, useContext, useEffect, useState } from "react";
import { fetchPublicSite } from "../api/public";
import type { PublicSite } from "../types";

const SiteContext = createContext<PublicSite | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [site, setSite] = useState<PublicSite | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchPublicSite()
      .then((data) => {
        setSite(data);
        document.documentElement.style.setProperty("--accent", data.settings.accent_color || "#6d5efc");
        document.title = data.settings.seo_title || data.settings.site_name;
      })
      .catch(() => setFailed(true));
  }, []);

  if (failed) {
    return <div className="loading-screen">The portfolio could not be loaded. Refresh the page.</div>;
  }

  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}

export function useSite() {
  return useContext(SiteContext);
}
