import "dotenv/config";
import fs from "node:fs/promises";
import path from "node:path";
import { createClient } from "next-sanity";
import { fallbackContent } from "../src/data/marketingContent";
import type { ImageAsset, SectionList, TeamMember, BlogPost } from "@/types/cms";
import { sanityEnv } from "./env";

const writeToken = process.env.SANITY_WRITE_TOKEN || process.env.SANITY_API_TOKEN;

if (!sanityEnv.projectId || !sanityEnv.dataset) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID or NEXT_PUBLIC_SANITY_DATASET.");
  process.exit(1);
}

if (!writeToken) {
  console.error("Missing SANITY_WRITE_TOKEN (or SANITY_API_TOKEN) for seeding.");
  process.exit(1);
}

const seedClient = createClient({
  projectId: sanityEnv.projectId,
  dataset: sanityEnv.dataset,
  apiVersion: sanityEnv.apiVersion,
  token: writeToken,
  useCdn: false,
});

type UploadedImage = {
  _type: "image";
  asset: { _type: "reference"; _ref: string };
  alt?: string;
};

const imageCache = new Map<string, UploadedImage | null>();

async function loadImageBuffer(imagePath: string): Promise<{ buffer: Buffer; filename: string }> {
  if (/^https?:\/\//i.test(imagePath)) {
    const response = await fetch(imagePath);
    if (!response.ok) {
      throw new Error(`Failed to fetch image ${imagePath}: ${response.status}`);
    }
    const arrayBuffer = await response.arrayBuffer();
    const filename = imagePath.split("/").pop()?.split("?")[0] ?? "remote-image";
    return { buffer: Buffer.from(arrayBuffer), filename };
  }

  const localPath = path.resolve(process.cwd(), "public", imagePath.replace(/^\//, ""));
  const buffer = await fs.readFile(localPath);
  return { buffer, filename: path.basename(localPath) };
}

async function uploadImageAsset(image?: ImageAsset | null): Promise<UploadedImage | null> {
  if (!image?.url) {
    return null;
  }

  if (imageCache.has(image.url)) {
    return imageCache.get(image.url) ?? null;
  }

  try {
    const { buffer, filename } = await loadImageBuffer(image.url);
    const asset = await seedClient.assets.upload("image", buffer, {
      filename,
    });
    const payload: UploadedImage = {
      _type: "image",
      asset: { _type: "reference", _ref: asset._id },
      alt: image.alt,
    };
    imageCache.set(image.url, payload);
    return payload;
  } catch (error) {
    console.warn(`Unable to upload ${image.url}:`, error);
    imageCache.set(image.url, null);
    return null;
  }
}

const formatSection = (section?: SectionList | null) => {
  if (!section) return undefined;
  return {
    title: section.title,
    description: section.description,
    items: section.items,
    cta: section.ctaLabel
      ? {
          label: section.ctaLabel,
          href: section.ctaHref,
        }
      : undefined,
  };
};

const formatTeamMember = async (member: TeamMember) => ({
  name: member.name,
  title: member.title,
  role: member.role,
  image: await uploadImageAsset(member.image),
  cta: member.ctaLabel
    ? {
        label: member.ctaLabel,
        href: member.ctaHref,
      }
    : undefined,
});

const formatBlogPost = async (post: BlogPost) => ({
  _id: post._id,
  _type: "blogPost",
  title: post.title,
  slug: { _type: "slug", current: post.slug },
  excerpt: post.excerpt,
  tag: post.tag,
  coverImage: await uploadImageAsset(post.coverImage),
  publishedAt: post.publishedAt,
  readingTime: post.readingTime,
  content: post.content,
});

async function run() {
  const services = await Promise.all(
    fallbackContent.shared.services.map(async (service) => ({
      title: service.title,
      description: service.description,
      image: await uploadImageAsset(service.image),
    }))
  );

  const insightCards = await Promise.all(
    fallbackContent.shared.insightCards.map(async (card) => ({
      title: card.title,
      image: await uploadImageAsset(card.image),
    }))
  );

  const teamMembers = await Promise.all(fallbackContent.about.teamMembers.map(formatTeamMember));

  const doc = {
    _id: "marketingContent",
    _type: "marketingContent",
    logo: await uploadImageAsset(fallbackContent.site.logo),
    navLinks: fallbackContent.site.navLinks,
    primaryCta: fallbackContent.site.primaryCta,
    secondaryCta: fallbackContent.site.secondaryCta,
    footer: fallbackContent.site.footer,
    services,
    platformHighlights: fallbackContent.shared.platformHighlights,
    differentiators: fallbackContent.shared.differentiators,
    insightCards,
    home: {
      hero: fallbackContent.home.hero,
      metrics: fallbackContent.home.metrics,
    },
    about: {
      heroTitle: fallbackContent.about.heroTitle,
      heroVideo: fallbackContent.about.heroVideo,
      overlayTitle: fallbackContent.about.overlayTitle,
      teamSectionTitle: fallbackContent.about.teamSectionTitle,
      teamMembers,
      aboutTitle: fallbackContent.about.aboutTitle,
      aboutSubtitle: fallbackContent.about.aboutSubtitle,
      aboutBody: fallbackContent.about.aboutBody,
      highlightTitle: fallbackContent.about.highlightTitle,
      highlightBody: fallbackContent.about.highlightBody,
      highlightImage: await uploadImageAsset(fallbackContent.about.highlightImage),
    },
    contact: fallbackContent.contact,
    education: {
      heroTitle: fallbackContent.education.heroTitle,
      heroSubtitle: fallbackContent.education.heroSubtitle,
      heroVideo: fallbackContent.education.heroVideo,
      overview: formatSection(fallbackContent.education.overview),
      benefits: formatSection(fallbackContent.education.benefits),
      training: formatSection(fallbackContent.education.training),
      callout: fallbackContent.education.callout,
      rightBullets: fallbackContent.education.rightBullets,
    },
    insights: {
      heroTitle: fallbackContent.insights.heroTitle,
      heroSubtitle: fallbackContent.insights.heroSubtitle,
      heroVideo: fallbackContent.insights.heroVideo,
      overview: formatSection(fallbackContent.insights.overview),
      beforeCampaign: formatSection(fallbackContent.insights.beforeCampaign),
      duringCampaign: formatSection(fallbackContent.insights.duringCampaign),
      afterCampaign: formatSection(fallbackContent.insights.afterCampaign),
      rightBullets: fallbackContent.insights.rightBullets,
      cta: {
        label: fallbackContent.insights.ctaLabel,
        href: fallbackContent.insights.ctaHref,
      },
    },
  };

  await seedClient.createOrReplace(doc);
  console.log("✅ Sanity marketing content seeded successfully.");

  const blogPosts = fallbackContent.shared.blogPosts ?? [];
  for (const post of blogPosts) {
    const payload = await formatBlogPost(post);
    await seedClient.createOrReplace(payload);
  }
  if (blogPosts.length) {
    console.log(`✅ Seeded ${blogPosts.length} blog posts.`);
  }
}

run().catch((error) => {
  console.error("Failed to seed Sanity:", error);
  process.exit(1);
});
