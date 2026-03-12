import * as React from "react";

type ContainerWidth = "default" | "narrow";
type TitleAlign = "left" | "center";

const containerWidthClasses: Record<ContainerWidth, string> = {
  default: "max-w-screen-xl",
  narrow: "max-w-screen-lg",
};

const titleAlignClasses: Record<TitleAlign, string> = {
  left: "text-left",
  center: "text-left md:text-center",
};

export interface PageSectionProps {
  id?: string;
  title?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  contentClassName?: string;
  titleClassName?: string;
  containerWidth?: ContainerWidth;
  titleAlign?: TitleAlign;
}

const PageSection = ({
  id,
  title,
  children,
  className = "",
  containerClassName = "",
  contentClassName = "",
  titleClassName = "",
  containerWidth = "default",
  titleAlign = "center",
}: PageSectionProps) => {
  const containerClass = [
    "container mx-auto w-full",
    containerWidthClasses[containerWidth],
    containerClassName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section id={id} className={className}>
      <div className={containerClass}>
        {title && (
          <h2
            className={[
              "mb-10 text-5xl font-bold text-dgreen",
              titleAlignClasses[titleAlign],
              titleClassName,
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {title}
          </h2>
        )}
        <div className={contentClassName}>{children}</div>
      </div>
    </section>
  );
};

export default PageSection;
