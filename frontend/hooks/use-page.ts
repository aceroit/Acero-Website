"use client"

import { useState, useEffect } from 'react'
import { getPageBySlug } from '@/services/page.service'
import type { PageResponse, Page, Section } from '@/lib/api/types'

interface UsePageReturn {
  page: Page | null
  sections: Section[]
  isLoading: boolean
  error: Error | null
}

// Simple cache to avoid multiple requests
let pageCache: Record<string, PageResponse | null> = {}
let pageCacheTime: Record<string, number> = {}
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

export function usePage(slug: string, initialData?: PageResponse | null): UsePageReturn {
  const cacheKey = slug
  const initialCache = pageCache[cacheKey] || initialData || null
  const [page, setPage] = useState<Page | null>(initialCache?.page || null)
  const [sections, setSections] = useState<Section[]>(initialCache?.sections || [])
  const [isLoading, setIsLoading] = useState(!initialCache)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    // Seed the client cache from server-rendered data so the first HTML response
    // already contains the published page content.
    if (initialData && !pageCache[cacheKey]) {
      pageCache[cacheKey] = initialData
      pageCacheTime[cacheKey] = Date.now()
      setPage(initialData.page || null)
      setSections(initialData.sections || [])
      setIsLoading(false)
    }

    // Use cache if available and not expired
    const now = Date.now()
    if (pageCache[cacheKey] && now - (pageCacheTime[cacheKey] || 0) < CACHE_DURATION) {
      setPage(pageCache[cacheKey]?.page || null)
      setSections(pageCache[cacheKey]?.sections || [])
      setIsLoading(false)
      return
    }

    // Fetch fresh data
    setIsLoading(true)
    setError(null)

    getPageBySlug(slug)
      .then((data) => {
        if (data) {
          pageCache[cacheKey] = data
          pageCacheTime[cacheKey] = Date.now()
          setPage(data.page)
          setSections(data.sections || [])
        } else {
          setError(new Error(`Page with slug "${slug}" not found`))
        }
      })
      .catch((err) => {
        const error = err instanceof Error ? err : new Error('Failed to fetch page')
        setError(error)
        console.error('Error in usePage:', error)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [slug, cacheKey, initialData])

  return { page, sections, isLoading, error }
}

