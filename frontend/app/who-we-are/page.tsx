import { CmsPageClient } from "@/components/cms-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function WhoWeArePage() {
  const initialData = await getPageBySlug("who-we-are")

  return <CmsPageClient slug="who-we-are" initialData={initialData} />
}
