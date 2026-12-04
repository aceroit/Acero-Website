import { CmsPageClient } from "@/components/cms-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function PortaCabinsPage() {
  const initialData = await getPageBySlug("porta-cabins")

  return <CmsPageClient slug="porta-cabins" initialData={initialData} />
}
