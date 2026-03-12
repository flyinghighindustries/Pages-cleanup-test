import React, { useEffect, useRef, useState } from "react";
import { Gallery, Item } from "react-photoswipe-gallery";
import "photoswipe/dist/photoswipe.css";
import PageSection from "./PageSection";
import ServiceRichText from "./ServiceRichText";
import type { FeaturedServiceItem, YextImageField } from "../types/yext";

export interface ServiceProps {
  services?: FeaturedServiceItem[];
}

const ServiceCard = ({ service, isOpen, onToggle }: { service: FeaturedServiceItem; isOpen: boolean; onToggle: () => void }) => {
  const heroImage =
    service.primaryPhoto?.image?.url ||
    service.c_mainServicePhoto?.image?.url ||
    service.photoGallery?.[0]?.image?.url;
  const hasImage = Boolean(heroImage);

  return (
    <article className="bg-white w-full rounded-lg shadow-md border border-slate-200 overflow-hidden" onClick={(event) => event.stopPropagation()}>
      <div className="p-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex-1 min-w-0">
            <header className="flex items-start justify-between gap-4">
              <h3 className="text-xl text-slate-950 font-semibold leading-tight">{service.name}</h3>
            </header>

            <p className="mt-1 text-xs text-slate-500/80">{isOpen ? "Detailid" : "Spetsifikatsioonid & hinnakirjad"}</p>

            {service.description && <p className="mt-3 text-sm text-slate-700">{service.description}</p>}

            <div className="mt-5 flex items-center justify-start gap-3">
              <button
                type="button"
                onClick={onToggle}
                className="bg-pruun text-hall px-4 py-2 rounded-md text-sm font-semibold transition-all hover:bg-dpruun"
                aria-expanded={isOpen}
              >
                {isOpen ? "Peida detailid" : "Näita rohkem"}
              </button>
            </div>
          </div>

          {hasImage && (
            <div className="w-full md:w-[200px] md:shrink-0 md:self-start lg:w-[220px]">
              <div className="w-full aspect-[4/3] bg-slate-100 rounded-md overflow-hidden border border-slate-200">
                <img
                  src={heroImage}
                  alt={service.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          )}
        </div>

        {isOpen && (
          <div className="mt-6 pt-6 border-t border-slate-200">
            {service.photoGallery && service.photoGallery.length > 0 && (
              <div className="mb-6">
                <Gallery>
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                    {service.photoGallery.map((photo: YextImageField, photoIndex) => {
                      const image = photo.image;
                      if (!image?.url) return null;

                      return (
                        <Item
                          key={photoIndex}
                          original={image.url}
                          thumbnail={image.url}
                          width={image.width || 1200}
                          height={image.height || 800}
                          title={service.name}
                        >
                          {({ ref, open }) => (
                            <img
                              ref={ref as React.LegacyRef<HTMLImageElement>}
                              onClick={open}
                              src={image.url}
                              alt={`${service.name} photo ${photoIndex + 1}`}
                              className="w-full aspect-[4/3] object-cover cursor-pointer hover:opacity-80 transition-opacity rounded-md border border-slate-200"
                              loading="lazy"
                              decoding="async"
                            />
                          )}
                        </Item>
                      );
                    })}
                  </div>
                </Gallery>
              </div>
            )}

            {service.richTextDescriptionV2?.json && (
              <ServiceRichText json={service.richTextDescriptionV2.json} />
            )}

            {!service.richTextDescriptionV2?.json &&
              typeof service.c_serviceDetailedDescription !== "string" &&
              service.c_serviceDetailedDescription?.json && (
              <ServiceRichText json={service.c_serviceDetailedDescription.json} />
            )}

            {service.c_documentUpload?.url && (
              <div className="mt-6">
                <a
                  href={service.c_documentUpload.url}
                  download
                  className="inline-block bg-pruun text-hall px-4 py-2 rounded-md text-sm font-semibold hover:bg-dpruun transition-all"
                >
                  Lae alla toodete nimekiri
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

const ServicesList: React.FC<ServiceProps> = ({ services }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (openIndex === null) {
      return;
    }

    function onDocClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-chat-widget="true"]')) return;
      if (target.closest(".pswp") || target.closest(".pswp__button") || target.closest(".pswp__ui") || target.closest(".pswp__bg") || target.closest(".pswp__scroll-wrap")) return;

      if (sectionRef.current?.contains(target)) return;
      setOpenIndex(null);
    }

    document.addEventListener("click", onDocClick, true);
    return () => document.removeEventListener("click", onDocClick, true);
  }, [openIndex]);

  if (!services || services.length === 0) {
    return null;
  }

  return (
    <PageSection
      id="tooted"
      title="TOOTED"
      className="border-b border-slate-200 bg-hall px-6 py-20 md:px-10"
      contentClassName="flex flex-col gap-6"
    >
      <div ref={sectionRef} className="flex flex-col gap-6">
        {services.map((service, index) => (
          <ServiceCard
            key={`${service.name}-${index}`}
            service={service}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
          />
        ))}
      </div>
    </PageSection>
  );
};

export default ServicesList;
