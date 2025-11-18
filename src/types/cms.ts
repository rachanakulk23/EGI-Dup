import type { PortableTextBlock } from "@portabletext/types";

export type IconKey =
  | "radar"
  | "chartLine"
  | "users"
  | "messagesSquare"
  | "sparkles"
  | "layers"
  | "barChart3"
  | "brainCircuit"
  | "activity"
  | "pieChart"
  | "trendingUp"
  | "megaphone"
  | "palette";

export type ImageAsset = {
  url: string;
  alt?: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type Cta = {
  label: string;
  href: string;
};

export type Metric = {
  value: string;
  label: string;
};

export type ServiceCard = {
  title: string;
  description: string;
  image: ImageAsset | null;
};

export type HighlightCard = {
  title: string;
  description: string;
  iconKey: IconKey;
};

export type InsightCard = {
  title: string;
  image: ImageAsset | null;
};

export type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  tag?: string;
  coverImage: ImageAsset | null;
  publishedAt: string;
  readingTime?: string;
  content: PortableTextBlock[];
};

export type TeamMember = {
  name: string;
  title: string;
  role?: string;
  image: ImageAsset | null;
  ctaLabel?: string;
  ctaHref?: string;
};

export type SectionList = {
  title: string;
  description?: string;
  items: string[];
  ctaLabel?: string;
  ctaHref?: string;
};

export type HomeContent = {
  hero: {
    badge: string;
    title: string;
    description: string;
    primaryCta: Cta;
    secondaryCta?: Cta;
    backgroundVideo?: string;
  };
  metrics: Metric[];
};

export type AboutContent = {
  heroTitle: string;
  heroVideo?: string;
  overlayTitle?: string;
  teamSectionTitle: string;
  teamMembers: TeamMember[];
  aboutTitle: string;
  aboutSubtitle: string;
  aboutBody: string;
  highlightTitle: string;
  highlightBody: string;
  highlightImage: ImageAsset | null;
};

export type ContactContent = {
  heroTitle: string;
  heroSubtitle: string;
  heroVideo?: string;
};

export type EducationContent = {
  heroTitle: string;
  heroSubtitle: string;
  heroVideo?: string;
  overview: SectionList;
  benefits: SectionList;
  training: SectionList;
  callout: {
    highlight: string;
    body: string;
  };
  rightBullets: string[];
};

export type InsightsContent = {
  heroTitle: string;
  heroSubtitle: string;
  heroVideo?: string;
  overview: SectionList;
  beforeCampaign: SectionList;
  duringCampaign: SectionList;
  afterCampaign: SectionList;
  rightBullets: string[];
  ctaLabel: string;
  ctaHref: string;
};

export type FooterContent = {
  solutions: string[];
  company: string[];
  newsletterText: string;
};

export type SiteContent = {
  logo: ImageAsset | null;
  navLinks: NavLink[];
  primaryCta: Cta;
  secondaryCta?: Cta;
  footer: FooterContent;
};

export type SharedContent = {
  services: ServiceCard[];
  platformHighlights: HighlightCard[];
  differentiators: HighlightCard[];
  insightCards: InsightCard[];
  blogPosts?: BlogPost[];
};

export type MarketingContent = {
  site: SiteContent;
  shared: SharedContent;
  home: HomeContent;
  about: AboutContent;
  contact: ContactContent;
  education: EducationContent;
  insights: InsightsContent;
};
