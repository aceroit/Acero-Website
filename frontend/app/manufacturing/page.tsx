import { CmsPageClient } from "@/components/cms-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function ManufacturingPage() {
  const initialData = await getPageBySlug("manufacturing")

  return <CmsPageClient slug="manufacturing" initialData={initialData} />
}
