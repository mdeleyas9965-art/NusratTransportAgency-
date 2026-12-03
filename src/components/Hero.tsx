import { useState } from 'react';
import { ArrowRight, FileDown, Globe } from 'lucide-react';
import { COMPANY_INFO, Language, UI_COPY } from '../data/profileData';

interface HeroProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onRequestQuote: () => void;
}

const SHOWCASE_IMAGES: Record<'trailers' | 'crane' | 'river', string> = {
  trailers: '/src/assets/images/trailer_fleet_yard_1796316028521.jpg',
  crane: '/assets/fleet/crane-lifting.jpg',
  river: '/assets/fleet/dredger.jpg',
};

export function Hero({ lang, onChangeLang, onRequestQuote }: HeroProps) {
  const [activeTab, setActiveTab] = useState<'trailers' | 'crane' | 'river'>('trailers');
  const [imageError, setImageError] = useState<Record<string, boolean>>({});
  const copy = UI_COPY[lang].hero;

  const currentTab =
    copy.showcaseTabs.find((item) => item.id === activeTab) ?? copy.showcaseTabs[0];

  return (
    <section
      id="overview"
      className="bg-[#171B42] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-18">
        {/* Regional Marker & Language Utility Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-7 border-b border-white/12">
          <p className="text-sm font-medium text-slate-200 tracking-wide">
            {copy.kicker}
          </p>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center gap-1 p-1 bg-[#101333] border border-white/12 rounded-lg"
          >
            <Globe className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#D96248] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('bn')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'bn'
                  ? 'bg-[#D96248] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>

        {/* Main 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.08] max-w-2xl"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.55rem)', textWrap: 'balance' }}
              >
                {copy.headline}
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-xl">
                {copy.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#D96248] hover:bg-[#C25138] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96248]"
                >
                  <span>{copy.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={COMPANY_INFO.profilePdfHref}
                  download="Nusrat_Transport_Agency_Business_Profile.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-white/90 hover:text-white bg-white/6 hover:bg-white/12 border border-white/15 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <FileDown className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.secondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Direct Operations Contact Strip */}
            <div className="mt-10 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span>
                {lang === 'bn' ? 'ট্রেড লাইসেন্স:' : 'Trade License:'}{' '}
                <span className="font-mono text-white tabular-nums">
                  {COMPANY_INFO.tradeLicense}
                </span>
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>
                {lang === 'bn' ? 'টিআইএন:' : 'TIN:'}{' '}
                <span className="font-mono text-white tabular-nums">{COMPANY_INFO.tin}</span>
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-mono font-semibold text-[#F18E77] hover:text-white tabular-nums transition-colors"
              >
                {COMPANY_INFO.phone}
              </a>
            </div>
          </div>

          {/* Right Operational Showcase Frame */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 flex flex-col bg-[#101333] border border-white/12 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-300">
                  {copy.showcaseLabel}
                </span>
                <div className="flex items-center gap-1 bg-[#171B42] p-1 rounded-lg">
                  {copy.showcaseTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeTab === tab.id
                          ? 'bg-[#3B4287] text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative flex-1 min-h-[280px] lg:min-h-[340px] bg-[#0D102A]">
                {!imageError[activeTab] ? (
                  <img
                    src={SHOWCASE_IMAGES[activeTab]}
                    alt={currentTab.label}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImageError((prev) => ({ ...prev, [activeTab]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#171B42] text-slate-200 text-sm">
                    {currentTab.label}
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0E26]/95 via-[#0B0E26]/70 to-transparent p-5 pt-16">
                  <p className="font-display font-semibold text-base text-white">
                    {currentTab.label}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {currentTab.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/12 rounded-xl bg-[#101333]/80 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
          {copy.kpis.map((kpi, idx) => (
            <div key={kpi.label} className="p-5 sm:p-6">
              <div
                className={`font-display font-bold text-2xl tabular-nums ${
                  idx === 0 ? 'text-[#F18E77]' : 'text-white'
                }`}
              >
                {kpi.value}
              </div>
              <div className="mt-1 text-sm font-medium text-slate-100">{kpi.label}</div>
              <div className="mt-1 text-xs text-slate-400">{kpi.context}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
