import Link from 'next/link'
import type { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const image = category.metadata?.featured_image
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative rounded-2xl overflow-hidden shadow-sm border border-herb-100 hover:shadow-lg transition-all duration-300 aspect-[4/3]"
    >
      {image ? (
        <img
          src={`${image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
          alt={name}
          width={400}
          height={300}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-6xl bg-herb-100">
          🏷️
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-herb-900/80 via-herb-900/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <h3 className="text-lg font-bold">{name}</h3>
        {description && (
          <p className="text-sm text-cream-100/90 line-clamp-2 mt-1">{description}</p>
        )}
      </div>
    </Link>
  )
}