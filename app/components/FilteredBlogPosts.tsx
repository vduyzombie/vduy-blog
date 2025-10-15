import PostCard from './PostCard'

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

interface FilteredBlogPostsProps {
  posts: Post[]
  selectedCategories?: string[]
}

export default function FilteredBlogPosts({ 
  posts, 
  selectedCategories 
}: FilteredBlogPostsProps) {
  // Since filtering is now done server-side, we just render the posts directly
  if (posts.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center py-16 sm:py-20 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-8">
          <h2 className="text-2xl font-bold serif text-stone-900 dark:text-stone-100 mb-3">
            No posts found
          </h2>
          <p className="text-stone-600 dark:text-stone-400">
            {selectedCategories 
              ? 'Try adjusting your categories to see more content'
              : 'Check back later for new content'
            }
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  )
}
