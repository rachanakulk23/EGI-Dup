import type { Image } from "sanity";
import { marketingContentQuery } from "@sanity/lib/queries";
import { sanityFetch } from "@sanity/lib/fetch";
import { urlForImage } from "@sanity/lib/image";
import type {
  MarketingContent,
  ImageAsset,
  HighlightCard,
  InsightCard,
  ServiceCard,
  TeamMember,
  SectionList,
  IconKey,
} from "@/types/cms";
import { fallbackContent } from "@/data/marketingContent";

type SanityImage = Image & { alt?: string };

type SanityService = {
  title: string;
  description: string;
  image?: SanityImage;
};

type SanityHighlight = {
  title: string;
  description: string;
  iconKey: IconKey;
};

type SanityInsight = {
  title: string;
  image?: SanityImage;
};

type SanitySection = {
  title: string;
  description?: string;
  items?: string[];
  cta?: { label?: string; href?: string };
};

type SanityTeamMember = {
  name: string;
  title: string;
  role?: string;
  image?: SanityImage;
  cta?: { label?: string; href?: string };
};

type SanityMarketingContent = {
  logo?: SanityImage;
  navLinks?: MarketingContent["site"]["navLinks"];
  primaryCta?: MarketingContent["site"]["primaryCta"];
  secondaryCta?: MarketingContent["site"]["secondaryCta"];
  footer?: MarketingContent["site"]["footer"];
  services?: SanityService[];
  platformHighlights?: SanityHighlight[];
  differentiators?: SanityHighlight[];
  insightCards?: SanityInsight[];
  home?: {
    hero?: MarketingContent["home"]["hero"];
    metrics?: MarketingContent["home"]["metrics"];
  };
  about?: {
    heroTitle?: string;
    heroVideo?: string;
    overlayTitle?: string;
    teamSectionTitle?: string;
    teamMembers?: SanityTeamMember[];
    aboutTitle?: string;
    aboutSubtitle?: string;
    aboutBody?: string;
    highlightTitle?: string;
    highlightBody?: string;
    highlightImage?: SanityImage;
  };
  contact?: MarketingContent["contact"];
  education?: {
    heroTitle?: string;
    heroSubtitle?: string;
    heroVideo?: string;
    overview?: SanitySection;
    benefits?: SanitySection;
    training?: SanitySection;
    callout?: MarketingContent["education"]["callout"];
    rightBullets?: string[];
  };
  insights?: {
    heroTitle?: string;
    heroSubtitle?: string;
    heroVideo?: string;
    overview?: SanitySection;
    beforeCampaign?: SanitySection;
    duringCampaign?: SanitySection;
    afterCampaign?: SanitySection;
    rightBullets?: string[];
    cta?: { label?: string; href?: string };
  };
};

const asImageAsset = (image?: SanityImage): ImageAsset | null => {
  if (!image) return null;
  const builder = urlForImage(image);
  if (!builder) return null;
  return {
    url: builder.width(1200).url(),
    alt: image.alt,
  };
};

const mapServices = (services?: SanityService[]): ServiceCard[] => {
  if (!services?.length) return fallbackContent.shared.services;
  return services.map((service) => ({
    title: service.title,
    description: service.description,
    image: asImageAsset(service.image),
  }));
};

const mapHighlightCards = (
  items: SanityHighlight[] | undefined,
  fallback: HighlightCard[]
): HighlightCard[] => {
  if (!items?.length) return fallback;
  return items.map((item) => ({
    title: item.title,
    description: item.description,
    iconKey: item.iconKey,
  }));
};

const mapInsightCards = (items?: SanityInsight[]): InsightCard[] => {
  if (!items?.length) return fallbackContent.shared.insightCards;
  return items.map((item) => ({
    title: item.title,
    image: asImageAsset(item.image),
  }));
};

const mapSectionList = (section?: SanitySection): SectionList | undefined => {
  if (!section) return undefined;
  return {
    title: section.title,
    description: section.description,
    items: section.items ?? [],
    ctaLabel: section?.cta?.label,
    ctaHref: section?.cta?.href,
  };
};

const mapTeamMembers = (members?: SanityTeamMember[]): TeamMember[] => {
  if (!members?.length) return fallbackContent.about.teamMembers;
  return members.map((member) => ({
    name: member.name,
    title: member.title,
    role: member.role,
    image: asImageAsset(member.image),
    ctaLabel: member?.cta?.label,
    ctaHref: member?.cta?.href,
  }));
};

