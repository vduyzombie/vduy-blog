import { client } from '@/sanity/lib/client'
import { postsByCategoryQuery, categoriesQuery } from '@/sanity/lib/queries'
import PostCard from '@/app/components/PostCard'

export const revalidate = 60

interface Post {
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

interface Category {
  _id: string
  title: string
  slug: { current: string }
  description?: string
}

export async function generateStaticParams() {
  const categories = await client.fetch(categoriesQuery)
  return categories.map((category: Category) => ({
    slug: category.slug.current,
  }))
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const posts: Post[] = await client.fetch(postsByCategoryQuery, { slug: params.slug })
  const categories: Category[] = await client.fetch(categoriesQuery)
  const currentCategory = categories.find((cat) => cat.slug.current === params.slug)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <div className="divider mb-6"></div>
        <h1 className="text-4xl sm:text-5xl font-bold serif text-stone-900 dark:text-stone-100 mb-4">
          {currentCategory?.title || 'Category'}
        </h1>
        {currentCategory?.description && (
          <p className="text-lg text-stone-600 dark:text-stone-400 max-w-3xl leading-relaxed">{currentCategory.description}</p>
        )}
      </div>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 sm:py-20 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-8">
          <h2 className="text-2xl font-bold serif text-stone-900 dark:text-stone-100 mb-3">
            No posts in this category yet
          </h2>
          <p className="text-stone-600 dark:text-stone-400 mb-8">
            Check back later for new content
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-600 dark:bg-amber-500 text-white font-medium hover:bg-amber-700 dark:hover:bg-amber-600 transition-colors"
          >
            Back to Home
          </a>
        </div>
      )}
    </div>
  )
}

