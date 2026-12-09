export type LanguageCode = 'en' | 'sv' | 'de';

export interface ServiceOffering {
  slug: string;
  title: string;
  tagline: string;
  headline: string;
  summary: string;
  highlights: {
    title: string;
    subtitle: string;
  }[];
  capabilities: {
    number: string;
    title: string;
    description: string;
  }[];
}

export interface ExpertisePlatform {
  name: string;
  slug: string;
  tagline: string;
  description: string;
}

export interface ExpertiseDomain {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  bullets: string[];
  platforms: ExpertisePlatform[];
}

export interface ProductItem {
  slug: string;
  name: string;
  badge: string;
  headline: string;
  tagline: string;
  description: string;
  pillars: {
    title: string;
    points: string[];
  }[];
  outcomes: string[];
  demoLabel: string;
  accentFrom: string;
  accentTo: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  title: string;
  summary: string;
  impactTags: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  logoUrl?: string;
}

export interface PartnerItem {
  name: string;
  category: string;
  description: string;
}

export interface FrameworkItem {
  id: string;
  code: string;
  title: string;
  badge: string;
  summary: string;
  benefits: string[];
  capabilities: string[];
}

export interface EventItem {
  id: string;
  category: string;
  title: string;
  location: string;
  year: string;
  summary: string;
}

export interface PolicyDoc {
  slug: string;
  title: string;
  updated: string;
  summary: string;
  clauses: string[];
}
