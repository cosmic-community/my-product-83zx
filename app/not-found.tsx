import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <span className="text-6xl mb-4 inline-block">🌿</span>
      <h1 className="text-3xl font-bold text-herb-800 mb-2">الصفحة غير موجودة</h1>
      <p className="text-herb-600 mb-8">
        عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها.
      </p>
      <Link
        href="/"
        className="inline-block bg-herb-600 hover:bg-herb-700 text-white font-medium px-8 py-3 rounded-full transition-colors"
      >
        العودة للرئيسية
      </Link>
    </div>
  )
}