import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-extrabold text-indigo-700 mb-2">404</h1>
      <p className="text-lg text-gray-700 mb-6">Sorry, the page you are looking for does not exist.</p>
      <Link 
        href="/" 
        className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-sky-500 text-white font-semibold rounded-lg shadow hover:scale-105 transition"
      >
        🔙 Return Home
      </Link>
    </div>
  )
}
