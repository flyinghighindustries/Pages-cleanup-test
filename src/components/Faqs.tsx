import * as React from "react";
import AccordionList from "./AccordionList";
import PageSection from "./PageSection";
import RichTextContent from "./RichTextContent";
import type { FaqItem } from "../types/yext";

export interface FaqsProps {
  c_faqTitle?: string;
  faqs?: FaqItem[];
}

const FaqsList: React.FC<FaqsProps> = ({ c_faqTitle, faqs }) => {
  if (!faqs || faqs.length === 0) {
    return <div className="text-center text-slate-700">No FAQs available</div>;
  }

  const items = faqs.map((faq, index) => ({
    id: `${faq.name}-${index}`,
    label: (
      <>
        {faq.name}
      </>
    ),
    content: (
      <>
        <RichTextContent content={faq.c_descriptionList} className="pt-2" />
        {faq.c_faqContent && <p className="mt-2">{faq.c_faqContent}</p>}
      </>
    ),
  }));

  return (
    <PageSection
      id="korduma-kippuvad-kusimused"
      title={c_faqTitle}
      className="bg-hall px-6 py-20 md:px-10"
      containerWidth="narrow"
      titleAlign="left"
    >
      <AccordionList
        items={items}
        className="divide-y divide-slate-300"
        itemClassName="py-3"
        buttonClassName="flex w-full cursor-pointer items-center justify-between py-3 text-lg font-medium text-dgreen"
        contentClassName="text-sm text-slate-700"
        renderIcon={(isOpen) => (
          <span
            className={`text-3xl text-slate-500 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
          >
            +
          </span>
        )}
      />
    </PageSection>
  );
};

export default FaqsList;
