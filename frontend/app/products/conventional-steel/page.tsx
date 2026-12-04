import { CmsPageClient } from "@/components/cms-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function ConventionalSteelPage() {
  const initialData = await getPageBySlug("conventional-steel")

  return <CmsPageClient slug="conventional-steel" initialData={initialData} />
}
