import React, { useState } from 'react';
import {
  Star,
  Quote,
  MapPin,
  CheckCircle2,
  Calendar,
  Droplets,
  Sparkles,
  Wrench,
  X,
  ZoomIn,
} from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonials';
import type { TestimonialItem } from '../data/testimonials';

interface TestimonialsPageProps {
  onOpenDemoModal: (productName?: string) => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onOpenDemoModal }) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [activePhotoItem, setActivePhotoItem] = useState<TestimonialItem | null>(null);

  const regions = ['All', 'Mumbai', 'Gujarat', 'Pune', 'Other Cities'];

  const filtered = TESTIMONIALS_DATA.filter(
    (item) => selectedRegion === 'All' || item.region === selectedRegion
  );

  return (
    <div className="bg-transparent">
      {/* Header & Social Proof Stats */}
      <section className="bg-gradient-to-b from-sky-50/50 via-transparent to-transparent py-14 sm:py-18 px-4 sm:px-8 border-b border-slate-100/80">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-100/80 px-3.5 py-1.5 rounded-full border border-sky-200">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>Verified Customer Installations</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-sky-950 tracking-tight max-w-3xl mx-auto">
            Real Homes, Real Installations &amp; 5-Star Feedback
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Explore genuine kitchen installation photos and verified reviews from MIZUQI customers across Mumbai, Pune, Vadodara, Surat, Raigad, and Bengaluru.
          </p>

          {/* Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto pt-4">
            {[
              { value: '19+', label: 'Featured Home Installations' },
              { value: '5.0 / 5', label: 'Service & Demo Rating' },
              { value: '6+ Cities', label: 'Mumbai • Pune • Surat • Blr' },
              { value: '45 Min', label: 'Clean Hygiene Setup' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs"
              >
                <div className="text-xl font-extrabold text-sky-900">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Testimonials Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-10">
        {/* Region Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedRegion === region
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {region === 'All' ? `All Cities (${TESTIMONIALS_DATA.length})` : region}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between rounded-3xl overflow-hidden bg-white border border-slate-200 hover:border-sky-300 hover:shadow-xl transition-all"
            >
              <div>
                {/* Real Customer Installation Photo */}
                <div
                  onClick={() => setActivePhotoItem(item)}
                  className="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.photo}
                    alt={`${item.name} - ${item.productUsed}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-sky-900 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-sky-600/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </span>
                    <div className="flex items-center gap-0.5 bg-black/45 backdrop-blur-sm px-2 py-1 rounded-full">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Review Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-[11px] font-bold">
                      {item.highlight}
                    </span>
                    <Quote className="w-5 h-5 text-sky-200 shrink-0" />
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
              </div>

              {/* Footer Meta */}
              <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-sky-950">{item.name}</div>
                    <div className="text-[11px] text-sky-700 font-semibold flex items-center gap-1">
                      <Droplets className="w-3 h-3" />
                      <span>{item.productUsed}</span>
                    </div>
                  </div>
                  <span title="Verified Installation">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  </span>
                </div>

                {item.engineer && (
                  <div className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1 border-t border-slate-200/60">
                    <Wrench className="w-3 h-3 text-slate-400" />
                    <span>Installed by: <strong className="text-slate-700">{item.engineer}</strong></span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="rounded-3xl bg-gradient-to-r from-sky-950 to-blue-900 text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Experience MIZUQI on Your Own Tap Water
            </h2>
            <p className="text-sky-100 text-sm max-w-xl">
              Book a free home or office demonstration. Our trained engineers test your tap water live and ensure spotless, hygienic installation.
            </p>
          </div>
          <button
            onClick={() => onOpenDemoModal()}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-sky-950 bg-white hover:bg-sky-50 transition-all shrink-0 shadow-md"
          >
            <Calendar className="w-4 h-4 text-sky-700" />
            <span>Book Free Live Demo</span>
          </button>
        </div>
      </section>

      {/* Lightbox Modal for Customer Photo & Story */}
      {activePhotoItem && (
        <div
          onClick={() => setActivePhotoItem(null)}
          className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
          >
            <div className="relative bg-slate-950 max-h-[60vh] flex items-center justify-center">
              <img
                src={activePhotoItem.photo}
                alt={activePhotoItem.name}
                className="max-h-[60vh] w-auto object-contain"
              />
              <button
                onClick={() => setActivePhotoItem(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-slate-800 hover:bg-white shadow-md"
                aria-label="Close photo"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-extrabold text-sky-950">{activePhotoItem.name}</h3>
                  <p className="text-xs text-slate-500">
                    {activePhotoItem.location} &bull; {activePhotoItem.productUsed}
                  </p>
                </div>
                {activePhotoItem.engineer && (
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200">
                    Engineer: {activePhotoItem.engineer}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                &ldquo;{activePhotoItem.quote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
