import React from 'react';
import { ShieldCheck, RotateCcw, FileText, Phone, Mail, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

interface TermsPageProps {
  onNavigate: (page: string) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-8 max-w-5xl mx-auto space-y-10 bg-transparent">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
          <FileText className="w-3.5 h-3.5 text-sky-600" />
          <span>Terms &amp; Conditions</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-sky-950 tracking-tight">
          Product Warranty &amp; Return Policy
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Clear, transparent terms covering your MIZUQI 30-day return period, 1-year parts and labor warranty, and refund processing.
        </p>
      </div>

      {/* Warranty Section */}
      <section className="rounded-3xl bg-sky-50/70 border border-sky-200 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700">
              Coverage Terms
            </span>
            <h2 className="text-xl font-extrabold text-sky-950">
              What is your product warranty and return policy?
            </h2>
          </div>
        </div>

        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <p>
            <strong>Warranty:</strong> 30-day no-questions-asked return policy and a{' '}
            <strong>1-year parts and labor warranty</strong>. This means you can return the product for the first 30 days. After that, if the machine fails, we will fix it free of charge for a year.
          </p>
          <p>
            The warranty starts on the day of purchase. The customer pays for all shipping charges, duties, and taxes.
          </p>
        </div>
      </section>

      {/* Return Policy Section */}
      <section className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
              Refund &amp; Inspection
            </span>
            <h2 className="text-xl font-extrabold text-sky-950">Return Policy</h2>
          </div>
        </div>

        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <p>Thanks for purchasing our products from MIZUQI.</p>
          <p>
            In order to be eligible for a refund, you have to return the product within{' '}
            <strong>30 calendar days</strong> of your purchase. The product must be in the same condition that you received it and undamaged in any way. You will be charged a{' '}
            <strong>3% restocking fee</strong>. This fee pays for our selling fees that are not refunded to us upon your refund.
          </p>
          <p>
            After we receive your item, our team of professionals will inspect it and process your refund. The money will be refunded to the original payment method you used during the purchase. For credit card payments, it may take{' '}
            <strong>5 to 10 business days</strong> for a refund to show up on your credit card statement.
          </p>
          <p>
            If the product is damaged in any way, or you have initiated the return after 30 calendar days have passed, you will not be eligible for a refund.
          </p>
          <p>
            The Customer is responsible for all shipping costs. You will be charged a shipping fee equal to the amount of the cost to originally ship the product to you.
          </p>
          <p className="font-medium text-sky-950">
            If anything is unclear or you have more questions, feel free to contact our customer support team.
          </p>
        </div>
      </section>

      {/* Support Contact Strip */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="text-center sm:text-left">
          <div className="font-bold text-sky-950 text-sm">Need assistance with a return or warranty claim?</div>
          <div className="text-xs text-slate-500">Reach our Malad East, Mumbai support desk directly.</div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs">
          <a
            href={`tel:${COMPANY_INFO.phone}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-slate-800 font-semibold hover:bg-slate-100"
          >
            <Phone className="w-3.5 h-3.5 text-sky-600" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold hover:bg-emerald-100"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>WhatsApp</span>
          </a>
          <button
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sky-600 text-white font-semibold hover:bg-sky-700"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact Us</span>
          </button>
        </div>
      </div>
    </div>
  );
};
