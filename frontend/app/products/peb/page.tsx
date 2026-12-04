import { CmsPageClient } from "@/components/cms-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function PEBPage() {
  const initialData = await getPageBySlug("peb")

  return <CmsPageClient slug="peb" initialData={initialData} />
}
