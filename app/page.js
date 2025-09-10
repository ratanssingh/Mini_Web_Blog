// app/page.js
import Link from 'next/link'

export default function Home() {
  return (
    <section className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center">
      <h2 className="text-4xl font-extrabold text-indigo-700 mb-4">Welcome to Mini Blog</h2>
      <p className="text-lg text-gray-700 mb-6">
        A simple blog built with <strong>Next.js App Router</strong> and <strong>Tailwind CSS</strong>.
      </p>
      <Link 
        href="/blog"
        className="inline-block px-6 py-3 bg-gradient-to-r from-indigo-600 to-sky-500 text-white font-semibold rounded-lg shadow hover:scale-105 transition"
      >
        🚀 Read the Blog
      </Link>
    </section>
  )
}
