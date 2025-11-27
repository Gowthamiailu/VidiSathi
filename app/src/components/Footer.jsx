export default function Footer() {
  return (
    <footer className="mt-10 border-t border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-neutral-600 flex items-center justify-between">
        <p>© {new Date().getFullYear()} AI Lawyer for Women’s Rights</p>
        <p className="text-brand-pink">Built with care and respect</p>
      </div>
    </footer>
  )
} 