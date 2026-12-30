import React, { useState } from 'react';
import { MessageCircle, Phone, Calendar, X, PhoneCall } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

interface FloatingActionsProps {
  onOpenDemoModal: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenDemoModal }) => {
  const [isCallOpen, setIsCallOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Hello MIZUQI, I would like to enquire about your water purification and ionization machines.'
  )}`;

  return (
    <>
      {/* Floating Call Us Now Button (Left Bottom Corner - Desktop & Tablet) */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:flex items-center">
        <button
          onClick={() => setIsCallOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white shadow-xl shadow-red-900/20 transition-all duration-300 hover:scale-105"
          aria-label="Call Us Now"
        >
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-400" />
          </span>
          <Phone className="w-5 h-5" />
          <span className="text-xs font-bold tracking-wide">Call Us Now</span>
        </button>
      </div>

      {/* Floating WhatsApp Button (Right Bottom Corner - Desktop & Tablet) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-xl shadow-emerald-900/20 transition-all duration-300 hover:scale-105"
          aria-label="Chat on WhatsApp"
        >
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400" />
          </span>
          <MessageCircle className="w-5 h-5 fill-white/10" />
          <span className="text-xs font-bold tracking-wide">WhatsApp Us</span>
        </a>
      </div>

      {/* Mobile Sticky Quick Action Bar (Only on mobile screens) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200 px-3 py-2 shadow-lg">
        <div className="grid grid-cols-3 gap-2">
          {/* Phone Logo Trigger */}
          <button
            onClick={() => setIsCallOpen(true)}
            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-red-50 border border-red-200 text-red-700 active:bg-red-100"
          >
            <Phone className="w-4 h-4 text-red-600 mb-0.5" />
            <span className="text-[10px] font-semibold">Call Now</span>
          </button>

          {/* Book Demo (Center) */}
          <button
            type="button"
            onClick={onOpenDemoModal}
            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-gradient-to-r from-blue-700 to-sky-700 text-white font-semibold active:opacity-90 shadow-sm"
          >
            <Calendar className="w-4 h-4 text-white mb-0.5" />
            <span className="text-[10px] font-semibold">Book Demo</span>
          </button>

          {/* WhatsApp (Right) */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 active:bg-emerald-100"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600 mb-0.5" />
            <span className="text-[10px] font-semibold">WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Center-Middle "CALL US NOW" Popup Modal when Phone Logo is clicked */}
      {isCallOpen && (
        <div
          onClick={() => setIsCallOpen(false)}
          className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4 animate-water-enter"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden"
          >
            <button
              onClick={() => setIsCallOpen(false)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md"
              aria-label="Close Call Us Now"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Call Us Now Banner Image */}
            <div className="bg-white pt-4 px-4">
              <a href={`tel:${COMPANY_INFO.phone}`} className="block">
                <img
                  src="/images/call-us-now.png"
                  alt="Call Us Now +91 98929 32622"
                  className="w-full h-auto object-contain rounded-2xl hover:scale-[1.02] transition-transform"
                />
              </a>
            </div>

            {/* Direct Action Controls */}
            <div className="p-6 text-center space-y-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-red-600">
                  MIZUQI Direct Customer Support
                </div>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="text-2xl sm:text-3xl font-extrabold text-sky-950 hover:text-red-600 transition-colors inline-block mt-1"
                >
                  +91 98929 32622
                </a>
                <p className="text-xs text-slate-500 mt-1">
                  Tap below to call our Malad East, Mumbai water specialists directly.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 shadow-md"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
