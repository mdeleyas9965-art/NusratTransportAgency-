import { useState } from 'react';
import { CredentialsSection } from './components/CredentialsSection';
import { FleetSection } from './components/FleetSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { QuoteSection } from './components/QuoteSection';
import { RiverSupplySection } from './components/RiverSupplySection';
import { ServicesSection } from './components/ServicesSection';
import { FleetItem, Language, UI_COPY } from './data/profileData';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [prefilledService, setPrefilledService] = useState('');
  const [prefilledEquipment, setPrefilledEquipment] = useState('');

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceLabel: string) => {
    setPrefilledService(serviceLabel);
    scrollToQuote();
  };

  const handleBookUnit = (item: FleetItem) => {
    const options = UI_COPY[lang].quote.form.serviceOptions;
    const categoryToService: Record<FleetItem['category'], string> = {
      road: options[0],
      crane: options[1],
      marine: options[2],
    };
    setPrefilledService(categoryToService[item.category]);
    setPrefilledEquipment(item.name[lang]);
    scrollToQuote();
  };

  const handleChangeLang = (nextLang: Language) => {
    setLang(nextLang);
    setPrefilledService('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC] text-slate-900">
      <Navbar lang={lang} onRequestQuote={scrollToQuote} />

      <main className="flex-1">
        <Hero
          lang={lang}
          onChangeLang={handleChangeLang}
          onRequestQuote={scrollToQuote}
        />
        <ServicesSection lang={lang} onSelectService={handleSelectService} />
        <FleetSection lang={lang} onBookUnit={handleBookUnit} />
        <RiverSupplySection lang={lang} />
        <CredentialsSection lang={lang} />
        <QuoteSection
          lang={lang}
          prefilledService={prefilledService}
          prefilledEquipment={prefilledEquipment}
        />
      </main>

      <Footer lang={lang} onChangeLang={handleChangeLang} />
    </div>
  );
}
