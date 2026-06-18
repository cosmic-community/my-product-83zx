import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream-50/95 backdrop-blur border-b border-herb-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🌿</span>
            <span className="text-lg font-bold text-herb-700">متجر الأعشاب</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-herb-800 hover:text-herb-500 transition-colors"
            >
              الرئيسية
            </Link>
            <Link
              href="/products"
              className="text-sm font-medium text-herb-800 hover:text-herb-500 transition-colors"
            >
              المنتجات
            </Link>
            <Link
              href="/categories"
              className="text-sm font-medium text-herb-800 hover:text-herb-500 transition-colors"
            >
              التصنيفات
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}