import type { Metadata, Viewport } from "next"

export const MYDAILYKIT_SITE_URL = "https://www.signatureoutsourcing.com"

/**
 * Fallback brand asset URLs hosted in MyDailyKit S3 storage (recorded during Steps 2–3).
 * Never falls back to local files.
 */
export const MYDAILYKIT_ASSETS = {
  favicon:
    "https://aatnogirkheaivvtheva.supabase.co/storage/v1/object/public/mydaily/mydailykit/favicons/a642a623-528e-4dd7-9b26-885dc8a8a7a0/a5b730740439cde0ae6d49002f1149ca.png",
  appleTouchIcon:
    "https://aatnogirkheaivvtheva.supabase.co/storage/v1/object/public/mydaily/mydailykit/favicons/a642a623-528e-4dd7-9b26-885dc8a8a7a0/54836e1c684112ebccd8fad7ba0deac3.png",
  ogImage:
    "https://aatnogirkheaivvtheva.supabase.co/storage/v1/object/public/mydaily/mydailykit/og-images/a642a623-528e-4dd7-9b26-885dc8a8a7a0/3b8ae8466d40ed38fbf9cf7a0b9fed2a.png",
  ogImageAlt: "Signature Outsourcing offshore engineering team in Cebu, Philippines",
  logo: "https://aatnogirkheaivvtheva.supabase.co/storage/v1/object/public/mydaily/mydailykit/logos/a642a623-528e-4dd7-9b26-885dc8a8a7a0/00cdd02d85dd35e1d7f26efed284d662.png",
  themeColor: "#0a2642",
} as const

export interface MyDailyKitSeo {
  path: string
  locale: string
  title: string
  description: string
  canonical: string
  robots: {
    index: boolean
    follow: boolean
  }
  openGraph: {
    type?: string
    title?: string
    description?: string
    image?: string | null
    imageAlt?: string | null
    siteName?: string | null
    url?: string | null
  }
  twitter: {
    card?: "summary" | "summary_large_image" | "app" | "player"
    title?: string
    description?: string
    image?: string | null
    site?: string | null
    creator?: string | null
  }
  branding: {
    favicon?: string | null
    appleTouchIcon?: string | null
    logo?: string | null
    themeColor?: string | null
  }
  verification: {
    google?: string | null
    bing?: string | null
  }
  keywords?: string[]
  structuredData?: Record<string, unknown>[]
}

interface ResolveResponse {
  seo?: MyDailyKitSeo
}

interface SitemapApiEntry {
  path: string
  lastmod?: string
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never"
  priority?: number
}

interface SitemapApiResponse {
  baseUrl?: string
  urls?: SitemapApiEntry[]
}

const DEFAULT_FALLBACK_PATHS: SitemapApiEntry[] = [
  { path: "/", changefreq: "weekly", priority: 1.0 },
  { path: "/about-us", changefreq: "monthly", priority: 0.8 },
  { path: "/how-it-works", changefreq: "monthly", priority: 0.8 },
  { path: "/industries/civil-engineering", changefreq: "monthly", priority: 0.9 },
  { path: "/services/staffing-categories/project-coordinator", changefreq: "monthly", priority: 0.8 },
  { path: "/services/staffing-categories/qs-estimator", changefreq: "monthly", priority: 0.8 },
  { path: "/services/staffing-categories/cad-drafting", changefreq: "monthly", priority: 0.8 },
  { path: "/services/staffing-categories/contract-administrator", changefreq: "monthly", priority: 0.8 },
  { path: "/services/staffing-categories/structural-design", changefreq: "monthly", priority: 0.8 },
  { path: "/services/staffing-categories/construction-bookkeepers", changefreq: "monthly", priority: 0.8 },
]

function normalizePath(path: string): string {
  if (!path || path === "/") return "/"
  const withLeading = path.startsWith("/") ? path : `/${path}`
  return withLeading.replace(/\/+$/, "")
}

function getFallbackSeo(path: string, locale = "en"): MyDailyKitSeo {
  const normalized = normalizePath(path)
  const canonical = normalized === "/" ? `${MYDAILYKIT_SITE_URL}/` : `${MYDAILYKIT_SITE_URL}${normalized}`

  return {
    path: normalized,
    locale,
    title: "Signature Outsourcing | Build Remote & Offshore Teams in the Philippines",
    description:
      "Signature Outsourcing provides dedicated remote staff offshoring and offshore engineering teams in the Philippines. Save up to 75% and hire the top 1% of talent.",
    canonical,
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      title: "Signature Outsourcing | Build Remote & Offshore Teams in the Philippines",
      description:
        "Signature Outsourcing provides dedicated remote staff offshoring and offshore engineering teams in the Philippines. Save up to 75% and hire the top 1% of talent.",
      image: MYDAILYKIT_ASSETS.ogImage,
      imageAlt: MYDAILYKIT_ASSETS.ogImageAlt,
      siteName: "Signature Outsourcing",
      url: canonical,
    },
    twitter: {
      card: "summary_large_image",
      title: "Signature Outsourcing | Build Remote & Offshore Teams in the Philippines",
      description:
        "Signature Outsourcing provides dedicated remote staff offshoring and offshore engineering teams in the Philippines.",
      image: MYDAILYKIT_ASSETS.ogImage,
      site: null,
      creator: null,
    },
    branding: {
      favicon: MYDAILYKIT_ASSETS.favicon,
      appleTouchIcon: MYDAILYKIT_ASSETS.appleTouchIcon,
      logo: MYDAILYKIT_ASSETS.logo,
      themeColor: MYDAILYKIT_ASSETS.themeColor,
    },
    verification: {
      google: null,
      bing: null,
    },
    keywords: [],
    structuredData: [],
  }
}

