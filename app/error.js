'use client'
import Link from 'next/link'

export default function GlobalError({ error, reset }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
      <div className="p-8 bg-red-100 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-red-700 mb-2">⚠️ Oops, something went wrong!</h2>
        <p className="text-red-600 mb-6">{error?.message ?? 'Unknown error'}</p>
        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => reset()}
            className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Retry
          </button>
          <Link 
            href="/" 
            className="px-5 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  )
}
