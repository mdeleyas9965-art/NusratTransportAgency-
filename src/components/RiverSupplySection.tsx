import { useState } from 'react';
import { Anchor, ShieldCheck } from 'lucide-react';
import { Language, UI_COPY } from '../data/profileData';

interface RiverSupplySectionProps {
  lang: Language;
}

export function RiverSupplySection({ lang }: RiverSupplySectionProps) {
  const [bargeImgErr, setBargeImgErr] = useState(false);
  const [pumpImgErr, setPumpImgErr] = useState(false);
  const copy = UI_COPY[lang].riverSection;

  return (
    <section id="river-supply" className="py-16 lg:py-24 bg-white border-b border-slate-200">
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

        {/* Three Supply & Support Columns */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.categories.map((cat) => (
            <div
              key={cat.title}
              className="p-6 bg-[#F8F9FC] border border-slate-200 rounded-xl"
            >
              <h3 className="font-display font-bold text-lg text-[#171B42]">{cat.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-slate-700 flex items-start gap-2.5 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[#D96248] font-mono text-xs mt-1 shrink-0"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Active River Corridors + Field Photography */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#171B42] text-white rounded-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#F18E77] text-sm font-medium">
                <Anchor className="w-4 h-4" aria-hidden="true" />
                <span>{copy.routesTitle}</span>
              </div>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {copy.routesLead}
              </p>

              <div className="mt-6 divide-y divide-white/12 border-t border-b border-white/12">
                {copy.rivers.map((river) => (
                  <div
                    key={river.name}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                  >
                    <span className="font-display font-semibold text-base text-white">
                      {river.name}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-300">
                      {river.scope}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 flex items-start gap-3">
              <ShieldCheck
                className="w-5 h-5 text-[#F18E77] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-sm font-semibold text-white">{copy.safetyTitle}</h4>
                <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {copy.safetyBody}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure className="bg-[#F8F9FC] border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="flex-1 min-h-[200px] bg-slate-200">
                {!bargeImgErr ? (
                  <img
                    src="/assets/fleet/bulkhead-barge.jpg"
                    alt={
                      lang === 'bn'
                        ? 'নদীপথে বালি পরিবহনকারী বাল্কহেড/বার্জ'
                        : 'Bulkhead and sand-carrying river barge'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setBargeImgErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4 text-sm text-slate-500">
                    Bulkhead / Barge
                  </div>
                )}
              </div>
              <figcaption className="p-4 bg-white border-t border-slate-200">
                <div className="font-display font-semibold text-sm text-[#171B42]">
                  {lang === 'bn' ? 'বাল্কহেড ও কার্গো বার্জ' : 'Bulkhead & Cargo Barge'}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">
                  {lang === 'bn'
                    ? 'বালি পরিবহন ও ভেসেল সাপোর্ট'
                    : 'Inland river sand & equipment haulage'}
                </div>
              </figcaption>
            </figure>

            <figure className="bg-[#F8F9FC] border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="flex-1 min-h-[200px] bg-slate-200">
                {!pumpImgErr ? (
                  <img
                    src="/assets/fleet/pump-machine.jpg"
                    alt={
                      lang === 'bn'
                        ? 'নদী বালি উত্তোলনের পাম্প মেশিন ইউনিট'
                        : 'River sand extraction pump machine unit'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setPumpImgErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4 text-sm text-slate-500">
                    Pump Machine
                  </div>
                )}
              </div>
              <figcaption className="p-4 bg-white border-t border-slate-200">
                <div className="font-display font-semibold text-sm text-[#171B42]">
                  {lang === 'bn' ? 'রিভার পাম্প মেশিন' : 'River Pump Machine'}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">
                  {lang === 'bn'
                    ? 'সাকশন ও ডিসচার্জ হোস অপারেশন'
                    : 'High-volume suction & discharge supply'}
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
