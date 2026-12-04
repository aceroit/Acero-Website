"use client"

import { motion } from "framer-motion"
import Image from "@/components/ui/cms-image"
import { cn } from "@/lib/utils"

const heroOverlayStyle = {
  background:
    "linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7))",
}

interface HeroImageSectionProps {
  image: string
  title?: string
  overlay?: boolean
  imageFit?: "cover" | "contain"
  imagePosition?: "center" | "top" | "bottom"
  /** When false (inner pages e.g. Who We Are), hero uses 75% height below header. When true (home), full height. */
  fullHeight?: boolean
  className?: string
}

const imagePositionClass = {
  center: "object-center",
  top: "object-top",
  bottom: "object-bottom",
}

export function HeroImageSection({
  image,
  title,
  overlay = true,
  imageFit = "cover",
  imagePosition = "center",
  fullHeight = false,
  className,
}: HeroImageSectionProps) {
  const objectPositionClass = imagePositionClass[imagePosition] || imagePositionClass.center

  return (
    <section
      className={cn(
        "relative mt-20 w-full overflow-hidden",
        fullHeight
          ? "md:h-[calc(100vh-5rem)]"
          : "md:h-[60vh] lg:h-[calc((100vh-5rem)*0.75)]",
        className
      )}
    >
      {/* Mobile: Show full image without cropping */}
      <div className="relative w-full md:hidden">
        <Image
          src={image}
          alt={title || "Hero image"}
          width={1920}
          height={1080}
          priority
          className="w-full h-auto"
          sizes="100vw"
          quality={90}
        />
        {overlay && (
          <div className="absolute inset-0" style={heroOverlayStyle} />
        )}
      </div>

      {/* Desktop: fixed-height banner. Designed artwork can use contain so key text is not cropped. */}
      <div className="hidden md:block absolute inset-0 bg-neutral-950">
        {imageFit === "contain" && (
          <Image
            src={image}
            alt=""
            fill
            priority
            aria-hidden="true"
            className={cn("object-cover opacity-45 blur-xl scale-105", objectPositionClass)}
            sizes="100vw"
          />
        )}
        <Image
          src={image}
          alt={title || "Hero image"}
          fill
          priority
          className={cn(imageFit === "contain" ? "object-contain" : "object-cover", objectPositionClass)}
          sizes="100vw"
          quality={90}
        />
        {overlay && (
          <div className="absolute inset-0" style={heroOverlayStyle} />
        )}
      </div>

      {/* One semantic H1 is shared across mobile and desktop layouts. */}
      {title && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="px-4 text-center text-4xl font-extrabold uppercase tracking-tight text-steel-white md:text-6xl lg:text-7xl xl:text-8xl"
          >
            {title}
          </motion.h1>
        </div>
      )}
    </section>
  )
}

