const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;
const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || process.env.SANITY_DATASET;
const apiVersion = process.env.SANITY_API_VERSION || "2024-05-09";

export const sanityEnv = {
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
};

export const isSanityConfigured = Boolean(projectId && dataset);
