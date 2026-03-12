import * as React from "react";
import PageSection from "./PageSection";
import type { YextImageField } from "../types/yext";

interface AboutProps {
  description?: string;
  c_description2?: string;
  c_aboutTitle?: string;
  c_aboutPhoto?: YextImageField;
}

const About: React.FC<AboutProps> = ({
  description,
  c_description2,
  c_aboutTitle,
  c_aboutPhoto,
}) => {
  return (
    <PageSection
      id="meist"
      className="relative overflow-hidden border-b border-dgreen bg-hall px-6 py-20 md:px-10 md:py-40 sm:px-6"
      containerClassName="flex h-full max-w-screen-xl flex-wrap items-center relative z-10"
    >
      <div className="w-full md:w-7/12">
        <div className="w-full lg:text-left md:pr-24">
          <h2 className="mb-10 text-5xl font-bold text-dgreen">{c_aboutTitle}</h2>
          <p className="mb-8 font-light leading-6 text-dgreen">{description}</p>
          <p className="mb-8 font-light leading-6 text-dgreen">{c_description2}</p>
        </div>
      </div>
      <div className="w-full md:w-5/12">
        <div>
          {c_aboutPhoto?.image?.url ? (
            <img
              src={c_aboutPhoto.image.url}
              alt={c_aboutPhoto.altText || "About Image"}
              className="h-auto w-full rounded-lg shadow-lg transition duration-300 ease-in-out hover:scale-105 hover:brightness-110"
              style={{ filter: "grayscale(10%) brightness(1.1)" }}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <p className="text-dgreen">Image not available</p>
          )}
        </div>
      </div>
    </PageSection>
  );
};

export default About;
