import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, Navigation, ShieldCheck, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

import type { ProductCategory } from '../data/products';

interface FooterProps {
  onNavigate: (page: string, category?: ProductCategory | 'all') => void;
  onOpenDemoModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDemoModal }) => {
  return (
    <footer className="bg-slate-50 text-slate-600 border-t border-slate-200 pt-14 sm:pt-16 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-200">
          {/* Brand Info & Official MIZUQI Logo */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center">
              <img
                src="/images/mizuqi-logo.png"
                alt="MIZUQI Water Technology"
                width={180}
                height={80}
                loading="lazy"
                decoding="async"
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </div>

            <p className="text-sky-950 font-semibold text-base">
              {COMPANY_INFO.tagline}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Indian water technology brand engineering precision water purification machines and advanced electrolytic water ionizers tailored for domestic and commercial water conditions.
            </p>

            {/* Quick Demo CTA */}
            <div className="pt-2">
              <button
                onClick={onOpenDemoModal}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-sky-800 bg-sky-100/80 border border-sky-200 hover:bg-sky-200/80 transition-all"
              >
                <span>Request Free Water Consultation</span>
                <span className="text-sky-600">&rarr;</span>
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h3 className="text-sky-950 text-xs font-bold uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-2 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'products', label: 'Products' },
                { id: 'why-ionizer', label: 'Why Ionizer' },
                { id: 'blog', label: 'Blog' },
                { id: 'testimonials', label: 'Testimonials' },
                { id: 'faq', label: 'FAQ' },
                { id: 'contact', label: 'Contact Us' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onNavigate(item.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-sky-700 transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Systems */}
          <div className="space-y-3">
            <h3 className="text-sky-950 text-xs font-bold uppercase tracking-wider">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => {
                    onNavigate('products', 'uv');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-sky-700 transition-colors text-left"
                >
                  UV Water Purifiers (4)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('products', 'ro');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-sky-700 transition-colors text-left"
                >
                  RO Water Purifiers (3)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('products', 'ionizer');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-sky-700 transition-colors text-left"
                >
                  Alkaline Ionizers (2)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('technology');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-sky-700 transition-colors text-left"
                >
                  Technology &amp; Science
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h3 className="text-sky-950 text-xs font-bold uppercase tracking-wider">Headquarters</h3>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2 text-slate-700">
                <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.line2}, {COMPANY_INFO.address.locality}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} {COMPANY_INFO.address.pincode}, India.
                </span>
              </div>

              <div className="pt-1 flex flex-col gap-2">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-center gap-2 py-1 text-slate-800 hover:text-sky-700 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-700" />
                  <span className="font-semibold">{COMPANY_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
                    'Hello MIZUQI, I would like to enquire about your water purifiers and ionizers.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-1 text-emerald-800 hover:text-emerald-900 transition-colors font-medium"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                  <span>WhatsApp: {COMPANY_INFO.whatsappDisplay}</span>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-2 py-1 text-slate-700 hover:text-sky-700 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-sky-700" />
                  <span>{COMPANY_INFO.email}</span>
                </a>

                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 text-sky-700 hover:text-sky-900 text-xs mt-1 underline font-medium"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Manufacturing Transparency & Disclaimers */}
        <div className="py-6 border-b border-slate-200 space-y-3 text-xs text-slate-600 leading-relaxed">
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-800 font-semibold">Manufacturing Operations Notice: </span>
              <span>{COMPANY_INFO.manufacturing.status} {COMPANY_INFO.manufacturing.puneNote}. {COMPANY_INFO.manufacturing.suratNote}.</span>
            </div>
          </div>

          <div className="bg-white rounded-xl p-3.5 border border-slate-200 text-[11px] text-slate-600 leading-normal shadow-xs">
            <span className="text-slate-800 font-semibold">Strict Scientific Transparency &amp; Health Notice: </span>
            {COMPANY_INFO.disclaimers.health}
          </div>

          {/* Terms & Conditions: Product Warranty & Return Policy */}
          <div className="bg-white rounded-xl p-4 border border-slate-200 text-[11px] text-slate-600 leading-relaxed shadow-xs space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sky-950 font-bold text-xs uppercase tracking-wider">
                Terms &amp; Conditions — Product Warranty &amp; Return Policy
              </span>
              <button
                onClick={() => {
                  onNavigate('terms');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sky-700 hover:text-sky-900 font-semibold underline"
              >
                View Full Terms &amp; Conditions &rarr;
              </button>
            </div>
            <p>
              <strong className="text-slate-800">Warranty:</strong> 30-day no-questions-asked return policy and 1-year parts and labor warranty starting the day of purchase (free repair for 1 year after the first 30 days; customer pays all shipping charges, duties, and taxes).
            </p>
            <p>
              <strong className="text-slate-800">Return Policy:</strong> Eligible within 30 calendar days of purchase in the same undamaged condition. A 3% restocking fee and original shipping cost apply. Refunds are processed after inspection to the original payment method (5–10 business days for credit card statements).
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div>
            &copy; {new Date().getFullYear()} MIZUQI Water Technology. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-4 text-slate-600">
            <button
              onClick={() => {
                onNavigate('terms');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-sky-700 font-semibold underline transition-colors"
            >
              Terms &amp; Conditions
            </button>
            <span>&bull;</span>
            <span>Engineered for Modern Living</span>
            <span>&bull;</span>
            <span>Mumbai &bull; Pune &bull; Surat</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
