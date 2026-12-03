export type Language = 'en' | 'bn';

export type FleetCategory = 'all' | 'road' | 'crane' | 'marine';

export interface FleetItem {
  id: string;
  category: Exclude<FleetCategory, 'all'>;
  name: Record<Language, string>;
  typeLabel: Record<Language, string>;
  capacitySpec: Record<Language, string>;
  description: Record<Language, string>;
  applications: Record<Language, string[]>;
  image: string;
  containImage?: boolean;
}

export interface ServicePillar {
  index: string;
  id: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  summary: Record<Language, string>;
  highlights: Record<Language, string[]>;
  image: string;
  imageAlt: Record<Language, string>;
}

export const COMPANY_INFO = {
  brandName: 'Nusrat Transport Agency',
  brandNameBn: 'নুসরাত ট্রান্সপোর্ট এজেন্সি',
  logoSrc: '/assets/nta-logo.png',
  profilePdfHref: '/assets/aistudio/Nusrat_Transport_Agency_profle_4de30225.pdf',
  established: '2016',
  trailerCount: '20+',
  ownership: {
    en: 'Proprietorship',
    bn: 'একক মালিকানাধীন প্রতিষ্ঠান',
  },
  businessNature: {
    en: 'Carrying Contractor, 20+ Trailer Fleet, Heavy Crane & River Logistics',
    bn: 'ক্যারিং কন্ট্রাক্টর, ২০+ ট্রেইলার ফ্লিট, হেভি ক্রেন ও নদী লজিস্টিকস',
  },
  tradeLicense: 'TRAD/CHTG/003146/2024',
  tin: '8217413583',
  proprietor: 'Md Zahirul Haque',
  manager: 'Abdul Alim',
  phone: '01820080761',
  phoneHref: 'tel:+8801820080761',
  email: 'nusrattrasportagency6@gmail.com',
  address: {
    en: 'Abbas Para, Chittagong Farm, Port Connecting Road, Artillery School More, Halishahar, Chattogram',
    bn: 'আব্বাস পাড়া, চিটাগং ফার্ম, পোর্ট কানেক্টিং রোড, আর্টিলারি স্কুল মোড়, হালিশহর, চট্টগ্রাম',
  },
};

export const UI_COPY: Record<
  Language,
  {
    nav: {
      overview: string;
      services: string;
      fleet: string;
      river: string;
      credentials: string;
      cta: string;
    };
    hero: {
      kicker: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      showcaseLabel: string;
      showcaseTabs: { id: 'trailers' | 'crane' | 'river'; label: string; caption: string }[];
      kpis: { value: string; label: string; context: string }[];
    };
    services: {
      kicker: string;
      title: string;
      lead: string;
    };
    fleet: {
      kicker: string;
      title: string;
      lead: string;
      filters: { id: FleetCategory; label: string }[];
      bookUnit: string;
      viewSpecs: string;
      closeSpecs: string;
    };
    riverSection: {
      kicker: string;
      title: string;
      lead: string;
      categories: { title: string; items: string[] }[];
      routesTitle: string;
      routesLead: string;
      rivers: { name: string; scope: string }[];
      safetyTitle: string;
      safetyBody: string;
    };
    credentials: {
      kicker: string;
      title: string;
      historyTitle: string;
      historyP1: string;
      historyP2: string;
      visionTitle: string;
      visionBody: string;
      missionTitle: string;
      missionItems: string[];
      valuesTitle: string;
      values: { title: string; commitment: string }[];
      legalTitle: string;
      legalRows: { label: string; value: string; mono?: boolean }[];
      leadershipTitle: string;
      proprietorRole: string;
      managerRole: string;
      orgNote: string;
      sectorsTitle: string;
      sectors: string[];
      pricingTitle: string;
      pricingBody: string;
    };
    quote: {
      kicker: string;
      title: string;
      lead: string;
      contactCardTitle: string;
      copyLabel: string;
      copiedLabel: string;
      form: {
        serviceLabel: string;
        serviceOptions: string[];
        equipmentLabel: string;
        equipmentPlaceholder: string;
        routeLabel: string;
        routePlaceholder: string;
        cargoLabel: string;
        cargoPlaceholder: string;
        nameLabel: string;
        namePlaceholder: string;
        companyLabel: string;
        companyPlaceholder: string;
        phoneLabel: string;
        phonePlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        notesLabel: string;
        notesPlaceholder: string;
        submit: string;
        sendEmail: string;
        validationError: string;
        successTitle: string;
        successBody: string;
        resetButton: string;
      };
    };
    footer: {
      summary: string;
      quickLinksTitle: string;
      legalTitle: string;
      officeTitle: string;
      downloadProfile: string;
      copyright: string;
    };
  }
