import type { QueryParams } from "next-sanity";
import { sanityClient } from "./client";

type FetchArgs = {
  query: string;
  params?: QueryParams;
  revalidate?: number;
};

export async function sanityFetch<T>({
  query,
  params = {},
  revalidate = 60,
}: FetchArgs): Promise<T | null> {
  if (!sanityClient) {
    return null;
  }

  return sanityClient.fetch<T>(query, params, {
    cache: 'no-store',
    // next: { revalidate },
  });
}
