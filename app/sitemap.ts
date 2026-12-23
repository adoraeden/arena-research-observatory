import type { MetadataRoute } from "next";
import { experimentRecords, publicationCandidates } from "@/app/lib/research-content";
import { researchAreas } from "@/app/lib/research-areas";

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : undefined);

export default function sitemap(): MetadataRoute.Sitemap {
  if (!configuredSiteUrl) {
    return [];
  }

  const baseUrl = configuredSiteUrl.replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/research",
    "/search",
    "/experiments",
    "/publications",
    "/findings",
    "/about",
    "/history",
    "/mathematics",
    "/roadmap",
  ];
  const researchRoutes = researchAreas.map((area) => "/research/" + area.slug);
  const experimentRoutes = experimentRecords.map((record) => "/experiments/" + record.slug);
  const publicationRoutes = publicationCandidates.map(
    (publication) => "/publications/" + publication.id,
  );

  return [...staticRoutes, ...researchRoutes, ...experimentRoutes, ...publicationRoutes].map(
    (route) => ({
      url: baseUrl + route,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    }),
  );
}
