import type { MetadataRoute } from "next"
import { fetchSitemapEntries } from "@/lib/mydailykit"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { baseUrl, urls } = await fetchSitemapEntries()

  return urls.map((entry) => ({
    url: entry.path === "/" ? `${baseUrl}/` : `${baseUrl}${entry.path}`,
    lastModified: entry.lastmod ? new Date(entry.lastmod) : new Date(),
    changeFrequency: entry.changefreq || "monthly",
    priority: typeof entry.priority === "number" ? entry.priority : 0.7,
  }))
}
