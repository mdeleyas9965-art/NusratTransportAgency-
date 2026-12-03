import { useEffect, useState } from 'react';
import { ChevronRight, FileDown, Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO, Language, UI_COPY } from '../data/profileData';

interface NavbarProps {
  lang: Language;
  onRequestQuote: () => void;
}

interface DirectoryItem {
  href: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  accent?: boolean;
}

const DIRECTORY_ITEMS: DirectoryItem[] = [
  {
    href: '#overview',
    title: {
      en: 'Overview & Key Metrics',
      bn: 'পরিচিতি ও মূল তথ্য',
    },
    summary: {
      en: '20+ trailers, 10–100+ ton cranes, 4 river basins & Est. 2016 summary',
      bn: '২০+ ট্রেইলার, ১০–১০০+ টন ক্রেন, ৪টি নদী অঞ্চল ও প্রতিষ্ঠা ২০১৬',
    },
  },
  {
    href: '#services',
    title: {
      en: 'Core Logistics & Crane Services',
      bn: 'মূল পরিবহন ও ক্রেন সেবাসমূহ',
    },
    summary: {
      en: 'Goods carriage, Carry By Crane heavy lifting & river extraction supply',
      bn: 'পণ্য পরিবহন, ক্যারি বাই ক্রেন (১০–১০০+ টন) ও নদী সাপ্লাই সেবা',
    },
  },
  {
    href: '#fleet',
    title: {
      en: 'Fleet & Machinery (20+ Trailers)',
      bn: 'ফ্লিট ও যন্ত্রপাতি (২০+ ট্রেইলার)',
    },
    summary: {
      en: 'Container & low-bed trailers, trucks, cranes, payloader, excavator & barges',
      bn: 'কনটেইলার ও লো-বেড ট্রেইলার, ট্রাক, ক্রেন, পেলোডার, এক্সক্যাভেটর ও বার্জ',
    },
  },
  {
    href: '#river-supply',
    title: {
      en: 'River Sand Extraction Supply',
      bn: 'নদী বালি উত্তোলন ও মেরিন সাপ্লাই',
    },
    summary: {
      en: 'Dredging pipes, hoses, pontoons, Meghna-Padma-Jamuna routes & pump units',
      bn: 'ড্রেজিং পাইপ, হোস, পন্টুন, মেঘনা-পদ্মা-যমুনা রুট ও পাম্প মেশিন',
    },
  },
  {
    href: '#credentials',
    title: {
      en: 'Profile, Legal & Leadership',
      bn: 'প্রতিষ্ঠানের ইতিহাস, নিবন্ধন ও নেতৃত্ব',
    },
    summary: {
      en: 'History, Vision & Mission, Trade License, TIN, Proprietor & Manager info',
      bn: 'ইতিহাস, ভিশন ও মিশন, ট্রেড লাইসেন্স, TIN ও পরিচালনা পর্ষদ তথ্য',
    },
  },
  {
    href: '#quote',
    title: {
      en: 'Request Quote & Contact Office',
      bn: 'কোটেশন অনুরোধ ও অফিস যোগাযোগ',
    },
    summary: {
      en: 'Halishahar Chattogram address, 01820080761, email & dispatch form',
      bn: 'হালিশহর চট্টগ্রাম ঠিকানা, 01820080761, ইমেইল ও কোটেশন ফর্ম',
    },
    accent: true,
  },
];

