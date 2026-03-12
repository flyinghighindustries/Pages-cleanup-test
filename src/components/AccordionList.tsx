import * as React from "react";

export interface AccordionItemData {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
}

export interface AccordionListProps {
  items: AccordionItemData[];
  className?: string;
  itemClassName?: string;
  buttonClassName?: string;
  contentClassName?: string;
  iconClassName?: string;
  defaultOpenIndex?: number | null;
  renderIcon?: (isOpen: boolean) => React.ReactNode;
}

const AccordionList = ({
  items,
  className = "",
  itemClassName = "",
  buttonClassName = "",
  contentClassName = "",
  iconClassName = "",
  defaultOpenIndex = null,
  renderIcon,
}: AccordionListProps) => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(defaultOpenIndex);

  return (
    <div className={className}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div key={item.id} className={itemClassName}>
            <button
              type="button"
              className={buttonClassName}
              onClick={() => setOpenIndex((current) => (current === index ? null : index))}
              aria-expanded={isOpen}
            >
              {item.label}
              {renderIcon ? renderIcon(isOpen) : <span className={iconClassName}>{isOpen ? "-" : "+"}</span>}
            </button>
            {isOpen && <div className={contentClassName}>{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
};

export default AccordionList;
