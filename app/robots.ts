import type { MetadataRoute } from "next"
import { fetchRobotsTxt, MYDAILYKIT_SITE_URL } from "@/lib/mydailykit"

export default async function robots(): Promise<MetadataRoute.Robots> {
  const raw = await fetchRobotsTxt()

  if (raw) {
    const allow: string[] = []
    const disallow: string[] = []
    let sitemapUrl = `${MYDAILYKIT_SITE_URL}/sitemap.xml`

    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith("#")) continue
      const colonIdx = trimmed.indexOf(":")
      if (colonIdx === -1) continue
      const key = trimmed.slice(0, colonIdx).trim().toLowerCase()
      const value = trimmed.slice(colonIdx + 1).trim()

      if (key === "allow" && value) allow.push(value)
      else if (key === "disallow" && value) disallow.push(value)
      else if (key === "sitemap" && value) sitemapUrl = value
    }

    return {
      rules: {
        userAgent: "*",
        allow: allow.length > 0 ? allow : "/",
        disallow: disallow.length > 0 ? disallow : undefined,
      },
      sitemap: sitemapUrl,
    }
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${MYDAILYKIT_SITE_URL}/sitemap.xml`,
  }
}
