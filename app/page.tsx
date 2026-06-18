import Link from 'next/link'
import { getProducts, getCategories } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'
import CategoryCard from '@/components/CategoryCard'

export const revalidate = 60

export default async function HomePage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ])

  const featuredProducts = products.slice(0, 8)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-herb-50 to-cream-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <span className="text-6xl mb-4 inline-block">🌿</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-herb-800 mb-4">
            منتجات أعشاب طبيعية لصحة أفضل
          </h1>
          <p className="text-lg text-herb-600 max-w-2xl mx-auto mb-8">
            اكتشف مجموعتنا المختارة من الأعشاب الطبيعية عالية الجودة، المختارة بعناية
            لدعم صحتك ورفاهيتك.
          </p>
          <Link
            href="/products"
            className="inline-block bg-herb-600 hover:bg-herb-700 text-white font-medium px-8 py-3 rounded-full transition-colors"
          >
            تصفح المنتجات
          </Link>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-herb-800">التصنيفات</h2>
            <Link
              href="/categories"
              className="text-sm font-medium text-herb-500 hover:text-herb-700"
            >
              عرض الكل ←
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.slice(0, 3).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-herb-800">منتجات مميزة</h2>
          <Link
            href="/products"
            className="text-sm font-medium text-herb-500 hover:text-herb-700"
          >
            عرض الكل ←
          </Link>
        </div>
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-herb-600">لا توجد منتجات متاحة حالياً.</p>
        )}
      </section>
    </div>
  )
}