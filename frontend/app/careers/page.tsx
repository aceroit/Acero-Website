import CareersPageClient from "./careers-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function CareersPage() {
  const initialData = await getPageBySlug("career")

  return <CareersPageClient initialData={initialData} />
}
