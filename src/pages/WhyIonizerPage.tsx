import React, { useState, useEffect } from 'react';
import {
  Zap,
  Droplets,
  Sparkles,
  ArrowRight,
  Calendar,
  Play,
  Pause,
  Filter,
  BatteryCharging,
  GitFork,
  ShieldCheck,
  CheckCircle2,
  FlaskConical,
  Leaf,
  SprayCan,
  HeartHandshake,
} from 'lucide-react';
import { PH_SCALE_DATA } from '../data/technology';

interface WhyIonizerPageProps {
  onNavigate: (page: string, category?: 'all' | 'uv' | 'ro' | 'ionizer') => void;
  onOpenDemoModal: (productName?: string) => void;
}

const WORKING_STEPS = [
  {
    step: 1,
    title: 'External Water Filter & Pre-Carbon',
    shortLabel: 'Step 1: Filtration',
    icon: Filter,
    color: 'sky',
    summary: 'Water passes through the External water filter',
    detail:
      'Water coming from your tap is directly fed into the “IN” tube on the External water filter. The water runs through the External filter and Pre Carbon filter once it is in there, removing as many contaminants, chlorine, and sediments as possible before electrolysis.',
  },
  {
    step: 2,
    title: 'Electrolysis Across + and − Plates',
    shortLabel: 'Step 2: Electrolysis',
    icon: BatteryCharging,
    color: 'blue',
    summary:
      'The water ionizer undergoes electrolysis wherein water runs over positive and negative electrodes',
    detail:
      'The water then passes over the platinum-titanium plates inside the ionizer. A very specific low-voltage electric current passes through, causing soluble minerals, heavy metals, and ions to be attracted to either the positive pole or negative pole depending on their electrical energy signature—separating water into alkaline and acidic streams.',
  },
  {
    step: 3,
    title: 'H⁺ & OH⁻ Stream Separation',
    shortLabel: 'Step 3: Ionization',
    icon: GitFork,
    color: 'indigo',
    summary:
      'Alkaline (OH⁻) and Acidic (H⁺) water are created by splitting water into negative and positive ions',
    detail:
      'In this process, water is separated into H⁺ (acidic water for external skin, plants, and disinfecting) and OH⁻ (alkaline water for drinking). This electrolysis is responsible for giving you rich antioxidant content and micro-clustering the water for smoother hydration.',
  },
];

const ORP_DATA = [
  { label: 'Alkaline Ionized Water (MIZUQI)', orp: -400, type: 'antioxidant' as const },
  { label: 'Green Tea', orp: -180, type: 'antioxidant' as const },
  { label: 'Cranberry Juice', orp: -150, type: 'antioxidant' as const },
  { label: 'Fresh Orange Juice', orp: -100, type: 'antioxidant' as const },
  { label: 'Reverse Osmosis Water', orp: 200, type: 'oxidant' as const },
  { label: 'Distilled Water', orp: 200, type: 'oxidant' as const },
  { label: 'Tap Water', orp: 250, type: 'oxidant' as const },
  { label: 'Bottled Water', orp: 300, type: 'oxidant' as const },
  { label: 'Soda', orp: 400, type: 'oxidant' as const },
];

const PH_UTILITY_USES = [
  {
    num: '01',
    ph: '3.0 – 4.0 pH',
    title: 'Chemical-Free Antibacterial Cleaner',
    desc: 'A completely antibacterial, chemical-free cleaner for your household kitchen counters, utensils, and surfaces.',
    tone: 'rose',
  },
  {
    num: '02',
    ph: '4.0 – 5.0 pH',
    title: 'Gentle Makeup Remover',
    desc: 'Mild acidic beauty water matches skin pH to gently lift makeup and tone skin without harsh astringents.',
    tone: 'amber',
  },
  {
    num: '03',
    ph: '3.0 – 4.0 pH',
    title: 'Natural Hand Sanitizer',
    desc: 'Strong acidic water provides a rapid, alcohol-free sanitizing rinse for hands.',
    tone: 'rose',
  },
  {
    num: '04',
    ph: '3.0 – 4.0 pH',
    title: 'Antiseptic Mouthwash',
    desc: 'Use as an antiseptic and antibacterial daily mouthwash rinse (do not swallow).',
    tone: 'rose',
  },
  {
    num: '05',
    ph: '3.0 – 4.0 pH',
    title: 'Targeted Skin Care Soothing',
    desc: 'Can be applied externally to soothe skin prone to acne, psoriasis, and eczema.',
    tone: 'amber',
  },
  {
    num: '06',
    ph: '4.0 – 5.0 pH',
    title: 'Eliminate Pet Smells',
    desc: 'Safe, fragrance-free acidic rinse to neutralize pet odors on coats, paws, and bedding.',
    tone: 'amber',
  },
  {
    num: '07',
    ph: '10.5+ pH',
    title: 'Fruits & Vegetables Antioxidant Wash',
    desc: 'Adds extra antioxidants and helps strip oil-based surface residues from fresh fruits and vegetables.',
    tone: 'indigo',
  },
];

