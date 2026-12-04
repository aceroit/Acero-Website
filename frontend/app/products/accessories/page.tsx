import { CmsPageClient } from "@/components/cms-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function AccessoriesPage() {
  const initialData = await getPageBySlug("accessories")

  return <CmsPageClient slug="accessories" initialData={initialData} />
}
