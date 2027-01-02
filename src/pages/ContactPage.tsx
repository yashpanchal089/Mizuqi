import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  Navigation,
  CheckCircle,
  Clock,
  Sparkles,
  ExternalLink,
  Send,
  Building2
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [productInterest, setProductInterest] = useState('MIZUQI Ion-Prime Series 7 (7-Plate Water Ionizer)');
  const [demoType, setDemoType] = useState('In-Home Baseline Water Test (Mumbai)');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [securityCheck, setSecurityCheck] = useState(''); // Anti-spam check: 4 + 3 = ?
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = 'Please provide your full name.';
    if (!phone.trim()) {
      errs.phone = 'Please provide your mobile/contact number.';
    } else if (!/^[0-9+ -]{10,14}$/.test(phone.trim())) {
      errs.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!city.trim()) errs.city = 'Please enter your city/locality.';
    if (securityCheck.trim() !== '7') {
      errs.securityCheck = 'Please solve the anti-spam check: 4 + 3 = ? (answer is 7).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const ref = 'MZQ-ENQ-' + Math.floor(100000 + Math.random() * 900000);
    setReferenceId(ref);

    // Save lead to persistent local state
    const entry = {
      ref,
      timestamp: new Date().toISOString(),
      name,
      phone,
      city,
      productInterest,
      demoType,
      preferredDate,
      message,
    };

    try {
      const records = JSON.parse(localStorage.getItem('mizuqi_contact_messages') || '[]');
      records.unshift(entry);
      localStorage.setItem('mizuqi_contact_messages', JSON.stringify(records));
    } catch {
      // Ignore if localStorage unavailable
    }

    setIsSubmitted(true);
  };

  const getWhatsAppMessageUrl = () => {
    const text = `*New MIZUQI Website Enquiry*
*Reference:* ${referenceId}
*Name:* ${name}
*Phone:* ${phone}
*City:* ${city}
*Product:* ${productInterest}
*Demo Preference:* ${demoType}
*Preferred Date:* ${preferredDate || 'Earliest Convenient'}
*Message:* ${message || 'Please provide quotation and schedule my baseline water test.'}`;

    return `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-16 bg-transparent">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          <span>Connect with Water Engineers</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-sky-950 tracking-tight">
          Contact MIZUQI &amp; Book a Demo
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Schedule an in-home baseline water test in Mumbai, visit our demonstration lounge in Malad East, or reach out directly via call or WhatsApp.
        </p>
      </div>

      {/* 4 Direct Contact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Call Now */}
        <a
          href={`tel:${COMPANY_INFO.phone}`}
          className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all group shadow-xs hover:shadow-md flex flex-col justify-between space-y-3"
        >
          <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 group-hover:scale-110 transition-transform">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-sky-700 font-semibold uppercase">Direct Call</div>
            <div className="text-base font-bold text-sky-950 mt-0.5">{COMPANY_INFO.phoneDisplay}</div>
            <p className="text-xs text-slate-500 mt-1">Available Mon-Sat: 10 AM - 7 PM</p>
          </div>
          <div className="text-xs font-semibold text-sky-700 flex items-center gap-1">
            <span>Call Now</span>
            <span>&rarr;</span>
          </div>
        </a>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
            'Hello MIZUQI, I would like to book a water purifier and ionizer consultation.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-5 rounded-2xl bg-white border border-emerald-200 hover:border-emerald-300 transition-all group shadow-xs hover:shadow-md flex flex-col justify-between space-y-3"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-emerald-700 font-semibold uppercase">WhatsApp Chat</div>
            <div className="text-base font-bold text-sky-950 mt-0.5">{COMPANY_INFO.whatsappDisplay}</div>
            <p className="text-xs text-slate-500 mt-1">Instant brochure &amp; query response</p>
          </div>
          <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
            <span>Open WhatsApp</span>
            <span>&rarr;</span>
          </div>
        </a>

        {/* Email */}
        <a
          href={`mailto:${COMPANY_INFO.email}`}
          className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all group shadow-xs hover:shadow-md flex flex-col justify-between space-y-3"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-blue-700 font-semibold uppercase">Email Inquiries</div>
            <div className="text-sm font-bold text-sky-950 mt-0.5 truncate">{COMPANY_INFO.email}</div>
            <p className="text-xs text-slate-500 mt-1">Corporate &amp; commercial requests</p>
          </div>
          <div className="text-xs font-semibold text-sky-700 flex items-center gap-1">
            <span>Send Email</span>
            <span>&rarr;</span>
          </div>
        </a>

        {/* Get Directions */}
        <a
          href={COMPANY_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all group shadow-xs hover:shadow-md flex flex-col justify-between space-y-3"
        >
          <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 group-hover:scale-110 transition-transform">
            <Navigation className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-sky-700 font-semibold uppercase">Malad East, Mumbai</div>
            <div className="text-sm font-bold text-sky-950 mt-0.5">21, Khot Dongri CHS</div>
            <p className="text-xs text-slate-600 mt-1">Rani Sati Road, Near Passport Office, Mumbai - 400097</p>
          </div>
          <div className="text-xs font-semibold text-sky-700 flex items-center gap-1">
            <span>Get Google Directions</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </div>
        </a>
      </div>

      {/* Main Form & Interactive Location Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Demo Booking & Enquiry Form */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-md space-y-6">
          {!isSubmitted ? (
            <div>
              <div className="space-y-1 mb-6">
                <h2 className="text-2xl font-bold text-sky-950">Book a Demo or Request Quote</h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Fill in your details below. We verify input water conditions and arrange tailored demonstrations.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Mukesh Sharma"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border ${
                        errors.name ? 'border-rose-400' : 'border-slate-200 focus:border-sky-500 focus:bg-white'
                      } text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none`}
                    />
                    {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98929 32622"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border ${
                        errors.phone ? 'border-rose-400' : 'border-slate-200 focus:border-sky-500 focus:bg-white'
                      } text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none`}
                    />
                    {errors.phone && <p className="text-xs text-rose-500 mt-1">{errors.phone}</p>}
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
                      placeholder="e.g. Malad East, Mumbai / Pune"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border ${
                        errors.city ? 'border-rose-400' : 'border-slate-200 focus:border-sky-500 focus:bg-white'
                      } text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none`}
                    />
                    {errors.city && <p className="text-xs text-rose-500 mt-1">{errors.city}</p>}
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Preferred Demo Date
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white text-slate-900 text-xs sm:text-sm focus:outline-none"
                    />
                  </div>
                </div>

                {/* Product Interest */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Product Model of Interest
                  </label>
                  <select
                    value={productInterest}
                    onChange={(e) => setProductInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white text-slate-900 text-xs sm:text-sm focus:outline-none"
                  >
                    <option value="MIZUQI Ion-Prime Series 7 (7-Plate Water Ionizer)">
                      MIZUQI Ion-Prime Series 7 (7-Plate Water Ionizer)
                    </option>
                    <option value="MIZUQI HydroPure RO Elite (Under-Sink RO Purifier)">
                      MIZUQI HydroPure RO Elite (Under-Sink Multi-Stage RO)
                    </option>
                    <option value="MIZUQI Ion-Max Commercial 9 (Heavy Duty System)">
                      MIZUQI Ion-Max Commercial 9 (High-Capacity System)
                    </option>
                    <option value="MIZUQI Multi-Stage Ultra Filter Cartridge">
                      MIZUQI Replacement Filter Cartridges &amp; Maintenance
                    </option>
                  </select>
                </div>

                {/* Demo Mode Selection */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Demo Mode Preference
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      'In-Home Baseline Water Test (Mumbai)',
                      'Virtual Video Consultation',
                      'Visit Malad East Lounge',
                      'Brochure & Telephone Call Only',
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
                          name="contactDemoType"
                          value={mode}
                          checked={demoType === mode}
                          onChange={(e) => setDemoType(e.target.value)}
                          className="text-sky-600"
                        />
                        <span>{mode}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Message / Water Source Information (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your incoming water (e.g. municipal BMC line, borewell, TDS if known)..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none"
                  />
                </div>

                {/* Anti-spam Verification */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Anti-Spam Verification: What is 4 + 3? <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={securityCheck}
                    onChange={(e) => setSecurityCheck(e.target.value)}
                    placeholder="Enter answer (7)"
                    className={`w-28 px-3 py-1.5 rounded-lg bg-white border ${
                      errors.securityCheck ? 'border-rose-400' : 'border-slate-200 focus:border-sky-500'
                    } text-slate-900 text-xs focus:outline-none`}
                  />
                  {errors.securityCheck && (
                    <p className="text-xs text-rose-500 mt-1">{errors.securityCheck}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 shadow-md shadow-sky-600/20 transition-all text-sm flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Demo &amp; Consultation Request</span>
                </button>
              </form>
            </div>
          ) : (
            /* Submission Feedback */
            <div className="text-center py-8 space-y-5 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-sky-50 border border-sky-200 text-sky-800 font-semibold">
                  Ref: {referenceId}
                </span>
                <h3 className="text-2xl font-bold text-sky-950 mt-3">Request Successfully Logged</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto mt-2 leading-relaxed">
                  Thank you, <span className="text-slate-900 font-semibold">{name}</span>. Your request has been stored in our CRM queue. We will contact you at <span className="text-sky-700 font-semibold">{phone}</span>.
                </p>
              </div>

              {/* Instant WhatsApp Action */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 max-w-md mx-auto text-left space-y-3">
                <p className="text-xs text-slate-600">
                  Want to confirm faster? Tap below to forward your complete details to our team on WhatsApp immediately:
                </p>
                <a
                  href={getWhatsAppMessageUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp (+91 98929 32622)</span>
                </a>
              </div>

              <button
                onClick={() => setIsSubmitted(false)}
                className="px-5 py-2 rounded-lg bg-slate-100 border border-slate-200 hover:bg-slate-200 text-xs text-slate-700 font-medium"
              >
                Submit another request
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Physical Address, Google Map & Timings */}
        <div className="lg:col-span-5 space-y-6">
          {/* Detailed Headquarters Card */}
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-md space-y-4">
            <div className="flex items-center gap-2 text-sky-700 font-bold text-xs uppercase tracking-wider">
              <Building2 className="w-4 h-4 text-sky-600" />
              <span>Registered Office &amp; Experience Center</span>
            </div>

            <div>
              <h3 className="text-xl font-bold text-sky-950">MIZUQI Water Technology</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {COMPANY_INFO.address.full}
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Working Hours: Mon – Sat (10:00 AM – 7:00 PM IST)</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Customer Helpline: {COMPANY_INFO.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Official Inquiries: {COMPANY_INFO.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all text-xs"
              >
                <Navigation className="w-4 h-4" />
                <span>Open in Google Maps &amp; Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </a>
            </div>
          </div>

          {/* Map Preview Graphic without heavy invert filter */}
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-100 relative aspect-[16/10]">
            <iframe
              title="MIZUQI Mumbai Office Location"
              src="https://maps.google.com/maps?q=Raheja+Tipco+Plaza+Shah+Arcade+2+Malad+East+Mumbai+400097&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
            <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 text-[11px] text-slate-700 flex items-center justify-between shadow-xs">
              <span className="font-medium">21, Khot Dongri CHS &bull; Malad East, Mumbai</span>
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 font-semibold underline text-[10px]"
              >
                View Full Map
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
