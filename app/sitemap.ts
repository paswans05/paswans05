import type { MetadataRoute } from "next";
import { articles, links, projects } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    ...projects.map((project) => `/projects/${project.slug}`),
    "/writing",
    ...articles.map((article) => `/writing/${article.slug}`),
  ];
  return routes.map((route) => ({
    url: `${links.site}${route}`,
    lastModified: new Date(),
    changeFrequency: route ? "monthly" : "weekly",
    priority: route ? 0.7 : 1,
  }));
}
