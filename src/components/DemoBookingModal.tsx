import React, { useState } from 'react';
import { X, CheckCircle, Phone, MessageCircle, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

interface DemoBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedProduct?: string;
}

export const DemoBookingModal: React.FC<DemoBookingModalProps> = ({
  isOpen,
  onClose,
  preSelectedProduct,
}) => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [city, setCity] = useState('');
  const [productInterest, setProductInterest] = useState(
    preSelectedProduct || 'MIZUQI Ion-Prime Series 7 (7-Plate Water Ionizer)'
  );
  const [demoType, setDemoType] = useState('In-Home Baseline Water Test (Mumbai)');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  if (!isOpen) return null;

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!fullName.trim()) errs.fullName = 'Please enter your full name';
    if (!phoneNumber.trim()) {
      errs.phoneNumber = 'Please enter your contact phone number';
    } else if (!/^[0-9+ -]{10,14}$/.test(phoneNumber.trim())) {
      errs.phoneNumber = 'Please enter a valid phone number (10 digits)';
    }
    if (!city.trim()) errs.city = 'Please enter your city/area';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const ref = 'MZQ-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(ref);

    // Save lead to local storage for record persistence
    const enquiry = {
      ref,
      date: new Date().toISOString(),
      fullName,
      phoneNumber,
      city,
      productInterest,
      demoType,
      preferredDate,
      message,
    };

    try {
      const existing = JSON.parse(localStorage.getItem('mizuqi_enquiries') || '[]');
      existing.unshift(enquiry);
      localStorage.setItem('mizuqi_enquiries', JSON.stringify(existing));
    } catch {
      // Ignore storage errors in restricted contexts
    }

    setIsSubmitted(true);
  };

  const generateWhatsAppMessage = () => {
    const text = `*New Product Demo & Enquiry Request*
*Ref Code:* ${bookingRef}
*Name:* ${fullName}
*Phone:* ${phoneNumber}
*Location/City:* ${city}
*Product Interest:* ${productInterest}
*Demo Preference:* ${demoType}
*Preferred Date:* ${preferredDate || 'Earliest Available'}
*Notes:* ${message || 'Please contact me with technical specifications and demo schedule.'}`;

    return `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 text-sky-700 text-xs font-semibold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4 text-sky-600" />
              <span>Direct Water Technology Consultation</span>
            </div>
            <h3 className="text-2xl font-bold text-sky-950 mb-2">Book a Product Demo</h3>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              Experience the difference of precision water purification and electrolytic ionization. We offer in-person baseline water tests across Mumbai, or live virtual video walkthroughs nationwide.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Mukesh Sharma"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border ${
                      errors.fullName ? 'border-rose-400' : 'border-slate-200 focus:border-sky-500 focus:bg-white'
                    } text-slate-900 placeholder-slate-400 text-sm focus:outline-none transition-colors`}
                  />
                  {errors.fullName && <p className="text-xs text-rose-500 mt-1">{errors.fullName}</p>}
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border ${
                      errors.phoneNumber ? 'border-rose-400' : 'border-slate-200 focus:border-sky-500 focus:bg-white'
                    } text-slate-900 placeholder-slate-400 text-sm focus:outline-none transition-colors`}
                  />
                  {errors.phoneNumber && (
                    <p className="text-xs text-rose-500 mt-1">{errors.phoneNumber}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* City */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    City / Area <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Malad, Mumbai / Pune"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border ${
                      errors.city ? 'border-rose-400' : 'border-slate-200 focus:border-sky-500 focus:bg-white'
                    } text-slate-900 placeholder-slate-400 text-sm focus:outline-none transition-colors`}
                  />
                  {errors.city && <p className="text-xs text-rose-500 mt-1">{errors.city}</p>}
                </div>

                {/* Preferred Date */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white text-slate-900 text-sm focus:outline-none"
                  />
                </div>
              </div>

              {/* Product Interest */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Product / System Interest
                </label>
                <select
                  value={productInterest}
                  onChange={(e) => setProductInterest(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white text-slate-900 text-sm focus:outline-none"
                >
                  <option value="MIZUQI Ion-Prime Series 7 (7-Plate Water Ionizer)">
                    MIZUQI Ion-Prime Series 7 (7-Plate Water Ionizer)
                  </option>
                  <option value="MIZUQI HydroPure RO Elite (Under-Sink RO Purifier)">
                    MIZUQI HydroPure RO Elite (Multi-Stage RO Purifier)
                  </option>
                  <option value="MIZUQI Ion-Max Commercial 9 (Heavy Duty System)">
                    MIZUQI Ion-Max Commercial 9 (Heavy Duty System)
                  </option>
                  <option value="MIZUQI Multi-Stage Ultra Filter Cartridges">
                    MIZUQI Multi-Stage Filter Cartridges &amp; Spares
                  </option>
                  <option value="General Water Quality Consultation & Baseline Testing">
                    General Water Quality Consultation &amp; Baseline Testing
                  </option>
                </select>
              </div>

              {/* Demo Mode */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Demo Preference
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {[
                    'In-Home Demo (Mumbai Region)',
                    'Live Video Walkthrough',
                    'Visit Malad East Demo Lounge',
                    'Phone Consultation Only',
                  ].map((mode) => (
                    <label
                      key={mode}
                      className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-all ${
                        demoType === mode
                          ? 'border-sky-500 bg-sky-50 text-sky-900 font-semibold'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="demoType"
                        value={mode}
                        checked={demoType === mode}
                        onChange={(e) => setDemoType(e.target.value)}
                        className="text-sky-600 focus:ring-0"
                      />
                      <span>{mode}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Specific Questions / Source Water Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. We have high TDS borewell water in our apartment..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  className="w-full sm:flex-1 py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 shadow-md shadow-sky-600/20 transition-all text-sm"
                >
                  Confirm Demo Booking
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto py-3 px-5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-sm font-medium"
                >
                  Cancel
                </button>
              </div>

              <div className="text-[11px] text-slate-500 text-center pt-1">
                Zero spam promise. We only reach out to coordinate your water consultation.
              </div>
            </form>
          </div>
        ) : (
          /* Submission Feedback State */
          <div className="text-center py-6 space-y-5 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle className="w-9 h-9" />
            </div>

            <div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-sky-50 border border-sky-200 text-sky-800 font-semibold">
                Booking Reference: {bookingRef}
              </span>
              <h3 className="text-2xl font-bold text-sky-950 mt-3">Demo Request Received</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto mt-2 leading-relaxed">
                Thank you, <span className="text-slate-900 font-semibold">{fullName}</span>. Our technical specialist will contact you on <span className="text-sky-700 font-semibold">{phoneNumber}</span> to confirm your {demoType}.
              </p>
            </div>

            {/* Direct WhatsApp Fast Track */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 max-w-md mx-auto text-left space-y-3">
              <div className="flex items-start gap-2.5">
                <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-700">
                  <p className="font-semibold text-slate-900">Need an immediate answer?</p>
                  <p className="text-slate-500 mt-0.5">
                    Click below to open WhatsApp with your pre-filled enquiry details directly to our team.
                  </p>
                </div>
              </div>

              <a
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send via WhatsApp (+91 98929 32622)</span>
              </a>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-700 hover:bg-slate-200 font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-sky-600" />
                <span>Direct Call</span>
              </a>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="px-5 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