> = {
  en: {
    nav: {
      overview: 'Overview',
      services: 'Services',
      fleet: 'Fleet',
      river: 'River Supply',
      credentials: 'Credentials',
      cta: 'Request Quote',
    },
    hero: {
      kicker: 'Halishahar, Chattogram · Carrying Contractor Since 2016',
      headline: '20+ Heavy Trailers, Crane Lifting & River Logistics Across Bangladesh',
      subheadline:
        'Nusrat Transport Agency operates a dedicated fleet of 20+ commercial trailers, 10 to 100+ ton mobile cranes, and river-based sand extraction logistics connecting Chattogram Port to industrial corridors nationwide.',
      primaryCta: 'Request Transport Quote',
      secondaryCta: 'Download Profile PDF',
      showcaseLabel: 'Operational Divisions',
      showcaseTabs: [
        {
          id: 'trailers',
          label: '20+ Trailer Fleet',
          caption:
            '20+ flatbed, container, steel-carrier, and multi-axle low-bed trailers ready for nationwide dispatch.',
        },
        {
          id: 'crane',
          label: '10–100+ Ton Cranes',
          caption:
            'High-capacity mobile cranes positioning industrial vessels, transformers, and structural steel 24/7.',
        },
        {
          id: 'river',
          label: 'River Supply',
          caption:
            'Dredgers, barges, pump machinery, and dredging pipes across Meghna, Padma & Jamuna.',
        },
      ],
      kpis: [
        {
          value: '20+ Trailers',
          label: 'Dedicated Trailer Fleet',
          context: 'Flatbed, container & multi-axle low-bed units',
        },
        {
          value: '10–100+ Ton',
          label: 'Crane Lifting Capacity',
          context: 'Licensed operators · 24/7 dispatch',
        },
        {
          value: '4 River Basins',
          label: 'Marine Supply Network',
          context: 'Meghna, Padma, Jamuna & Shitalakkhya',
        },
        {
          value: 'Est. 2016',
          label: 'Registered Operations',
          context: 'Halishahar, Chattogram head office',
        },
      ],
    },
    services: {
      kicker: 'Core Operational Divisions',
      title: 'Three Integrated Logistics Pillars Under One Contract',
      lead: 'Backed by 20+ heavy trailers out of Chattogram Port, 10 to 100+ ton crane rigging, and river dredging supply chains, every engagement is managed with formal documentation and field supervision.',
    },
    fleet: {
      kicker: 'Fleet & Heavy Infrastructure · 20+ Trailers',
      title: '20+ Trailers, Heavy Cranes & River Extraction Equipment',
      lead: 'Inspect our active fleet across container trailers, low-bed machinery carriers, open & covered trucks, 10–100+ ton cranes, earthmovers, and river barges. Select any unit to view specifications or request immediate dispatch.',
      filters: [
        { id: 'all', label: 'All Fleet Showcase (17)' },
        { id: 'road', label: '20+ Trailers & Road (9)' },
        { id: 'crane', label: 'Cranes & Earthmoving (5)' },
        { id: 'marine', label: 'Marine & River Supply (3)' },
      ],
      bookUnit: 'Request This Unit',
      viewSpecs: 'View Specifications',
      closeSpecs: 'Close Details',
    },
    riverSection: {
      kicker: 'Marine & River Operations',
      title: 'River-Based Sand Extraction Supply & Vessel Support',
      lead: 'We supply dredging pipes, heavy hoses, pontoon materials, and river route logistics for government and private sector sand extraction projects across Bangladesh.',
      categories: [
        {
          title: '01. Sand Extraction Materials',
          items: [
            'Dredging pipes and pipe connection accessories',
            'Suction and discharge hose pipes',
            'Steel and rubber pipes with heavy-duty clamps',
            'Ropes, wires, and chains for extraction operations',
            'Floater and pontoon-related materials',
          ],
        },
        {
          title: '02. Vessel & Transportation Support',
          items: [
            'Equipment and accessories for sand-carrying vessels and barges',
            'Vessel repair and maintenance materials',
            'River route logistics and barge coordination',
            'Bulkhead/barge and pump machine deployment',
          ],
        },
        {
          title: '03. Project & Bulk Supply Services',
          items: [
            'Project-based supply planning and scheduling',
            'Bulk volume supply for large-scale dredging projects',
            'Reliable site delivery and post-supply support',
            'Strict adherence to river safety and environmental standards',
          ],
        },
      ],
      routesTitle: 'Active River Basins & Project Corridors',
      routesLead:
        'Field teams operate across major river ports, districts, and upazilas supporting both government and private infrastructure developments.',
      rivers: [
        { name: 'Meghna River Basin', scope: 'Bulk dredging pipe supply & barge transport' },
        { name: 'Padma River Corridor', scope: 'Heavy pontoon materials & sand extraction support' },
        { name: 'Jamuna River Network', scope: 'Long-haul marine equipment & suction hose logistics' },
        { name: 'Shitalakkhya River Belt', scope: 'Industrial river-port offloading & vessel maintenance' },
      ],
      safetyTitle: 'Safety & Environmental Commitment',
      safetyBody:
        'We strictly follow safety regulations and environmental guidelines during all river-based operations—minimizing environmental impact while maintaining a disciplined, accident-free site environment.',
    },
    credentials: {
      kicker: 'Corporate Profile & Governance',
      title: 'Built on Regulatory Compliance, Safety & Long-Term Contracts',
      historyTitle: 'Company History & Evolution',
      historyP1:
        'Established in 2016, Nusrat Transport Agency was founded to bridge the gap in the market for organized, dependable, and transparent carrying contractor services. From a local service provider in Chattogram, the company has scaled into a robust multi-modal logistics partner operating 20+ trailers.',
      historyP2:
        'Our growth has been driven by operational discipline, fleet expansion, and lasting client partnerships across manufacturing, construction, trading, and public sector institutions.',
      visionTitle: 'Vision Statement',
      visionBody:
        'To be recognized as Bangladesh’s premier logistics partner, setting the gold standard for trust and excellence in transportation and bridging distances through an expansive, reliable network.',
      missionTitle: 'Mission Commitments',
      missionItems: [
        'Safeguarding every cargo through rigorous handling and safety protocols.',
        'Maximizing efficiency via a modern, high-performance fleet of 20+ trailers and cranes.',
        'Upholding on-time delivery through experienced drivers, licensed operators, and dedicated supervision.',
      ],
      valuesTitle: 'Core Values',
      values: [
        {
          title: 'Integrity & Transparency',
          commitment:
            'We operate with complete honesty and clear documentation so partners always have visibility into every shipment.',
        },
        {
          title: 'Safety First',
          commitment:
            'Beyond compliance, the security of our crew, the public, and your cargo remains a non-negotiable priority.',
        },
        {
          title: 'Customer Centricity',
          commitment:
            'Every contract is tailored to cargo volume, distance, and schedule requirements.',
        },
        {
          title: 'Reliability & Commitment',
          commitment:
            'When we commit to a delivery window or lifting schedule, we execute with urgency and dependability.',
        },
      ],
      legalTitle: 'Legal Registration & Tax Compliance',
      legalRows: [
        { label: 'Registered Name', value: 'Nusrat Transport Agency' },
        { label: 'Business Nature', value: 'Carrying Contractor & Logistics' },
        { label: 'Trailer Fleet Size', value: '20+ Heavy Trailers', mono: true },
        { label: 'Year of Establishment', value: '2016', mono: true },
        { label: 'Ownership Structure', value: 'Proprietorship' },
        { label: 'Trade License No', value: 'TRAD/CHTG/003146/2024', mono: true },
        { label: 'VAT & Tax TIN No', value: '8217413583', mono: true },
      ],
      leadershipTitle: 'Management & Operations Team',
      proprietorRole: 'Proprietor / Managing Director',
      managerRole: 'Operations Manager',
      orgNote:
        'Supported by a structured team of operations supervisors, licensed heavy-vehicle drivers, crane operators, helpers, and administrative staff.',
      sectorsTitle: 'Industries & Clients Served',
      sectors: [
        'Manufacturing Companies',
        'Trading & Distribution Firms',
        'Construction & Infrastructure Firms',
        'Warehouses & Port Depots',
        'Government Agencies & NGOs',
        'Individual & Commercial Shippers',
      ],
      pricingTitle: 'Flexible Contract & Pricing Structure',
      pricingBody:
        'Pricing is transparently structured around distance, cargo classification, load volume, crane tonnage, and contract duration—supporting both single-trip dispatches and long-term corporate rate agreements.',
    },
    quote: {
      kicker: 'Dispatch & Contract Desk',
      title: 'Request a Trailer, Crane or River Supply Quote',
      lead: 'Share your cargo type, route, or lifting tonnage. Our Chattogram operations desk responds promptly with vehicle availability across our 20+ trailer fleet and transparent contract pricing.',
      contactCardTitle: 'Chattogram Head Office',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      form: {
        serviceLabel: 'Service Category',
        serviceOptions: [
          'Goods Transportation & 20+ Trailer Carriage',
          'Heavy Lifting & Crane Service (10–100+ Ton)',
          'River-Based Sand Extraction Supply',
          'Long-Term Corporate Logistics Contract',
        ],
        equipmentLabel: 'Preferred Fleet / Equipment',
        equipmentPlaceholder: 'e.g., 40ft Container Trailer, Low Bed, 100 Ton Crane',
        routeLabel: 'Pickup & Delivery Route / River Area',
        routePlaceholder: 'e.g., Chattogram Port to Gazipur / Meghna River Site',
        cargoLabel: 'Cargo Type & Estimated Weight / Volume',
        cargoPlaceholder: 'e.g., Industrial generator, 35 tons',
        nameLabel: 'Your Full Name',
        namePlaceholder: 'Enter your name',
        companyLabel: 'Company / Organization',
        companyPlaceholder: 'Company or project name (optional)',
        phoneLabel: 'Phone Number',
        phonePlaceholder: '01XXXXXXXXX',
        emailLabel: 'Email Address',
        emailPlaceholder: 'name@company.com',
        notesLabel: 'Additional Schedule or Supervision Notes',
        notesPlaceholder: 'Loading/unloading requirements, target date, or contract duration...',
        submit: 'Submit Quote Request',
        sendEmail: 'Send via Email App',
        validationError: 'Please provide your name, a valid phone number or email, and route details.',
        successTitle: 'Quote Request Prepared',
        successBody:
          'Your dispatch summary is ready. You can call our operations desk directly at 01820080761 or open your email client to send this request to nusrattrasportagency6@gmail.com.',
        resetButton: 'Submit Another Request',
      },
    },
    footer: {
      summary:
        'Premier carrying contractor operating 20+ trailers, heavy crane lifting services, and river-based sand extraction supply across Bangladesh since 2016.',
      quickLinksTitle: 'Navigation',
      legalTitle: 'Registration',
      officeTitle: 'Head Office',
      downloadProfile: 'Download Business Profile (PDF)',
      copyright: 'Nusrat Transport Agency. All rights reserved.',
    },
  },
  bn: {
    nav: {
      overview: 'পরিচিতি',
      services: 'সেবাসমূহ',
      fleet: 'ফ্লিট ও ট্রেইলার',
      river: 'নদী সাপ্লাই',
      credentials: 'নিবন্ধন ও তথ্য',
      cta: 'কোটেশন নিন',
    },
    hero: {
      kicker: 'হালিশহর, চট্টগ্রাম · ২০১৬ সাল থেকে বিশ্বস্ত ক্যারিং কন্ট্রাক্টর',
      headline: '২০+ হেভি ট্রেইলার, ক্রেন লিফটিং ও দেশব্যাপী লজিস্টিকস সেবা',
      subheadline:
        'নুসরাত ট্রান্সপোর্ট এজেন্সি ২০+ বাণিজ্যিক ট্রেইলারের শক্তিশালী বহর, ১০ থেকে ১০০+ টন মোবাইল ক্রেন সার্ভিস এবং নদীভিত্তিক বালি উত্তোলন প্রকল্পের মালামাল পরিবহন ও সাপ্লাই সেবা প্রদান করে।',
      primaryCta: 'পরিবহন কোটেশন অনুরোধ করুন',
      secondaryCta: 'প্রোফাইল PDF ডাউনলোড',
      showcaseLabel: 'সক্রিয় অপারেশনাল বিভাগসমূহ',
      showcaseTabs: [
        {
          id: 'trailers',
          label: '২০+ ট্রেইলার বহর',
          caption:
            'দেশব্যাপী কনটেইলার, স্টিল ও ভারী মেশিনারি পরিবহনের জন্য ২০+ ফ্ল্যাটবেড ও লো-বেড ট্রেইলার প্রস্তুত।',
        },
        {
          id: 'crane',
          label: '১০–১০০+ টন ক্রেন',
          caption:
            'দক্ষ অপারেটর দ্বারা ২৪/৭ ভারী যন্ত্রপাতি, ট্রান্সফরমার ও শিল্প সরঞ্জাম উত্তোলন ও স্থাপন।',
        },
        {
          id: 'river',
          label: 'নদী বালি সাপ্লাই',
          caption:
            'মেঘনা, পদ্মা ও যমুনায় ড্রেজার, বার্জ, পাম্প মেশিন এবং ড্রেজিং পাইপ সরবরাহ।',
        },
      ],
      kpis: [
        {
          value: '২০+ ট্রেইলার',
          label: 'নিজস্ব ও চুক্তিবদ্ধ ট্রেইলার বহর',
          context: 'ফ্ল্যাটবেড, কনটেইলার ও লো-বেড ইউনিট',
        },
        {
          value: '১০–১০০+ টন',
          label: 'ক্রেন উত্তোলন ক্ষমতা',
          context: 'দক্ষ অপারেটর · ২৪/৭ জরুরি সেবা',
        },
        {
          value: '৪টি প্রধান নদী',
          label: 'নদী লজিস্টিকস নেটওয়ার্ক',
          context: 'মেঘনা, পদ্মা, যমুনা ও শীতলক্ষ্যা',
        },
        {
          value: 'প্রতিষ্ঠা ২০১৬',
          label: 'নিবন্ধিত কার্যক্রম',
          context: 'হালিশহর, চট্টগ্রাম প্রধান কার্যালয়',
        },
      ],
    },
    services: {
      kicker: 'মূল কর্মক্ষেত্র',
      title: 'একক চুক্তিতে তিনটি সমন্বিত লজিস্টিকস ও ভারী পরিবহন সেবা',
      lead: 'চট্টগ্রাম বন্দর সংযোগ সড়ক থেকে ২০+ হেভি ট্রেইলারের মাধ্যমে দেশব্যাপী পণ্য পরিবহন, ১০০+ টন ক্রেন অপারেশন এবং নদী ড্রেজিং সাপ্লাই—প্রতিটি কাজ দক্ষ তত্ত্বাবধান ও সঠিক ডকুমেন্টেশনসহ পরিচালিত হয়।',
    },
    fleet: {
      kicker: 'ফ্লিট ও ভারী অবকাঠামো · ২০+ ট্রেইলার',
      title: '২০+ ট্রেইলার, হেভি ক্রেন, আর্থমুভিং ও নদী সরঞ্জামের পূর্ণাঙ্গ বহর',
      lead: 'কনটেইলার ট্রেইলার, লো-বেড, স্টিল-ক্যারিয়ার ট্রেইলার, ওপেন ট্রাক, কাভার্ড ভ্যান, ক্রেন, পেলোডার, এক্সক্যাভেটর এবং বার্জ ও ড্রেজার দেখুন। নির্দিষ্ট ইউনিটের বিবরণ দেখতে বা বুকিং অনুরোধ করতে ক্লিক করুন।',
      filters: [
        { id: 'all', label: 'সকল ইউনিট (১৭)' },
        { id: 'road', label: '২০+ ট্রেইলার ও সড়ক (৯)' },
        { id: 'crane', label: 'ক্রেন ও আর্থমুভিং (৫)' },
        { id: 'marine', label: 'নদী ও ড্রেজিং (৩)' },
      ],
      bookUnit: 'এই ইউনিট বুক করুন',
      viewSpecs: 'বিস্তারিত দেখুন',
      closeSpecs: 'বন্ধ করুন',
    },
    riverSection: {
      kicker: 'নদী ও মেরিন সাপ্লাই',
      title: 'নদীভিত্তিক বালি উত্তোলন সামগ্রী ও নৌ-যান সাপোর্ট',
      lead: 'বাংলাদেশের সরকারি ও বেসরকারি নদীভিত্তিক বালি উত্তোলন প্রকল্পে ড্রেজিং পাইপ, সাকশন হোস, পন্টুন সামগ্রী এবং নদীপথ লজিস্টিকস সরবরাহে আমরা বিশ্বস্ত অংশীদার।',
      categories: [
        {
          title: '০১. বালি উত্তোলন সামগ্রী',
          items: [
            'ড্রেজিং পাইপ ও পাইপ সংযোগ এক্সেসরিজ',
            'সাকশন এবং ডিসচার্জ হোস পাইপ',
            'ক্ল্যাম্পসহ স্টিল ও রাবার পাইপ',
            'বালি উত্তোলনে ব্যবহৃত রোপ, ওয়্যার ও চেইন',
            'ফ্লোটার ও পন্টুন সংক্রান্ত সামগ্রী',
          ],
        },
        {
          title: '০২. নৌ-যান ও পরিবহন সহায়তা',
          items: [
            'বালি পরিবহনকারী বাল্কহেড ও বার্জের সরঞ্জাম',
            'নৌ-যান মেরামত ও রক্ষণাবেক্ষণ সামগ্রী',
            'নদীপথ লজিস্টিকস ও পরিবহন সমন্বয়',
            'বাল্কহেড/বার্জ এবং পাম্প মেশিন সরবরাহ',
          ],
        },
        {
          title: '০৩. প্রকল্পভিত্তিক বাল্ক সাপ্লাই',
          items: [
            'প্রকল্পভিত্তিক সাপ্লাই পরিকল্পনা ও শিডিউলিং',
            'বৃহৎ প্রকল্পের জন্য বাল্ক পরিমাণ সরবরাহ',
            'সময়মতো সাইট ডেলিভারি ও পরবর্তী সহায়তা',
            'নিরাপত্তা ও পরিবেশগত বিধিমালা কঠোরভাবে অনুসরণ',
          ],
        },
      ],
      routesTitle: 'কার্যপরিচালনার প্রধান নদী অঞ্চল',
      routesLead:
        'দেশের প্রধান নদী বন্দর, জেলা ও উপজেলা পর্যায়ে সরকারি ও বেসরকারি প্রকল্প সাইটে আমাদের টিম সক্রিয় রয়েছে।',
      rivers: [
        { name: 'মেঘনা নদী অঞ্চল', scope: 'বাল্ক ড্রেজিং পাইপ সরবরাহ ও বার্জ পরিবহন' },
        { name: 'পদ্মা নদী করিডোর', scope: 'পন্টুন সামগ্রী ও বালি উত্তোলন প্রকল্প সহায়তা' },
        { name: 'যমুনা নদী নেটওয়ার্ক', scope: 'নদী সরঞ্জাম ও সাকশন হোস লজিস্টিকস' },
        { name: 'শীতলক্ষ্যা নদী বেল্ট', scope: 'নদীবন্দর আনলোডিং ও ভেসেল মেইনটেন্যান্স' },
      ],
      safetyTitle: 'নিরাপত্তা ও পরিবেশগত অঙ্গীকার',
      safetyBody:
        'নদীভিত্তিক প্রতিটি কার্যক্রমে আমরা নিরাপত্তা বিধি ও পরিবেশগত নির্দেশিকা কঠোরভাবে অনুসরণ করি—পরিবেশের ক্ষতি সর্বনিম্ন রেখে নিরাপদ কর্মপরিবেশ নিশ্চিত করাই আমাদের মূল অঙ্গীকার।',
    },
    credentials: {
      kicker: 'প্রতিষ্ঠানের পরিচিতি ও বৈধতা',
      title: 'আইনি স্বচ্ছতা, নিরাপত্তা ও দীর্ঘমেয়াদী চুক্তির ওপর প্রতিষ্ঠিত',
      historyTitle: 'প্রতিষ্ঠানের ইতিহাস ও অগ্রযাত্রা',
      historyP1:
        '২০১৬ সালে প্রতিষ্ঠিত নুসরাত ট্রান্সপোর্ট এজেন্সি সুশৃঙ্খল, নির্ভরযোগ্য ও স্বচ্ছ ক্যারিং কন্ট্রাক্টর সেবার চাহিদা পূরণের লক্ষ্যে যাত্রা শুরু করে। চট্টগ্রাম থেকে শুরু করে আজ এটি ২০+ ট্রেইলারসহ দেশব্যাপী একটি শক্তিশালী লজিস্টিকস পার্টনারে পরিণত হয়েছে।',
      historyP2:
        'দক্ষ পরিচালনা, নিজস্ব ফ্লিট সম্প্রসারণ এবং ক্লায়েন্ট-ফার্স্ট নীতির মাধ্যমে উৎপাদনকারী, নির্মাণ ও সরকারি-বেসরকারি প্রতিষ্ঠানের সাথে দীর্ঘমেয়াদী আস্থার সম্পর্ক গড়ে তুলেছে।',
      visionTitle: 'ভিশন (লক্ষ্য)',
      visionBody:
        'বাংলাদেশের শীর্ষস্থানীয় বিশ্বস্ত লজিস্টিকস পার্টনার হিসেবে স্বীকৃতি অর্জন করা এবং নিরবচ্ছিন্ন নেটওয়ার্কের মাধ্যমে ব্যবসায়িক অগ্রগতি নিশ্চিত করা।',
      missionTitle: 'মিশন (উদ্দেশ্য)',
      missionItems: [
        'কঠোর নিরাপত্তা প্রোটোকলের মাধ্যমে প্রতিটি কার্গোর শতভাগ সুরক্ষা নিশ্চিত করা।',
        '২০+ ট্রেইলার ও উচ্চ-সক্ষমতার আধুনিক ফ্লিট ব্যবহার করে সর্বোচ্চ কর্মদক্ষতা বজায় রাখা।',
        'দক্ষ চালক, লাইসেন্সপ্রাপ্ত অপারেটর ও নিবেদিত কর্মীবাহিনীর মাধ্যমে সময়মতো ডেলিভারি নিশ্চিত করা।',
      ],
      valuesTitle: 'মূল্যবোধ ও অঙ্গীকার',
      values: [
        {
          title: 'সততা ও স্বচ্ছতা',
          commitment: 'সম্পূর্ণ সততা ও স্পষ্ট ডকুমেন্টেশনের মাধ্যমে প্রতিটি কাজের স্বচ্ছতা বজায় রাখা।',
        },
        {
          title: 'নিরাপত্তা প্রথম',
          commitment: 'আমাদের কর্মী, জনসাধারণ এবং গ্রাহকের মালামালের নিরাপত্তা সর্বোচ্চ অগ্রাধিকার পায়।',
        },
        {
          title: 'গ্রাহককেন্দ্রিক সেবা',
          commitment: 'গ্রাহকের প্রয়োজন অনুযায়ী দূরত্ব, মালামাল ও সময়সূচি ভিত্তিক কাস্টমাইজড সমাধান।',
        },
        {
          title: 'নির্ভরযোগ্যতা ও প্রতিশ্রুতি',
          commitment: 'চুক্তিবদ্ধ প্রতিটি ডেলিভারি নির্ধারিত সময়ে দ্রুত ও দায়িত্বশীলতার সাথে সম্পন্ন করা।',
        },
      ],
      legalTitle: 'আইনি নিবন্ধন ও কর তথ্য',
      legalRows: [
        { label: 'নিবন্ধিত নাম', value: 'Nusrat Transport Agency' },
        { label: 'ব্যবসার ধরন', value: 'ক্যারিং কন্ট্রাক্টর ও লজিস্টিকস' },
        { label: 'ট্রেইলার বহরের সংখ্যা', value: '২০+ হেভি ট্রেইলার', mono: true },
        { label: 'প্রতিষ্ঠার বছর', value: '2016', mono: true },
        { label: 'মালিকানার ধরন', value: 'Proprietorship (একক মালিকানা)' },
        { label: 'ট্রেড লাইসেন্স নং', value: 'TRAD/CHTG/003146/2024', mono: true },
        { label: 'ভ্যাট ও ট্যাক্স TIN নং', value: '8217413583', mono: true },
      ],
      leadershipTitle: 'পরিচালনা পর্ষদ ও টিম',
      proprietorRole: 'স্বত্বাধিকারী / ব্যবস্থাপনা পরিচালক',
      managerRole: 'অপারেশনস ম্যানেজার',
      orgNote:
        'অপারেশন স্টাফ, অভিজ্ঞ ড্রাইভার, ক্রেন অপারেটর, হেল্পার এবং প্রশাসনিক টিমের সমন্বয়ে সুশৃঙ্খলভাবে পরিচালিত।',
      sectorsTitle: 'আমাদের প্রধান গ্রাহক খাতসমূহ',
      sectors: [
        'উৎপাদনকারী শিল্প প্রতিষ্ঠান',
        'ট্রেডিং ও ডিস্ট্রিবিউশন কোম্পানি',
        'নির্মাণ ও অবকাঠামো প্রতিষ্ঠান',
        'ওয়্যারহাউস ও বন্দর ডিপো',
        'সরকারি সংস্থা ও এনজিও',
        'ব্যক্তিগত ও বাণিজ্যিক ক্লায়েন্ট',
      ],
      pricingTitle: 'স্বচ্ছ চুক্তি ও মূল্য নির্ধারণ নীতি',
      pricingBody:
        'দূরত্ব, কার্গোর ধরন, ওজন, ক্রেন টনেজ এবং চুক্তির মেয়াদের ওপর ভিত্তি করে নমনীয় ও স্বচ্ছ মূল্য নির্ধারণ করা হয়—এককালীন ট্রিপ থেকে দীর্ঘমেয়াদী কর্পোরেট চুক্তি পর্যন্ত।',
    },
    quote: {
      kicker: 'ডিসপ্যাচ ও কোটেশন ডেস্ক',
      title: 'ট্রেইলার, ক্রেন অথবা নদী সাপ্লাই কোটেশন অনুরোধ করুন',
      lead: 'আপনার মালামালের বিবরণ, রুট বা ক্রেন টনেজ উল্লেখ করুন। আমাদের চট্টগ্রাম অফিস ২০+ ট্রেইলার বহর ও ক্রেনের প্রাপ্যতা ও স্বচ্ছ ভাড়ার প্রস্তাব নিয়ে দ্রুত যোগাযোগ করবে।',
      contactCardTitle: 'চট্টগ্রাম প্রধান কার্যালয়',
      copyLabel: 'কপি',
      copiedLabel: 'কপি হয়েছে',
      form: {
        serviceLabel: 'সেবার ধরন',
        serviceOptions: [
          'পণ্য পরিবহন ও ২০+ ট্রেইলার ক্যারিং কন্ট্রাক্ট',
          'হেভি লিফটিং ও ক্রেন সার্ভিস (১০–১০০+ টন)',
          'নদীভিত্তিক বালি উত্তোলন সাপ্লাই',
          'দীর্ঘমেয়াদী কর্পোরেট লজিস্টিকস চুক্তি',
        ],
        equipmentLabel: 'প্রয়োজনীয় যানবাহন / যন্ত্রপাতি',
        equipmentPlaceholder: 'যেমন: ৪০ ফিট কনটেইলার ট্রেইলার, লো-বেড, ১০০ টন ক্রেন',
        routeLabel: 'লোডিং ও আনলোডিং রুট / নদী এলাকা',
        routePlaceholder: 'যেমন: চট্টগ্রাম বন্দর থেকে গাজীপুর / মেঘনা নদী সাইট',
        cargoLabel: 'মালামালের ধরন ও আনুমানিক ওজন',
        cargoPlaceholder: 'যেমন: ইন্ডাস্ট্রিয়াল জেনারেটর, ৩৫ টন',
        nameLabel: 'আপনার পূর্ণ নাম',
        namePlaceholder: 'আপনার নাম লিখুন',
        companyLabel: 'প্রতিষ্ঠানের নাম',
        companyPlaceholder: 'কোম্পানি বা প্রকল্পের নাম (ঐচ্ছিক)',
        phoneLabel: 'মোবাইল নম্বর',
        phonePlaceholder: '01XXXXXXXXX',
        emailLabel: 'ইমেইল ঠিকানা',
        emailPlaceholder: 'name@company.com',
        notesLabel: 'অতিরিক্ত নির্দেশনা বা সময়সূচি',
        notesPlaceholder: 'লোডিং/আনলোডিং সুবিধা, তারিখ বা চুক্তির মেয়াদ...',
        submit: 'কোটেশন অনুরোধ জমা দিন',
        sendEmail: 'ইমেইল অ্যাপে পাঠান',
        validationError: 'অনুগ্রহ করে আপনার নাম, সঠিক মোবাইল নম্বর বা ইমেইল এবং রুটের তথ্য দিন।',
        successTitle: 'কোটেশন অনুরোধ প্রস্তুত হয়েছে',
        successBody:
          'আপনার অনুরোধের সারসংক্ষেপ তৈরি হয়েছে। সরাসরি কথা বলতে কল করুন 01820080761 নম্বরে অথবা ইমেইল বাটনে ক্লিক করে nusrattrasportagency6@gmail.com ঠিকানায় পাঠান।',
        resetButton: 'নতুন অনুরোধ করুন',
      },
    },
    footer: {
      summary:
        '২০১৬ সাল থেকে ২০+ ট্রেইলার, হেভি ক্রেন লিফটিং এবং নদীভিত্তিক বালি উত্তোলন সাপ্লাই সেবায় সারা বাংলাদেশে নির্ভরযোগ্য ক্যারিং কন্ট্রাক্টর প্রতিষ্ঠান।',
      quickLinksTitle: 'ন্যাভিগেশন',
      legalTitle: 'নিবন্ধন তথ্য',
      officeTitle: 'প্রধান কার্যালয়',
      downloadProfile: 'বিজনেস প্রোফাইল ডাউনলোড (PDF)',
      copyright: 'নুসরাত ট্রান্সপোর্ট এজেন্সি। সর্বস্বত্ব সংরক্ষিত।',
    },
  },
};

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    index: '01',
    id: 'goods-transport',
    title: {
      en: 'Goods Transportation & 20+ Trailer Fleet',
      bn: 'পণ্য পরিবহন ও ২০+ ট্রেইলার ক্যারিং কন্ট্রাক্টর সেবা',
    },
    subtitle: {
      en: '20+ Trailers · Industrial & Institutional Haulage',
      bn: '২০+ ট্রেইলার · শিল্প ও প্রাতিষ্ঠানিক কার্গো পরিবহন',
    },
    summary: {
      en: 'Customized end-to-end transportation solutions backed by 20+ trailers, open trucks, and covered vans for manufacturers, wholesalers, retail chains, government agencies, and NGOs—complete with supervision and documentation.',
      bn: 'উৎপাদনকারী প্রতিষ্ঠান, পাইকারি ব্যবসায়ী, রিটেইল চেইন, সরকারি সংস্থা ও এনজিও-এর জন্য ২০+ ট্রেইলার, ওপেন ট্রাক ও কাভার্ড ভ্যানসহ তত্ত্বাবধান ও ডকুমেন্টেশনযুক্ত কাস্টমাইজড পরিবহন সমাধান।',
    },
    highlights: {
      en: [
        '20+ flatbed, container & multi-axle low-bed trailers',
        'Port-to-factory & warehouse-to-warehouse delivery',
        'Long-haul regional & short-route urban distribution',
        'Single-trip dispatch & long-term contractual carriage',
      ],
      bn: [
        '২০+ ফ্ল্যাটবেড, কনটেইলার ও মাল্টি-এক্সেল লো-বেড ট্রেইলার',
        'বন্দর থেকে ফ্যাক্টরি ও ওয়্যারহাউস-টু-ওয়্যারহাউস ডেলিভারি',
        'দীর্ঘ রুট ও স্বল্প দূরত্বের নির্ভুল পরিবহন ব্যবস্থা',
        'এককালীন ট্রিপ ও দীর্ঘমেয়াদী কর্পোরেট চুক্তি সুবিধা',
      ],
    },
    image: '/src/assets/images/trailer_fleet_yard_1796316028521.jpg',
    imageAlt: {
      en: 'Fleet of 20+ commercial semi-trailers and prime movers staged at logistics hub',
      bn: 'লজিস্টিকস ডিপোতে সারিবদ্ধ ২০+ বাণিজ্যিক সেমি-ট্রেইলার ও প্রাইম মুভার বহর',
    },
  },
  {
    index: '02',
    id: 'crane-lifting',
    title: {
      en: 'Carry By Crane & Heavy Lifting (10–100+ Tons)',
      bn: 'ক্যারি বাই ক্রেন ও হেভি লিফটিং (১০–১০০+ টন)',
    },
    subtitle: {
      en: 'Licensed Operators · 24/7 Nationwide Dispatch',
      bn: 'লাইসেন্সপ্রাপ্ত অপারেটর · ২৪/৭ জরুরি মোতায়েন',
    },
    summary: {
      en: 'High-capacity mobile cranes and earthmoving machinery engineered for safe positioning of heavy industrial machinery, steel beams, transformers, generators, and emergency vehicle recovery.',
      bn: 'ভারী শিল্প মেশিনারি, স্টিল বিম, ট্রান্সফরমার, জেনারেটর স্থাপন এবং জরুরি ভারী যানবাহন উদ্ধারের জন্য ১০ থেকে ১০০+ টন ক্ষমতার আধুনিক ক্রেন ও আর্থমুভিং সেবা।',
    },
    highlights: {
      en: [
        '10, 20, 30 & 100+ ton crane capacities available',
        'Heavy machinery positioning & factory installation',
        'Infrastructure lifting: transformers, generators & containers',
        '24/7 emergency site recovery & obstacle clearance',
      ],
      bn: [
        '১০, ২০, ৩০ ও ১০০+ টন সক্ষমতার মোবাইল ক্রেন',
        'ভারী শিল্প মেশিনারি লোডিং, আনলোডিং ও স্থাপন',
        'অবকাঠামো প্রকল্প: জেনারেটর, ট্রান্সফরমার ও কনটেইনার হ্যান্ডলিং',
        'রাস্তা ও সাইটে ২৪/৭ জরুরি উদ্ধার ও ক্লিয়ারেন্স সেবা',
      ],
    },
    image: '/assets/fleet/crane-lifting.jpg',
    imageAlt: {
      en: 'Industrial mobile crane hoisting a large cylindrical vessel',
      bn: 'শিল্প প্রকল্পে ভারী যন্ত্রাংশ উত্তোলনরত মোবাইল ক্রেন',
    },
  },
  {
    index: '03',
    id: 'river-supply',
    title: {
      en: 'River-Based Sand Extraction Supply & Logistics',
      bn: 'নদীভিত্তিক বালি উত্তোলন সামগ্রী ও মেরিন সাপ্লাই',
    },
    subtitle: {
      en: 'Meghna · Padma · Jamuna · Shitalakkhya',
      bn: 'মেঘনা · পদ্মা · যমুনা · শীতলক্ষ্যা',
    },
    summary: {
      en: 'Specialized supply of dredging pipes, suction hoses, pontoon hardware, vessel repair materials, and bulk barge/pump deployment supporting government and private river projects.',
      bn: 'সরকারি ও বেসরকারি নদী প্রকল্পের জন্য ড্রেজিং পাইপ, সাকশন হোস, পন্টুন সামগ্রী, নৌ-যান মেরামত উপকরণ এবং বাল্কহেড/ড্রেজার সহায়তা সরবরাহ।',
    },
    highlights: {
      en: [
        'Dredging pipes, suction/discharge hoses & steel clamps',
        'Floater, pontoon, rope, wire & chain supplies',
        'Bulkhead/barge equipment & vessel maintenance support',
        'Project-based bulk scheduling with environmental compliance',
      ],
      bn: [
        'ড্রেজিং পাইপ, সাকশন/ডিসচার্জ হোস ও স্টিল ক্ল্যাম্প',
        'ফ্লোটার, পন্টুন, রোপ, ওয়্যার ও চেইন সামগ্রী',
        'বাল্কহেড/বার্জ সরঞ্জাম ও নৌ-যান মেরামত সহায়তা',
        'পরিবেশগত বিধি মেনে প্রকল্পভিত্তিক বাল্ক সাপ্লাই',
      ],
    },
    image: '/assets/fleet/dredger.jpg',
    imageAlt: {
      en: 'River cutter suction dredger deployed on active waterway project',
      bn: 'নদী প্রকল্পে নিয়োজিত ড্রেজার ও খনন যন্ত্রপাতি',
    },
  },
];

