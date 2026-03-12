import type { LocationDocument } from "../types/yext";

export function getLocaleTag(localeCode?: string): string | undefined {
  if (!localeCode) return undefined;
  return localeCode.replace(/_/g, "-");
}

export function getPageUrl(document: LocationDocument): string | undefined {
  return document.landingPageUrl || document.websiteUrl;
}

export function getSeoDescription(document: LocationDocument): string | undefined {
  return document.description || document.c_heroDescription;
}
