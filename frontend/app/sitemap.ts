import type { MetadataRoute } from "next"

const PRODUCTION_SITE_URL = "https://acero.ae"
const LEGACY_PATHS = new Set([
  "/home",
  "/career",
  "/literature",
  "/company-update",
  "/media/company-update",
])

const STATIC_PATHS = [
  "/",
  "/who-we-are",
  "/products",
  "/products/peb",
  "/products/conventional-steel",
  "/products/racking-systems",
  "/products/porta-cabins",
  "/products/accessories",
  "/projects",
  "/media",
  "/media/literature",
  "/media/video",
  "/media/company-updates",
  "/manufacturing",
  "/careers",
  "/contact-us",
]

interface SitemapRecord {
  path?: string
  slug?: string
  updatedAt?: string
  lastModified?: string
}

interface SitemapData {
  pages?: SitemapRecord[]
  projectPages?: SitemapRecord[]
  companyUpdates?: SitemapRecord[]
}

function getSiteOrigin(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

  if (configuredUrl) {
    return configuredUrl.replace(/\/$/, "")
  }

  return process.env.NODE_ENV === "production" ? PRODUCTION_SITE_URL : "http://localhost:3000"
}

function getApiOrigin(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "http://localhost:4000"
  )
    .replace(/\/$/, "")
    .replace(/\/api$/, "")
}

function normalizePath(path: string): string | null {
  if (!path || !path.startsWith("/") || path.includes("?")) {
    return null
  }

  const normalized = path.length > 1 ? path.replace(/\/$/, "") : "/"
  return LEGACY_PATHS.has(normalized) ? null : normalized
}

function toDate(value?: string): Date | undefined {
  if (!value) return undefined

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date
}

async function getSitemapData(): Promise<SitemapData> {
  try {
    const response = await fetch(`${getApiOrigin()}/api/public/sitemap`, {
      next: { revalidate: 300 },
    })

    if (!response.ok) {
      return {}
    }

    const payload = await response.json()
    return payload?.success && payload?.data ? payload.data : {}
  } catch (error) {
    console.error("Failed to load sitemap data:", error)
    return {}
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteOrigin = getSiteOrigin()
  const entries = new Map<string, MetadataRoute.Sitemap[number]>()

  const addEntry = (
    path: string,
    options: Pick<MetadataRoute.Sitemap[number], "changeFrequency" | "priority" | "lastModified">,
  ) => {
    const normalizedPath = normalizePath(path)
    if (!normalizedPath) return

    entries.set(normalizedPath, {
      url: `${siteOrigin}${normalizedPath}`,
      ...options,
    })
  }

  STATIC_PATHS.forEach((path) => {
    addEntry(path, {
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : 0.7,
    })
  })

  const data = await getSitemapData()

  data.pages?.forEach((page) => {
    if (page.path) {
      addEntry(page.path, {
        changeFrequency: "monthly",
        priority: page.path === "/" ? 1 : 0.6,
        lastModified: toDate(page.updatedAt),
      })
    }
  })

  data.projectPages?.forEach((projectPage) => {
    if (projectPage.path) {
      addEntry(projectPage.path, {
        changeFrequency: "monthly",
        priority: 0.7,
        lastModified: toDate(projectPage.lastModified || projectPage.updatedAt),
      })
    }
  })

  data.companyUpdates?.forEach((companyUpdate) => {
    if (companyUpdate.slug) {
      addEntry(`/media/company-updates/${companyUpdate.slug}`, {
        changeFrequency: "monthly",
        priority: 0.6,
        lastModified: toDate(companyUpdate.updatedAt),
      })
    }
  })

  return Array.from(entries.values())
}
