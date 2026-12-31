import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Calendar,
  Droplets,
  Zap,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { ProductCategory } from '../data/products';

interface HomeCarouselProps {
  onNavigate: (page: string, category?: ProductCategory | 'all') => void;
  onOpenDemoModal: () => void;
}

const SLIDES = [
  {
    id: 'ionizer-slide',
    badge: 'Alkaline Water Ionizers • 2 Models',
    title: 'Hydrogen-Rich Alkaline Water with -400 mV+ ORP',
    subtitle: '7 & 9 Round-Edge Platinum-Coated Titanium Mesh Plates',
    description:
      'Dualized water inlet and SMPS high-frequency power deliver crisp 8.5–9.5 pH drinking water rich in dissolved molecular hydrogen (H₂) plus acidic 3.5–5.5 pH utility streams.',
    image: '/images/ionization-cell.jpg',
    stats: ['pH 3.0 – 12.0 Range', '-400 mV+ ORP', 'DARC Self-Clean'],
    ctaLabel: 'Explore Ionizers',
    targetPage: 'products',
    targetCategory: 'ionizer' as ProductCategory,
    gradient: 'from-sky-900 via-blue-900 to-indigo-950',
  },
  {
    id: 'ro-slide',
    badge: 'RO Water Purifiers • 3 Systems',
    title: 'High-Recovery RO Engineered for Indian Borewell Water',
    subtitle: 'Up to 2,000 ppm Input TDS with Post-Mineral Balance',
    description:
      'Strips heavy metals, excess salts, and dissolved impurities down to 0.0001 micron, then restores essential Calcium and Magnesium for natural taste.',
    image: '/images/ro-purifier.jpg',
    stats: ['0.0001μm TFC Membrane', 'Tankless 600G Option', 'Ca & Mg Remineralizer'],
    ctaLabel: 'Explore RO Systems',
    targetPage: 'products',
    targetCategory: 'ro' as ProductCategory,
    gradient: 'from-slate-900 via-sky-950 to-cyan-950',
  },
  {
    id: 'uv-slide',
    badge: 'UV Water Purifiers • 4 Models',
    title: 'Zero-Waste UV-C LED & SS-316L Municipal Disinfection',
    subtitle: '100% Mineral Retention Without Draining a Single Drop',
    description:
      'Ideal for low-TDS municipal water supplies. Instant 275nm UV-C LED and quartz chamber inactivation neutralizes 99.99% of bacteria and viruses.',
    image: '/images/hero-purifier.jpg',
    stats: ['Zero Water Wastage', 'Mercury-Free UV-C LED', 'Retains Natural Minerals'],
    ctaLabel: 'Explore UV Purifiers',
    targetPage: 'products',
    targetCategory: 'uv' as ProductCategory,
    gradient: 'from-cyan-950 via-sky-900 to-blue-950',
  },
  {
    id: 'science-slide',
    badge: 'Live Home Demo • 30-Day Trial',
    title: 'Test Your Own Tap Water Before You Decide',
    subtitle: 'Free TDS, pH & ORP Demonstration Across Mumbai, Pune & Surat',
    description:
      'Our specialists visit your kitchen, test your incoming water live, and back every ionizer with a 30-day risk-free return policy and 1-year parts & labor warranty.',
    image: '/images/water-ionizer.jpg',
    stats: ['Free Live Water Test', '45-Min Hygiene Setup', '30-Day Trial Policy'],
    ctaLabel: 'Book Free Demo',
    targetPage: 'demo',
    targetCategory: undefined,
    gradient: 'from-blue-950 via-sky-900 to-teal-950',
  },
];

export const HomeCarousel: React.FC<HomeCarouselProps> = ({
  onNavigate,
  onOpenDemoModal,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section
      className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>MIZUQI Spotlight Carousel</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
            Complete Water Solutions for Every Source
          </h2>
        </div>

        {/* Arrow Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="p-2.5 rounded-full bg-white border border-slate-200 hover:border-sky-400 hover:bg-sky-50 text-slate-700 transition-all shadow-xs"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="p-2.5 rounded-full bg-white border border-slate-200 hover:border-sky-400 hover:bg-sky-50 text-slate-700 transition-all shadow-xs"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Carousel Frame */}
      <div
        className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${current.gradient} text-white shadow-2xl border border-sky-800/40 transition-all duration-500`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-cyan-200">
              <Droplets className="w-3.5 h-3.5 text-cyan-300" />
              <span>{current.badge}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
              {current.title}
            </h3>

            <p className="text-sm font-semibold text-sky-200">{current.subtitle}</p>

            <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed max-w-2xl">
              {current.description}
            </p>

            {/* Stat Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {current.stats.map((stat) => (
                <span
                  key={stat}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-white"
                >
                  <Zap className="w-3 h-3 text-cyan-300" />
                  {stat}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => {
                  if (current.targetPage === 'demo') {
                    onOpenDemoModal();
                  } else {
                    onNavigate(current.targetPage, current.targetCategory);
                  }
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-sky-950 bg-white hover:bg-sky-50 shadow-lg transition-all"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 text-sky-700" />
              </button>

              <button
                onClick={onOpenDemoModal}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
              >
                <Calendar className="w-4 h-4 text-cyan-300" />
                <span>Schedule Live Demo</span>
              </button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-white">
              <img
                src={current.image}
                alt={current.title}
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-slate-900/80 backdrop-blur-md px-3 py-2 rounded-xl border border-white/15 flex items-center justify-between text-[11px] text-white">
                <span className="flex items-center gap-1.5 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  MIZUQI Precision Water Tech
                </span>
                <span className="text-cyan-300 font-mono">
                  0{activeIndex + 1} / 0{SLIDES.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Progress Dots (24px+ touch targets) */}
        <div className="px-6 pb-4 flex items-center justify-center gap-0.5">
          {SLIDES.map((s, idx) => (
            <button
              type="button"
              key={s.id}
              onClick={() => setActiveIndex(idx)}
              className="p-2 flex items-center justify-center"
              aria-label={`Go to slide ${idx + 1}`}
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-8 bg-cyan-400'
                    : 'w-2 bg-white/40 hover:bg-white/60'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