export async function getMarketingContent(): Promise<MarketingContent> {
  const data = await sanityFetch<SanityMarketingContent>({
    query: marketingContentQuery,
  });
  if (!data) {
    return fallbackContent;
  }

  const content: MarketingContent = {
    site: {
      logo: asImageAsset(data.logo) ?? fallbackContent.site.logo,
      navLinks: data.navLinks?.length ? data.navLinks : fallbackContent.site.navLinks,
      primaryCta: data.primaryCta ?? fallbackContent.site.primaryCta,
      secondaryCta: data.secondaryCta ?? fallbackContent.site.secondaryCta,
      footer: data.footer ?? fallbackContent.site.footer,
    },
    shared: {
      services: mapServices(data.services),
      platformHighlights: mapHighlightCards(
        data.platformHighlights,
        fallbackContent.shared.platformHighlights
      ),
      differentiators: mapHighlightCards(
        data.differentiators,
        fallbackContent.shared.differentiators
      ),
      insightCards: mapInsightCards(data.insightCards),
    },
    home: {
      hero: {
        badge: data?.home?.hero?.badge ?? fallbackContent.home.hero.badge,
        title: data?.home?.hero?.title ?? fallbackContent.home.hero.title,
        description: data?.home?.hero?.description ?? fallbackContent.home.hero.description,
        primaryCta: data?.home?.hero?.primaryCta ?? fallbackContent.home.hero.primaryCta,
        secondaryCta: data?.home?.hero?.secondaryCta ?? fallbackContent.home.hero.secondaryCta,
        backgroundVideo: data?.home?.hero?.backgroundVideo ?? fallbackContent.home.hero.backgroundVideo,
      },
      metrics: data?.home?.metrics?.length ? data.home.metrics : fallbackContent.home.metrics,
    },
    about: {
      heroTitle: data?.about?.heroTitle ?? fallbackContent.about.heroTitle,
      heroVideo: data?.about?.heroVideo ?? fallbackContent.about.heroVideo,
      overlayTitle: data?.about?.overlayTitle ?? fallbackContent.about.overlayTitle,
      teamSectionTitle: data?.about?.teamSectionTitle ?? fallbackContent.about.teamSectionTitle,
      teamMembers: mapTeamMembers(data?.about?.teamMembers),
      aboutTitle: data?.about?.aboutTitle ?? fallbackContent.about.aboutTitle,
      aboutSubtitle: data?.about?.aboutSubtitle ?? fallbackContent.about.aboutSubtitle,
      aboutBody: data?.about?.aboutBody ?? fallbackContent.about.aboutBody,
      highlightTitle: data?.about?.highlightTitle ?? fallbackContent.about.highlightTitle,
      highlightBody: data?.about?.highlightBody ?? fallbackContent.about.highlightBody,
      highlightImage: asImageAsset(data?.about?.highlightImage) ?? fallbackContent.about.highlightImage,
    },
    contact: {
      heroTitle: data?.contact?.heroTitle ?? fallbackContent.contact.heroTitle,
      heroSubtitle: data?.contact?.heroSubtitle ?? fallbackContent.contact.heroSubtitle,
      heroVideo: data?.contact?.heroVideo ?? fallbackContent.contact.heroVideo,
    },
    education: {
      heroTitle: data?.education?.heroTitle ?? fallbackContent.education.heroTitle,
      heroSubtitle: data?.education?.heroSubtitle ?? fallbackContent.education.heroSubtitle,
      heroVideo: data?.education?.heroVideo ?? fallbackContent.education.heroVideo,
      overview: mapSectionList(data?.education?.overview) ?? fallbackContent.education.overview,
      benefits: mapSectionList(data?.education?.benefits) ?? fallbackContent.education.benefits,
      training: mapSectionList(data?.education?.training) ?? fallbackContent.education.training,
      callout: data?.education?.callout ?? fallbackContent.education.callout,
      rightBullets: data?.education?.rightBullets?.length
        ? data.education.rightBullets
        : fallbackContent.education.rightBullets,
    },
    insights: {
      heroTitle: data?.insights?.heroTitle ?? fallbackContent.insights.heroTitle,
      heroSubtitle: data?.insights?.heroSubtitle ?? fallbackContent.insights.heroSubtitle,
      heroVideo: data?.insights?.heroVideo ?? fallbackContent.insights.heroVideo,
      overview: mapSectionList(data?.insights?.overview) ?? fallbackContent.insights.overview,
      beforeCampaign:
        mapSectionList(data?.insights?.beforeCampaign) ?? fallbackContent.insights.beforeCampaign,
      duringCampaign:
        mapSectionList(data?.insights?.duringCampaign) ?? fallbackContent.insights.duringCampaign,
      afterCampaign:
        mapSectionList(data?.insights?.afterCampaign) ?? fallbackContent.insights.afterCampaign,
      rightBullets: data?.insights?.rightBullets?.length
        ? data.insights.rightBullets
        : fallbackContent.insights.rightBullets,
      ctaLabel: data?.insights?.cta?.label ?? fallbackContent.insights.ctaLabel,
      ctaHref: data?.insights?.cta?.href ?? fallbackContent.insights.ctaHref,
    },
  };

  return content;
}
