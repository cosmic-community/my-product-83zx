import Link from 'next/link'
import type { Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const image = product.metadata?.product_image
  const name = getMetafieldValue(product.metadata?.product_name) || product.title
  const price = product.metadata?.price
  const inStock = product.metadata?.in_stock
  const category = product.metadata?.category

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-herb-100 hover:shadow-lg transition-all duration-300 flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden bg-herb-50">
        {image ? (
          <img
            src={`${image.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={name}
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">
            🌿
          </div>
        )}
        {inStock === false && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full">
            نفذ المخزون
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        {category && (
          <span className="text-xs text-herb-500 font-medium mb-1">
            {getMetafieldValue(category.metadata?.name) || category.title}
          </span>
        )}
        <h3 className="text-base font-semibold text-herb-800 group-hover:text-herb-600 transition-colors line-clamp-2">
          {name}
        </h3>
        {typeof price === 'number' && (
          <p className="mt-auto pt-3 text-lg font-bold text-herb-600">
            {price.toFixed(2)} ر.س
          </p>
        )}
      </div>
    </Link>
  )
}