function getConfig() {
  return {
    baseUrl: (process.env.MYDAILYKIT_URL || "https://mydailykit.vercel.app").replace(/\/+$/, ""),
    siteId: process.env.MYDAILYKIT_SITE_ID || "",
    apiKey: process.env.MYDAILYKIT_API_KEY || "",
  }
}

export async function resolveSeo(
  path: string,
  options?: { locale?: string; context?: Record<string, unknown>; fallback?: Partial<MyDailyKitSeo> },
): Promise<MyDailyKitSeo> {
  const normalized = normalizePath(path)
  const locale = options?.locale || "en"
  const baseFallback = getFallbackSeo(normalized, locale)
  const fallback: MyDailyKitSeo = {
    ...baseFallback,
    ...options?.fallback,
    openGraph: {
      ...baseFallback.openGraph,
      ...options?.fallback?.openGraph,
      title: options?.fallback?.title || baseFallback.openGraph.title,
      description: options?.fallback?.description || baseFallback.openGraph.description,
    },
    twitter: {
      ...baseFallback.twitter,
      ...options?.fallback?.twitter,
      title: options?.fallback?.title || baseFallback.twitter.title,
      description: options?.fallback?.description || baseFallback.twitter.description,
    },
  }
  const { baseUrl, siteId, apiKey } = getConfig()

  if (!apiKey || !siteId) {
    return fallback
  }

  const params = new URLSearchParams({ path: normalized, locale })
  if (options?.context && Object.keys(options.context).length > 0) {
    params.set("context", JSON.stringify(options.context))
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 4000)

  try {
    const res = await fetch(`${baseUrl}/api/v1/seo/resolve?${params.toString()}`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "X-Site-ID": siteId,
      },
      next: {
        revalidate: 300,
        tags: ["mydailykit-seo", `mydailykit-seo:${normalized}`],
      },
      signal: controller.signal,
    })

    if (!res.ok) {
      return fallback
    }

    const data = (await res.json()) as ResolveResponse
    if (!data?.seo) {
      return fallback
    }

    return {
      ...fallback,
      ...data.seo,
      openGraph: {
        ...fallback.openGraph,
        ...data.seo.openGraph,
        image: data.seo.openGraph?.image || MYDAILYKIT_ASSETS.ogImage,
        imageAlt: data.seo.openGraph?.imageAlt || MYDAILYKIT_ASSETS.ogImageAlt,
      },
      twitter: {
        ...fallback.twitter,
        ...data.seo.twitter,
        image: data.seo.twitter?.image || data.seo.openGraph?.image || MYDAILYKIT_ASSETS.ogImage,
      },
      branding: {
        ...fallback.branding,
        ...data.seo.branding,
        favicon: data.seo.branding?.favicon || MYDAILYKIT_ASSETS.favicon,
        appleTouchIcon: data.seo.branding?.appleTouchIcon || MYDAILYKIT_ASSETS.appleTouchIcon,
        logo: data.seo.branding?.logo || MYDAILYKIT_ASSETS.logo,
        themeColor: data.seo.branding?.themeColor || MYDAILYKIT_ASSETS.themeColor,
      },
      verification: {
        ...fallback.verification,
        ...data.seo.verification,
      },
    }
  } catch {
    return fallback
  } finally {
    clearTimeout(timeout)
  }
}

export function toNextMetadata(seo: MyDailyKitSeo): Metadata {
  const ogImage = seo.openGraph.image || MYDAILYKIT_ASSETS.ogImage
  const ogAlt = seo.openGraph.imageAlt || MYDAILYKIT_ASSETS.ogImageAlt
  const twitterImage = seo.twitter.image || ogImage
  const favicon = seo.branding.favicon || MYDAILYKIT_ASSETS.favicon
  const appleTouchIcon = seo.branding.appleTouchIcon || MYDAILYKIT_ASSETS.appleTouchIcon

  const verification: Metadata["verification"] = {}
  if (seo.verification?.google) {
    verification.google = seo.verification.google
  }
  if (seo.verification?.bing) {
    verification.other = { "msvalidate.01": seo.verification.bing }
  }

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords?.length ? seo.keywords : undefined,
    alternates: {
      canonical: seo.canonical,
    },
    robots: {
      index: seo.robots?.index ?? true,
      follow: seo.robots?.follow ?? true,
    },
    icons: {
      icon: favicon,
      shortcut: favicon,
      apple: appleTouchIcon,
    },
    openGraph: {
      type: (seo.openGraph.type as "website" | "article") || "website",
      title: seo.openGraph.title || seo.title,
      description: seo.openGraph.description || seo.description,
      url: seo.openGraph.url || seo.canonical,
      siteName: seo.openGraph.siteName || "Signature Outsourcing",
      images: [{ url: ogImage, alt: ogAlt }],
    },
    twitter: {
      card: seo.twitter.card || "summary_large_image",
      title: seo.twitter.title || seo.title,
      description: seo.twitter.description || seo.description,
      images: [twitterImage],
      site: seo.twitter.site || undefined,
      creator: seo.twitter.creator || undefined,
    },
    verification: Object.keys(verification).length > 0 ? verification : undefined,
  }
}

