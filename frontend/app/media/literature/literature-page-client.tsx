"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroImageSection } from "@/components/sections/hero-image-section"
import { BrochureCardsSection } from "@/components/sections/brochure-cards-section"
import { BrochureLanguageModal } from "@/components/media/brochure-language-modal"
import { useBrochures } from "@/hooks/use-brochures"
import { usePage } from "@/hooks/use-page"
import { useToast } from "@/hooks/use-toast"
import { getBrochurePdfPath } from "@/utils/friendly-file-url"
import type { Brochure } from "@/services/brochure.service"
import type { PageResponse } from "@/lib/api/types"

interface BrochureLanguage {
  languageCode: string
  languageName: string
  fileUrl: string
}

interface LiteraturePageClientProps {
  initialData?: PageResponse | null
  initialBrochures?: Brochure[]
}

export default function LiteraturePageClient({
  initialData,
  initialBrochures = [],
}: LiteraturePageClientProps) {
  const [selectedBrochure, setSelectedBrochure] = useState<Brochure | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { toast } = useToast()
  const { brochures, isLoading: brochuresLoading } = useBrochures(initialBrochures)
  const { sections } = usePage("literature", initialData)
  const heroSection = sections.find((s) => s.sectionTypeSlug === "hero_image")
  const heroImage = heroSection?.content?.image as string | undefined

  const processedBrochures = brochures.map((brochure) => ({
    ...brochure,
    languages: brochure.languages || [],
  }))

  const openPdf = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handleBrochureClick = (brochure: Brochure) => {
    const languages = brochure.languages || []

    if (languages.length > 1) {
      setSelectedBrochure(brochure)
      setIsModalOpen(true)
      return
    }

    if (languages.length === 1) {
      const [language] = languages
      if (language.fileUrl) {
        openPdf(getBrochurePdfPath(brochure, language))
        return
      }
    }

    if (brochure.downloadLink) {
      openPdf(getBrochurePdfPath(brochure))
    } else {
      toast({
        title: "No Download Available",
        description: "This brochure is not available for download at the moment.",
        variant: "default",
      })
    }
  }

  const handleLanguageClick = (language: BrochureLanguage) => {
    if (language.fileUrl) {
      if (selectedBrochure) {
        openPdf(getBrochurePdfPath(selectedBrochure, language))
      } else {
        openPdf(language.fileUrl)
      }
      setIsModalOpen(false)
    } else {
      toast({
        title: "Coming Soon",
        description: `The ${language.languageName} version of this brochure is currently being built.`,
        variant: "default",
      })
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <HeroImageSection
          image={heroImage || "/images/projects/hero.jpg"}
          title={(heroSection?.content?.title as string) || "Literature"}
        />
        {brochuresLoading ? (
          <div className="py-12 text-center">
            <p className="text-lg text-muted-foreground">Loading brochures...</p>
          </div>
        ) : (
          <BrochureCardsSection
            brochures={processedBrochures}
            onBrochureClick={handleBrochureClick}
          />
        )}
      </main>
      <Footer />
      <BrochureLanguageModal
        brochure={selectedBrochure}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onLanguageClick={handleLanguageClick}
      />
    </>
  )
}
