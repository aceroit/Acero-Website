import MediaPageClient from "./media-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function MediaPage() {
  const initialData = await getPageBySlug("media")

  return <MediaPageClient initialData={initialData} />
}
