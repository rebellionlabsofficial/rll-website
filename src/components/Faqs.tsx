import Icon from "@/components/Icon";
import type { Faq } from "@/lib/service-pages";

interface FaqsProps {
  faqs: readonly Faq[];
}

// Questions that open and close. Native <details>, so they work without
// JavaScript, and the answers stay in the HTML for search engines. The
// FAQPage structured data is built from the same list, so the two match.
export default function Faqs({ faqs }: FaqsProps) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-ink transition-colors hover:text-lion [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg font-semibold tracking-tight">
              {faq.question}
            </h3>
            <Icon
              name="chevron-down"
              className="mt-1 h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <p className="-mt-2 max-w-2xl pb-6 leading-relaxed text-ink-soft">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
