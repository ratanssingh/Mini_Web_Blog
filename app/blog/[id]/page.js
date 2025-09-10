// app/blog/[id]/page.js
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { posts } from '../../../data/posts'

export default function PostPage({ params }) {
  const id = Number(params.id)

  if (id > 5) throw new Error(`Product id ${id} is too large — demo error triggered.`)

  const post = posts.find(p => p.id === id)
  if (!post) notFound()

  return (
    <article className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Product Banner */}
      <Image 
        src={post.image} 
        alt={post.title} 
        width={1200} 
        height={500} 
        className="w-full h-72 object-cover"
      />

      {/* Details */}
      <div className="p-8">
        <h2 className="text-3xl font-extrabold text-[#E31837] mb-2">{post.title}</h2>
        <p className="text-sm text-gray-500 mb-6">{post.date}</p>
        <div className="prose max-w-none text-gray-800">
          <p>{post.content}</p>
        </div>
      </div>
    </article>
  )
}
