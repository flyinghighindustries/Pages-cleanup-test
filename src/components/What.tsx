import * as React from "react";
import AccordionList from "./AccordionList";
import PageSection from "./PageSection";
import type { SimpleServiceItem } from "../types/yext";

export interface WhatSectionProps {
  items: SimpleServiceItem[];
}

const WhatSection = ({ items }: WhatSectionProps) => {
  const accordionItems = items.map((item, index) => ({
    id: `${item.name}-${index}`,
    label: <span className="text-left text-xl text-dgreen">{item.name}</span>,
    content: (
      <ul className="flex flex-col text-left">
        {item.description && (
          <li className="border-b border-warmGray-200 px-5 py-3 text-lg font-light text-dgreen">
            {item.description}
          </li>
        )}
        {item.c_description2 && (
          <li className="border-b border-warmGray-200 px-5 py-3 text-lg font-light text-dgreen">
            {item.c_description2}
          </li>
        )}
      </ul>
    ),
  }));

  return (
    <PageSection
      id="teenused"
      title="TEENUSED"
      className="mx-auto flex justify-center border-b border-warmGray-200 bg-hall px-6 py-40 md:px-10 sm:px-6"
      titleAlign="center"
    >
      <AccordionList
        items={accordionItems}
        buttonClassName="faq-button flex w-full items-center justify-between border-b border-neutral-600 py-3"
        contentClassName="faq-content mb-4"
        renderIcon={(isOpen) => <span className="toggle-btn text-3xl text-dgreen">{isOpen ? "-" : "+"}</span>}
      />
    </PageSection>
  );
};

export default WhatSection;
