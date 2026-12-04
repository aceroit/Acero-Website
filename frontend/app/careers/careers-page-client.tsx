"use client"

import { Suspense, useRef, useState, useEffect, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroImageSection } from "@/components/sections/hero-image-section"
import { CareerApplicationForm } from "@/components/career/career-application-form"
import { VacanciesSection } from "@/components/career/vacancies-section"
import { usePage } from "@/hooks/use-page"
import { useSearchParams } from "next/navigation"
import { useAppearance } from "@/hooks/use-appearance"
import { getSpacingValues } from "@/utils/spacing"
import { cn } from "@/lib/utils"
import type { PageResponse } from "@/lib/api/types"

interface CareersPageClientProps {
  initialData?: PageResponse | null
}

function CareerPageContent({ initialData }: CareersPageClientProps) {
  const { sections } = usePage("career", initialData)
  const heroSection = sections.find((s) => s.sectionTypeSlug === "hero_image")
  const heroContent = (heroSection?.content || {}) as Record<string, unknown>
  const heroImage = typeof heroContent.image === "string" ? heroContent.image : undefined
  const heroTitle =
    typeof heroContent.title === "string" && heroContent.title.trim()
      ? heroContent.title.trim()
      : "Career"
  const heroOverlay = (heroContent.overlay as boolean | undefined) ?? true
  const heroImageFit = (heroContent.imageFit as "cover" | "contain" | undefined) || "cover"
  const heroImagePosition =
    (heroContent.imagePosition as "center" | "top" | "bottom" | undefined) || "center"

  const searchParams = useSearchParams()
  const formRef = useRef<HTMLDivElement>(null)
  const [selectedVacancyId, setSelectedVacancyId] = useState<string>("")
  const { appearance } = useAppearance()
  const spacing = useMemo(() => getSpacingValues(appearance), [appearance])

  useEffect(() => {
    const vacancyId = searchParams.get("vacancy")
    if (vacancyId) {
      setSelectedVacancyId(vacancyId)
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 100)
    }
  }, [searchParams])

  const handleApplyNow = (vacancyId: string) => {
    setSelectedVacancyId(vacancyId)
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 100)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <HeroImageSection
          image={heroImage || "/placeholder.jpg"}
          title={heroTitle}
          overlay={heroOverlay}
          imageFit={heroImageFit}
          imagePosition={heroImagePosition}
        />
        <VacanciesSection onApplyNow={handleApplyNow} />
        <section
          ref={formRef}
          id="application-form"
          className={cn("border-t border-border bg-background", spacing.sectionPadding)}
        >
          <div className={cn("mx-auto px-6 lg:px-8", spacing.containerMaxWidth)}>
            <CareerApplicationForm selectedVacancyId={selectedVacancyId} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default function CareersPageClient({ initialData }: CareersPageClientProps) {
  return (
    <Suspense
      fallback={
        <>
          <Header />
          <main className="min-h-screen bg-background">
            <div className="flex min-h-screen items-center justify-center">
              <p className="text-lg text-muted-foreground">Loading...</p>
            </div>
          </main>
          <Footer />
        </>
      }
    >
      <CareerPageContent initialData={initialData} />
    </Suspense>
  )
}
