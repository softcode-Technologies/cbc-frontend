// Editable brand settings (currently the header logo), managed in the admin's
// Branding section and served from GET /api/site-settings.

import { apiGet, apiConfigured } from "./api";

export type SiteSettings = {
  logo_url: string | null;
};

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!apiConfigured) return { logo_url: null };
  try {
    return await apiGet<SiteSettings>("/api/site-settings");
  } catch {
    return { logo_url: null };
  }
}
