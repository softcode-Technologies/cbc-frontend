// Editable brand settings (header logo, homepage hero), managed in the admin's
// Branding section and served from GET /api/site-settings.

import { apiGet, apiConfigured } from "./api";

export type SiteSettings = {
  logo_url: string | null;
  hero_image_url: string | null;
  hero_title: string | null;
  hero_subtitle: string | null;
};

const emptySettings: SiteSettings = {
  logo_url: null,
  hero_image_url: null,
  hero_title: null,
  hero_subtitle: null,
};

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!apiConfigured) return emptySettings;
  try {
    return { ...emptySettings, ...(await apiGet<SiteSettings>("/api/site-settings")) };
  } catch {
    return emptySettings;
  }
}
