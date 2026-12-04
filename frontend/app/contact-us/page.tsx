import ContactUsPageClient from "./contact-us-page-client"
import { getPageBySlug } from "@/services/page.service"
import { getBranchesGroupedByCountry } from "@/services/branch.service"

export default async function ContactUsPage() {
  const [initialData, initialBranches] = await Promise.all([
    getPageBySlug("contact-us"),
    getBranchesGroupedByCountry(),
  ])

  return (
    <ContactUsPageClient
      initialData={initialData}
      initialBranches={initialBranches}
    />
  )
}