export function toNextViewport(seo: MyDailyKitSeo): Viewport {
  return {
    themeColor: seo.branding.themeColor || MYDAILYKIT_ASSETS.themeColor,
  }
}

export function getStructuredDataBlocks(seo: MyDailyKitSeo): Record<string, unknown>[] {
  return Array.isArray(seo.structuredData) ? seo.structuredData : []
}

export async function buildNextMetadata(
  path: string,
  options?: { locale?: string; context?: Record<string, unknown> },
): Promise<Metadata> {
  const seo = await resolveSeo(path, options)
  return toNextMetadata(seo)
}

export async function buildNextViewport(path = "/"): Promise<Viewport> {
  const seo = await resolveSeo(path)
  return toNextViewport(seo)
}

export function buildOrganizationJsonLd(seo: MyDailyKitSeo): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Signature Outsourcing",
    url: MYDAILYKIT_SITE_URL,
    logo: seo.branding.logo || MYDAILYKIT_ASSETS.logo,
    email: "info@signatureoutsourcing.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "9th Floor Park Centrale Tower, Jose Ma. Del Mar Street, B2 L3 Cebu I.T. Park, Apas",
      addressLocality: "Cebu City",
      addressRegion: "Cebu",
      postalCode: "6000",
      addressCountry: "PH",
    },
  }
}

export function buildFaqJsonLd(items: Array<{ question: string; answer: string }>): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }
}

export function buildServiceJsonLd(params: {
  name: string
  description: string
  path: string
  serviceType: string
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    serviceType: params.serviceType,
    url: `${MYDAILYKIT_SITE_URL}${params.path}`,
    areaServed: ["Australia", "United States", "United Kingdom", "New Zealand", "Canada", "Singapore"],
    provider: {
      "@type": "Organization",
      name: "Signature Outsourcing",
      url: MYDAILYKIT_SITE_URL,
      logo: MYDAILYKIT_ASSETS.logo,
    },
  }
}

export function buildBreadcrumbJsonLd(
  items: Array<{ label: string; href?: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${MYDAILYKIT_SITE_URL}${item.href}` } : {}),
    })),
  }
}

export async function fetchSitemapEntries(): Promise<{
  baseUrl: string
  urls: SitemapApiEntry[]
}> {
  const { baseUrl, siteId, apiKey } = getConfig()
  if (!apiKey || !siteId) {
    return { baseUrl: MYDAILYKIT_SITE_URL, urls: DEFAULT_FALLBACK_PATHS }
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 4000)

  try {
    const res = await fetch(`${baseUrl}/api/v1/seo/sitemap?format=json`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "X-Site-ID": siteId,
      },
      next: { revalidate: 300, tags: ["mydailykit-seo"] },
      signal: controller.signal,
    })

    if (!res.ok) {
      return { baseUrl: MYDAILYKIT_SITE_URL, urls: DEFAULT_FALLBACK_PATHS }
    }

    const data = (await res.json()) as SitemapApiResponse
    const rawUrls = data.urls?.length ? data.urls : DEFAULT_FALLBACK_PATHS

    // Deduplicate by normalized path, keeping highest priority entry
    const byPath = new Map<string, SitemapApiEntry>()
    for (const entry of rawUrls) {
      const p = normalizePath(entry.path)
      const existing = byPath.get(p)
      if (!existing || (entry.priority ?? 0) > (existing.priority ?? 0)) {
        byPath.set(p, { ...entry, path: p })
      }
    }

    return {
      baseUrl: (data.baseUrl || MYDAILYKIT_SITE_URL).replace(/\/+$/, ""),
      urls: Array.from(byPath.values()),
    }
  } catch {
    return { baseUrl: MYDAILYKIT_SITE_URL, urls: DEFAULT_FALLBACK_PATHS }
  } finally {
    clearTimeout(timeout)
  }
}

export async function fetchRobotsTxt(): Promise<string | null> {
  const { baseUrl, siteId, apiKey } = getConfig()
  if (!apiKey || !siteId) return null

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 4000)

  try {
    const res = await fetch(`${baseUrl}/api/v1/seo/robots`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "X-Site-ID": siteId,
      },
      next: { revalidate: 300, tags: ["mydailykit-seo"] },
      signal: controller.signal,
    })

    if (!res.ok) return null
    return await res.text()
  } catch {
    return null
  } finally {
    clearTimeout(timeout)
  }
}
