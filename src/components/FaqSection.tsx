import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { useI18n } from '../context/I18nContext';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'privacy',
    question: 'Do my files ever leave my device?',
    answer:
      'No. Tveezal Sutra is built for 100% client-side browser processing. Your documents, images, text, and calculations stay strictly in local browser memory with zero remote uploads.',
  },
  {
    id: 'zero-login',
    question: 'Do I need an account or login to use these tools?',
    answer:
      'Never. There are no sign-ups, accounts, or paywalls anywhere. Open any of the 50 utilities and begin immediately.',
  },
  {
    id: 'free-forever',
    question: 'Are all 50 browser tools free to use?',
    answer:
      'Yes. Every tool across PDF, Image & AI Vision, Smart Text, Finance, and Daily Utility suites is completely free for daily personal and professional tasks.',
  },
  {
    id: 'quality',
    question: 'Will PDF or image tools reduce my file quality?',
    answer:
      'No. PDF tools preserve sharp vector typography and layouts, while image utilities let you choose your exact compression balance, dimensions, and output format.',
  },
  {
    id: 'mobile-desktop',
    question: 'Does Tveezal Sutra work on both mobile and desktop?',
    answer:
      'Yes. Every page adapts cleanly from smartphones to wide desktop monitors, complete with Light/Dark mode and 30 languages inside the slide-over menu.',
  },
  {
    id: 'languages',
    question: 'How do I switch languages?',
    answer:
      'Open the menu drawer from the top-right corner and pick from 30 global languages, including instant right-to-left (RTL) layout support for Arabic, Urdu, and Persian.',
  },
];

const INITIAL_VISIBLE = 4;

export function FaqSection() {
  const { t } = useI18n();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? FAQ_ITEMS : FAQ_ITEMS.slice(0, INITIAL_VISIBLE);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-transparent py-24 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="faq-heading"
            className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white [text-wrap:balance]"
          >
            {t.faqTitle}
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-slate-400">
            {t.faqSubtitle}
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-slate-200/90 bg-white transition-colors dark:border-slate-800 dark:bg-slate-900/95"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-slate-50/80 sm:px-6 dark:hover:bg-slate-800/40 cursor-pointer"
                >
                  <span className="font-display text-sm font-bold text-slate-950 sm:text-[15px] dark:text-white">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isOpen
                        ? 'bg-[#1E88E5] text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 dark:text-slate-300"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-7 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-50 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            {showAll ? 'Show Fewer Questions' : 'View All Questions'}
          </button>
        </div>
      </div>
    </section>
  );
}
