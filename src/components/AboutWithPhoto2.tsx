import React from "react";
import { getCtaHref } from "../utils/cta";
import type { YextImageField, YextLinkField } from "../types/yext";

export interface AboutWithPhoto2Props {
  c_aboutTitle2?: string;
  c_aboutDescription2?: string;
  c_callToActionButton2?: string;
  c_callToActionButtonLink2?: YextLinkField;
  c_aboutPhoto2?: YextImageField;
}

const AboutWithPhoto2: React.FC<AboutWithPhoto2Props> = ({
  c_aboutTitle2,
  c_aboutDescription2,
  c_callToActionButton2,
  c_callToActionButtonLink2,
  c_aboutPhoto2,
}) => {
  const buttonHref = getCtaHref(c_callToActionButtonLink2, "#");

  return (
    <section id="botaanikaaias" className="relative bg-hall py-20 md:py-40 overflow-hidden border-b border-slate-200 px-6 md:px-10 sm:px-6">
      <div className="container mx-auto max-w-screen-xl flex flex-wrap items-center h-full relative z-10">
        
        {/* Left Column (Text & Button) */}
        <div className="w-full md:w-7/12">
          <div className="w-full lg:text-left md:pr-24">
            <h1 className="text-5xl font-bold mb-10 text-slate-950">
              {c_aboutTitle2}
            </h1>
            <p className="mb-8 text-dgreen font-light leading-6">{c_aboutDescription2}</p>
          </div>
          {/* Call to Action Button */}
          {c_callToActionButton2 && (
            <div className="flex py-6">
              <a 
                className="bg-slate-200 hover:bg-slate-300 px-6 py-3 text-slate-950 font-bold rounded-lg transition duration-300"
                href={buttonHref}
              >
                {c_callToActionButton2}
              </a>
            </div>
          )}
        </div>

        {/* Right Column (Image) */}
        <div className="w-full md:w-5/12">
          {c_aboutPhoto2 && (
            <img
              src={c_aboutPhoto2.image?.url}
              alt={c_aboutPhoto2.image?.alternateText || c_aboutTitle2 || "Section image"}
              className="w-full h-auto rounded-lg shadow-lg transform hover:scale-105 hover:brightness-110 transition duration-300 ease-in-out"
              style={{
                filter: 'grayscale(10%) brightness(1.1)', 
              }}
              loading="lazy"
              decoding="async"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutWithPhoto2;
