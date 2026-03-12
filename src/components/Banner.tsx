import * as React from "react";
import type { YextCtaField, YextImageField } from "../types/yext";
import { getCtaHref, getCtaLabel, hasCtaValue } from "../utils/cta";

export interface BannerProps {
  c_heroImage?: YextImageField;
  c_primaryCta?: YextCtaField;
  c_heroSlogan?: string;
  c_heroDescription?: string;
  mobileMenuOpen?: boolean;
}

const Banner: React.FC<BannerProps> = ({
  c_heroImage,
  c_primaryCta,
  c_heroSlogan,
  c_heroDescription,
  mobileMenuOpen = false,
}) => {
  const ctaHref = hasCtaValue(c_primaryCta) ? getCtaHref(c_primaryCta) : "#kontakt";
  const ctaLabel = hasCtaValue(c_primaryCta) ? getCtaLabel(c_primaryCta) : "Küsi pakkumist";

  return (
    <section className={`relative w-full h-screen overflow-hidden ${mobileMenuOpen ? "hidden" : ""}`}>
      {c_heroImage?.image?.url ? (
        <img
          src={c_heroImage.image.url}
          alt={c_heroImage.image.alternateText || c_heroSlogan || "Hero image"}
          className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      ) : (
        <div className="absolute inset-0 scale-105 bg-cover bg-center" />
      )}

      <div className="absolute inset-0 bg-gradient-to-br from-[#D4A373]/30 via-[#0B3C49]/20 to-transparent" />

      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
        <div className="max-w-3xl text-white">
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">{c_heroSlogan}</h1>
          <p className="mb-10 text-lg opacity-90 md:text-xl">{c_heroDescription}</p>
          <a
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-md bg-[#D4A373] px-8 py-4 text-lg font-semibold text-[#1E2A2F] transition-all hover:scale-105 hover:shadow-lg"
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Banner;
