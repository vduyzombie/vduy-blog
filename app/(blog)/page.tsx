import { client } from '@/sanity/lib/client'
import { postsQuery } from '@/sanity/lib/queries'
import PostCard from '../components/PostCard'
import Link from 'next/link'
import Image from 'next/image'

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

export default async function Home() {
  const posts: Post[] = await client.fetch(postsQuery)
  const latestPosts = posts.slice(0, 6) // Show only 6 latest posts

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="py-16 sm:py-20 lg:py-24 mb-12 sm:mb-16 lg:mb-20">
        <div className="max-w-4xl">
          {/* Avatar and Name - More Prominent */}
          <div className="flex items-center gap-6 mb-10">
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-amber-600/30 dark:border-amber-400/30 shadow-xl">
              <Image
                src="/profile.jpg"
                alt="Duy Nguyen"
                width={128}
                height={128}
                className="object-cover w-full h-full"
                priority
              />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold serif text-stone-900 dark:text-stone-100 mb-2">
                Duy Nguyen
              </h2>
              <p className="text-lg sm:text-xl text-amber-600 dark:text-amber-400 font-medium">Blockchain Engineer</p>
            </div>
          </div>
          
          <div className="mb-8">
            <div className="divider mb-6"></div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold serif text-stone-900 dark:text-stone-100 mb-6 leading-tight">
              Exploring the Future of{' '}
              <span className="text-gradient">Blockchain</span>
            </h1>
            <p className="text-lg sm:text-xl text-stone-600 dark:text-stone-400 leading-relaxed">
              Deep dives into smart contracts, DeFi protocols, and Web3 development. 
              Insights from building decentralized systems that matter.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-600 dark:bg-amber-500 text-white font-medium hover:bg-amber-700 dark:hover:bg-amber-600 transition-colors"
            >
              Read Articles
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      <section>
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-3xl sm:text-4xl font-bold serif text-stone-900 dark:text-stone-100">Latest Articles</h2>
            {posts.length > 6 && (
              <Link 
                href="/blog"
                className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition font-medium"
              >
                View All →
              </Link>
            )}
          </div>
          <div className="divider"></div>
        </div>

        {latestPosts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {latestPosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 sm:py-20 bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700">
            <h3 className="text-2xl font-bold serif text-stone-900 dark:text-stone-100 mb-3">
              No posts yet
            </h3>
            <p className="text-stone-600 dark:text-stone-400">
              Check back later for new content
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
