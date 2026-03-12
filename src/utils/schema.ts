import type {
  AggregateOffer,
  Brand,
  Offer,
  OpeningHoursSpecification,
  Product,
  PropertyValue,
  UnitPriceSpecification,
} from "schema-dts";
import type {
  FaqItem,
  FeaturedServiceItem,
  HoursDay,
  HoursWeek,
  YextImageField,
} from "../types/yext";

export function toSchemaNumber(val: unknown): number | undefined {
  if (val === null || val === undefined) return undefined;
  if (typeof val === "number" && Number.isFinite(val)) return val;
  if (typeof val === "string") {
    const cleaned = val.trim().replace(/\s/g, "").replace(",", ".");
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : undefined;
  }
  return undefined;
}

export function stripHtmlForSchema(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<\/(p|div|br|tr|li|h\d)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseOffersFromHtmlPricingTable(
  html?: string,
  fallbackCurrency = "EUR",
  url?: string
) {
  if (!html || typeof window === "undefined") {
    return { offers: [] as Offer[], rowImages: [] as string[] };
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const table = doc.querySelector("table");
    if (!table) return { offers: [] as Offer[], rowImages: [] as string[] };

    const rows = Array.from(table.querySelectorAll("tbody tr"));
    if (rows.length <= 1) return { offers: [] as Offer[], rowImages: [] as string[] };

    const offers: Offer[] = [];
    const rowImages: string[] = [];

    for (const row of rows.slice(1)) {
      const cells = Array.from(row.querySelectorAll("th, td"));
      if (cells.length < 5) continue;

      const rowImage = cells[0]?.querySelector("img")?.getAttribute("src");
      if (rowImage) rowImages.push(rowImage);

      const name = (cells[1]?.textContent || "").trim();
      const thickness = (cells[2]?.textContent || "").trim();
      const width = (cells[3]?.textContent || "").trim();
      const price = toSchemaNumber((cells[4]?.textContent || "").trim());

      if (price === undefined) continue;

      const unitSpec: UnitPriceSpecification = {
        "@type": "UnitPriceSpecification",
        unitText: "m²",
      };

      offers.push({
        "@type": "Offer",
        name: [name || undefined, thickness ? `${thickness} mm` : undefined, width ? `${width} mm` : undefined]
          .filter(Boolean)
          .join(" • "),
        price,
        priceCurrency: fallbackCurrency,
        availability: "https://schema.org/InStock",
        ...(url ? { url } : {}),
        priceSpecification: unitSpec,
      });
    }

    return { offers, rowImages };
  } catch {
    return { offers: [] as Offer[], rowImages: [] as string[] };
  }
}

export function buildOpeningHoursSpecification(hours?: HoursWeek): OpeningHoursSpecification[] {
  if (!hours) return [];

  return Object.entries(hours)
    .map(([day, value]) => {
      const typedHours = value as HoursDay | undefined;
      const interval = typedHours?.openIntervals?.[0];
      if (!interval?.start || !interval?.end) return null;

      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: day.charAt(0).toUpperCase() + day.slice(1).toLowerCase(),
        opens: interval.start,
        closes: interval.end,
      } as OpeningHoursSpecification;
    })
    .filter((value): value is OpeningHoursSpecification => Boolean(value));
}

export function buildProductSchema(
  item: FeaturedServiceItem,
  brand: Brand,
  pageUrl?: string
): Product | null {
  if (!item.name) return null;

  const detailedHtml =
    typeof item.richTextDescriptionV2?.html === "string"
      ? item.richTextDescriptionV2.html
      : typeof item.c_serviceDetailedDescription === "string"
      ? item.c_serviceDetailedDescription
      : item.c_serviceDetailedDescription?.html;

  const description = item.description || (detailedHtml ? stripHtmlForSchema(detailedHtml) : undefined);
  const currency = item.price?.currency || item.price?.currencyCode || item.c_currency || "EUR";
  const mainImage =
    item.primaryPhoto?.url ||
    item.primaryPhoto?.image?.url ||
    item.c_mainServicePhoto?.url ||
    item.c_mainServicePhoto?.image?.url;
  const galleryImages =
    (Array.isArray(item.photoGallery) ? item.photoGallery : [])
      .map((photo: YextImageField) => photo.image?.url)
      .filter((url): url is string => Boolean(url));
  const parsedOffers = parseOffersFromHtmlPricingTable(detailedHtml, currency, pageUrl);
  const explicitPrice = toSchemaNumber(item.price?.value);
  const explicitOffer =
    explicitPrice !== undefined
      ? ({
          "@type": "Offer",
          price: explicitPrice,
          priceCurrency: currency,
          availability: "https://schema.org/InStock",
          ...(pageUrl ? { url: pageUrl } : {}),
        } as Offer)
      : undefined;

  const offerList = parsedOffers.offers.length > 0 ? parsedOffers.offers : explicitOffer ? [explicitOffer] : [];

  let offers: Offer | AggregateOffer | undefined;
  if (offerList.length === 1) {
    offers = offerList[0];
  } else if (offerList.length > 1) {
    const prices = offerList
      .map((offer) => (typeof offer.price === "number" ? offer.price : toSchemaNumber(offer.price)))
      .filter((price): price is number => typeof price === "number");

    offers = {
      "@type": "AggregateOffer",
      priceCurrency: currency,
      lowPrice: prices.length ? Math.min(...prices) : undefined,
      highPrice: prices.length ? Math.max(...prices) : undefined,
      offerCount: offerList.length,
      offers: offerList,
    };
  }

  const documentUrl = item.c_documentUpload?.url || item.c_documentUpload?.sourceUrl;
  const additionalProperty: PropertyValue[] = [
    { "@type": "PropertyValue", name: "Material", value: "Wood" },
    { "@type": "PropertyValue", name: "Category", value: "Construction materials" },
    ...(documentUrl
      ? [{ "@type": "PropertyValue", name: "Product document", value: documentUrl } as PropertyValue]
      : []),
  ];

  return {
    "@type": "Product",
    name: item.name,
    ...(description ? { description } : {}),
    image: [mainImage, ...galleryImages, ...parsedOffers.rowImages].filter(
      (image): image is string => Boolean(image)
    ),
    brand,
    category: "Wood products for construction",
    material: "Wood",
    ...(additionalProperty.length ? { additionalProperty } : {}),
    ...(offers ? { offers } : {}),
  };
}

export function buildFaqMainEntity(faqs?: FaqItem[]) {
  return (Array.isArray(faqs) ? faqs : [])
    .map((faq) => {
      const question = faq.question || faq.name;
      const answer =
        faq.c_faqContent ||
        faq.answer ||
        (typeof faq.answerV2?.html === "string" ? stripHtmlForSchema(faq.answerV2.html) : undefined);

      if (!question || !answer) return null;
      return {
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      };
    })
    .filter(Boolean);
}
