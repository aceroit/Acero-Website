import ContactUsPageClient from "./contact-us-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function ContactUsPage() {
  const initialData = await getPageBySlug("contact-us")

  return <ContactUsPageClient initialData={initialData} />
}
