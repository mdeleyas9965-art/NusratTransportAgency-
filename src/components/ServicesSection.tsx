import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Language, SERVICE_PILLARS, UI_COPY } from '../data/profileData';

interface ServicesSectionProps {
  lang: Language;
  onSelectService: (serviceLabel: string) => void;
}

export function ServicesSection({ lang, onSelectService }: ServicesSectionProps) {
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const copy = UI_COPY[lang].services;
  const serviceOptions = UI_COPY[lang].quote.form.serviceOptions;

  return (
    <section id="services" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#D96248]">{copy.kicker}</p>
          <h2
            className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#171B42] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {copy.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">{copy.lead}</p>
        </div>

        {/* Asymmetric Numbered Editorial Pillars */}
        <div className="mt-12 space-y-8">
          {SERVICE_PILLARS.map((pillar, idx) => {
            const isReversed = idx === 1;
            const targetServiceOption = serviceOptions[idx] ?? serviceOptions[0];

            return (
              <article
                key={pillar.id}
                className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 rounded-xl overflow-hidden bg-[#F8F9FC] items-stretch"
              >
                <div
                  className={`lg:col-span-5 min-h-[240px] lg:min-h-[320px] bg-slate-200 ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  {!imgFailed[pillar.id] ? (
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt[lang]}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgFailed((prev) => ({ ...prev, [pillar.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 bg-[#171B42] text-white font-display font-semibold">
                      {pillar.title[lang]}
                    </div>
                  )}
                </div>

                <div
                  className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-mono font-semibold text-[#3B4287] tabular-nums">
                        {pillar.index}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{pillar.subtitle[lang]}</span>
                    </div>

                    <h3 className="mt-3 font-display font-bold text-xl sm:text-2xl text-[#171B42] tracking-tight">
                      {pillar.title[lang]}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {pillar.summary[lang]}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-5 border-t border-slate-100">
                      {pillar.highlights[lang].map((point) => (
                        <li
                          key={point}
                          className="text-sm text-slate-700 flex items-start gap-2"
                        >
                          <span
                            aria-hidden="true"
                            className="text-[#D96248] font-mono text-xs mt-1 shrink-0"
                          >
                            —
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectService(targetServiceOption)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B4287] hover:text-[#D96248] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>
                        {lang === 'bn'
                          ? 'এই সেবার কোটেশন নিন'
                          : 'Request quote for this division'}
                      </span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
