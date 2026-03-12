import type { RichTextNode, RichTextV2, YextAddress } from "../types/yext";

export function formatAddress(address?: YextAddress): string {
  if (!address) return "";

  return [
    address.line1,
    address.line2,
    address.city,
    address.postalCode,
    address.localizedCountryName,
  ]
    .filter(Boolean)
    .join(", ");
}

export function getFirstRichTextText(content?: RichTextV2): string {
  const root = content?.json?.root;
  if (!root) return "";

  const queue: RichTextNode[] = [root];

  while (queue.length > 0) {
    const node = queue.shift();
    if (!node) continue;
    if (typeof node.text === "string" && node.text.trim()) {
      return node.text;
    }
    if (Array.isArray(node.children)) {
      queue.push(...node.children);
    }
  }

  return "";
}