export const FLEET_ITEMS: FleetItem[] = [
  {
    id: 'trailer-fleet-yard',
    category: 'road',
    name: {
      en: '20+ Commercial Trailer Fleet',
      bn: '২০+ বাণিজ্যিক ট্রেইলার বহর',
    },
    typeLabel: {
      en: 'Prime Movers & Flatbed Lineup',
      bn: 'প্রাইম মুভার ও ফ্ল্যাটবেড ইউনিট',
    },
    capacitySpec: {
      en: '20+ Units · Nationwide Dispatch',
      bn: '২০+ ইউনিট · দেশব্যাপী ডিসপ্যাচ',
    },
    description: {
      en: 'Coordinated fleet of 20+ heavy prime movers and semi-trailers dedicated to continuous port clearance, industrial plant mobilization, and corporate logistics contracts.',
      bn: 'বন্দর ক্লিয়ারেন্স, শিল্প কারখানা স্থানান্তর ও কর্পোরেট লজিস্টিকস চুক্তির জন্য প্রস্তুত ২০+ হেভি প্রাইম মুভার ও সেমি-ট্রেইলারের সমন্বিত বহর।',
    },
    applications: {
      en: [
        'Dedicated multi-truck project convoys',
        'Long-term corporate factory supply contracts',
        'Chattogram Port to Dhaka / Gazipur corridors',
      ],
      bn: [
        'প্রকল্পভিত্তিক একাধিক ট্রেইলার কনভয় পরিচালনা',
        'দীর্ঘমেয়াদী কর্পোরেট কারখানা সাপ্লাই চুক্তি',
        'চট্টগ্রাম বন্দর থেকে ঢাকা/গাজীপুর করিডোর',
      ],
    },
    image: '/src/assets/images/trailer_fleet_yard_1796316028521.jpg',
  },
  {
    id: 'trailer-container-port',
    category: 'road',
    name: {
      en: '40ft Container Semi-Trailer',
      bn: '৪০ ফিট কনটেইলার সেমি-ট্রেইলার',
    },
    typeLabel: {
      en: 'Port & Export Container Haulage',
      bn: 'বন্দর ও রপ্তানি কনটেইলার পরিবহন',
    },
    capacitySpec: {
      en: '20ft / 40ft Twist-Lock Deck',
      bn: '২০ / ৪০ ফিট টুইস্ট-লক ডেক',
    },
    description: {
      en: 'Multi-axle container chassis trailer built for seamless import/export container movement between Chattogram Port, ICDs, EPZs, and inland manufacturing hubs.',
      bn: 'চট্টগ্রাম বন্দর, আইসিডি, ইপিজেড ও শিল্পাঞ্চলের মধ্যে আমদানি-রপ্তানি কনটেইলার দ্রুত পরিবহনের জন্য মাল্টি-এক্সেল কনটেইলার ট্রেইলার।',
    },
    applications: {
      en: [
        'Chattogram Port container haulage',
        'EPZ & garment export shipments',
        'Heavy containerized industrial cargo',
      ],
      bn: [
        'চট্টগ্রাম বন্দর কনটেইলার ডেলিভারি',
        'ইপিজেড ও রপ্তানিমুখী পণ্য পরিবহন',
        'ভারী কনটেইনারজাত শিল্প কার্গো',
      ],
    },
    image: '/src/assets/images/trailer_container_port_1796316029547.jpg',
  },
  {
    id: 'trailer-steel-cargo',
    category: 'road',
    name: {
      en: 'Steel & Dredging Pipe Flatbed Trailer',
      bn: 'স্টিল ও ড্রেজিং পাইপ ফ্ল্যাটবেড ট্রেইলার',
    },
    typeLabel: {
      en: 'Long-Span Structural Freight',
      bn: 'দীর্ঘ স্টিল ও পাইপ পরিবহন',
    },
    capacitySpec: {
      en: '40ft+ Flatbed · Chain Lashing',
      bn: '৪০+ ফিট ফ্ল্যাটবেড · চেইন ল্যাশিং',
    },
    description: {
      en: 'Open-deck heavy flatbed trailer outfitted with steel bolsters and heavy-duty chain binders for hauling structural I-beams, steel coils, and river dredging pipes.',
      bn: 'স্টিল আই-বিম, কয়েল এবং নদীর ড্রেজিং পাইপ নিরাপদে বেঁধে পরিবহনের জন্য হেভি চেইন-বাইন্ডারযুক্ত ফ্ল্যাটবেড ট্রেইলার।',
    },
    applications: {
      en: [
        'Structural steel beams & girders',
        'Steel & rubber dredging pipe delivery',
        'Heavy construction & bridge fabrication',
      ],
      bn: [
        'স্ট্রাকচারাল স্টিল বিম ও গার্ডার',
        'স্টিল ও রাবার ড্রেজিং পাইপ পরিবহন',
        'সেতু ও নির্মাণ প্রকল্পের মালামাল',
      ],
    },
    image: '/src/assets/images/trailer_steel_cargo_1796316029834.jpg',
  },
  {
    id: 'trailer-lowbed-machinery',
    category: 'road',
    name: {
      en: 'Multi-Axle Low-Bed Machinery Trailer',
      bn: 'মাল্টি-এক্সেল লো-বেড মেশিনারি ট্রেইলার',
    },
    typeLabel: {
      en: 'Heavy Excavator & Plant Mobilizer',
      bn: 'ভারী এক্সক্যাভেটর ও প্ল্যান্ট পরিবহন',
    },
    capacitySpec: {
      en: 'Multi-Axle · Oversize Load',
      bn: 'মাল্টি-এক্সেল · ওভারসাইজ লোড',
    },
    description: {
      en: 'High-load multi-axle low-bed semi-trailer designed to move crawler excavators, bulldozers, cranes, and oversize industrial machinery safely across national highways.',
      bn: 'ক্রলার এক্সক্যাভেটর, বুলডোজার, ক্রেন এবং অতিভারী শিল্প মেশিনারি জাতীয় মহাসড়কে নিরাপদে স্থানান্তরের জন্য মাল্টি-এক্সেল লো-বেড ট্রেইলার।',
    },
    applications: {
      en: [
        'Crawler excavator & payloader transport',
        'Power station transformers & boilers',
        'Infrastructure project equipment mobilization',
      ],
      bn: [
        'এক্সক্যাভেটর ও পেলোডার পরিবহন',
        'পাওয়ার স্টেশন ট্রান্সফরমার ও বয়লার',
        'অবকাঠামো প্রকল্পের যন্ত্রপাতি স্থানান্তর',
      ],
    },
    image: '/src/assets/images/trailer_lowbed_machinery_1796316030648.jpg',
  },
  {
    id: 'trailer',
    category: 'road',
    name: { en: 'Standard Flatbed Trailer', bn: 'স্ট্যান্ডার্ড ফ্ল্যাটবেড ট্রেইলার' },
    typeLabel: { en: 'Commercial & Port Yard Carrier', bn: 'বাণিজ্যিক ও বন্দর ইয়ার্ড পরিবহন' },
    capacitySpec: { en: '20ft / 40ft Deck · Heavy Axle', bn: '২০/৪০ ফিট ডেক · হেভি এক্সেল' },
    description: {
      en: 'Multi-axle flatbed trailer suited for port containers, long steel structures, industrial pipes, and bulk palletized cargo from Chattogram Port across Bangladesh.',
      bn: 'চট্টগ্রাম বন্দর থেকে দেশব্যাপী কনটেইলার, দীর্ঘ স্টিল কাঠামো, ইন্ডাস্ট্রিয়াল পাইপ ও ভারী মালামাল পরিবহনের জন্য মাল্টি-এক্সেল ট্রেইলার।',
    },
    applications: {
      en: ['Port container haulage', 'Steel girders & dredging pipes', 'Inter-district factory supply'],
      bn: ['বন্দর কনটেইলার পরিবহন', 'স্টিল গার্ডার ও ড্রেজিং পাইপ', 'আন্তঃজেলা কারখানা সাপ্লাই'],
    },
    image: '/assets/fleet/trailer.jpg',
  },
  {
    id: 'low-bed',
    category: 'road',
    name: { en: 'Heavy Low Bed Carrier', bn: 'হেভি লো-বেড ক্যারিয়ার' },
    typeLabel: { en: 'Oversized Machinery Carrier', bn: 'অতিভারী যন্ত্রপাতি পরিবহন' },
    capacitySpec: { en: 'Low-Deck Profile · Rear Ramps', bn: 'লো-ডেক প্রোফাইল · রিয়ার র‍্যাম্প' },
    description: {
      en: 'Engineered with a lowered deck height and rear loading ramps to safely haul excavators, payloaders, transformers, and oversized industrial equipment under highway clearances.',
      bn: 'এক্সক্যাভেটর, পেলোডার, ট্রান্সফরমার ও বিশাল আকৃতির শিল্প যন্ত্রপাতি নিরাপদে পরিবহনের জন্য লো-ডেক ও র‍্যাম্পযুক্ত লো-বেড ট্রেইলার।',
    },
    applications: {
      en: ['Excavator & bulldozer mobilization', 'Power transformers & turbines', 'Over-dimensional plant equipment'],
      bn: ['এক্সক্যাভেটর ও বুলডোজার পরিবহন', 'পাওয়ার ট্রান্সফরমার ও জেনারেটর', 'অতিরিক্ত উচ্চতার কারখানা যন্ত্র'],
    },
    image: '/assets/fleet/low-bed.jpg',
  },
  {
    id: 'open-truck',
    category: 'road',
    name: { en: 'Open Cargo Truck', bn: 'ওপেন কার্গো ট্রাক' },
    typeLabel: { en: 'Commercial & Industrial Freight', bn: 'বাণিজ্যিক ও শিল্প পণ্য পরিবহন' },
    capacitySpec: { en: 'High-Side Body · All-Route', bn: 'হাই-সাইড বডি · সর্বত্র চলাচলযোগ্য' },
    description: {
      en: 'Versatile high-capacity open truck ideal for bagged commodities, construction aggregates, timber, machinery parts, and wholesale distribution.',
      bn: 'নির্মাণ সামগ্রী, বস্তাবন্দি পণ্য, যন্ত্রাংশ এবং পাইকারি পণ্য দ্রুত পরিবহনের জন্য শক্তিশালী ওপেন ট্রাক।',
    },
    applications: {
      en: ['Wholesale & retail distribution', 'Construction material delivery', 'Warehouse-to-warehouse transfer'],
      bn: ['পাইকারি ও খুচরা পণ্য সরবরাহ', 'নির্মাণ সামগ্রী পরিবহন', 'ওয়্যারহাউস-টু-ওয়্যারহাউস স্থানান্তর'],
    },
    image: '/assets/fleet/open-truck.jpg',
  },
  {
    id: 'cover-van',
    category: 'road',
    name: { en: 'Covered Van', bn: 'কাভার্ড ভ্যান' },
    typeLabel: { en: 'Weather-Protected Sealed Freight', bn: 'বৃষ্টি ও ধুলাবালি সুরক্ষিত পরিবহন' },
    capacitySpec: { en: 'Enclosed Steel Body · Lockable', bn: 'বদ্ধ স্টিল বডি · লকযোগ্য' },
    description: {
      en: 'Fully enclosed steel cargo box protecting sensitive FMCG goods, garments, electronics, packaged pharmaceuticals, and institutional relief supplies from rain and transit hazards.',
      bn: 'তৈরি পোশাক, ইলেকট্রনিক্স, ভোগ্যপণ্য, ওষুধ এবং প্রাতিষ্ঠানিক সামগ্রী বৃষ্টি ও আবহাওয়ার ক্ষতি থেকে সুরক্ষিত রেখে পরিবহনের জন্য কাভার্ড ভ্যান।',
    },
    applications: {
      en: ['Garments & export cargo', 'FMCG & packaged retail stock', 'NGO & institutional supplies'],
      bn: ['গার্মেন্টস ও রপ্তানি পণ্য', 'ভোগ্যপণ্য ও প্যাকেটজাত মালামাল', 'সরকারি ও এনজিও সাপ্লাই'],
    },
    image: '/assets/fleet/cover-van.png',
    containImage: true,
  },
  {
    id: 'dump-truck',
    category: 'road',
    name: { en: 'Heavy Dump Truck', bn: 'হেভি ডাম্প ট্রাক' },
    typeLabel: { en: 'Bulk Sand, Stone & Earthwork', bn: 'বালি, পাথর ও মাটি পরিবহন' },
    capacitySpec: { en: 'Hydraulic Tipper · Multi-Axle', bn: 'হাইড্রোলিক টিপার · মাল্টি-এক্সেল' },
    description: {
      en: 'High-volume hydraulic tipping dump truck built for continuous sand extraction haulage, road embankment filling, crushed stone transport, and civil site clearing.',
      bn: 'নদী থেকে উত্তোলিত বালি, পাথর, মাটি ভরাট এবং নির্মাণ সাইটের মালামাল দ্রুত আনলোডের জন্য হাইড্রোলিক ডাম্প ট্রাক।',
    },
    applications: {
      en: ['River sand haulage from ghats', 'Road & embankment earthfill', 'Aggregate & stone supply'],
      bn: ['বালির ঘাট থেকে নদী-বালি পরিবহন', 'সড়ক ও বাঁধের মাটি ভরাট', 'পাথর ও খোয়া সরবরাহ'],
    },
    image: '/assets/fleet/dump-truck.jpg',
    containImage: true,
  },
  {
    id: 'crane-10-30',
    category: 'crane',
    name: { en: '10–30 Ton Mobile Crane', bn: '১০–৩০ টন মোবাইল ক্রেন' },
    typeLabel: { en: 'Agile Site & Yard Lifting', bn: 'সাইট ও ইয়ার্ড লিফটিং ক্রেন' },
    capacitySpec: { en: '10 / 20 / 30 Ton Class', bn: '১০ / ২০ / ৩০ টন শ্রেণি' },
    description: {
      en: 'Rapid-deployment telescopic truck crane tailored for urban construction sites, warehouse machinery placement, steel truss erection, and pipe offloading.',
      bn: 'শহরের নির্মাণ সাইট, কারখানার মেশিন স্থাপন, স্টিল ট্রাস ও পাইপ আনলোডিংয়ের জন্য দ্রুত চলাচলযোগ্য টেলিস্কোপিক মোবাইল ক্রেন।',
    },
    applications: {
      en: ['Steel beams & column erection', 'Generator & chiller placement', 'Factory loading & unloading'],
      bn: ['স্টিল বিম ও পিলার উত্তোলন', 'জেনারেটর ও চিলার স্থাপন', 'কারখানার লোডিং-আনলোডিং'],
    },
    image: '/assets/fleet/crane-10t.jpg',
  },
  {
    id: 'crane-100',
    category: 'crane',
    name: { en: '100+ Ton Heavy All-Terrain Crane', bn: '১০০+ টন হেভি অল-টেরেইন ক্রেন' },
    typeLabel: { en: 'Extreme-Load Industrial Rigging', bn: 'অতিভারী শিল্প ও অবকাঠামো ক্রেন' },
    capacitySpec: { en: '100+ Ton Capacity · Multi-Axle', bn: '১০০+ টন সক্ষমতা · মাল্টি-এক্সেল' },
    description: {
      en: 'Heavy multi-axle crane engineered for mega infrastructure girders, power plant transformers, heavy port containers, and high-reach industrial assembly.',
      bn: 'মেগা অবকাঠামো প্রকল্প, পাওয়ার প্ল্যান্ট ট্রান্সফরমার, ভারী কনটেইনার ও উচ্চ-উচ্চতার শিল্প স্থাপনার জন্য ১০০+ টন সক্ষমতার হেভি ক্রেন।',
    },
    applications: {
      en: ['Power plant transformers', 'Bridge & infrastructure girders', 'Heavy industrial vessel installation'],
      bn: ['পাওয়ার প্ল্যান্ট ট্রান্সফরমার', 'সেতু ও মেগা প্রকল্পের গার্ডার', 'ভারী ইন্ডাস্ট্রিয়াল ভেসেল স্থাপন'],
    },
    image: '/assets/fleet/crane-100t.jpg',
    containImage: true,
  },
  {
    id: 'crane-recovery',
    category: 'crane',
    name: { en: 'Industrial Pick & Carry Crane', bn: 'ইন্ডাস্ট্রিয়াল পিক অ্যান্ড ক্যারি ক্রেন' },
    typeLabel: { en: '24/7 Rigging & Emergency Recovery', bn: '২৪/৭ রিগিং ও জরুরি উদ্ধার ক্রেন' },
    capacitySpec: { en: 'Pick & Carry · 24/7 Response', bn: 'পিক ও ক্যারি · ২৪/৭ সাপোর্ট' },
    description: {
      en: 'Field-proven crane unit operated by licensed riggers for cylindrical tank handling, tight-clearance yard repositioning, and 24/7 highway obstacle & vehicle recovery.',
      bn: 'সিলিন্ডার ট্যাংক হ্যান্ডলিং, ইয়ার্ডের ভেতর ভারী মালামাল সরানো এবং সড়ক ও সাইটে ২৪/৭ জরুরি যানবাহন উদ্ধারের জন্য কার্যকর ক্রেন।',
    },
    applications: {
      en: ['Tank & pressure vessel rigging', 'Emergency heavy vehicle recovery', 'Yard & depot material handling'],
      bn: ['ট্যাংক ও প্রেসার ভেসেল লিফটিং', 'দুর্ঘটনাকবলিত ভারী যান উদ্ধার', 'ডিপো ও ইয়ার্ড হ্যান্ডলিং'],
    },
    image: '/assets/fleet/crane-lifting.jpg',
  },
  {
    id: 'payloader',
    category: 'crane',
    name: { en: 'Heavy Wheel Payloader', bn: 'হেভি হুইল পেলোডার' },
    typeLabel: { en: 'Bulk Material & Sand Loading', bn: 'বালি ও নির্মাণ সামগ্রী লোডার' },
    capacitySpec: { en: 'High-Capacity Front Bucket', bn: 'উচ্চ-ক্ষমতার ফ্রন্ট বাকেট' },
    description: {
      en: 'Articulated wheel loader deployed at river ghats, construction depots, and industrial yards for high-speed truck loading of sand, gravel, coal, and aggregates.',
      bn: 'নদীর ঘাট, নির্মাণ ডিপো এবং শিল্প ইয়ার্ডে দ্রুতগতিতে বালি, পাথর ও মালামাল ট্রাকে লোড করার জন্য উচ্চ-ক্ষমতার পেলোডার।',
    },
    applications: {
      en: ['Sand ghat truck loading', 'Aggregate & stone stockpiling', 'Site leveling & clearing'],
      bn: ['বালির ঘাটে ট্রাক লোডিং', 'পাথর ও খোয়া স্তূপীকরণ', 'সাইট সমতল ও পরিষ্কারকরণ'],
    },
    image: '/assets/fleet/payloader.jpg',
    containImage: true,
  },
  {
    id: 'excavator',
    category: 'crane',
    name: { en: 'Hydraulic Crawler Excavator', bn: 'হাইড্রোলিক ক্রলার এক্সক্যাভেটর' },
    typeLabel: { en: 'Earthmoving, Dredging & Trenching', bn: 'মাটি খনন ও সাইট প্রস্তুতি' },
    capacitySpec: { en: 'Heavy Tracked Undercarriage', bn: 'হেভি ট্র্যাকড আন্ডারক্যারেজ' },
    description: {
      en: 'Tracked hydraulic excavator supporting foundation excavation, river bank protection, canal dredging, and heavy material transfer onto dump trucks and barges.',
      bn: 'ভিত্তি খনন, নদী তীর সংরক্ষণ, খাল খনন এবং ডাম্প ট্রাক বা বার্জে মালামাল লোডিংয়ের জন্য শক্তিশালী ক্রলার এক্সক্যাভেটর।',
    },
    applications: {
      en: ['Civil foundation & trenching', 'Riverbank & ghat preparation', 'Bulk earth & sand excavation'],
      bn: ['অবকাঠামো ও ফাউন্ডেশন খনন', 'নদী তীর ও ঘাট প্রস্তুতি', 'মাটি ও বালি উত্তোলন'],
    },
    image: '/assets/fleet/excavator.jpg',
    containImage: true,
  },
  {
    id: 'bulkhead-barge',
    category: 'marine',
    name: { en: 'Sand Bulkhead & Cargo Barge', bn: 'বাল্কহেড ও কার্গো বার্জ' },
    typeLabel: { en: 'River Route Bulk Transport', bn: 'নদীপথে বাল্ক পরিবহন' },
    capacitySpec: { en: 'High-Tonnage Inland Vessel', bn: 'উচ্চ-টনেজ অভ্যন্তরীণ নৌ-যান' },
    description: {
      en: 'Inland river bulkhead/barge operations and vessel accessory support moving bulk river sand, stone, and dredging equipment across Meghna, Padma, Jamuna, and Shitalakkhya.',
      bn: 'মেঘনা, পদ্মা, যমুনা ও শীতলক্ষ্যা নদীপথে বাল্ক বালি, পাথর ও ড্রেজিং সরঞ্জাম পরিবহনের জন্য বাল্কহেড/বার্জ এবং ভেসেল সাপোর্ট।',
    },
    applications: {
      en: ['Bulk sand & aggregate barging', 'Dredger support & resupply', 'Vessel repair & equipment supply'],
      bn: ['বাল্ক বালি ও পাথর পরিবহন', 'ড্রেজার সাপোর্ট ও মালামাল সরবরাহ', 'নৌ-যান মেরামত সামগ্রী সরবরাহ'],
    },
    image: '/assets/fleet/bulkhead-barge.jpg',
  },
  {
    id: 'dredger',
    category: 'marine',
    name: { en: 'River Dredger & Pipe Network', bn: 'নদী ড্রেজার ও পাইপলাইন নেটওয়ার্ক' },
    typeLabel: { en: 'Extraction Machinery & Accessories', bn: 'বালি উত্তোলন যন্ত্রপাতি ও সরঞ্জাম' },
    capacitySpec: { en: 'Cutter Suction · Pontoon System', bn: 'কাটার সাকশন · পন্টুন সিস্টেম' },
    description: {
      en: 'Complete supply of cutter-suction dredger support equipment, steel and rubber dredging pipes, connection clamps, floaters, pontoons, ropes, wires, and chains.',
      bn: 'নদী খনন ও বালি উত্তোলনের জন্য ড্রেজার সহায়ক সরঞ্জাম, স্টিল ও রাবার ড্রেজিং পাইপ, ক্ল্যাম্প, ফ্লোটার, পন্টুন, রোপ ও চেইন সরবরাহ।',
    },
    applications: {
      en: ['Dredging pipe & clamp supply', 'Floater & pontoon installations', 'Government & private sand projects'],
      bn: ['ড্রেজিং পাইপ ও ক্ল্যাম্প সাপ্লাই', 'ফ্লোটার ও পন্টুন স্থাপন', 'সরকারি ও বেসরকারি বালি প্রকল্প'],
    },
    image: '/assets/fleet/dredger.jpg',
  },
  {
    id: 'pump-machine',
    category: 'marine',
    name: { en: 'River Pump Machine Unit', bn: 'নদী পাম্প মেশিন ইউনিট' },
    typeLabel: { en: 'Suction & Discharge Operations', bn: 'সাকশন ও ডিসচার্জ পাম্পিং' },
    capacitySpec: { en: 'Pontoon-Mounted · High Flow', bn: 'পন্টুন-মাউন্টেড · হাই ফ্লো' },
    description: {
      en: 'Field-ready river pump machinery paired with heavy-duty suction and discharge hose pipes for controlled sand extraction and land reclamation pumping.',
      bn: 'নদী থেকে নিয়ন্ত্রিত বালি উত্তোলন ও জমি ভরাটের জন্য উচ্চ-ক্ষমতার সাকশন এবং ডিসচার্জ হোস পাইপসহ পাম্প মেশিন ইউনিট।',
    },
    applications: {
      en: ['Sand suction & discharge pumping', 'Land reclamation fill sites', 'High-volume hose & clamp setups'],
      bn: ['বালি সাকশন ও ডিসচার্জ পাম্পিং', 'জমি ভরাট প্রকল্প', 'হোস পাইপ ও ক্ল্যাম্প সেটআপ'],
    },
    image: '/assets/fleet/pump-machine.jpg',
  },
];
