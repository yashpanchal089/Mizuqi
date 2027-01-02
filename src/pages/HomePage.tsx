import React, { useState, useEffect, Suspense, lazy } from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Activity,
  CheckCircle2,
  Calendar,
  MessageCircle,
  Phone,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Layers,
  Zap,
  Microscope,
  Sliders
} from 'lucide-react';
import { WaterWaveDivider } from '../components/WaterWaveDivider';
import type { ProductCategory } from '../data/products';
import { COMPANY_INFO } from '../data/company';
import { PRODUCTS_DATA } from '../data/products';
import { FAQS_DATA } from '../data/faq';

const WaterSimulator = lazy(() =>
  import('../components/WaterSimulator').then((m) => ({ default: m.WaterSimulator }))
);
const HomeCarousel = lazy(() =>
  import('../components/HomeCarousel').then((m) => ({ default: m.HomeCarousel }))
);
const Product3DShowcase = lazy(() =>
  import('../components/Product3DShowcase').then((m) => ({ default: m.Product3DShowcase }))
);

interface HomePageProps {
  onNavigate: (page: string, category?: ProductCategory | 'all') => void;
  onOpenDemoModal: (preSelectedProduct?: string) => void;
}

const HERO_SLIDES = [
  {
    src: '/images/hero-purifier.jpg',
    alt: 'MIZUQI Ion-Prime Series 7 Alkaline Water Ionizer',
    topBadge: 'Real-time pH: 9.5',
    topSub: 'Micro-Clustered Alkaline Flow',
    bottomTitle: '7 Platinum-Coated Plates',
    bottomSub: 'DARC Self-Cleaning Core',
  },
  {
    src: '/images/ionization-cell.jpg',
    alt: 'MIZUQI Titanium-Platinum Electrolysis Chamber',
    topBadge: 'ORP: -400 mV+',
    topSub: 'Dissolved Molecular Hydrogen (H₂)',
    bottomTitle: 'Round-Edge Pt-Ti Mesh',
    bottomSub: 'Dualized Inlet Electrolysis',
  },
  {
    src: '/images/ro-purifier.jpg',
    alt: 'MIZUQI HydroPure RO & UV Water Purifier',
    topBadge: '0.0001μm Filtration',
    topSub: 'RO + UV-C LED + Mineralizer',
    bottomTitle: 'Indian Borewell & Municipal',
    bottomSub: 'Balanced Ca²⁺ & Mg²⁺ Output',
  },
  {
    src: '/images/water-ionizer.jpg',
    alt: 'MIZUQI Water Ionizer Polarity Reversal & Flow Diagram',
    topBadge: 'Tankless Direct Flow',
    topSub: 'Zero Stagnant Stored Water',
    bottomTitle: 'Auto Polarity Reversal',
    bottomSub: 'pH 3.0 to 12.0 Versatility',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenDemoModal }) => {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [heroSlide, setHeroSlide] = useState<number>(0);
  const [heroPaused, setHeroPaused] = useState<boolean>(false);

  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroPaused]);

  const activeHeroSlide = HERO_SLIDES[heroSlide];

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="relative overflow-hidden bg-transparent">
      {/* =========================================================================
          HERO SECTION (Light, Clean, Aesthetic)
      ========================================================================= */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex flex-col items-center justify-center pt-5 sm:pt-8 pb-16 sm:pb-20 px-4 sm:px-8 bg-transparent">

        {/* Top-Right Corner Certification & Initiative Logos (flows cleanly on mobile) */}
        <div className="mb-5 sm:mb-0 sm:absolute sm:top-6 sm:right-8 z-20 flex items-center gap-2 sm:gap-3 bg-white/95 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-2xl border border-slate-200/80 shadow-sm">
          <img
            src="/images/logos/make-in-india.png"
            alt="Make in India"
            width={72}
            height={36}
            className="h-6 sm:h-8 md:h-9 w-auto object-contain"
          />
          <span className="h-4 sm:h-5 w-px bg-slate-200" />
          <img
            src="/images/logos/skill-india.png"
            alt="Skill India"
            width={72}
            height={36}
            className="h-6 sm:h-8 md:h-9 w-auto object-contain"
          />
          <span className="h-4 sm:h-5 w-px bg-slate-200" />
          <img
            src="/images/logos/wqa-logo.png"
            alt="Water Quality Association"
            width={72}
            height={36}
            className="h-6 sm:h-8 md:h-9 w-auto object-contain"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center sm:pt-12 lg:pt-0">
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs sm:text-sm font-semibold shadow-xs">
              <Sparkles className="w-4 h-4 text-sky-600" />
              <span>Advanced Water Technology &bull; Engineered for Modern Living</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-sky-950 tracking-tight leading-[1.14]">
              A Better Relationship{' '}
              <span className="bg-gradient-to-r from-blue-700 via-sky-700 to-cyan-700 bg-clip-text text-transparent">
                with Water.
              </span>
            </h1>

            {/* Supporting Text in refined slate to avoid overwhelming blue */}
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
              Discover thoughtfully engineered water purification and ionization solutions designed for modern living. Pure science, verified clarity, and zero pseudoscience.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-semibold text-white bg-gradient-to-r from-blue-700 to-sky-700 hover:from-blue-800 hover:to-sky-800 shadow-lg shadow-sky-700/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-5 h-5 text-white" />
              </button>

              <button
                onClick={() => onOpenDemoModal()}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-sm transition-all duration-300"
              >
                <Calendar className="w-5 h-5 text-sky-600" />
                <span>Book a Demo</span>
              </button>
            </div>

            {/* Trust Signals & Verification */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span className="font-medium">Japanese-Inspired Electrolysis</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span className="font-medium">Multi-Stage RO &amp; Carbon</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span className="font-medium">Local Mumbai Headquarters</span>
              </div>
            </div>
          </div>

          {/* Right Column: Continuous 4-Image Product & Water Ionizer Hero Slider */}
          <div
            className="lg:col-span-5 relative"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Sliding Product Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200/80 group bg-white">
                <div
                  className="flex transition-transform duration-700 ease-in-out"
                  style={{ transform: `translateX(-${heroSlide * 100}%)` }}
                >
                  {HERO_SLIDES.map((slide, idx) => (
                    <div key={idx} className="w-full shrink-0 aspect-[4/3] bg-slate-50">
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        width={720}
                        height={540}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        fetchPriority={idx === 0 ? 'high' : 'low'}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  ))}
                </div>

                {/* Prev / Next Controls (visible on touchscreens, hover on desktop) */}
                <button
                  onClick={() =>
                    setHeroSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 rounded-full bg-white/85 backdrop-blur-md border border-slate-200 text-sky-900 opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity shadow-md hover:bg-white"
                  aria-label="Previous product slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 rounded-full bg-white/85 backdrop-blur-md border border-slate-200 text-sky-900 opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity shadow-md hover:bg-white"
                  aria-label="Next product slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Frosted telemetry overlays (compact on mobile) */}
                <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 bg-white/95 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border border-sky-200 text-[11px] sm:text-xs shadow-md transition-all">
                  <div className="flex items-center gap-1.5 text-sky-700 font-bold">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-sky-500" aria-hidden="true" />
                    <span>{activeHeroSlide.topBadge}</span>
                  </div>
                  <span className="hidden sm:block text-[10px] text-slate-600 font-medium">
                    {activeHeroSlide.topSub}
                  </span>
                </div>

                <div className="absolute bottom-9 right-2.5 sm:bottom-10 sm:right-4 bg-white/95 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border border-sky-200 text-[11px] sm:text-xs text-right shadow-md transition-all">
                  <div className="text-sky-950 font-bold">{activeHeroSlide.bottomTitle}</div>
                  <span className="hidden sm:block text-[10px] text-sky-700 font-mono font-medium">
                    {activeHeroSlide.bottomSub}
                  </span>
                </div>

                {/* Slide Dots (24px+ touch targets) */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-0.5 bg-slate-900/70 px-2 py-0.5 rounded-full">
                  {HERO_SLIDES.map((_, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setHeroSlide(idx)}
                      className="p-2 flex items-center justify-center"
                      aria-label={`Slide ${idx + 1}`}
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                          heroSlide === idx ? 'w-5 bg-cyan-300' : 'w-1.5 bg-white/75'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Decorative Subtle Backglow */}
            </div>
          </div>
        </div>
      </section>

      {/* Flowing Water Wave Divider */}
      <WaterWaveDivider className="-mt-12 relative z-20" />

      {/* Center-Middle Call Us Now Banner */}
      <section className="py-8 px-4 sm:px-8 max-w-4xl mx-auto">
        <a
          href={`tel:${COMPANY_INFO.phone}`}
          className="group block rounded-3xl bg-white/95 border border-red-200/80 shadow-lg hover:shadow-xl hover:border-red-300 transition-all p-3 sm:p-4 overflow-hidden"
          title="Call MIZUQI Now: +91 98929 32622"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <img
              src="/images/call-us-now.png"
              alt="Call Us Now +91 98929 32622"
              width={260}
              height={112}
              loading="lazy"
              decoding="async"
              className="h-24 sm:h-28 w-auto object-contain mx-auto sm:mx-0 group-hover:scale-[1.02] transition-transform"
            />
            <div className="text-center sm:text-right pr-0 sm:pr-4 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-red-600">
                24/7 Sales &amp; Service Helpline
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-950 group-hover:text-red-600 transition-colors">
                +91 98929 32622
              </div>
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-700 text-white text-xs font-bold shadow-sm">
                <Phone className="w-3.5 h-3.5" />
                <span>Tap to Call Now</span>
              </div>
            </div>
          </div>
        </a>
      </section>

      {/* Lazy-Loaded Interactive Below-the-Fold Sections */}
      <Suspense fallback={<div className="py-12 text-center text-xs text-slate-600">Loading interactive showcase...</div>}>
        {/* Spotlight Carousel Section */}
        <HomeCarousel
          onNavigate={onNavigate}
          onOpenDemoModal={() => onOpenDemoModal()}
        />

        <WaterWaveDivider flip className="opacity-70" />

        {/* Interactive 3D Product & Practical Water Architecture Showcase */}
        <Product3DShowcase
          onNavigate={onNavigate}
          onOpenDemoModal={onOpenDemoModal}
        />

        <WaterWaveDivider className="opacity-70" />

        {/* Interactive Live Water Glass Simulator */}
        <WaterSimulator onOpenDemoModal={() => onOpenDemoModal()} />
      </Suspense>

      {/* =========================================================================
          PRODUCT SHOWCASE SECTION
      ========================================================================= */}
      <section
        className="py-24 px-4 sm:px-8 max-w-7xl mx-auto"
        style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 650px' }}
      >
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
            <Droplets className="w-3.5 h-3.5 text-sky-600" />
            <span>Engineered Water Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sky-950">
            Precision Purifiers &amp; Water Ionizers
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Every home and water source is unique. MIZUQI delivers dedicated solutions for deep contaminant removal and precision electrolytic ionization.
          </p>
        </div>

        {/* 3 Featured Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS_DATA.slice(0, 3).map((product) => (
            <div
              key={product.id}
              className="group relative rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all duration-300 hover:-translate-y-1.5 shadow-sm hover:shadow-xl flex flex-col justify-between overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-lg border border-sky-200 text-[11px] font-semibold text-sky-800 shadow-xs">
                  {product.badge}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-[11px] font-mono text-sky-700 font-semibold mb-1">
                    {product.modelCode}
                  </div>
                  <h3 className="text-xl font-bold text-sky-950 group-hover:text-sky-700 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Key features bullets */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                  {product.keyFeatures.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="pt-3 flex items-center gap-2">
                  <button
                    onClick={() => onNavigate('products')}
                    className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-all text-center"
                  >
                    View Specs
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenDemoModal(product.name)}
                    className="py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-sky-700 hover:from-blue-800 hover:to-sky-800 shadow-sm"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-2 text-sky-700 hover:text-sky-900 font-semibold text-sm underline underline-offset-4"
          >
            <span>Explore full product catalog &amp; replacement filters</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* =========================================================================
          TECHNOLOGY OVERVIEW & WATER SCIENCE
      ========================================================================= */}
      <section
        className="py-24 bg-slate-50/70 border-y border-slate-200"
        style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 700px' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Visual Column */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-white">
                <img
                  src="/images/ionization-cell.jpg"
                  alt="Precision Electrolytic Ionization Cell Technology"
                  width={720}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg">
                  <div className="text-xs font-bold text-sky-700 uppercase tracking-wider mb-1">
                    Science in Motion
                  </div>
                  <h3 className="text-sky-950 font-bold text-base">
                    Electrolysis Cell: Micro-Mesh Ti/Pt Anode &amp; Cathode Stack
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    High-efficiency direct current passes between platinum-clad plates to generate stable alkaline and acidic streams without chemicals.
                  </p>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-100/70 px-3 py-1 rounded-full border border-sky-200">
                <Microscope className="w-3.5 h-3.5 text-sky-600" />
                <span>Water Purification vs. Water Ionization</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-sky-950 leading-tight">
                Two Distinct Technologies. One Clean Standard.
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Many brands conflate filtration with ionization. At MIZUQI, we keep the science transparent and disciplined:
              </p>

              {/* 2 Feature Boxes */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-1.5">
                  <div className="flex items-center gap-2 text-sky-950 font-bold text-sm">
                    <Layers className="w-4 h-4 text-sky-600" />
                    <span>Stage 1: Multi-Barrier Water Purification</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Spun polypropylene, activated coconut carbon, and 0.0001-micron Reverse Osmosis membranes physically extract heavy metals, excess salts (TDS), chlorine, and micro-contaminants from raw water.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 space-y-1.5 shadow-xs">
                  <div className="flex items-center gap-2 text-sky-950 font-bold text-sm">
                    <Zap className="w-4 h-4 text-sky-600" />
                    <span>Stage 2: Precision Water Ionization (Electrolysis)</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Purified water is conducted through medical-grade titanium-platinum plates where controlled electrical currents rearrange water molecules into alkaline water enriched with dissolved molecular hydrogen (H2).
                  </p>
                </div>
              </div>

              {/* Scientific Disclaimer Card */}
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 leading-relaxed shadow-xs">
                <span className="text-sky-800 font-semibold">Strict Transparency Notice: </span>
                Neither pH nor TDS alone guarantees water safety. Water must first be verified pure before ionization. We make zero unsubstantiated medical claims.
              </div>

              <div>
                <button
                  onClick={() => onNavigate('technology')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm"
                >
                  <span>Explore Interactive Water-Flow Diagram</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY CHOOSE MIZUQI
      ========================================================================= */}
      <section
        className="py-24 px-4 sm:px-8 max-w-7xl mx-auto"
        style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 650px' }}
      >
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>The MIZUQI Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sky-950">
            Engineered with Integrity. Grounded in Science.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Why leading homeowners, medical practitioners, and water connoisseurs choose MIZUQI for their daily hydration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all space-y-3 shadow-xs hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-sky-950">Truthful Science</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              No miracle claims or disease-curing exaggerations. We provide verifiable lab metrics, transparent mineral profiles, and clear maintenance intervals.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all space-y-3 shadow-xs hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-sky-950">Titanium-Platinum Core</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Medical-grade Grade-1 titanium slotted electrode plates electroplated with 99.99% pure platinum for maximum conductivity and zero leaching.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all space-y-3 shadow-xs hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-sky-950">Borewell &amp; Metro Ready</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Customized pre-filtration stages engineered to tackle high TDS, silt fluctuations, and pipe rust common across Indian municipal lines.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all space-y-3 shadow-xs hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Sliders className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-sky-950">Direct Malad Service</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Direct headquarters support located at 21, Khot Dongri CHS, Rani Sati Road, Malad East, Mumbai - 400097, with genuine replacement cartridges and prompt technician response.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          MANUFACTURING & ENGINEERING STORY TEASER
      ========================================================================= */}
      <section className="py-20 bg-slate-50/80 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700">
                <span>Precision Production Lifecycle</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-sky-950">
                How We Build and Test Every Machine
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Before any MIZUQI system reaches your kitchen or workplace, it passes through 6 stages of verification: Component Sourcing QC, Cleanroom Sub-Assembly, 48-Hour Wet Testing, Nitrogen/Helium Leak Checks, Shock-Proof Packaging, and On-Site Baseline Calibration.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sky-700 hover:text-sky-900 font-semibold text-sm underline"
                >
                  <span>Read our complete engineering philosophy &amp; manufacturing story</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
                <img
                  src="/images/lab-testing.jpg"
                  alt="MIZUQI Water Technology Spectrometry and Assembly Lab"
                  width={720}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CUSTOMER ENQUIRY CTA BANNER
      ========================================================================= */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900 via-sky-900 to-sky-950 p-8 sm:p-12 border border-sky-800 shadow-xl text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Ready for Pure, Scientifically Ionized Water?
            </h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Schedule a personalized home baseline water test in Mumbai or connect with our water technology engineers for guidance on selecting the right system.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onOpenDemoModal()}
              className="px-8 py-3.5 rounded-full font-bold text-sky-950 bg-white hover:bg-slate-100 shadow-md transition-all text-sm flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-sky-700" />
              <span>Book In-Home Demo</span>
            </button>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
                'Hello MIZUQI, I would like to book a water purifier and ionizer demo.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full font-bold text-white bg-emerald-700 hover:bg-emerald-800 shadow-md transition-all text-sm flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: {COMPANY_INFO.whatsappDisplay}</span>
            </a>

            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="px-6 py-3.5 rounded-full font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-sm flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-sky-300" />
              <span>Call: {COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FAQS SECTION
      ========================================================================= */}
      <section className="py-20 px-4 sm:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-3xl font-extrabold text-sky-950">Frequently Asked Questions</h2>
          <p className="text-sm text-slate-600">
            Clear, transparent answers about water science, filtration stages, and machine maintenance.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS_DATA.slice(0, 6).map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl bg-white border border-slate-200 overflow-hidden transition-colors shadow-xs"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-sky-950 hover:text-sky-700 transition-colors text-sm sm:text-base gap-4"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-sky-600 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => onNavigate('faq')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-all"
          >
            <span>View All {FAQS_DATA.length} FAQs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
