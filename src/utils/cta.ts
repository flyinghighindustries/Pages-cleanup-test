import type { YextCtaField } from "../types/yext";

export function getCtaLabel(cta?: YextCtaField, fallback = "Küsi pakkumist"): string {
  return cta?.label || cta?.text || fallback;
}

export function getCtaHref(cta?: YextCtaField, fallback = "#kontakt"): string {
  if (!cta?.linkType) return fallback;

  if (cta.linkType === "URL" && cta.url) {
    return cta.url;
  }

  if (cta.linkType === "Phone" && cta.phone) {
    return `tel:${cta.phone}`;
  }

  if (cta.linkType === "Email" && cta.email) {
    return `mailto:${cta.email}`;
  }

  return fallback;
}

export function hasCtaValue(cta?: YextCtaField): boolean {
  return Boolean(cta?.label || cta?.text || cta?.url || cta?.phone || cta?.email);
}
