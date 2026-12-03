import { Check } from 'lucide-react';
import { COMPANY_INFO, Language, UI_COPY } from '../data/profileData';

interface CredentialsSectionProps {
  lang: Language;
}

export function CredentialsSection({ lang }: CredentialsSectionProps) {
  const copy = UI_COPY[lang].credentials;

  return (
    <section
      id="credentials"
      className="py-16 lg:py-24 bg-[#F8F9FC] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#D96248]">{copy.kicker}</p>
          <h2
            className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#171B42] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {copy.title}
          </h2>
        </div>

        {/* History + Vision & Mission */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 p-6 sm:p-8 bg-white border border-slate-200 rounded-xl">
            <h3 className="font-display font-bold text-xl text-[#171B42]">
              {copy.historyTitle}
            </h3>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {copy.historyP1}
            </p>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {copy.historyP2}
            </p>

            <div className="mt-6 pt-6 border-t border-slate-100">
              <h4 className="font-display font-semibold text-base text-[#171B42]">
                {copy.pricingTitle}
              </h4>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {copy.pricingBody}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 bg-white border border-slate-200 rounded-xl flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-display font-bold text-xl text-[#171B42]">
                {copy.visionTitle}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {copy.visionBody}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h3 className="font-display font-bold text-xl text-[#171B42]">
                {copy.missionTitle}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {copy.missionItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-[#D96248] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Core Values Table */}
        <div className="mt-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-[#F8F9FC]">
            <h3 className="font-display font-bold text-lg text-[#171B42]">
              {copy.valuesTitle}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <div className="divide-y divide-slate-200">
              {copy.values.slice(0, 2).map((val) => (
                <div key={val.title} className="p-6">
                  <h4 className="font-display font-semibold text-base text-[#3B4287]">
                    {val.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {val.commitment}
                  </p>
                </div>
              ))}
            </div>
            <div className="divide-y divide-slate-200 border-t md:border-t-0 border-slate-200">
              {copy.values.slice(2, 4).map((val) => (
                <div key={val.title} className="p-6">
                  <h4 className="font-display font-semibold text-base text-[#3B4287]">
                    {val.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {val.commitment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legal Registration + Leadership & Target Sectors */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-[#F8F9FC]">
              <h3 className="font-display font-bold text-lg text-[#171B42]">
                {copy.legalTitle}
              </h3>
            </div>
            <dl className="divide-y divide-slate-100">
              {copy.legalRows.map((row) => (
                <div
                  key={row.label}
                  className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                >
                  <dt className="text-sm text-slate-500">{row.label}</dt>
                  <dd
                    className={`text-sm font-semibold text-[#171B42] ${
                      row.mono ? 'font-mono tabular-nums' : ''
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 bg-white border border-slate-200 rounded-xl">
              <h3 className="font-display font-bold text-lg text-[#171B42]">
                {copy.leadershipTitle}
              </h3>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#F8F9FC] border border-slate-200 rounded-lg">
                  <div className="text-xs text-slate-500">{copy.proprietorRole}</div>
                  <div className="mt-1 font-display font-bold text-base text-[#171B42]">
                    {COMPANY_INFO.proprietor}
                  </div>
                </div>
                <div className="p-4 bg-[#F8F9FC] border border-slate-200 rounded-lg">
                  <div className="text-xs text-slate-500">{copy.managerRole}</div>
                  <div className="mt-1 font-display font-bold text-base text-[#171B42]">
                    {COMPANY_INFO.manager}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {copy.orgNote}
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-xl flex-1">
              <h3 className="font-display font-bold text-lg text-[#171B42]">
                {copy.sectorsTitle}
              </h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                {copy.sectors.map((sector) => (
                  <li
                    key={sector}
                    className="text-sm text-slate-700 flex items-center gap-2"
                  >
                    <span aria-hidden="true" className="text-[#D96248] font-mono text-xs">
                      —
                    </span>
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
