"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState, useMemo } from "react"
import { cn } from "@/lib/utils"
import { useAppearance } from "@/hooks/use-appearance"
import { getSpacingValues } from "@/utils/spacing"

interface Stat {
  value: string
  label: string
  sublabel?: string
  icon?: React.ReactNode
}

interface StatsDisplayProps {
  stats: Stat[]
  columns?: 3 | 4
  className?: string
}

// Animated counter component
function AnimatedCounter({
  value,
  isInView,
}: {
  value: string
  isInView: boolean
}) {
  const [count, setCount] = useState(0)
  // Extract numeric value (remove commas and other non-digits)
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""))
  // Extract only the suffix after all digits and commas (e.g., "+" from "100,000+")
  const suffix = value.replace(/^[\d,\s]+/, "")

  useEffect(() => {
    if (!isInView || !numericValue) {
      // If value contains non-numeric characters, just display it
      if (!numericValue) {
        setCount(0)
        return
      }
      return
    }

    const duration = 2000 // 2 seconds
    const steps = 60
    const increment = numericValue / steps
    const stepDuration = duration / steps

    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= numericValue) {
        setCount(numericValue)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [isInView, numericValue])

  // If value doesn't contain numbers, just display it
  if (!numericValue) {
    return <span>{value}</span>
  }

  // Format count with thousand separators (e.g. 1000 → "1,000", 100000 → "100,000")
  const formattedCount = count.toLocaleString()

  return (
    <span>
      {formattedCount}
      {suffix}
    </span>
  )
}

export function StatsDisplay({
  stats,
  columns = 3,
  className,
}: StatsDisplayProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { appearance } = useAppearance()
  const spacing = useMemo(() => getSpacingValues(appearance), [appearance])

  // Keep the statistics compact on mobile, then expand to the configured desktop layout.
  const gridCols = columns === 4
    ? "grid-cols-2 sm:grid-cols-2 md:grid-cols-4"
    : "grid-cols-2 sm:grid-cols-3"

  return (
    <section
      ref={ref}
      className={cn("border-t border-border bg-background", spacing.sectionPadding, className)}
    >
      <div className={cn("mx-auto", spacing.containerMaxWidth, "px-6 lg:px-8")}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className={cn("grid", spacing.gridGap, gridCols)}
        >
          {stats.map((stat, index) => {
            const valueSizeClass = "text-4xl sm:text-[3.75rem]"

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
              <div className="relative h-full min-h-[180px] rounded-xl border border-border bg-card shadow-lg sm:min-h-[252px]">
                <div className="relative h-full min-h-[180px] sm:min-h-[252px]">
                  {stat.sublabel && (
                    <p className="absolute inset-x-0 top-5 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-steel-red sm:top-7 sm:text-[0.9rem] sm:tracking-[0.18em]">
                      {stat.sublabel}
                    </p>
                  )}
                  {stat.icon && (
                    <div className="absolute left-1/2 top-12 -translate-x-1/2 sm:top-20">
                      <div className="rounded-full bg-gradient-to-br from-steel-red/10 to-steel-red/5 p-3">
                        {stat.icon}
                      </div>
                    </div>
                  )}
                  <p className={cn(
                    "absolute left-1/2 top-12 -translate-x-1/2 text-center font-extrabold leading-none text-foreground sm:top-[4.75rem]",
                    valueSizeClass,
                  )}>
                    <AnimatedCounter value={stat.value} isInView={isInView} />
                  </p>
                  <div className="absolute inset-x-0 bottom-5 flex flex-col items-center sm:bottom-7">
                    <div className="inline-flex flex-col items-stretch">
                      <p className="whitespace-nowrap text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:text-[1.15rem] sm:tracking-[0.22em]">
                        {stat.label}
                      </p>
                      <span aria-hidden="true" className="mt-3 block h-[2px] w-full bg-steel-red sm:mt-4" />
                    </div>
                  </div>
                </div>
              </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}




