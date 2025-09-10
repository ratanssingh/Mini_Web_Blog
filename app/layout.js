// app/layout.js
import './globals.css'
import Link from 'next/link'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-[#E31837]/90 via-white to-[#003366]/90 text-gray-900">
        {/* NAVBAR */}
        <header className="bg-gradient-to-r from-[#E31837] to-[#003366] shadow-lg">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between text-white">
            <h1 className="font-extrabold text-xl tracking-wide">🏦 HDFC Life Blog</h1>
            <div className="flex gap-6 font-medium">
              <Link href="/" className="hover:text-yellow-300 transition">Home</Link>
              <Link href="/about" className="hover:text-yellow-300 transition">About</Link>
              <Link href="/contact" className="hover:text-yellow-300 transition">Contact</Link>
              <Link href="/blog" className="px-3 py-1 rounded bg-white/20 hover:bg-white/30 transition">Products</Link>
            </div>
          </nav>
        </header>

        {/* MAIN */}
        <main className="max-w-6xl mx-auto px-6 py-10">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="text-center py-6 text-sm text-gray-800">
          © {new Date().getFullYear()} HDFC Life — Built with Next.js & Tailwind
        </footer>
      </body>
    </html>
  )
}
