// app/blog/page.js
import Link from 'next/link'
import Image from 'next/image'
import { posts } from '../../data/posts'

export default function BlogList() {
  return (
    <section>
      <h2 className="text-4xl font-extrabold text-[#003366] mb-8">HDFC Life Products</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {posts.map(post => (
          <article 
            key={post.id}
            className="bg-white rounded-xl border-l-8 border-[#E31837] shadow-lg hover:shadow-2xl hover:scale-[1.02] transition overflow-hidden"
          >
            {/* Product Image */}
            <Image 
              src={post.image} 
              alt={post.title} 
              width={600} 
              height={300} 
              className="w-full h-48 object-cover"
            />
            
            {/* Card Content */}
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-[#E31837]">{post.title}</h3>
              <p className="text-sm text-gray-500">{post.date}</p>
              <p className="mt-3 text-gray-700">{post.excerpt}</p>
              <Link 
                href={`/blog/${post.id}`}
                className="mt-4 inline-block text-[#003366] font-medium hover:underline"
              >
                Learn More →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
