import { getCategories } from '@/lib/cosmic'
import CategoryCard from '@/components/CategoryCard'

export const revalidate = 60

export const metadata = {
  title: 'التصنيفات | متجر الأعشاب الطبيعية',
  description: 'تصفح تصنيفات منتجات الأعشاب',
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-herb-800 mb-2">التصنيفات</h1>
        <p className="text-herb-600">تصفح منتجاتنا حسب التصنيف</p>
      </div>

      {categories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <span className="text-5xl mb-4 inline-block">🏷️</span>
          <p className="text-herb-600">لا توجد تصنيفات متاحة حالياً.</p>
        </div>
      )}
    </div>
  )
}