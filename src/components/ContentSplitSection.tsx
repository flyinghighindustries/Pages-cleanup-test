import * as React from "react";
import PageSection from "./PageSection";
import type { YextImageField } from "../types/yext";

type HeadingTag = "h1" | "h2" | "h3";

export interface ContentSplitSectionProps {
  id?: string;
  title?: string;
  paragraphs?: Array<string | undefined>;
  image?: YextImageField;
  imageAltFallback?: string;
  headingTag?: HeadingTag;
}

const headingClassName = "mb-10 text-5xl font-bold text-dgreen";
const paragraphClassName = "mb-8 font-light leading-6 text-dgreen";
const imageClassName =
  "h-auto w-full rounded-lg shadow-lg transition duration-300 ease-in-out hover:scale-105 hover:brightness-110";

const ContentSplitSection = ({
  id,
  title,
  paragraphs = [],
  image,
  imageAltFallback = "Section image",
  headingTag = "h2",
}: ContentSplitSectionProps) => {
  const contentParagraphs = paragraphs.filter(
    (paragraph): paragraph is string => Boolean(paragraph?.trim())
  );
  const hasImage = Boolean(image?.image?.url);

  if (!title && contentParagraphs.length === 0 && !hasImage) {
    return null;
  }

  const HeadingTag = headingTag;

  return (
    <PageSection
      id={id}
      className="relative overflow-hidden border-b border-dgreen bg-hall px-6 py-20 md:px-10 md:py-40 sm:px-6"
      containerClassName="relative z-10 flex h-full max-w-screen-xl flex-wrap items-center"
    >
      <div className={hasImage ? "w-full md:w-7/12" : "w-full"}>
        <div className="w-full lg:text-left md:pr-24">
          {title && <HeadingTag className={headingClassName}>{title}</HeadingTag>}
          {contentParagraphs.map((paragraph, index) => (
            <p
              key={`${id || "content-section"}-${index}`}
              className={paragraphClassName}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {hasImage && (
        <div className="w-full md:w-5/12">
          <img
            src={image.image?.url}
            alt={image.altText || image.image?.alternateText || imageAltFallback}
            className={imageClassName}
            style={{ filter: "grayscale(10%) brightness(1.1)" }}
            loading="lazy"
            decoding="async"
          />
        </div>
      )}
    </PageSection>
  );
};

export default ContentSplitSection;
