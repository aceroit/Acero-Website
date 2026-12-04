/**
 * Page Service
 * Handles fetching published CMS pages and their sections from the public API.
 * The returned data feeds SectionRenderer, so asset URLs are normalized here at
 * the API boundary instead of inside every page component.
 */

import { apiGet } from '@/lib/api/client'
import { API_ENDPOINTS } from '@/lib/api/endpoints'
import type { PageResponse } from '@/lib/api/types'
import { normalizeCmsAssetUrls } from '@/utils/cms-asset-url'

/**
 * Get published page by slug with sections
 */
export async function getPageBySlug(slug: string): Promise<PageResponse | null> {
  try {
    const endpoint = `${API_ENDPOINTS.PUBLIC_PAGE_BY_SLUG}/${slug}`
    const response = await apiGet<PageResponse>(endpoint, { cache: 'no-store' })

    if (response.success && response.data) {
      return normalizeCmsAssetUrls(response.data)
    }

    if (response.status === 404) {
      return null
    }

    throw new Error(response.message || `Failed to fetch page with slug "${slug}"`)
  } catch (error) {
    console.error('Error fetching page by slug:', error)
    throw error
  }
}

/**
 * Get published page by path with sections
 */
export async function getPageByPath(path: string): Promise<PageResponse | null> {
  try {
    const response = await apiGet<PageResponse>(
      `${API_ENDPOINTS.PUBLIC_PAGE_BY_PATH}?path=${encodeURIComponent(path)}`,
      { cache: 'no-store' }
    )

    if (response.success && response.data) {
      return normalizeCmsAssetUrls(response.data)
    }

    if (response.status === 404) {
      return null
    }

    throw new Error(response.message || `Failed to fetch page at path "${path}"`)
  } catch (error) {
    console.error('Error fetching page by path:', error)
    throw error
  }
}
