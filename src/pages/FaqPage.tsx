import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  MessageCircle,
  Phone,
  Calendar,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { FAQS_DATA } from '../data/faq';
import { COMPANY_INFO } from '../data/company';

interface FaqPageProps {
  onNavigate: (page: string) => void;
  onOpenDemoModal: (productName?: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate, onOpenDemoModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openIds, setOpenIds] = useState<string[]>([FAQS_DATA[0]?.id || 'faq-1']);

  const categories = ['All', 'General', 'Ionization', 'Purification', 'Service & Installation'];

  const filteredFaqs = FAQS_DATA.filter(
    (faq) => selectedCategory === 'All' || faq.category === selectedCategory
  );

  const toggleFaq = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-8 max-w-5xl mx-auto space-y-10 bg-transparent">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
          <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
          <span>Frequently Asked Questions</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-sky-950 tracking-tight">
          Clear Answers on Water Science &amp; Service
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Everything you need to know about UV purification, Reverse Osmosis, alkaline ionization, TDS levels, and MIZUQI installation support.
        </p>
      </div>

      {/* Category Controls */}
      <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={() =>
              setOpenIds(
                openIds.length === filteredFaqs.length
                  ? []
                  : filteredFaqs.map((f) => f.id)
              )
            }
            className="text-xs font-semibold text-sky-700 hover:text-sky-900 underline"
          >
            {openIds.length === filteredFaqs.length ? 'Collapse All' : 'Expand All'}
          </button>
        </div>
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200 text-sm text-slate-600">
            No matching questions found. Try clearing your search filter.
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? 'bg-sky-50/40 border-sky-300 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                >
                  <div className="space-y-1">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-2 py-0.5 rounded-md">
                      {faq.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-sky-950">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-sky-600 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-sky-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Warranty & Return Policy Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-sky-50/70 border border-sky-200 p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-sky-950">
              1-Year Parts &amp; Labor Warranty
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong>30-day no-questions-asked return policy</strong> plus a <strong>1-year parts and labor warranty</strong> starting from the day of purchase. After the first 30 days, if the machine fails, we will repair it free of charge for a year.
          </p>
          <p className="text-[11px] text-slate-500">
            *Customer is responsible for all shipping charges, duties, and taxes.
          </p>
        </div>

        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-sky-950">
              30-Day Return &amp; Refund Policy
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
            <li>
              &bull; Return within <strong>30 calendar days</strong> of purchase in the same, undamaged condition.
            </li>
            <li>
              &bull; A <strong>3% restocking fee</strong> applies (covers non-refunded selling fees), plus shipping equal to the original shipping cost.
            </li>
            <li>
              &bull; Inspected upon receipt and refunded to your original payment method (5–10 business days for credit card statements).
            </li>
            <li>
              &bull; Damaged items or requests after 30 calendar days are not eligible for a refund.
            </li>
          </ul>
        </div>
      </div>

      {/* Still Have Questions CTA */}
      <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <h2 className="text-xl font-extrabold text-sky-950">
            Still have questions about your home water?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Speak directly with our Malad East technical team or schedule a complimentary TDS &amp; pH test.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
              'Hello MIZUQI, I have a question about your water purifiers and ionizers.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-all"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp Us</span>
          </a>
          <a
            href={`tel:${COMPANY_INFO.phone}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-100 transition-all"
          >
            <Phone className="w-4 h-4 text-sky-600" />
            <span>Call Specialist</span>
          </a>
          <button
            onClick={() => onOpenDemoModal()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-sky-600 shadow-sm"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Demo</span>
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline px-2"
          >
            <span>Contact Page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
