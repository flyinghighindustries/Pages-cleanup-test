import React from "react";
import { Gallery, Item } from "react-photoswipe-gallery";
import "photoswipe/dist/photoswipe.css";
import PageSection from "./PageSection";
import type { YextImageField } from "../types/yext";

export interface CarouselProps {
  title?: string;
  photoGallery?: YextImageField[];
}

const Carousel = ({ title = "GALERII", photoGallery = [] }: CarouselProps) => {
  if (photoGallery.length === 0) {
    return null;
  }

  return (
    <PageSection
      id="galerii"
      title={title}
      className="border-b border-hall bg-hall px-6 py-20"
      titleClassName="text-center"
    >
      <div className="sync-gallery">
        <Gallery>
          {photoGallery.map((photo, index) => {
            const image = photo.image;
            if (!image?.url) return null;

            return (
              <Item
                key={`${image.url}-${index}`}
                original={image.url}
                thumbnail={image.url}
                width={image.width || 1200}
                height={image.height || 800}
                title={image.alternateText}
              >
                {({ ref, open }) => (
                  <img
                    ref={ref as React.LegacyRef<HTMLImageElement>}
                    onClick={open}
                    src={image.url}
                    alt={image.alternateText || "Image"}
                    className="cursor-pointer rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
                    style={{ margin: "4px" }}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </Item>
            );
          })}
        </Gallery>
      </div>
    </PageSection>
  );
};

export default Carousel;