export const WhyIonizerPage: React.FC<WhyIonizerPageProps> = ({
  onNavigate,
  onOpenDemoModal,
}) => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [selectedPh, setSelectedPh] = useState<number>(9.5);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev >= 3 ? 1 : prev + 1));
    }, 3200);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const activePh = PH_SCALE_DATA.find((p) => p.ph === selectedPh) || PH_SCALE_DATA[3];
  const currentStepData = WORKING_STEPS.find((s) => s.step === activeStep) || WORKING_STEPS[0];

  return (
    <div className="bg-transparent">
      {/* =====================================================================
          HERO SECTION WITH WATER IONIZER DIAGRAM
      ===================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/50 via-transparent to-transparent py-12 sm:py-18 px-4 sm:px-8 border-b border-slate-100/80">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/80 border border-sky-200 text-xs font-semibold uppercase tracking-wider text-sky-800">
              <Zap className="w-3.5 h-3.5 text-sky-600" />
              <span>Why Water Ionizer</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-sky-950 tracking-tight leading-[1.15]">
              How Does a MIZUQI
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-700">
                Water Ionizer Work?
              </span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              From tap water filtration to low-voltage electrolysis across platinum-titanium plates—discover how MIZUQI transforms ordinary water into antioxidant-rich alkaline drinking water and versatile acidic utility water.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onNavigate('products', 'ionizer')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 shadow-md shadow-sky-600/20 transition-all"
              >
                <span>Explore Alkaline Ionizers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onOpenDemoModal('MIZUQI Ion-Prime Series 7')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-all"
              >
                <Calendar className="w-4 h-4 text-sky-600" />
                <span>Book Live ORP &amp; pH Demo</span>
              </button>
            </div>
          </div>

          {/* Official Water Ionizer Working Diagram Image */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-sky-200 shadow-xl bg-white p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between text-xs px-1">
                <span className="font-bold text-sky-900 flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-sky-600" />
                  MIZUQI Electrolysis &amp; Polarity Reversal Architecture
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 font-semibold border border-sky-200">
                  No Stagnant Tank
                </span>
              </div>
              <div className="rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                <img
                  src="/images/water-ionizer.jpg"
                  alt="MIZUQI Water Ionizer Working Process & Polarity Reversal Diagram"
                  className="w-full h-auto object-contain"
                />
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                Tankless direct-flow electrolysis with automatic electrode polarity &amp; flow direction reversal prevents mineral scaling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          INTERACTIVE WORKING FLOW ANIMATION (STEPS 1, 2, 3)
      ===================================================================== */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Working Flow</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-sky-950">
              3-Step Ionization Process in Motion
            </h2>
            <p className="text-sm text-slate-600">
              Click any step or watch the automated flow animation to see how tap water becomes alkaline &amp; acidic streams.
            </p>
          </div>

          <button
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100 transition-colors self-start sm:self-auto"
          >
            {isAutoPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-sky-600" />
                <span>Pause Flow Animation</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-sky-600" />
                <span>Play Flow Animation</span>
              </>
            )}
          </button>
        </div>

        {/* Animated Visual Pipeline Diagram */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-sky-950 to-blue-950 text-white p-6 sm:p-10 shadow-2xl border border-sky-800/40 space-y-8 overflow-hidden">
          {/* Pipeline Nodes + Animated Water Pipes */}
          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            {/* Node 1: Tap & External Filter */}
            <button
              onClick={() => {
                setIsAutoPlaying(false);
                setActiveStep(1);
              }}
              className={`md:col-span-3 text-left p-5 rounded-2xl border transition-all duration-300 relative ${
                activeStep === 1
                  ? 'bg-sky-500/20 border-sky-400 shadow-lg shadow-sky-500/20 scale-[1.02]'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/30 text-sky-200 border border-sky-400/40">
                  STEP 1
                </span>
                <Filter
                  className={`w-5 h-5 ${
                    activeStep === 1 ? 'text-sky-300 animate-pulse' : 'text-slate-400'
                  }`}
                />
              </div>
              <div className="font-bold text-base">Tap &rarr; External Filter</div>
              <p className="text-xs text-sky-100/80 mt-1">
                “IN” tube feeds Pre-Carbon &amp; External Filter to strip contaminants.
              </p>
            </button>

            {/* Animated Connector 1 -> 2 */}
            <div className="hidden md:flex md:col-span-1 items-center justify-center relative">
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden relative">
                <div
                  className={`h-full w-1/2 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 transition-all duration-700 ${
                    activeStep >= 1 ? 'animate-pulse translate-x-full' : ''
                  }`}
                  style={{
                    animation: 'flowPulse 1.6s linear infinite',
                  }}
                />
              </div>
              <ArrowRight className="w-4 h-4 text-sky-300 shrink-0 ml-1" />
            </div>

            {/* Node 2: Electrolysis Plates */}
            <button
              onClick={() => {
                setIsAutoPlaying(false);
                setActiveStep(2);
              }}
              className={`md:col-span-3 text-left p-5 rounded-2xl border transition-all duration-300 ${
                activeStep === 2
                  ? 'bg-blue-500/25 border-blue-400 shadow-lg shadow-blue-500/25 scale-[1.02]'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/30 text-blue-200 border border-blue-400/40">
                  STEP 2
                </span>
                <BatteryCharging
                  className={`w-5 h-5 ${
                    activeStep === 2 ? 'text-cyan-300 animate-bounce' : 'text-slate-400'
                  }`}
                />
              </div>
              <div className="font-bold text-base">Electrolysis Chamber (+ / −)</div>
              <p className="text-xs text-sky-100/80 mt-1">
                Low-voltage current attracts minerals &amp; ions to positive &amp; negative poles.
              </p>
            </button>

            {/* Animated Connector 2 -> 3 */}
            <div className="hidden md:flex md:col-span-1 items-center justify-center relative">
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden relative">
                <div
                  className="h-full w-1/2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400"
                  style={{
                    animation: 'flowPulse 1.6s linear infinite 0.4s',
                  }}
                />
              </div>
              <ArrowRight className="w-4 h-4 text-cyan-300 shrink-0 ml-1" />
            </div>

            {/* Node 3: Dual Output Streams */}
            <button
              onClick={() => {
                setIsAutoPlaying(false);
                setActiveStep(3);
              }}
              className={`md:col-span-3 text-left p-5 rounded-2xl border transition-all duration-300 ${
                activeStep === 3
                  ? 'bg-indigo-500/25 border-indigo-400 shadow-lg shadow-indigo-500/25 scale-[1.02]'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/30 text-indigo-200 border border-indigo-400/40">
                  STEP 3
                </span>
                <GitFork
                  className={`w-5 h-5 ${
                    activeStep === 3 ? 'text-indigo-300 animate-pulse' : 'text-slate-400'
                  }`}
                />
              </div>
              <div className="font-bold text-base">OH⁻ Alkaline &amp; H⁺ Acidic</div>
              <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-semibold">
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/25 text-emerald-200 border border-emerald-400/30">
                  OH⁻ Drink &amp; Antioxidants
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/25 text-amber-200 border border-amber-400/30">
                  H⁺ Skin &amp; Cleaning
                </span>
              </div>
            </button>
          </div>

          {/* Active Step Detailed Explanation Box */}
          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-sky-500/25 border border-sky-400/40 flex items-center justify-center shrink-0">
              <currentStepData.icon className="w-6 h-6 text-sky-300" />
            </div>
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                Step {currentStepData.step} of 3 &bull; {currentStepData.title}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {currentStepData.summary}
              </h3>
              <p className="text-sm text-sky-100/90 leading-relaxed">
                {currentStepData.detail}
              </p>
            </div>
          </div>

          <style>{`
            @keyframes flowPulse {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(200%); }
            }
          `}</style>
        </div>
      </section>

      {/* =====================================================================
          FEATURE 1: ANTIOXIDANT RICH WATER & ORP COMPARISON CHART
      ===================================================================== */}
      <section className="py-16 px-4 sm:px-8 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-200">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Benefit #1 &bull; Antioxidant Potential (ORP)</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-sky-950 leading-tight">
              Antioxidant-Rich Water: More Negative ORP Than Green Tea
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Even more remarkable than pH is the antioxidant potential of freshly ionized water. When tap water passes across the MIZUQI electrolysis plates, it receives a mild electrical charge—producing <strong>antioxidant alkaline water</strong> (negative ORP, typically <strong>-50 mV to -400 mV and above</strong>) and oxidant acidic water.
            </p>

            <p className="text-sm text-slate-600 leading-relaxed">
              Antioxidants in liquids are measured in <strong>Oxidation-Reduction Potential (ORP)</strong>. The higher the negative number, the stronger the electron-donating antioxidant capacity—surpassing celebrated antioxidant drinks like green tea (-180 mV) and fresh orange juice (-100 mV).
            </p>

            <div className="p-4 rounded-2xl bg-white border border-sky-200 shadow-xs space-y-2">
              <div className="text-xs font-bold text-sky-950 uppercase tracking-wider">
                Quick ORP Rule of Thumb
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-emerald-700 font-semibold">
                  &larr; Negative (−mV) = Antioxidant
                </span>
                <span className="text-rose-700 font-semibold">
                  Positive (+mV) = Oxidizing &rarr;
                </span>
              </div>
            </div>
          </div>

          {/* Right Visual ORP Bar Chart */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-sky-950">
                  Average ORP Score Comparison (mV)
                </h3>
                <p className="text-xs text-slate-500">
                  Negative values indicate antioxidant potential; positive values indicate oxidation.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {ORP_DATA.map((item) => {
                const isAntioxidant = item.type === 'antioxidant';
                const widthPct = Math.min(100, (Math.abs(item.orp) / 400) * 100);
                const isMizuqi = item.label.includes('MIZUQI');

                return (
                  <div
                    key={item.label}
                    className={`p-3 rounded-xl border transition-all ${
                      isMizuqi
                        ? 'bg-emerald-50/70 border-emerald-300 shadow-xs'
                        : 'bg-slate-50/60 border-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                      <span
                        className={`font-semibold ${
                          isMizuqi ? 'text-emerald-950 font-bold' : 'text-slate-700'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        className={`font-extrabold tabular-nums ${
                          isAntioxidant ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {item.orp > 0 ? `+${item.orp}` : item.orp} mV
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-200/70 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isAntioxidant
                            ? isMizuqi
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                              : 'bg-emerald-400'
                            : 'bg-gradient-to-r from-amber-400 to-rose-500'
                        }`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FEATURE 2: PERFECT pH (7.5–9) & FULL pH 3 TO 12 UTILITY USES
      ===================================================================== */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
            <Droplets className="w-3.5 h-3.5 text-sky-600" />
            <span>Benefit #2 &bull; Precision pH Control (pH 3 to pH 12)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-sky-950">
            Perfect Drinking pH (7.5–9.5) + Full Spectrum pH 3 to 12
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            For daily hydration, you can select an ideal alkaline drinking pH between <strong>7.5 and 9.5</strong>. Because an ionizer separates H⁺ and OH⁻ ions on demand, you can also dial in exact acidic or strong alkaline levels—from <strong>pH 3 to pH 12</strong>—for everyday household tasks.
          </p>
        </div>

        {/* Interactive pH Spectrum Selector */}
        <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {PH_SCALE_DATA.map((item) => {
              const isSelected = item.ph === selectedPh;
              return (
                <button
                  key={item.ph}
                  onClick={() => setSelectedPh(item.ph)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                    isSelected
                      ? 'bg-sky-600 text-white border-sky-600 shadow-md scale-105'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                  }`}
                >
                  pH {item.ph}
                </button>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 flex flex-col items-center justify-center p-5 rounded-2xl bg-sky-50 border border-sky-100 text-center space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                Selected Output
              </span>
              <span className="text-4xl font-extrabold text-sky-950">pH {activePh.ph}</span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white text-sky-800 border border-sky-200">
                {activePh.label}
              </span>
            </div>

            <div className="md:col-span-8 space-y-3">
              <div className="text-sm font-semibold text-slate-800">
                Primary Application:{' '}
                <span className="text-sky-700">{activePh.recommendedUse}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{activePh.description}</p>
              <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Generated on-demand via electrolysis—zero chemical additives.</span>
              </div>
            </div>
          </div>
        </div>

        {/* 7 Everyday Uses for Low & High pH Water */}
        <div className="space-y-6">
          <div className="text-center space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-extrabold text-sky-950">
              7 Everyday Uses for Low &amp; High pH Ionized Water
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Beyond drinking—one MIZUQI ionizer replaces multiple chemical household sprays and rinses.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PH_UTILITY_USES.map((use) => (
              <div
                key={use.num}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-400">{use.num}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        use.tone === 'indigo'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          : use.tone === 'amber'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {use.ph}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-sky-950">{use.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{use.desc}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-sky-700">
                  {use.tone === 'indigo' ? (
                    <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                  ) : use.tone === 'amber' ? (
                    <HeartHandshake className="w-3.5 h-3.5 text-amber-600" />
                  ) : (
                    <SprayCan className="w-3.5 h-3.5 text-rose-500" />
                  )}
                  <span>{use.tone === 'indigo' ? 'Alkaline Utility' : 'External Acidic Use'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scientific Transparency Notice */}
        <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 flex items-start gap-3 text-xs text-slate-700">
          <ShieldCheck className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-bold text-sky-950">Scientific Transparency Note: </span>
            Alkaline ionized water is designed for clean, antioxidant-rich hydration and household utility. It is not a pharmaceutical drug and does not replace medical care. For high-TDS borewell water (&gt;350 ppm), MIZUQI recommends pairing an RO + Mineralizer pre-stage before your ionizer.
          </p>
        </div>
      </section>
    </div>
  );
};
