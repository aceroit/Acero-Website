import type { MetadataRoute } from "next"

const PRODUCTION_SITE_URL = "https://acero.ae"

function getSiteOrigin(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

  if (configuredUrl) {
    return configuredUrl.replace(/\/$/, "")
  }

  return process.env.NODE_ENV === "production" ? PRODUCTION_SITE_URL : "http://localhost:3000"
}

export default function robots(): MetadataRoute.Robots {
  const siteOrigin = getSiteOrigin()
  const isConfiguredProduction =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") === PRODUCTION_SITE_URL

  return {
    rules: {
      userAgent: "*",
      allow: isConfiguredProduction ? "/" : undefined,
      // Local/staging environments must never be indexed accidentally.
      disallow: isConfiguredProduction ? ["/admin/", "/api/"] : "/",
    },
    sitemap: `${siteOrigin}/sitemap.xml`,
    host: siteOrigin,
  }
}
