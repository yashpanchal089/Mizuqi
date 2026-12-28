import React, { useState } from 'react';
import {
  Filter,
  Check,
  Calendar,
  MessageCircle,
  Eye,
  X,
  Layers,
  Wrench,
  ShieldAlert,
  Info,
  Droplets,
  Zap,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { PRODUCTS_DATA } from '../data/products';
import type { ProductItem, ProductCategory, IntendedUse } from '../data/products';
import { COMPANY_INFO } from '../data/company';

interface ProductsPageProps {
  onOpenDemoModal: (productName?: string) => void;
  initialCategory?: ProductCategory | 'all';
  initialProductId?: string;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onOpenDemoModal,
  initialCategory = 'all',
  initialProductId,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>(initialCategory);
  const [selectedUse, setSelectedUse] = useState<IntendedUse | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProduct, setActiveModalProduct] = useState<ProductItem | null>(() =>
    initialProductId ? PRODUCTS_DATA.find((p) => p.id === initialProductId) || null : null
  );
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  React.useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  React.useEffect(() => {
    if (initialProductId) {
      const found = PRODUCTS_DATA.find((p) => p.id === initialProductId);
      if (found) {
        setActiveModalProduct(found);
        setActiveGalleryIndex(0);
      }
    }
  }, [initialProductId]);

  // Filter products
  const filteredProducts = PRODUCTS_DATA.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesUse = selectedUse === 'all' || item.intendedUse.includes(selectedUse);
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.modelCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesUse && matchesSearch;
  });

  const handleOpenDetailModal = (item: ProductItem) => {
    setActiveModalProduct(item);
    setActiveGalleryIndex(0);
  };

  const getWhatsAppProductUrl = (item: ProductItem) => {
    const text = `Hello MIZUQI, I am interested in knowing more about: ${item.name} (${item.modelCode}). Please share the official brochure and installation requirements.`;
    return `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12 bg-transparent">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
          <Droplets className="w-3.5 h-3.5 text-sky-600" />
          <span>Product Line &amp; Solutions</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-sky-950 tracking-tight">
          Engineered Water Appliances
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Explore precision Japanese-inspired electrolytic water ionizers, multi-stage RO purification cabinets, and high-adsorption replacement filter cartridges.
        </p>

        {/* Client Disclaimer Alert Banner */}
        <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-slate-700 flex items-start gap-2.5 text-left max-w-2xl mx-auto shadow-xs">
          <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <p>
            <span className="font-semibold text-sky-950">Client Note on Specifications: </span>
            Product model codes, dimensions, and technical specifications below represent editable placeholders prepared for client verification. Actual factory documentation and verified certifications will be updated upon final client sign-off.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar Controls */}
      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <span className="text-xs text-slate-600 font-semibold mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-sky-600" />
              Category:
            </span>
            {[
              { id: 'all', label: 'All Products (9)' },
              { id: 'uv', label: 'UV Purifiers (4)' },
              { id: 'ro', label: 'RO Systems (3)' },
              { id: 'ionizer', label: 'Alkaline Ionizers (2)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === tab.id
                    ? 'bg-sky-600 text-white shadow-sm font-bold'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="w-full lg:w-72">
            <input
              type="text"
              placeholder="Search by model or feature..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-xl bg-white border border-slate-200 focus:border-sky-500 text-xs text-slate-800 placeholder-slate-400 focus:outline-none shadow-xs"
            />
          </div>
        </div>

        {/* Intended Use Filter */}
        <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-600 font-medium mr-2">Intended Setup:</span>
          {[
            { id: 'all', label: 'All Setups' },
            { id: 'countertop', label: 'Countertop' },
            { id: 'under-sink', label: 'Under-Sink / Concealed' },
            { id: 'residential', label: 'Residential Home' },
            { id: 'commercial', label: 'Commercial & Studios' },
          ].map((use) => (
            <button
              key={use.id}
              onClick={() => setSelectedUse(use.id as any)}
              className={`px-2.5 py-1 rounded-lg transition-colors ${
                selectedUse === use.id
                  ? 'bg-sky-100 text-sky-800 border border-sky-300 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
              }`}
            >
              {use.label}
            </button>
          ))}
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="group rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all duration-300 hover:-translate-y-1.5 shadow-sm hover:shadow-xl flex flex-col justify-between overflow-hidden"
          >
            {/* Image Container with Badge */}
            <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer" onClick={() => handleOpenDetailModal(product)}>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-lg border border-sky-200 text-[11px] font-semibold text-sky-800 shadow-xs">
                {product.badge}
              </div>
              <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2 py-1 rounded-lg border border-slate-200 text-[10px] font-mono text-slate-700">
                {product.category.toUpperCase()}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="text-[11px] font-mono text-sky-700 font-semibold mb-1 flex items-center justify-between">
                  <span>{product.modelCode}</span>
                  <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-medium">
                    Placeholder Spec
                  </span>
                </div>
                <h3
                  onClick={() => handleOpenDetailModal(product)}
                  className="text-xl font-bold text-sky-950 group-hover:text-sky-700 transition-colors cursor-pointer"
                >
                  {product.name}
                </h3>
                <p className="text-xs text-sky-800 mt-1 font-medium">{product.subtitle}</p>
                <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Key Features List */}
              <div className="space-y-1.5 pt-3 border-t border-slate-100 text-xs text-slate-700">
                {product.keyFeatures.slice(0, 3).map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                    <span className="text-[11px] leading-snug">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col gap-2">
                <button
                  onClick={() => handleOpenDetailModal(product)}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-sky-600" />
                  <span>View Technical Details &amp; Gallery</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={getWhatsAppProductUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 py-2 px-3 rounded-xl text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    onClick={() => onOpenDemoModal(product.name)}
                    className="flex items-center justify-center gap-1 py-2 px-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 shadow-sm"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Demo</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
          <p className="text-slate-600 text-sm">No products found matching your active filter criteria.</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedUse('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* =========================================================================
          MIZUQI PRODUCT SPECIFICATION: SMPS POWER SUPPLY & ELECTROLYSIS CHAMBER
      ========================================================================= */}
      <section className="pt-8 border-t border-slate-200 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
            <Cpu className="w-3.5 h-3.5 text-sky-600" />
            <span>MIZUQI Core Product Specifications</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
            SMPS Power Supply &amp; Electrolysis Chamber Engineering
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Built around high-frequency Switching Mode Power Supply (SMPS) stability and round-edge platinum-coated titanium mesh electrolysis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: SMPS Power Supply Device */}
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-sky-100 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700">
                  Power Architecture
                </span>
                <h3 className="text-xl font-extrabold text-sky-950">
                  SMPS Power Supply Device
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              By applying the <strong>Switching Mode Power Supply (SMPS)</strong> method, AC line frequency (50Hz–60Hz) is converted into DC and controlled at high frequency. Because input exchange voltage is converted into a high DC voltage and regulated at high frequency, output voltage remains rock-steady even when input power fluctuates.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-950">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Stable Power Supply</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-6">
                  Electrical power delivery remains consistent even during continual daily operation, maintaining optimal electrolysis performance.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-950">
                  <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>Electrical Safety Protection</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-6">
                  In the event of leakage or short-circuiting that could cause over-current or over-voltage, the SMPS automatically blocks electricity from reaching the product&apos;s internals above determined safety thresholds.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Electrolysis Chamber */}
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-100 border border-blue-200 text-blue-700 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                  Ionization Core
                </span>
                <h3 className="text-xl font-extrabold text-sky-950">
                  Electrolysis Chamber
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The electrolysis cell is the most critical part of a water ionizer, where plate surface treatment determines efficiency. MIZUQI uses a <strong>round-edge platinum-coated titanium mesh</strong> engineered for electrical characteristics—preventing gas-layer adhesion across the entire electrode plate.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5">
                <div className="text-xs font-bold text-sky-950">Broad Surface Area</div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Micro-textured coated mesh provides a broader actual surface area than standard electroplated plates.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5">
                <div className="text-xs font-bold text-sky-950">High-Efficiency Electrolysis</div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Low-voltage operation achieves high-efficiency dissociation with reduced thermal stress.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5">
                <div className="text-xs font-bold text-sky-950">Dualized Water Inlet</div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Prevents internal pressure buildup, boosts effectiveness, and ensures stable alkaline &amp; acidic outflow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          INTERACTIVE PRODUCT DETAIL MODAL (Light Theme)
      ========================================================================= */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto space-y-6">
            {/* Close Button */}
            <button
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div>
              <div className="text-xs font-mono text-sky-700 font-semibold mb-1">
                {activeModalProduct.modelCode} &bull; {activeModalProduct.badge}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
                {activeModalProduct.name}
              </h2>
              <p className="text-sm text-sky-800 font-medium mt-1">
                {activeModalProduct.subtitle}
              </p>
            </div>

            {/* Gallery + Key Info Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Gallery & Thumbnails */}
              <div className="lg:col-span-6 space-y-3">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img
                    src={activeModalProduct.galleryImages[activeGalleryIndex] || activeModalProduct.image}
                    alt={activeModalProduct.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Thumbnails */}
                {activeModalProduct.galleryImages.length > 1 && (
                  <div className="flex items-center gap-2">
                    {activeModalProduct.galleryImages.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveGalleryIndex(idx)}
                        className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                          activeGalleryIndex === idx
                            ? 'border-sky-500 scale-105 shadow-sm'
                            : 'border-slate-200 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Overview & Quick Specs */}
              <div className="lg:col-span-6 space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeModalProduct.description}
                </p>

                {/* Key Features */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-sky-950 uppercase tracking-wider">
                    Core Engineering Highlights:
                  </h4>
                  <div className="space-y-1.5 text-xs text-slate-700">
                    {activeModalProduct.keyFeatures.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Maintenance & Warranty Info */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <Wrench className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900">Maintenance Note: </span>
                      <span className="text-slate-600">{activeModalProduct.maintenanceInfo}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <ShieldAlert className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900">Warranty: </span>
                      <span className="text-slate-600">{activeModalProduct.warranty}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Specifications Table */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-sky-950 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-sky-600" />
                  <span>Technical Specifications</span>
                </h3>
                <span className="text-[10px] text-amber-800 font-mono px-2 py-0.5 rounded bg-amber-50 border border-amber-200">
                  Client Verification Pending
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-xs">
                <table className="w-full text-xs text-left">
                  <tbody className="divide-y divide-slate-100">
                    {activeModalProduct.specifications.map((spec, i) => (
                      <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-2.5 px-4 font-semibold text-slate-700 w-1/3 bg-slate-50/60">
                          {spec.label}
                        </td>
                        <td className="py-2.5 px-4 text-slate-900">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Modal Bottom Enquire Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
              <a
                href={getWhatsAppProductUrl(activeModalProduct)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 py-3 px-5 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm text-center text-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire via WhatsApp (+91 98929 32622)</span>
              </a>

              <button
                onClick={() => {
                  const prod = activeModalProduct.name;
                  setActiveModalProduct(null);
                  onOpenDemoModal(prod);
                }}
                className="w-full sm:flex-1 py-3 px-5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 shadow-sm text-xs flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book In-Home Demo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
