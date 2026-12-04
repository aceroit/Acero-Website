import { getSiteUrl } from "@/utils/cms-asset-url"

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
