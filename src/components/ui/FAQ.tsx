"use client";

import { useState, useId, useCallback } from "react";
import type { FAQItem } from "@/lib/constants";

interface FAQProps {
  items: FAQItem[];
  className?: string;
}

function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const generatedId = useId();
  const triggerId = `faq-trigger-${generatedId}`;
  const panelId = `faq-panel-${generatedId}`;

  return (
    <div className="border-b border-soft-blush/60 last:border-b-0">
      <h3>
        <button
          id={triggerId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex items-center justify-between w-full py-5 px-1 text-left font-display text-lg font-semibold text-rich-espresso transition-colors duration-200 hover:text-rose-chrome focus-visible:outline-2 focus-visible:outline-rose-chrome focus-visible:outline-offset-2 rounded"
        >
          <span className="pr-4">{item.question}</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={[
              "shrink-0 text-rose-chrome transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
              isOpen ? "rotate-180" : "rotate-0",
            ].join(" ")}
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className="grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          gridTemplateRows: isOpen ? "1fr" : "0fr",
        }}
      >
        <div className="overflow-hidden">
          <p className="pb-5 px-1 font-body text-sm text-rich-espresso/75 leading-relaxed">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FAQ({ items, className }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <div className={`divide-y-0 ${className ?? ""}`} role="list">
      {items.map((item) => (
        <FAQAccordionItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() => handleToggle(item.id)}
        />
      ))}
    </div>
  );
}
