import LiteraturePageClient from "./literature-page-client"
import { getPageBySlug } from "@/services/page.service"
import { getBrochures } from "@/services/brochure.service"

export default async function MediaLiteraturePage() {
  const [initialData, initialBrochures] = await Promise.all([
    getPageBySlug("literature"),
    getBrochures(),
  ])

  return (
    <LiteraturePageClient
      initialData={initialData}
      initialBrochures={initialBrochures}
    />
  )
}
