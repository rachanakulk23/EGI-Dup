import { createClient } from "next-sanity";
import { sanityEnv, isSanityConfigured } from "../env";

export const sanityClient = isSanityConfigured
  ? createClient({
    projectId: sanityEnv.projectId,
    dataset: sanityEnv.dataset,
    apiVersion: sanityEnv.apiVersion,
    // useCdn: sanityEnv.useCdn,
    useCdn: false,
    perspective: "published",
  })
  : null;
