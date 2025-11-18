import { groq } from "next-sanity";

export const marketingContentQuery = groq`
*[_type == "marketingContent"][0]{
  logo,
  navLinks,
  primaryCta,
  secondaryCta,
  footer,
  services[]{
    title,
    description,
    image
  },
  platformHighlights[]{
    title,
    description,
    iconKey
  },
  differentiators[]{
    title,
    description,
    iconKey
  },
  insightCards[]{
    title,
    image
  },
  home{
    hero,
    metrics
  },
  about{
    heroTitle,
    heroVideo,
    overlayTitle,
    teamSectionTitle,
    teamMembers[]{
      name,
      title,
      image,
      "cta": cta
    },
    aboutTitle,
    aboutSubtitle,
    aboutBody,
    highlightTitle,
    highlightBody,
    highlightImage
  },
  contact{
    heroTitle,
    heroSubtitle,
    heroVideo
  },
  education{
    heroTitle,
    heroSubtitle,
    heroVideo,
    overview,
    benefits,
    training,
    callout,
    rightBullets
  },
  insights{
    heroTitle,
    heroSubtitle,
    heroVideo,
    overview,
    beforeCampaign,
    duringCampaign,
    afterCampaign,
    rightBullets,
    cta
  }
}
`;

export const blogPostsQuery = groq`
*[_type == "blogPost"] | order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  excerpt,
  tag,
  coverImage,
  publishedAt,
  readingTime,
  content
}
`;

export const blogPostBySlugQuery = groq`
*[_type == "blogPost" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  tag,
  coverImage,
  publishedAt,
  readingTime,
  content
}
`;
