import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { COMPANY_INFO, Language, UI_COPY } from '../data/profileData';

interface QuoteSectionProps {
  lang: Language;
  prefilledService: string;
  prefilledEquipment: string;
}

export function QuoteSection({
  lang,
  prefilledService,
  prefilledEquipment,
}: QuoteSectionProps) {
  const copy = UI_COPY[lang].quote;
  const serviceOptions = copy.form.serviceOptions;

  const [service, setService] = useState(serviceOptions[0]);
  const [equipment, setEquipment] = useState('');
  const [route, setRoute] = useState('');
  const [cargo, setCargo] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  useEffect(() => {
    if (prefilledService) {
      setService(prefilledService);
    } else {
      setService(serviceOptions[0]);
    }
  }, [prefilledService, serviceOptions]);

  useEffect(() => {
    if (prefilledEquipment) {
      setEquipment(prefilledEquipment);
    }
  }, [prefilledEquipment]);

  const handleCopy = async (field: 'phone' | 'email', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Quote Request: ${service}${equipment ? ` (${equipment})` : ''}`,
    );
    const body = encodeURIComponent(
      [
        `Service Category: ${service}`,
        `Preferred Equipment: ${equipment || 'Not specified'}`,
        `Route / Project Area: ${route}`,
        `Cargo & Weight: ${cargo || 'Not specified'}`,
        `Client Name: ${name}`,
        `Company: ${company || 'Individual / N/A'}`,
        `Phone: ${phone}`,
        `Email: ${email || 'N/A'}`,
        `Notes: ${notes || 'None'}`,
      ].join('\n'),
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[\s\-+()]/g, '');
    const hasValidPhone = cleanPhone.length >= 8 && /^\d+$/.test(cleanPhone);
    const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!name.trim() || !route.trim() || (!hasValidPhone && !hasValidEmail)) {
      setErrorMsg(copy.form.validationError);
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMsg('');
    setRoute('');
    setCargo('');
    setNotes('');
  };

  return (
    <section id="quote" className="py-16 lg:py-24 bg-white">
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

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Contact Information Card */}
          <aside className="lg:col-span-5 p-6 sm:p-8 bg-[#F8F9FC] border border-slate-200 rounded-xl space-y-6">
            <div>
              <h3 className="font-display font-bold text-xl text-[#171B42]">
                {copy.contactCardTitle}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {COMPANY_INFO.businessNature[lang]}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-[#D96248] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-sm text-slate-700 leading-relaxed">
                  {COMPANY_INFO.address[lang]}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 p-3.5 bg-white border border-slate-200 rounded-lg">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-[#3B4287] shrink-0" aria-hidden="true" />
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono text-sm font-semibold text-[#171B42] hover:text-[#D96248] tabular-nums truncate"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', COMPANY_INFO.phone)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-[#171B42] bg-slate-100 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{copy.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copy.copyLabel}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 p-3.5 bg-white border border-slate-200 rounded-lg">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#3B4287] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-xs sm:text-sm font-medium text-[#171B42] hover:text-[#D96248] truncate"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', COMPANY_INFO.email)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-[#171B42] bg-slate-100 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{copy.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copy.copyLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-600">
              <div className="flex items-center justify-between gap-2">
                <span>{lang === 'bn' ? 'স্বত্বাধিকারী:' : 'Proprietor:'}</span>
                <span className="font-semibold text-[#171B42]">
                  {COMPANY_INFO.proprietor}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>{lang === 'bn' ? 'ম্যানেজার:' : 'Manager:'}</span>
                <span className="font-semibold text-[#171B42]">{COMPANY_INFO.manager}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>{lang === 'bn' ? 'ট্রেড লাইসেন্স:' : 'Trade License:'}</span>
                <span className="font-mono font-medium text-[#171B42] tabular-nums">
                  {COMPANY_INFO.tradeLicense}
                </span>
              </div>
            </div>

            <a
              href={COMPANY_INFO.profilePdfHref}
              download="Nusrat_Transport_Agency_Business_Profile.pdf"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#3B4287] hover:text-white bg-white hover:bg-[#3B4287] border border-[#3B4287]/30 rounded-lg transition-colors whitespace-nowrap"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              <span>{UI_COPY[lang].footer.downloadProfile}</span>
            </a>
          </aside>

          {/* Right Quote Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-white border border-slate-200 rounded-xl">
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2.5 text-sm text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {copy.form.serviceLabel}
                    </label>
                    <select
                      id="quote-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#3B4287] focus:ring-2 focus:ring-[#3B4287]/15"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-equipment"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {copy.form.equipmentLabel}
                    </label>
                    <input
                      id="quote-equipment"
                      type="text"
                      value={equipment}
                      onChange={(e) => setEquipment(e.target.value)}
                      placeholder={copy.form.equipmentPlaceholder}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#3B4287] focus:ring-2 focus:ring-[#3B4287]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-route"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {copy.form.routeLabel} <span className="text-[#D96248]">*</span>
                    </label>
                    <input
                      id="quote-route"
                      type="text"
                      required
                      value={route}
                      onChange={(e) => setRoute(e.target.value)}
                      placeholder={copy.form.routePlaceholder}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#3B4287] focus:ring-2 focus:ring-[#3B4287]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-cargo"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {copy.form.cargoLabel}
                    </label>
                    <input
                      id="quote-cargo"
                      type="text"
                      value={cargo}
                      onChange={(e) => setCargo(e.target.value)}
                      placeholder={copy.form.cargoPlaceholder}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#3B4287] focus:ring-2 focus:ring-[#3B4287]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {copy.form.nameLabel} <span className="text-[#D96248]">*</span>
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.form.namePlaceholder}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#3B4287] focus:ring-2 focus:ring-[#3B4287]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-company"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {copy.form.companyLabel}
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={copy.form.companyPlaceholder}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#3B4287] focus:ring-2 focus:ring-[#3B4287]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {copy.form.phoneLabel} <span className="text-[#D96248]">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={copy.form.phonePlaceholder}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#3B4287] focus:ring-2 focus:ring-[#3B4287]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {copy.form.emailLabel}
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.form.emailPlaceholder}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#3B4287] focus:ring-2 focus:ring-[#3B4287]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {copy.form.notesLabel}
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={copy.form.notesPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#3B4287] focus:ring-2 focus:ring-[#3B4287]/15"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#D96248] hover:bg-[#C25138] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copy.form.submit}
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-4 space-y-5">
                <div className="flex items-start gap-3 text-emerald-800 bg-emerald-50 border border-emerald-200 p-4 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display font-bold text-base">
                      {copy.form.successTitle}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed">{copy.form.successBody}</p>
                  </div>
                </div>

                <dl className="p-4 bg-[#F8F9FC] border border-slate-200 rounded-lg space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">{copy.form.serviceLabel}</dt>
                    <dd className="font-medium text-[#171B42] text-right">{service}</dd>
                  </div>
                  {equipment && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">{copy.form.equipmentLabel}</dt>
                      <dd className="font-medium text-[#171B42] text-right">{equipment}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">{copy.form.routeLabel}</dt>
                    <dd className="font-medium text-[#171B42] text-right">{route}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">{copy.form.nameLabel}</dt>
                    <dd className="font-medium text-[#171B42] text-right">
                      {name} {company ? `(${company})` : ''}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#3B4287] hover:bg-[#2E346E] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.form.sendEmail}</span>
                  </a>

                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-[#171B42] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{COMPANY_INFO.phone}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-600 hover:text-[#171B42] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copy.form.resetButton}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