export function Navbar({ lang, onRequestQuote }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const copy = UI_COPY[lang].nav;

  const navLinks = [
    { href: '#overview', label: copy.overview },
    { href: '#services', label: copy.services },
    { href: '#fleet', label: copy.fleet },
    { href: '#river-supply', label: copy.river },
    { href: '#credentials', label: copy.credentials },
  ];

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const handleNavigate = (href: string) => {
    setDrawerOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#overview"
            className="flex items-center gap-2.5 text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B4287] rounded-sm"
          >
            <img
              src={COMPANY_INFO.logoSrc}
              alt="Nusrat Transport Agency emblem"
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-contain shrink-0"
            />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#171B42] whitespace-nowrap shrink-0">
              {lang === 'bn' ? COMPANY_INFO.brandNameBn : COMPANY_INFO.brandName}
            </span>
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 text-slate-600 hover:text-[#3B4287] border-b-2 border-transparent hover:border-[#D96248] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B4287]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Three-Line Menu Drawer Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onRequestQuote}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-semibold text-white bg-[#3B4287] hover:bg-[#2E346E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B4287]"
            >
              {copy.cta}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={
                lang === 'bn'
                  ? 'ওয়েবসাইটের সকল পেইজ ও তথ্যের তালিকা খুলুন'
                  : 'Open website sections and directory menu'
              }
              aria-expanded={drawerOpen}
              aria-controls="site-directory-drawer"
              className="inline-flex items-center justify-center min-h-[42px] min-w-[44px] px-2.5 bg-[#171B42] hover:bg-[#2E346E] text-white rounded-lg transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B4287]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Right Slide-Over Page & Content Directory Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Dimmed Backdrop */}
          <div
            className="fixed inset-0 bg-[#0D102A]/60 backdrop-blur-xs transition-opacity"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-Over Panel */}
          <aside
            id="site-directory-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={
              lang === 'bn' ? 'সাইট ডিরেক্টরি মেনু' : 'Website sections directory'
            }
            className="relative z-10 w-full max-w-sm bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              {/* Drawer Header */}
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                <a
                  href="#fleet"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('#fleet');
                  }}
                  className="inline-flex items-center px-3.5 py-1.5 text-xs font-bold tracking-wide text-white bg-[#D96248] hover:bg-[#C25138] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  {lang === 'bn'
                    ? '২০+ ট্রেইলার ও ২৪/৭ ক্রেন'
                    : '20+ TRAILERS · 24/7 CRANES'}
                </a>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={lang === 'bn' ? 'মেনু বন্ধ করুন' : 'Close menu'}
                  className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center border border-slate-300 rounded-md text-slate-600 hover:text-[#171B42] hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Section Directory Subtitle */}
              <div className="px-6 pt-5 pb-2">
                <p className="text-xs font-semibold text-slate-500">
                  {lang === 'bn'
                    ? 'ওয়েবসাইটের বিভাগ ও তথ্যের তালিকা'
                    : 'Website Sections & Content Directory'}
                </p>
              </div>

              {/* Vertical Directory Links with Section Descriptions */}
              <nav aria-label="Site directory" className="px-4 pb-6 divide-y divide-slate-100">
                {DIRECTORY_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.href);
                    }}
                    className="group flex items-start justify-between gap-3 px-3 py-3.5 rounded-lg hover:bg-[#F8F9FC] transition-colors"
                  >
                    <div className="min-w-0">
                      <div
                        className={`font-display font-bold text-sm tracking-wide transition-colors ${
                          item.accent
                            ? 'text-[#D96248] group-hover:text-[#C25138]'
                            : 'text-[#171B42] group-hover:text-[#3B4287]'
                        }`}
                      >
                        {item.title[lang]}
                      </div>
                      <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                        {item.summary[lang]}
                      </p>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 text-slate-400 group-hover:text-[#3B4287] shrink-0 mt-0.5 transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </nav>
            </div>

            {/* Drawer Footer Actions */}
            <div className="p-6 bg-[#F8F9FC] border-t border-slate-200 space-y-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#3B4287] hover:bg-[#2E346E] rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono tabular-nums">{COMPANY_INFO.phone}</span>
              </a>

              <a
                href={COMPANY_INFO.profilePdfHref}
                download="Nusrat_Transport_Agency_Business_Profile.pdf"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#171B42] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span>{UI_COPY[lang].footer.downloadProfile}</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
