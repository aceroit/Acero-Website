import ProductsPageClient from "./products-page-client"
import { getPageBySlug } from "@/services/page.service"

export default async function ProductsPage() {
  const initialData = await getPageBySlug("products")

  return <ProductsPageClient initialData={initialData} />
}

