import * as React from "react";
import { JsonLd } from "react-schemaorg";
import type {
  Brand,
  FAQPage,
  GeoCoordinates,
  LocalBusiness,
  OfferCatalog,
  PostalAddress,
  Product,
  PropertyValue,
} from "schema-dts";
import type { LocationDocument, YextImageField } from "../types/yext";
import {
  buildFaqMainEntity,
  buildOpeningHoursSpecification,
  buildProductSchema,
} from "../utils/schema";
import { getPageUrl, getSeoDescription } from "../utils/seo";

export interface SchemaProps {
  data?: LocationDocument;
}

const Schema = ({ data }: SchemaProps) => {
  const name = data?.name || "Forsten";
  const url = data ? getPageUrl(data) : undefined;
  const address = data?.address;
  const description = data ? getSeoDescription(data) : undefined;
  const email = data?.emails?.[0];
  const telephone = data?.mainPhone;
  const logo = data?.logo?.image?.url;
  const businessImages =
    (Array.isArray(data?.photoGallery) ? data.photoGallery : [])
      .map((photo: YextImageField) => photo.image?.url)
      .filter((image): image is string => Boolean(image));
  const socialLinks = [
    data?.facebookPageUrl,
    data?.instagramHandle ? `https://www.instagram.com/${data.instagramHandle}` : undefined,
  ].filter((item): item is string => Boolean(item));

  const geo =
    data?.yextDisplayCoordinate?.latitude && data?.yextDisplayCoordinate?.longitude
      ? ({
          "@type": "GeoCoordinates",
          latitude: Number(data.yextDisplayCoordinate.latitude),
          longitude: Number(data.yextDisplayCoordinate.longitude),
        } as GeoCoordinates)
      : undefined;

  const openingHoursSpecification = buildOpeningHoursSpecification(data?.hours);

  const identifiers: PropertyValue[] = [
    ...(data?.c_registrationCode
      ? [{ "@type": "PropertyValue", name: "Registration Code", value: data.c_registrationCode } as PropertyValue]
      : []),
    ...(data?.c_vatNumber ? [{ "@type": "PropertyValue", name: "VAT Number", value: data.c_vatNumber } as PropertyValue] : []),
  ];

  const brand: Brand = {
    "@type": "Brand",
    name,
    ...(logo ? { logo } : {}),
  };

  const products =
    (Array.isArray(data?.c_featuredServiceItems) ? data.c_featuredServiceItems : [])
      .map((item) => buildProductSchema(item, brand, url))
      .filter((product): product is Product => Boolean(product));

  const offerCatalog: OfferCatalog | undefined =
    products.length > 0
      ? {
          "@type": "OfferCatalog",
          name: "Wood products",
          itemListElement: products,
        }
      : undefined;

  const faqMainEntity = buildFaqMainEntity(data?.c_faqList);

  return (
    <>
      <JsonLd<LocalBusiness>
        item={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          additionalType: "https://schema.org/ManufacturingBusiness",
          name,
          ...(url ? { url, "@id": url } : {}),
          ...(description ? { description } : {}),
          ...(logo ? { logo } : {}),
          ...(businessImages.length ? { image: businessImages } : {}),
          ...(email ? { email } : {}),
          ...(telephone ? { telephone } : {}),
          ...(geo ? { geo } : {}),
          address: {
            "@type": "PostalAddress",
            streetAddress: address?.line1,
            addressLocality: address?.city,
            addressRegion: address?.region,
            postalCode: address?.postalCode,
            addressCountry: address?.countryCode,
          } as PostalAddress,
          ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
          ...(identifiers.length ? { identifier: identifiers } : {}),
          ...(socialLinks.length ? { sameAs: socialLinks } : {}),
          ...(offerCatalog ? { hasOfferCatalog: offerCatalog } : {}),
        }}
      />

      {faqMainEntity.length > 0 && (
        <JsonLd<FAQPage>
          item={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqMainEntity,
          }}
        />
      )}
    </>
  );
};

export default Schema;
