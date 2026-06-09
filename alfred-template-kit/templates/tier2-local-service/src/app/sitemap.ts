import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = ["", "/services", "/about", "/book", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
