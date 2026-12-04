import type { Metadata } from "next"
import HomePageClient from "./home-page-client"
import { getCmsPageMetadata } from "@/lib/page-metadata"
import { getPageBySlug } from "@/services/page.service"

export async function generateMetadata(): Promise<Metadata> {
  return getCmsPageMetadata("home", "/")
}

export default async function Home() {
  const initialData = await getPageBySlug("home")

  return <HomePageClient initialData={initialData} />
}
