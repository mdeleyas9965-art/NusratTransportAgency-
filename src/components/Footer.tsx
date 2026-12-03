import { COMPANY_INFO, Language, UI_COPY } from '../data/profileData';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Footer({ lang, onChangeLang }: FooterProps) {
  const copy = UI_COPY[lang].footer;
  const nav = UI_COPY[lang].nav;

  return (
    <footer className="bg-[#171B42] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <img
                src={COMPANY_INFO.logoSrc}
                alt="Nusrat Transport Agency emblem"
                referrerPolicy="no-referrer"
                className="h-9 w-auto object-contain bg-white rounded-md p-1"
              />
              <span className="font-display font-bold text-lg text-white">
                {lang === 'bn' ? COMPANY_INFO.brandNameBn : COMPANY_INFO.brandName}
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-md">
              {copy.summary}
            </p>
            <div className="mt-5 flex items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`cursor-pointer ${
                  lang === 'en' ? 'text-white font-semibold underline' : 'text-slate-400 hover:text-white'
                }`}
              >
                English
              </button>
              <span aria-hidden="true" className="text-white/25">
                /
              </span>
              <button
                type="button"
                onClick={() => onChangeLang('bn')}
                className={`cursor-pointer ${
                  lang === 'bn' ? 'text-white font-semibold underline' : 'text-slate-400 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white">
              {copy.quickLinksTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#overview" className="hover:text-white transition-colors">
                  {nav.overview}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {nav.services}
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-white transition-colors">
                  {nav.fleet}
                </a>
              </li>
              <li>
                <a href="#river-supply" className="hover:text-white transition-colors">
                  {nav.river}
                </a>
              </li>
              <li>
                <a href="#credentials" className="hover:text-white transition-colors">
                  {nav.credentials}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white">
              {copy.legalTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                {lang === 'bn' ? 'ট্রেইলার:' : 'Trailers:'}{' '}
                <span className="font-mono text-[#F18E77] tabular-nums">
                  {COMPANY_INFO.trailerCount}
                </span>
              </li>
              <li>
                {lang === 'bn' ? 'প্রতিষ্ঠা:' : 'Est.:'}{' '}
                <span className="font-mono text-white tabular-nums">
                  {COMPANY_INFO.established}
                </span>
              </li>
              <li>
                {lang === 'bn' ? 'লাইসেন্স:' : 'License:'}{' '}
                <span className="font-mono text-white tabular-nums block mt-0.5">
                  {COMPANY_INFO.tradeLicense}
                </span>
              </li>
              <li>
                {lang === 'bn' ? 'টিআইএন:' : 'TIN:'}{' '}
                <span className="font-mono text-white tabular-nums">
                  {COMPANY_INFO.tin}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-sm text-white">
              {copy.officeTitle}
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {COMPANY_INFO.address[lang]}
            </p>
            <div className="mt-3 space-y-1 text-sm">
              <div>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono text-[#F18E77] hover:text-white tabular-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-xs sm:text-sm text-slate-300 hover:text-white break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {copy.copyright}
          </p>
          <a
            href={COMPANY_INFO.profilePdfHref}
            download="Nusrat_Transport_Agency_Business_Profile.pdf"
            className="text-slate-300 hover:text-white underline underline-offset-4"
          >
            {copy.downloadProfile}
          </a>
        </div>
      </div>
    </footer>
  );
}
