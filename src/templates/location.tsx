import * as React from "react";
import {
  GetHeadConfig,
  GetPath,
  HeadConfig,
  Template,
  TemplateConfig,
  TemplateProps,
  TemplateRenderProps,
} from "@yext/pages";
import "../index.css";
import Favicon from "../assets/images/5870.png";
import Banner from "../components/Banner";
import Carousel from "../components/Carousel";
import ContentSplitSection from "../components/ContentSplitSection";
import ContactSection from "../components/ContactSection";
import Faqs from "../components/Faqs";
import Locations from "../components/Locations";
import PageLayout from "../components/PageLayout";
import Schema from "../components/Schema";
import Services from "../components/Services";
import What from "../components/What";
import { LOCATION_STREAM_FIELDS } from "../data/locationFields";
import type { LocationDocument } from "../types/yext";
import { buildLocationPageData } from "../utils/locationPage";
import { getLocaleTag, getPageUrl, getSeoDescription } from "../utils/seo";

export const config: TemplateConfig = {
  stream: {
    $id: "Location",
    filter: {
      entityIds: [YEXT_PUBLIC_LOCATION_ENTITY_ID],
    },
    fields: [...LOCATION_STREAM_FIELDS],
    localization: {
      locales: [YEXT_PUBLIC_LOCATION_LOCALE_CODE],
      primary: false,
    },
    transform: {
      replaceOptionValuesWithDisplayNames: ["c_backgroundColor"],
    },
  },
};

export const getPath: GetPath<TemplateProps> = ({ document }) =>
  (document as LocationDocument).slug || "index.html";

export const getHeadConfig: GetHeadConfig<TemplateRenderProps> = ({
  document,
  relativePrefixToRoot,
}): HeadConfig => {
  const typedDocument = document as LocationDocument;
  const canonicalUrl = getPageUrl(typedDocument);
  const localeTag = getLocaleTag(YEXT_PUBLIC_LOCATION_LOCALE_CODE);
  const metaDescription = getSeoDescription(typedDocument);
  const ogImage = typedDocument.photoGallery?.[0]?.image?.url || typedDocument.c_heroImage?.image?.url;
  const tags = [
    ...(metaDescription
      ? [
          {
            type: "meta" as const,
            attributes: {
              name: "description",
              content: metaDescription,
            },
          },
        ]
      : []),
    {
      type: "meta" as const,
      attributes: {
        property: "og:type",
        content: "website",
      },
    },
    {
      type: "meta" as const,
      attributes: {
        property: "og:title",
        content: typedDocument.name,
      },
    },
    ...(metaDescription
      ? [
          {
            type: "meta" as const,
            attributes: {
              property: "og:description",
              content: metaDescription,
            },
          },
        ]
      : []),
    ...(canonicalUrl
      ? [
          {
            type: "meta" as const,
            attributes: {
              property: "og:url",
              content: canonicalUrl,
            },
          },
        ]
      : []),
    ...(localeTag
      ? [
          {
            type: "meta" as const,
            attributes: {
              property: "og:locale",
              content: localeTag,
            },
          },
        ]
      : []),
    ...(ogImage
      ? [
          {
            type: "meta" as const,
            attributes: {
              property: "og:image",
              content: ogImage,
            },
          },
        ]
      : []),
    {
      type: "meta" as const,
      attributes: {
        name: "twitter:card",
        content: ogImage ? "summary_large_image" : "summary",
      },
    },
    {
      type: "meta" as const,
      attributes: {
        name: "twitter:title",
        content: typedDocument.name,
      },
    },
    ...(metaDescription
      ? [
          {
            type: "meta" as const,
            attributes: {
              name: "twitter:description",
              content: metaDescription,
            },
          },
        ]
      : []),
    ...(ogImage
      ? [
          {
            type: "meta" as const,
            attributes: {
              name: "twitter:image",
              content: ogImage,
            },
          },
        ]
      : []),
    ...(canonicalUrl
      ? [
          {
            type: "link" as const,
            attributes: {
              rel: "canonical",
              href: canonicalUrl,
            },
          },
          ...(localeTag
            ? [
                {
                  type: "link" as const,
                  attributes: {
                    rel: "alternate",
                    hreflang: localeTag,
                    href: canonicalUrl,
                  },
                },
              ]
            : []),
        ]
      : []),
    {
      type: "link" as const,
      attributes: {
        rel: "icon",
        type: "image/x-icon",
        href: relativePrefixToRoot + Favicon,
      },
    },
    {
      type: "link" as const,
      attributes: {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,200..1000;1,200..1000&display=swap",
      },
    },
  ];

  return {
    title: typedDocument.name,
    charset: "UTF-8",
    viewport: "width=device-width, initial-scale=1",
    tags,
  };
};

const Location: Template<TemplateRenderProps> = ({
  __meta,
  document,
}) => {
  const typedDocument = document as LocationDocument;
  const pageData = buildLocationPageData(typedDocument);

  return (
    <>
      <Schema data={typedDocument} />
      <PageLayout data={typedDocument} templateData={{ __meta, document }}>
        <Banner
          c_heroImage={pageData.banner.image}
          c_primaryCta={pageData.banner.primaryCta}
          c_heroSlogan={pageData.banner.slogan}
          c_heroDescription={pageData.banner.description}
        />
        <ContentSplitSection
          id="meist"
          title={pageData.about.title}
          paragraphs={pageData.about.paragraphs}
          image={pageData.about.image}
          imageAltFallback={pageData.about.title || "About image"}
        />
        <Services services={pageData.services.featuredItems} />
        <What items={pageData.services.simpleItems ?? []} />
        <Carousel title="Gallery" photoGallery={pageData.media.photoGallery} />
        <Faqs c_faqTitle={pageData.faq.title} faqs={pageData.faq.items} />
        <Locations
          address={pageData.locations.address}
          c_sectionTitle4={pageData.locations.title}
          c_sectionDescription4={pageData.locations.description}
          hours={pageData.locations.hours}
          holidayHours={pageData.locations.holidayHours}
          c_mapIframe={pageData.locations.mapIframe}
        />
        <ContactSection
          address={pageData.contact.address}
          phone={pageData.contact.phone}
          emails={pageData.contact.emails}
          c_vatNumber={pageData.contact.vatNumber}
          c_registrationCode={pageData.contact.registrationCode}
          facebookPageUrl={pageData.contact.facebookPageUrl}
          instagramHandle={pageData.contact.instagramHandle}
        />
      </PageLayout>
    </>
  );
};

export default Location;
