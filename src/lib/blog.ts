import { blogPostBySlugQuery, blogPostsQuery } from "@sanity/lib/queries";
import { sanityFetch } from "@sanity/lib/fetch";
import { urlForImage } from "@sanity/lib/image";
import type { BlogPost, ImageAsset } from "@/types/cms";
import { fallbackContent } from "@/data/marketingContent";
import type { Image } from "sanity";
import type { PortableTextBlock } from "@portabletext/types";

type SanityBlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  tag?: string;
  coverImage?: Image & { alt?: string };
  publishedAt: string;
  readingTime?: string;
  content?: PortableTextBlock[];
};

const formatImage = (image?: SanityBlogPost["coverImage"]): ImageAsset | null => {
  if (!image) return null;
  const builder = urlForImage(image);
  if (!builder) return null;
  return {
    url: builder.width(1200).url(),
    alt: image.alt,
  };
};

const formatPost = (post: SanityBlogPost): BlogPost => ({
  _id: post._id,
  title: post.title,
  slug: post.slug,
  excerpt: post.excerpt,
  tag: post.tag,
  coverImage: formatImage(post.coverImage),
  publishedAt: post.publishedAt,
  readingTime: post.readingTime,
  content: post.content ?? [],
});

export async function getBlogPosts(limit?: number): Promise<BlogPost[]> {
  const sanityPosts = await sanityFetch<SanityBlogPost[]>({
    query: blogPostsQuery,
  });

  const posts =
    sanityPosts?.map(formatPost) ??
    fallbackContent.shared.blogPosts ??
    fallbackContent.shared.insightCards.map((card, index) => ({
      _id: `insight-${index}`,
      title: card.title,
      slug: `insight-${index}`,
      excerpt: card.title,
      tag: "Insights",
      coverImage: card.image,
      publishedAt: new Date().toISOString(),
      content: [],
    }));

  if (limit) {
    return posts.slice(0, limit);
  }
  return posts;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const post = await sanityFetch<SanityBlogPost>({
    query: blogPostBySlugQuery,
    params: { slug },
  });

  if (post) {
    return formatPost(post);
  }

  const fallbackPost =
    fallbackContent.shared.blogPosts?.find((item) => item.slug === slug) ?? null;

  return fallbackPost ?? null;
}
