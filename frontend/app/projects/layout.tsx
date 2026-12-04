import type { Metadata } from "next"
import type { ReactNode } from "react"
import { getCmsPageMetadata } from "@/lib/page-metadata"
import { getPublishedIndustries } from "@/services/project.service"
import {
  BreadcrumbStructuredData,
  ProjectsLandingStructuredData,
} from "@/components/structured-data"

export async function generateMetadata(): Promise<Metadata> {
  return getCmsPageMetadata("projects", "/projects")
}

export default async function RouteLayout({ children }: { children: ReactNode }) {
  const industries = await getPublishedIndustries()

  return (
    <>
      <BreadcrumbStructuredData segments={["projects"]} currentLabel="Projects" />
      <ProjectsLandingStructuredData industries={industries} />
      {children}
    </>
  )
}
