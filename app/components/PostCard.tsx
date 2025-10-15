import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import { format } from 'date-fns'

interface PostCardProps {
  post: {
    _id: string
    title: string
    slug: { current: string }
    publishedAt: string
    excerpt?: string
    mainImage?: any
    author?: {
      name: string
      image?: any
    }
    categories?: Array<{
      title: string
      slug: { current: string }
    }>
  }
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 overflow-hidden card-minimal">
      {post.mainImage && (
        <Link href={`/posts/${post.slug.current}`}>
          <div className="relative h-48 sm:h-56 w-full overflow-hidden">
            <Image
              src={urlFor(post.mainImage).width(600).height(400).url()}
              alt={post.mainImage.alt || post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </Link>
      )}
      
      <div className="p-6">
        {/* Categories & Date */}
        <div className="flex items-center justify-between mb-3">
          {post.categories && post.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.categories.slice(0, 1).map((category) => (
                <span
                  key={category.slug.current}
                  className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider"
                >
                  {category.title}
                </span>
              ))}
            </div>
          )}
          <time dateTime={post.publishedAt} className="text-xs text-stone-500 dark:text-stone-400">
            {format(new Date(post.publishedAt), 'MMM d, yyyy')}
          </time>
        </div>
        
        {/* Title */}
        <Link href={`/posts/${post.slug.current}`}>
          <h2 className="text-xl sm:text-2xl font-bold serif text-stone-900 dark:text-stone-100 mb-3 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-tight">
            {post.title}
          </h2>
        </Link>
        
        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-stone-600 dark:text-stone-400 text-sm mb-4 line-clamp-3 leading-relaxed">
            {post.excerpt}
          </p>
        )}
        
        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t border-stone-200 dark:border-stone-700">
          {post.author?.image && (
            <div className="relative w-10 h-10 rounded-full overflow-hidden">
              <Image
                src={urlFor(post.author.image).width(40).height(40).url()}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div>
            <p className="text-sm font-medium text-stone-900 dark:text-stone-100">{post.author?.name}</p>
            <p className="text-xs text-stone-500 dark:text-stone-400">Author</p>
          </div>
        </div>
      </div>
    </article>
  )
}
