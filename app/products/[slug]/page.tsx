// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProduct, getMetafieldValue } from '@/lib/cosmic'
import ProductGallery from '@/components/ProductGallery'

export const revalidate = 60

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    notFound()
  }

  const name = getMetafieldValue(product.metadata?.product_name) || product.title
  const description = getMetafieldValue(product.metadata?.description)
  const healthBenefits = getMetafieldValue(product.metadata?.health_benefits)
  const usageInstructions = getMetafieldValue(product.metadata?.usage_instructions)
  const price = product.metadata?.price
  const weight = getMetafieldValue(product.metadata?.weight)
  const inStock = product.metadata?.in_stock
  const category = product.metadata?.category

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="text-sm text-herb-500 mb-6">
        <Link href="/" className="hover:text-herb-700">
          الرئيسية
        </Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-herb-700">
          المنتجات
        </Link>
        <span className="mx-2">/</span>
        <span className="text-herb-800">{name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <ProductGallery
          mainImage={product.metadata?.product_image}
          gallery={product.metadata?.gallery}
          alt={name}
        />

        <div>
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="text-sm font-medium text-herb-500 hover:text-herb-700"
            >
              {getMetafieldValue(category.metadata?.name) || category.title}
            </Link>
          )}
          <h1 className="text-3xl font-bold text-herb-800 mt-2 mb-4">{name}</h1>

          <div className="flex items-center gap-4 mb-6">
            {typeof price === 'number' && (
              <span className="text-3xl font-bold text-herb-600">
                {price.toFixed(2)} ر.س
              </span>
            )}
            {inStock === true && (
              <span className="bg-herb-100 text-herb-700 text-sm font-medium px-3 py-1 rounded-full">
                متوفر
              </span>
            )}
            {inStock === false && (
              <span className="bg-red-100 text-red-600 text-sm font-medium px-3 py-1 rounded-full">
                نفذ المخزون
              </span>
            )}
          </div>

          {weight && (
            <p className="text-sm text-herb-600 mb-6">
              <span className="font-medium">الوزن:</span> {weight}
            </p>
          )}

          {description && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-herb-800 mb-2">الوصف</h2>
              <p className="text-herb-700 leading-relaxed">{description}</p>
            </div>
          )}

          {healthBenefits && (
            <div className="mb-8 bg-herb-50 rounded-2xl p-5">
              <h2 className="text-lg font-semibold text-herb-800 mb-2 flex items-center gap-2">
                <span>💚</span> الفوائد الصحية
              </h2>
              <p className="text-herb-700 leading-relaxed whitespace-pre-line">
                {healthBenefits}
              </p>
            </div>
          )}

          {usageInstructions && (
            <div className="mb-8 bg-cream-100 rounded-2xl p-5">
              <h2 className="text-lg font-semibold text-herb-800 mb-2 flex items-center gap-2">
                <span>📖</span> طريقة الاستخدام
              </h2>
              <p className="text-herb-700 leading-relaxed whitespace-pre-line">
                {usageInstructions}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}