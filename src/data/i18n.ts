import { LanguageCode } from '../types/bapon';

export interface UILocaleCopy {
  nav: {
    services: string;
    expertise: string;
    products: string;
    frameworks: string;
    stories: string;
    events: string;
    about: string;
    careers: string;
    contact: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  sections: {
    expertiseTitle: string;
    expertiseSubtitle: string;
    servicesTitle: string;
    servicesSubtitle: string;
    productsTitle: string;
    productsSubtitle: string;
    storiesTitle: string;
    storiesSubtitle: string;
    testimonialsTitle: string;
    testimonialsSubtitle: string;
    awardsTitle: string;
    ctaBannerTitle: string;
    ctaBannerSubtitle: string;
    ctaBannerBtn: string;
  };
}

export const LOCALES: Record<LanguageCode, UILocaleCopy> = {
  en: {
    nav: {
      services: 'Services',
      expertise: 'Expertise',
      products: 'Products',
      frameworks: 'Partners & Frameworks',
      stories: 'Success Stories',
      events: 'Events',
      about: 'About',
      careers: 'Careers',
      contact: 'Contact',
      cta: 'Book Consultation',
    },
    hero: {
      eyebrow: 'Cyber Essentials Plus · ISO 9001 & 27001:2022 · CPC Lot 7 #1 Supplier',
      titleStart: 'Empowering Your',
      titleHighlight: 'Digital Future Together',
      subtitle:
        'BAPON Technologies unites intelligent automation, enterprise integration, multi-cloud architecture, and proprietary AI platforms to help startups, public sector leaders, and global enterprises scale with confidence.',
      primaryCta: 'Explore Platforms & Services',
      secondaryCta: 'Talk to an Architect',
    },
    sections: {
      expertiseTitle: 'Core Technology Expertise',
      expertiseSubtitle:
        'Deep engineering capability across low-code automation, enterprise iPaaS, multi-cloud transformation, CMS, and real-time data intelligence.',
      servicesTitle: 'End-to-End Engineering & Consulting',
      servicesSubtitle:
        'A one-stop technology partner delivering portable, scalable software, ethical AI, resilient data pipelines, and rigorous quality assurance.',
      productsTitle: 'Proprietary AI & Accelerator Suite',
      productsSubtitle:
        'Purpose-built BAPON platforms that automate legacy iPaaS migrations, elevate workforce readiness, and transform conversations into structured action.',
      storiesTitle: 'Success Stories',
      storiesSubtitle:
        'Trusted by ambitious organizations worldwide—from social impact charities and UK public sector frameworks to high-growth software vendors.',
      testimonialsTitle: 'Why Leaders Partner With BAPON',
      testimonialsSubtitle:
        'Verified outcomes and long-term engineering partnerships across AI, hyper-automation, and enterprise software.',
      awardsTitle: 'Accreditations & Public Sector Frameworks',
      ctaBannerTitle: 'Ready to accelerate your next digital initiative?',
      ctaBannerSubtitle:
        'Speak directly with our UK & India engineering leadership about automation, Boomi migrations, ServiceNow, or bespoke AI delivery.',
      ctaBannerBtn: 'Start a Conversation',
    },
  },
  sv: {
    nav: {
      services: 'Tjänster',
      expertise: 'Expertis',
      products: 'Produkter',
      frameworks: 'Partners & Ramverk',
      stories: 'Kundcase',
      events: 'Event',
      about: 'Om oss',
      careers: 'Karriär',
      contact: 'Kontakt',
      cta: 'Boka rådgivning',
    },
    hero: {
      eyebrow: 'Cyber Essentials Plus · ISO 9001 & 27001:2022 · CPC Lot 7 #1',
      titleStart: 'Vi formar er',
      titleHighlight: 'digitala framtid tillsammans',
      subtitle:
        'BAPON Technologies kombinerar intelligent automation, digital integration, molntransformation och egenutvecklade AI-plattformar för att hjälpa företag och offentlig sektor att växa tryggt.',
      primaryCta: 'Utforska tjänster & AI',
      secondaryCta: 'Kontakta en arkitekt',
    },
    sections: {
      expertiseTitle: 'Vår tekniska expertis',
      expertiseSubtitle:
        'Djup ingenjörskompetens inom low-code, iPaaS-integration, multi-cloud, CMS och datadriven intelligens.',
      servicesTitle: 'Helhetslösningar & rådgivning',
      servicesSubtitle:
        'En komplett teknikpartner för skalbar mjukvara, ansvarsfull AI, moderna dataplattformar och kvalitetssäkring.',
      productsTitle: 'Egenutvecklade AI-plattformar',
      productsSubtitle:
        'Specialbyggda BAPON-produkter som automatiserar iPaaS-migrering, stärker kompetensutveckling och skapar insikter i realtid.',
      storiesTitle: 'Framgångshistorier',
      storiesSubtitle:
        'Betrodd av organisationer världen över för pålitliga och skalbara tekniska lösningar.',
      testimonialsTitle: 'Därför väljer kunder BAPON',
      testimonialsSubtitle:
        'Bevisade resultat och långsiktiga partnerskap inom AI, automation och företagsintegration.',
      awardsTitle: 'Certifieringar & offentliga ramverk',
      ctaBannerTitle: 'Redo att ta nästa steg i er digitala transformation?',
      ctaBannerSubtitle:
        'Prata direkt med våra experter i Storbritannien och Indien om automation, Boomi-migrering eller AI.',
      ctaBannerBtn: 'Kontakta oss',
    },
  },
  de: {
    nav: {
      services: 'Leistungen',
      expertise: 'Expertise',
      products: 'Produkte',
      frameworks: 'Partner & Frameworks',
      stories: 'Erfolgsgeschichten',
      events: 'Events',
      about: 'Über uns',
      careers: 'Karriere',
      contact: 'Kontakt',
      cta: 'Beratung buchen',
    },
    hero: {
      eyebrow: 'Cyber Essentials Plus · ISO 9001 & 27001:2022 · CPC Lot 7 Nr. 1',
      titleStart: 'Gemeinsam Ihre',
      titleHighlight: 'digitale Zukunft gestalten',
      subtitle:
        'BAPON Technologies verbindet intelligente Automatisierung, nahtlose Systemintegration, Cloud-Transformation und eigene KI-Plattformen für nachhaltiges Wachstum.',
      primaryCta: 'Lösungen entdecken',
      secondaryCta: 'Mit Architekten sprechen',
    },
    sections: {
      expertiseTitle: 'Unsere Technologie-Expertise',
      expertiseSubtitle:
        'Fundierte Kompetenz in Low-Code-Automatisierung, Enterprise-Integration, Multi-Cloud, CMS und Echtzeit-Datenintelligenz.',
      servicesTitle: 'Ganzheitliche Entwicklung & Beratung',
      servicesSubtitle:
        'Ihr strategischer Partner für portierbare Software, ethische KI, moderne Datenplattformen und umfassende Qualitätssicherung.',
      productsTitle: 'Eigene KI- & Accelerator-Plattformen',
      productsSubtitle:
        'Spezialisierte BAPON-Produkte zur automatisierten iPaaS-Migration, KI-gestützten Weiterbildung und Gesprächsanalyse.',
      storiesTitle: 'Erfolgsgeschichten',
      storiesSubtitle:
        'Weltweit geschätzt von wachsenden Unternehmen, Stiftungen und öffentlichen Auftraggebern.',
      testimonialsTitle: 'Warum Kunden auf BAPON vertrauen',
      testimonialsSubtitle:
        'Messbare Resultate in den Bereichen KI, Hyperautomation und skalierbare Unternehmenssoftware.',
      awardsTitle: 'Zertifizierungen & Vergaberahmen',
      ctaBannerTitle: 'Bereit für Ihr nächstes digitales Transformationsprojekt?',
      ctaBannerSubtitle:
        'Sprechen Sie direkt mit unseren Teams in Großbritannien und Indien über Automatisierung, Boomi-Migration oder KI.',
      ctaBannerBtn: 'Kontakt aufnehmen',
    },
  },
};
