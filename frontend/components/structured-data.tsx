import { getSiteUrl } from "@/utils/cms-asset-url"
import { getCmsAssetUrl } from "@/utils/cms-asset-url"

type JsonLdProps = {
  data: Record<string, unknown>
}

function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c")

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  )
}

export function GlobalStructuredData() {
  const siteUrl = getSiteUrl()

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Acero Building Systems",
          url: siteUrl,
          logo: getSiteUrl("/Logo/Logo.png"),
          description:
            "Acero designs, manufactures and supplies pre-engineered steel buildings, conventional steel buildings, racking systems, porta cabins and steel building accessories.",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Acero Building Systems",
          url: siteUrl,
          publisher: {
            "@type": "Organization",
            name: "Acero Building Systems",
            url: siteUrl,
          },
        }}
      />
    </>
  )
}

function formatBreadcrumbLabel(value: string): string {
  return decodeURIComponent(value)
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

export function BreadcrumbStructuredData({
  segments,
  currentLabel,
}: {
  segments: string[]
  currentLabel?: string
}) {
  const itemList = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: getSiteUrl("/"),
    },
    ...segments.map((segment, index) => {
      const path = `/${segments.slice(0, index + 1).join("/")}`
      const isCurrent = index === segments.length - 1

      return {
        "@type": "ListItem",
        position: index + 2,
        name: isCurrent && currentLabel ? currentLabel : formatBreadcrumbLabel(segment),
        item: getSiteUrl(path),
      }
    }),
  ]

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: itemList,
      }}
    />
  )
}

export function ArticleStructuredData({
  slug,
  title,
  description,
  image,
  datePublished,
  dateModified,
}: {
  slug: string
  title: string
  description?: string
  image?: unknown
  datePublished?: string
  dateModified?: string
}) {
  const url = getSiteUrl(`/media/company-updates/${slug}`)
  const imageUrl = getCmsAssetUrl(image)

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description: description || undefined,
        image: imageUrl ? [getSiteUrl(imageUrl)] : undefined,
        datePublished: datePublished || undefined,
        dateModified: dateModified || datePublished || undefined,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": url,
        },
        author: {
          "@type": "Organization",
          name: "Acero Building Systems",
          url: getSiteUrl(),
        },
        publisher: {
          "@type": "Organization",
          name: "Acero Building Systems",
          url: getSiteUrl(),
          logo: {
            "@type": "ImageObject",
            url: getSiteUrl("/Logo/Logo.png"),
          },
        },
      }}
    />
  )
}

export function ProjectCollectionStructuredData({
  industrySlug,
  buildingTypeSlug,
  industryName,
  buildingTypeName,
  projects,
}: {
  industrySlug: string
  buildingTypeSlug: string
  industryName: string
  buildingTypeName: string
  projects: Array<{
    jobNumber: string
    jobNumberSlug: string
    title?: string
    thumbnailImage?: unknown
    country?: { name?: string }
  }>
}) {
  const url = getSiteUrl(`/projects/${industrySlug}/${buildingTypeSlug}`)
  const name = `${buildingTypeName} Projects | ${industryName}`
  const itemListElement = projects.slice(0, 50).map((project, index) => {
    const projectName = project.title || project.jobNumber
    const country = project.country?.name
    const image = getCmsAssetUrl(project.thumbnailImage)

    return {
      "@type": "ListItem",
      position: index + 1,
      url: getSiteUrl(
        `/projects/${industrySlug}/${buildingTypeSlug}?project=${encodeURIComponent(project.jobNumberSlug)}`
      ),
      item: {
        "@type": "CreativeWork",
        name: country ? `${projectName} - ${country}` : projectName,
        image: image ? [getSiteUrl(image)] : undefined,
      },
    }
  })

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name,
        url,
        about: {
          "@type": "Thing",
          name: industryName,
        },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: itemListElement.length,
          itemListElement,
        },
      }}
    />
  )
}

export function ProjectsLandingStructuredData({
  industries,
}: {
  industries: Array<{
    name: string
    slug: string
    projectCount?: number
  }>
}) {
  const url = getSiteUrl("/projects")
  const itemListElement = industries.slice(0, 100).map((industry, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: getSiteUrl(`/projects/${industry.slug}`),
    item: {
      "@type": "CollectionPage",
      name: `${industry.name} Projects`,
      url: getSiteUrl(`/projects/${industry.slug}`),
      numberOfItems: industry.projectCount,
    },
  }))

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Acero Projects",
        url,
        description:
          "Explore Acero Building Systems projects across industries, building types, and locations.",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: itemListElement.length,
          itemListElement,
        },
      }}
    />
  )
}
