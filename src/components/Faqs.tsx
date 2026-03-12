import * as React from "react";
import AccordionList from "./AccordionList";
import PageSection from "./PageSection";
import RichTextContent from "./RichTextContent";
import type { FaqItem, RichTextV2 } from "../types/yext";

export interface FaqsProps {
  c_faqTitle?: string;
  faqs?: FaqItem[];
}

const FaqsList: React.FC<FaqsProps> = ({ c_faqTitle, faqs }) => {
  if (!faqs || faqs.length === 0) {
    return null;
  }

  const items = faqs
    .map((faq, index) => {
      const label = faq.question || faq.name;
      const richAnswer = faq.answerV2 || faq.c_descriptionList;
      const plainAnswer = faq.c_faqContent || faq.answer;

      if (!label || (!richAnswer && !plainAnswer)) {
        return null;
      }

      return {
        id: `${label}-${index}`,
        label,
        content: (
          <>
            <RichTextContent content={richAnswer as RichTextV2 | undefined} className="pt-2" />
            {plainAnswer && <p className="mt-2">{plainAnswer}</p>}
          </>
        ),
      };
    })
    .filter((item): item is { id: string; label: React.ReactNode; content: React.ReactNode } => Boolean(item));

  if (items.length === 0) {
    return null;
  }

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
