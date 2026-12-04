import { CmsPageClient } from "@/components/cms-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function RackingSystemsPage() {
  const initialData = await getPageBySlug("racking-systems")

  return <CmsPageClient slug="racking-systems" initialData={initialData} />
}
