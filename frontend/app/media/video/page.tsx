import { CmsPageClient } from "@/components/cms-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function MediaVideoPage() {
  const initialData = await getPageBySlug("video")

  return <CmsPageClient slug="video" initialData={initialData} />
}
