import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/profile";
import { ALL_CASE_STUDIES } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = PROFILE.siteUrl;
  const projectRoutes: MetadataRoute.Sitemap = ALL_CASE_STUDIES.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
