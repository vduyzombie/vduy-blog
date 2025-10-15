import { client } from '@/sanity/lib/client'
import { paginatedPostsQuery, filteredPostsQuery, categoriesQuery } from '@/sanity/lib/queries'
import FilteredBlogPosts from '@/app/components/FilteredBlogPosts'
import ClientFilters from '@/app/components/ClientFilters'
import Pagination from '@/app/components/Pagination'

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

interface PaginatedResult {
  posts: Post[]
  total: number
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { category?: string; page?: string }
}) {
  const postsPerPage = 12
  const currentPage = parseInt(searchParams.page || '1', 10)
  const offset = (currentPage - 1) * postsPerPage
  
  const categories: Category[] = await client.fetch(categoriesQuery)
  
  // Build filter conditions for GROQ query
  const queryParams: any = {
    offset,
    limit: postsPerPage
  }
  
  if (searchParams.category) {
    const categorySlug = searchParams.category
    // Use direct query syntax for single category
    const categoryCondition = `"${categorySlug}" in categories[]->slug.current`
    
    // Use direct query for single category
    const directQuery = `{
      "posts": *[_type == "post" && ${categoryCondition}] | order(publishedAt desc)[${offset}...${offset + postsPerPage}] {
        _id,
        title,
        slug,
        publishedAt,
        excerpt,
        mainImage,
        author->{
          name,
          image
        },
        "categories": categories[]->{
          title,
          slug
        }
      },
      "total": count(*[_type == "post" && ${categoryCondition}])
    }`
    
    const result: PaginatedResult = await client.fetch(directQuery)
    var { posts, total } = result
  } else {
    // Fetch all paginated posts
    const result: PaginatedResult = await client.fetch(paginatedPostsQuery, queryParams)
    var { posts, total } = result
  }
  
  // Calculate pagination info
  const totalPages = Math.ceil(total / postsPerPage)

  return (
    <div className="w-full">
      <div className="max-w-6xl mx-auto mb-8 sm:mb-10 px-4 sm:px-6 lg:px-8">
        <div className="divider mb-6"></div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold serif text-stone-900 dark:text-stone-100 mb-4">
          All Articles
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-400 leading-relaxed mb-6">
          Deep dives into blockchain development, smart contracts, DeFi, and Web3 technologies
        </p>
        
        {/* Categories - Horizontal at top */}
        <ClientFilters categories={categories} />
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {posts.length > 0 ? (
          <>
            <FilteredBlogPosts 
              posts={posts} 
              selectedCategories={searchParams.category ? [searchParams.category] : []}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalPosts={total}
              postsPerPage={postsPerPage}
            />
          </>
        ) : (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center py-16 sm:py-20 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-8">
              <h2 className="text-2xl font-bold serif text-stone-900 dark:text-stone-100 mb-3">
                No posts found
              </h2>
              <p className="text-stone-600 dark:text-stone-400">
                {searchParams.category 
                  ? 'Try adjusting your category to see more content'
                  : 'Check back later for new content'
                }
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

