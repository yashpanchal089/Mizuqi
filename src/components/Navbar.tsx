import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { PRODUCTS_DATA, PRODUCT_CATEGORIES } from '../data/products';
import type { ProductCategory } from '../data/products';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, category?: ProductCategory | 'all', productId?: string) => void;
  onOpenDemoModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenDemoModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProductsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Products', hasDropdown: true },
    { id: 'why-ionizer', label: 'Why Ionizer' },
    { id: 'blog', label: 'Blog' },
    { id: 'testimonials', label: 'Testimonial' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleLinkClick = (
    id: string,
    category?: ProductCategory | 'all',
    productId?: string
  ) => {
    onNavigate(id, category, productId);
    setIsMobileMenuOpen(false);
    setIsProductsDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Utility Announcement Bar (collapses smoothly on scroll) */}
      <div
        className={`bg-slate-50 border-b border-slate-200/80 text-xs text-slate-600 px-4 sm:px-8 transition-all duration-300 overflow-hidden ${
          isScrolled ? 'max-h-0 py-0 opacity-0 border-b-0' : 'max-h-14 py-2 opacity-100'
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 text-sky-700 font-semibold">
              <MapPin className="w-3.5 h-3.5 text-sky-600" />
              <span>Malad East, Mumbai</span>
            </span>
            <span className="hidden md:inline-block text-slate-300">|</span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-600">
              <span>Precision Water Purification &amp; Ionizer Engineering</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="flex items-center gap-1.5 hover:text-sky-700 transition-colors"
              title="Call MIZUQI"
            >
              <Phone className="w-3 h-3 text-sky-600" />
              <span className="font-semibold text-slate-800">{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <span className="text-slate-300">|</span>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
                'Hello MIZUQI, I would like to enquire about your water purifiers and ionizers.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with MIZUQI on WhatsApp"
              className="flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 transition-colors font-medium"
            >
              <MessageCircle className="w-3 h-3 text-emerald-600" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/98 border-b border-slate-200 shadow-md py-2'
            : 'bg-white/95 border-b border-slate-200/60 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="cursor-pointer group flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded-lg"
            aria-label="MIZUQI Home"
          >
            <img
              src="/images/mizuqi-logo.png"
              alt="MIZUQI Water Technology"
              width={180}
              height={64}
              className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
                isScrolled ? 'h-9 sm:h-11' : 'h-11 sm:h-14 md:h-16'
              }`}
            />
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setIsProductsDropdownOpen(true)}
                    onMouseLeave={() => setIsProductsDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setIsProductsDropdownOpen((prev) => !prev)}
                      aria-expanded={isProductsDropdownOpen}
                      aria-haspopup="true"
                      className={`relative inline-flex items-center gap-1 rounded-full transition-all duration-300 whitespace-nowrap ${
                        isScrolled
                          ? 'px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm'
                          : 'px-3 xl:px-3.5 py-2.5 text-sm xl:text-[15px]'
                      } ${
                        isActive
                          ? 'text-sky-700 bg-sky-50 font-bold'
                          : 'text-slate-600 hover:text-sky-900 hover:bg-slate-50 font-medium'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isProductsDropdownOpen ? 'rotate-180 text-sky-600' : ''
                        }`}
                      />
                      {isActive && (
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-sky-600 rounded-full" />
                      )}
                    </button>

                    {/* Products Mega Dropdown */}
                    {isProductsDropdownOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[680px] z-50">
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-5 space-y-4">
                          <div className="grid grid-cols-3 gap-4">
                            {PRODUCT_CATEGORIES.map((cat) => {
                              const catProducts = PRODUCTS_DATA.filter(
                                (p) => p.category === cat.id
                              );
                              return (
                                <div
                                  key={cat.id}
                                  className="p-3 rounded-xl bg-slate-50/80 border border-slate-100 hover:border-sky-200 transition-colors space-y-2.5"
                                >
                                  <button
                                    onClick={() => handleLinkClick('products', cat.id)}
                                    className="w-full text-left group/cat flex items-center justify-between"
                                  >
                                    <div>
                                      <div className="text-xs font-extrabold text-sky-950 group-hover/cat:text-sky-700">
                                        {cat.shortLabel}
                                      </div>
                                      <div className="text-[10px] font-semibold text-sky-600">
                                        {catProducts.length}{' '}
                                        {cat.id === 'ionizer' ? 'Models' : 'Products'}
                                      </div>
                                    </div>
                                    <ChevronRight className="w-3.5 h-3.5 text-sky-500 group-hover/cat:translate-x-0.5 transition-transform" />
                                  </button>

                                  <div className="border-t border-slate-200/70 pt-2 space-y-1">
                                    {catProducts.map((prod) => (
                                      <button
                                        key={prod.id}
                                        onClick={() =>
                                          handleLinkClick('products', cat.id, prod.id)
                                        }
                                        className="w-full text-left px-2 py-1.5 rounded-lg text-[11px] font-medium text-slate-700 hover:bg-white hover:text-sky-700 hover:shadow-xs transition-all flex items-center justify-between gap-1"
                                      >
                                        <span className="truncate">{prod.name.replace('MIZUQI ', '')}</span>
                                        <ArrowRight className="w-3 h-3 shrink-0 opacity-60" />
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                            <span className="text-slate-500">
                              Not sure which system fits your tap TDS?
                            </span>
                            <button
                              onClick={() => handleLinkClick('products', 'all')}
                              className="inline-flex items-center gap-1 font-bold text-sky-700 hover:text-sky-900"
                            >
                              <span>View All {PRODUCTS_DATA.length} Products</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative rounded-full transition-all duration-300 whitespace-nowrap ${
                    isScrolled
                      ? 'px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm'
                      : 'px-3 xl:px-3.5 py-2.5 text-sm xl:text-[15px]'
                  } ${
                    isActive
                      ? 'text-sky-700 bg-sky-50 font-bold'
                      : 'text-slate-600 hover:text-sky-900 hover:bg-slate-50 font-medium'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-sky-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop Action Button */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenDemoModal}
              className={`flex items-center gap-1.5 rounded-full font-semibold text-white bg-gradient-to-r from-blue-700 to-sky-700 hover:from-blue-800 hover:to-sky-800 transition-all duration-300 shadow-md shadow-sky-700/20 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap ${
                isScrolled ? 'px-4 py-2 text-xs' : 'px-5 py-2.5 text-sm'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Book Demo</span>
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onOpenDemoModal}
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-sky-700 shadow-sm"
            >
              Book Demo
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200 transition-colors"
              aria-label="Toggle Mobile Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white/98 backdrop-blur-2xl border-b border-slate-200 px-6 py-5 transition-all duration-300 shadow-xl max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;

                if (link.hasDropdown) {
                  return (
                    <div key={link.id} className="space-y-1">
                      <button
                        onClick={() => setIsMobileProductsOpen((prev) => !prev)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left font-medium transition-all ${
                          isActive
                            ? 'bg-sky-50 text-sky-800 font-bold border border-sky-200'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-sky-600 transition-transform ${
                            isMobileProductsOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isMobileProductsOpen && (
                        <div className="pl-4 pr-2 py-2 space-y-3 bg-slate-50 rounded-xl border border-slate-200/80">
                          {PRODUCT_CATEGORIES.map((cat) => {
                            const catProducts = PRODUCTS_DATA.filter(
                              (p) => p.category === cat.id
                            );
                            return (
                              <div key={cat.id} className="space-y-1">
                                <button
                                  onClick={() => handleLinkClick('products', cat.id)}
                                  className="w-full flex items-center justify-between text-xs font-bold text-sky-900 px-2 py-1"
                                >
                                  <span>
                                    {cat.shortLabel} ({catProducts.length})
                                  </span>
                                  <ChevronRight className="w-3.5 h-3.5 text-sky-600" />
                                </button>
                                <div className="pl-2 space-y-0.5">
                                  {catProducts.map((prod) => (
                                    <button
                                      key={prod.id}
                                      onClick={() =>
                                        handleLinkClick('products', cat.id, prod.id)
                                      }
                                      className="w-full text-left text-xs text-slate-600 hover:text-sky-700 py-1 px-2 rounded-lg hover:bg-white"
                                    >
                                      &bull; {prod.name}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                          <button
                            onClick={() => handleLinkClick('products', 'all')}
                            className="w-full text-center text-xs font-bold text-sky-700 py-1.5 bg-white rounded-lg border border-sky-200"
                          >
                            View All Products
                          </button>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-left font-medium transition-all ${
                      isActive
                        ? 'bg-sky-50 text-sky-800 font-bold border border-sky-200'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-sky-600" />
                  </button>
                );
              })}

              <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenDemoModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-sky-600 shadow-md shadow-sky-600/20"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Product Demo</span>
                </button>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 font-medium"
                  >
                    <Phone className="w-3.5 h-3.5 text-sky-600" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
                      'Hello MIZUQI, I would like to enquire about your water purifiers and ionizers.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-medium"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
