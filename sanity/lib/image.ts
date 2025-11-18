import imageUrlBuilder from "@sanity/image-url";
import type { Image } from "sanity";
import { sanityClient } from "./client";

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export function urlForImage(source: Image | undefined) {
  if (!source || !builder) {
    return null;
  }
  return builder.image(source).auto("format");
}
