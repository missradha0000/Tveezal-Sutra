import { Minus, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CATEGORY_MAP, type CategoryId } from '../../data/categories';
import type { ToolFaqItem } from '../../data/toolSeoContent';

interface ToolFaqAccordionProps {
  toolName: string;
  category: CategoryId;
  faqs: ToolFaqItem[];
}

/**
 * Section C — Clean expandable Q&A accordion tailored to a specific tool.
 */
export function ToolFaqAccordion({
  toolName,
  category,
  faqs,
}: ToolFaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const cat = CATEGORY_MAP[category];

  // Reset default opened item when switching between tool pages
  useEffect(() => {
    setOpenId(faqs[0]?.id ?? null);
  }, [faqs]);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="text-center">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white [text-wrap:balance]">
          {toolName} FAQs
        </h2>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
          Quick answers about privacy, formats, and browser support for {toolName}.
        </p>
      </div>

      <div className="mt-10 space-y-3">
        {faqs.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-colors dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start transition-colors hover:bg-slate-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E88E5] dark:hover:bg-slate-800/40 cursor-pointer"
              >
                <span className="font-display text-[15px] font-bold text-slate-950 sm:text-base dark:text-white">
                  {item.question}
                </span>
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen
                      ? `${cat.solidBg} ${cat.solidText}`
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-5 pt-0.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
