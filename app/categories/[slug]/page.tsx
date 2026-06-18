// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCategory, getProductsByCategory, getMetafieldValue } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'

export const revalidate = 60

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const products = await getProductsByCategory(category.id)
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const image = category.metadata?.featured_image

  return (
    <div>
      <section className="relative overflow-hidden bg-herb-800 text-white">
        {image && (
          <img
            src={`${image.imgix_url}?w=1600&h=500&fit=crop&auto=format,compress`}
            alt={name}
            width={1600}
            height={400}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <nav className="text-sm text-cream-100/80 mb-4">
            <Link href="/" className="hover:text-white">
              الرئيسية
            </Link>
            <span className="mx-2">/</span>
            <Link href="/categories" className="hover:text-white">
              التصنيفات
            </Link>
          </nav>
          <h1 className="text-4xl font-bold mb-2">{name}</h1>
          {description && (
            <p className="text-cream-100/90 max-w-2xl">{description}</p>
          )}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 inline-block">🌿</span>
            <p className="text-herb-600">لا توجد منتجات في هذا التصنيف حالياً.</p>
          </div>
        )}
      </div>
    </div>
  )
}