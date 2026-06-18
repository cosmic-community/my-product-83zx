export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-herb-800 text-cream-50 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col items-center text-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌿</span>
            <span className="text-lg font-bold">متجر الأعشاب الطبيعية</span>
          </div>
          <p className="text-sm text-herb-200 max-w-md">
            منتجات أعشاب طبيعية عالية الجودة للعناية بصحتك ورفاهيتك
          </p>
          <p className="text-xs text-herb-300 mt-4">
            © {year} متجر الأعشاب الطبيعية. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}