export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <span className="text-4xl animate-pulse">🌿</span>
        <p className="text-herb-600">جاري التحميل...</p>
      </div>
    </div>
  )
}