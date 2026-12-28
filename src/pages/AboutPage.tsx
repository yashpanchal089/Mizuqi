import React from 'react';
import {
  Cpu,
  Activity,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Camera,
  Wrench,
  Compass,
  Quote,
  HeartHandshake,
  History,
  Users,
  Sparkles,
  Droplets
} from 'lucide-react';
import { ABOUT_DATA } from '../data/about';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-20 bg-transparent">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
          <Compass className="w-3.5 h-3.5 text-sky-600" />
          <span>Our Story &amp; Engineering Philosophy</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-sky-950 tracking-tight">
          Advanced Water Technology. Engineered for Modern Living.
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          MIZUQI is an Indian water technology brand committed to demystifying water purification and precision ionization through honest engineering and reliable lifecycle service.
        </p>

        {/* Manufacturing Confirmation Alert */}
        <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-xs text-slate-700 flex items-start gap-3 text-left max-w-2xl mx-auto shadow-xs">
          <AlertCircle className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-sky-950">Transparency Notice on Facilities: </span>
            <span className="text-slate-600">
              MIZUQI headquarters and client demonstration lounge are located in Malad East, Mumbai. Manufacturing, calibration, and warehousing operations indicated in Pune and Surat are subject to client final documentation audit before formal public release.
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================================
          ABOUT COMPANY — MIZUQI STORY
      ===================================================================== */}
      <section className="rounded-3xl bg-gradient-to-br from-sky-50 via-white to-blue-50/50 border border-sky-200/80 p-6 sm:p-10 shadow-sm space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 bg-white px-3 py-1 rounded-full border border-sky-200">
              <HeartHandshake className="w-3.5 h-3.5 text-sky-600" />
              <span>About Company</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-sky-950 leading-tight">
              Spreading Health Awareness Across India Through Pure Hydration
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              At present, MIZUQI is successfully spreading health awareness across India Centers. Developed on the principles of alternative wellness science and friendly water-experience service, MIZUQI delivers the message of healthy living to families everywhere.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We always remember that our growth is made possible by the interest and trust shown by our customers. With the continuous support of our R&amp;D team, MIZUQI promises to deliver dedicated service, care, and kindness—continuing its mission as a trusted well-being company in India.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              All of MIZUQI&apos;s products use best-in-class ionized technology to provide maximum contaminant reduction while leaving beneficial minerals such as <strong>Calcium</strong>, <strong>Magnesium</strong>, and <strong>Potassium</strong> in the water—delivering great-tasting water for optimum daily hydration.
            </p>
          </div>

          {/* Highlight Metrics Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { icon: Users, value: '50+', label: 'Dedicated Team Members' },
              { icon: Sparkles, value: 'Live Healthy', label: 'Core Brand Philosophy' },
              { icon: Droplets, value: '65%+', label: 'Human Body Water Balance' },
              { icon: CheckCircle2, value: 'Ca • Mg • K', label: 'Essential Minerals Retained' },
            ].map((item) => (
              <div
                key={item.label}
                className="p-5 rounded-2xl bg-white border border-sky-100 shadow-xs space-y-2 text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="text-xl font-extrabold text-sky-950">{item.value}</div>
                <div className="text-xs text-slate-500 font-medium">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CEO'S MESSAGE
      ===================================================================== */}
      <section className="rounded-3xl bg-white border border-slate-200 shadow-md overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* CEO Portrait Column */}
          <div className="lg:col-span-4 bg-gradient-to-b from-sky-900 to-blue-950 text-white p-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-3xl overflow-hidden bg-white/10 border-2 border-sky-300/40 shadow-xl p-2">
              <img
                src="/images/ceo-mukesh-amal.png"
                alt="MIZUQI Leadership — CEO's Message"
                className="w-full h-full object-contain rounded-2xl bg-white"
              />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-widest text-sky-300">
                Leadership Desk
              </div>
              <h3 className="text-xl font-extrabold">CEO&apos;s Message</h3>
              <p className="text-xs text-sky-100/80">
                MIZUQI Water Technology &bull; India
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-xs italic text-sky-100 leading-relaxed">
              &ldquo;Our main motto is to develop healthy lives and we won&apos;t stop till we fulfill it. Together, we can and we will.&rdquo;
            </div>
          </div>

          {/* CEO Message Content Column */}
          <div className="lg:col-span-8 p-6 sm:p-10 space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700">
              <Quote className="w-4 h-4 text-sky-600" />
              <span>A Note on Vision, Team &amp; Purpose</span>
            </div>

            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                Modern trends and fast-paced lifestyles continuously challenge our physical and mental well-being. Pollution, radiation, heavy workloads, and irregular habits place immense strain on families across India. To help overcome this, MIZUQI introduced an alternative approach embedded with precision water technology to elevate everyday wellness.
              </p>
              <p>
                On behalf of MIZUQI, I express my sincere gratitude to our entire team—over 50+ dedicated members working tirelessly to fulfill our vision—and to all our customers for their undying support. Let us work together to make every life healthier.
              </p>

              <blockquote className="p-4 rounded-2xl bg-sky-50 border-l-4 border-sky-600 text-sky-950 italic text-sm font-medium">
                &ldquo;Our work is improving day by day. Everything we do and everything we say is part of it. Any work is an opportunity. All of life is opportunity... Seek to know it, and when we know it, put it first above all else.&rdquo;
              </blockquote>

              <p>
                We dreamed of developing a healthier way of life for people across India. The path was not easy, but the sheer spirit and responsibility of Team MIZUQI brought us to where we are today—implementing advanced international ionization technologies in our water ionizer products so every home can enjoy great-tasting, mineral-rich water.
              </p>
              <p>
                Water is everywhere in our lives—we drink it, cook with it, bathe in it, and share it with our families and pets. Because our bodies are more than 65% water and designed to run on water and essential minerals, MIZUQI doesn&apos;t just promote &ldquo;Live Healthy&rdquo;—we live by it every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          HISTORY OF WATER IONIZATION
      ===================================================================== */}
      <section className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
            <History className="w-3.5 h-3.5 text-sky-600" />
            <span>Heritage &amp; Origins</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
            History of Water Ionization Technology
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            From early Japanese agricultural research in the 1950s to modern household hydration systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-extrabold">
              Early 1950s &bull; Japan
            </span>
            <h3 className="text-lg font-bold text-sky-950">First Electrolysis Experiments</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              A water ionizer creates alkaline ionized water by electrically splitting filtered tap water into alkaline and acidic streams. In the early 1950s, the first ionizers were developed in Japan, with initial experiments conducted on plants and animals.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-extrabold">
              1954 &bull; Agricultural Universities
            </span>
            <h3 className="text-lg font-bold text-sky-950">Breakthrough in Ionized Water</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              In 1954, major development was achieved by researchers across Japanese Agricultural Universities studying both alkaline and acidic ionized water. Today, farmers supplying cut flowers still use acidic water to keep blooms fresh longer before delivery.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
              Modern Era &bull; Global Homes
            </span>
            <h3 className="text-lg font-bold text-sky-950">Consistent Human Hydration Studies</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Following decades of research by Japanese medical and engineering teams confirming that alkaline ionized water is non-toxic and supports clean daily hydration, MIZUQI brings this refined electrolysis engineering to Indian households.
            </p>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Philosophy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-sky-950">Our Vision</h3>
          <p className="text-xs text-slate-600 leading-relaxed">{ABOUT_DATA.vision}</p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
            <Activity className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-sky-950">Our Mission</h3>
          <p className="text-xs text-slate-600 leading-relaxed">{ABOUT_DATA.mission}</p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-sky-950">Engineering Philosophy</h3>
          <p className="text-xs text-slate-600 leading-relaxed">{ABOUT_DATA.philosophy}</p>
        </div>
      </div>

      {/* 4 Pillars of Integrity */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
            Core Principles that Guide MIZUQI
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Building trust in an industry frequently plagued by exaggerated marketing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ABOUT_DATA.pillars.map((pillar, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 shadow-xs hover:shadow-md transition-all space-y-2"
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-sky-800 px-2 py-0.5 rounded bg-sky-100 border border-sky-200 font-semibold">
                Pillar {i + 1}
              </span>
              <h3 className="text-base font-bold text-sky-950 mt-1">{pillar.title}</h3>
              <div className="text-xs text-sky-700 font-semibold">{pillar.subtitle}</div>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Production, Assembly & Quality Assurance Steps */}
      <section className="space-y-8 pt-8 border-t border-slate-200">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
            <Wrench className="w-3.5 h-3.5 text-sky-600" />
            <span>Manufacturing &amp; Quality Control Protocol</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
            The 6 Stages of MIZUQI Quality Assurance
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            From raw titanium plate metallurgical inspection to in-home baseline testing, here is how each MIZUQI machine is validated.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ABOUT_DATA.manufacturingProcess.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 shadow-xs hover:shadow-md transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-full bg-sky-100 border border-sky-200 text-sky-800 font-bold text-xs flex items-center justify-center">
                  0{step.step}
                </span>
                <span className="text-[10px] uppercase font-mono text-slate-400">
                  QC Standard
                </span>
              </div>
              <h3 className="text-base font-bold text-sky-950">{step.title}</h3>
              <p className="text-xs text-slate-700 font-medium">{step.summary}</p>
              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                {step.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Facilities & Operations Section */}
      <section className="space-y-8 pt-8 border-t border-slate-200">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
            Headquarters &amp; Manufacturing Operations
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            Operational footprint spanning executive demonstration lounges and regional engineering centers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Mumbai HQ */}
          <div className="p-6 rounded-2xl bg-white border-2 border-sky-300 shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-sky-800 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sky-600" />
                <span>{ABOUT_DATA.facilities.mumbaiHQ.city}</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200 font-medium">
                {ABOUT_DATA.facilities.mumbaiHQ.status}
              </span>
            </div>
            <h3 className="text-base font-bold text-sky-950">
              {ABOUT_DATA.facilities.mumbaiHQ.role}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {ABOUT_DATA.facilities.mumbaiHQ.location}
            </p>
            <div className="text-xs text-sky-700 pt-2 border-t border-slate-100 font-semibold">
              Walk-in &amp; scheduled baseline water tests available.
            </div>
          </div>

          {/* Pune Facility */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sky-600" />
                <span>{ABOUT_DATA.facilities.puneFacility.city}</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-medium">
                {ABOUT_DATA.facilities.puneFacility.status}
              </span>
            </div>
            <h3 className="text-base font-bold text-sky-950">
              {ABOUT_DATA.facilities.puneFacility.role}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {ABOUT_DATA.facilities.puneFacility.note}
            </p>
          </div>

          {/* Surat Facility */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sky-600" />
                <span>{ABOUT_DATA.facilities.suratFacility.city}</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-medium">
                {ABOUT_DATA.facilities.suratFacility.status}
              </span>
            </div>
            <h3 className="text-base font-bold text-sky-950">
              {ABOUT_DATA.facilities.suratFacility.role}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {ABOUT_DATA.facilities.suratFacility.note}
            </p>
          </div>
        </div>
      </section>

      {/* Facility & Process Photo Gallery */}
      <section className="space-y-6 pt-8 border-t border-slate-200">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Camera className="w-3.5 h-3.5" />
            <span>Facility &amp; Engineering Gallery</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
            Inside the MIZUQI Assembly &amp; Testing Environment
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            [Visual placeholder notice: Genuine production photos will replace interim assets upon client photo handoff].
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ABOUT_DATA.galleryPhotos.map((photo, i) => (
            <div
              key={i}
              className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur-md px-2 py-1 rounded text-[10px] text-sky-900 font-mono shadow-xs">
                  {photo.title}
                </div>
              </div>
              <div className="p-4 pt-0">
                <p className="text-xs text-slate-600 leading-relaxed">{photo.caption}</p>
                <div className="text-[10px] text-amber-700 mt-2 font-mono font-medium">
                  [Replace with Client High-Res Photo]
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
