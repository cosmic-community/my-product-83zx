import { getProducts } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'

export const revalidate = 60

export const metadata = {
  title: 'المنتجات | متجر الأعشاب الطبيعية',
  description: 'تصفح جميع منتجات الأعشاب الطبيعية',
}

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-herb-800 mb-2">جميع المنتجات</h1>
        <p className="text-herb-600">
          مجموعتنا الكاملة من منتجات الأعشاب الطبيعية
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <span className="text-5xl mb-4 inline-block">🌿</span>
          <p className="text-herb-600">لا توجد منتجات متاحة حالياً.</p>
        </div>
      )}
    </div>
  )
}