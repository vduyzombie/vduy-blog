import { client } from '@/sanity/lib/client'
import { postQuery, postsQuery } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'
import { PortableText } from '@portabletext/react'
import { format } from 'date-fns'
import Image from 'next/image'
import Link from 'next/link'
import EnhancedImage from '@/app/components/EnhancedImage'
import TableOfContents from '@/app/components/TableOfContents'

export const revalidate = 60

interface Post {
  _id: string
  title: string
  slug: { current: string }
  publishedAt: string
  excerpt?: string
  mainImage?: any
  body?: any
  author?: {
    name: string
    image?: any
    bio?: any
  }
  categories?: Array<{
    title: string
    slug: { current: string }
  }>
}

// Generate static params for all posts
export async function generateStaticParams() {
  const posts = await client.fetch(postsQuery)
  return posts.map((post: Post) => ({
    slug: post.slug.current,
  }))
}

// Helper function to generate heading IDs
const generateHeadingId = (children: any) => {
  if (typeof children === 'string') {
    return children.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  }
  if (Array.isArray(children)) {
    return children.map(child => 
      typeof child === 'string' ? child : child?.props?.children || ''
    ).join('').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  }
  return ''
}


const PortableTextComponents = {
  types: {
    image: ({ value }: any) => <EnhancedImage value={value} />,
  },
  block: {
    h1: ({ children }: any) => {
      const id = generateHeadingId(children)
      return (
        <h1 id={id} className="text-4xl font-bold serif mt-12 mb-4 text-stone-900 dark:text-stone-100 scroll-mt-20">
          {children}
        </h1>
      )
    },
    h2: ({ children }: any) => {
      const id = generateHeadingId(children)
      return (
        <h2 id={id} className="text-3xl font-bold serif mt-10 mb-4 text-stone-900 dark:text-stone-100 scroll-mt-20">
          {children}
        </h2>
      )
    },
    h3: ({ children }: any) => {
      const id = generateHeadingId(children)
      return (
        <h3 id={id} className="text-2xl font-bold serif mt-8 mb-3 text-stone-800 dark:text-stone-200 scroll-mt-20">
          {children}
        </h3>
      )
    },
    h4: ({ children }: any) => {
      const id = generateHeadingId(children)
      return (
        <h4 id={id} className="text-xl font-bold serif mt-6 mb-2 text-stone-800 dark:text-stone-200 scroll-mt-20">
          {children}
        </h4>
      )
    },
    h5: ({ children }: any) => {
      const id = generateHeadingId(children)
      return (
        <h5 id={id} className="text-lg font-bold serif mt-6 mb-2 text-stone-800 dark:text-stone-200 scroll-mt-20">
          {children}
        </h5>
      )
    },
    h6: ({ children }: any) => {
      const id = generateHeadingId(children)
      return (
        <h6 id={id} className="text-base font-bold serif mt-4 mb-2 text-stone-800 dark:text-stone-200 scroll-mt-20">
          {children}
        </h6>
      )
    },
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-amber-600 pl-6 italic my-6 text-stone-600 dark:text-stone-400 bg-stone-50 dark:bg-stone-800/50 py-4">
        {children}
      </blockquote>
    ),
    normal: ({ children }: any) => (
      <p className="mb-5 text-stone-700 dark:text-stone-300 leading-relaxed">
        {children}
      </p>
    ),
  },
  marks: {
    link: ({ value, children }: any) => (
      <a 
        href={value?.href} 
        className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 underline decoration-2 underline-offset-2 transition-colors duration-200"
        target={value?.href?.startsWith('http') ? '_blank' : undefined}
        rel={value?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
    strong: ({ children }: any) => (
      <strong className="font-semibold text-stone-900 dark:text-stone-100">
        {children}
      </strong>
    ),
    em: ({ children }: any) => (
      <em className="italic text-stone-700 dark:text-stone-300">
        {children}
      </em>
    ),
    code: ({ children }: any) => (
      <code className="bg-stone-100 dark:bg-stone-800 text-amber-700 dark:text-amber-300 px-2 py-1 rounded text-sm font-mono border border-stone-300 dark:border-stone-600">
        {children}
      </code>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc list-inside mb-5 space-y-2 text-stone-700 dark:text-stone-300">
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal list-inside mb-5 space-y-2 text-stone-700 dark:text-stone-300">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }: any) => (
      <li className="ml-4">{children}</li>
    ),
    number: ({ children }: any) => (
      <li className="ml-4">{children}</li>
    ),
  },
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post: Post = await client.fetch(postQuery, { slug: params.slug })

  if (!post) {
    return <div>Post not found</div>
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
        {/* Main Content */}
        <article className="lg:col-span-3">
          {/* Header */}
          <header className="mb-8 sm:mb-12">
          <div className="mb-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors mb-8"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Articles
            </Link>
            
            {post.categories && post.categories.length > 0 && (
              <div className="mb-4">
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
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold serif text-stone-900 dark:text-stone-100 mb-6 leading-tight">
              {post.title}
            </h1>
            
            {post.excerpt && (
              <p className="text-xl text-stone-600 dark:text-stone-400 leading-relaxed">{post.excerpt}</p>
            )}
          </div>
          
          <div className="flex items-center gap-4 py-6 border-y border-stone-200 dark:border-stone-700">
            {post.author?.image && (
              <div className="relative w-12 h-12 rounded-full overflow-hidden">
                <Image
                  src={urlFor(post.author.image).width(48).height(48).url()}
                  alt={post.author.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div>
              <p className="font-semibold text-stone-900 dark:text-stone-100">{post.author?.name}</p>
              <time dateTime={post.publishedAt} className="text-sm text-stone-600 dark:text-stone-400">
                {format(new Date(post.publishedAt), 'MMMM d, yyyy')}
              </time>
            </div>
          </div>
        </header>

        {/* Main Image */}
        {post.mainImage && (
          <div className="mb-10 sm:mb-12">
            <Image
              src={urlFor(post.mainImage).width(1200).url()}
              alt={post.mainImage.alt || post.title}
              width={1200}
              height={600}
              className="w-full shadow-lg"
              priority
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg max-w-none mb-12">
          {post.body && <PortableText value={post.body} components={PortableTextComponents} />}
        </div>

          {/* Back to All Posts */}
          <div className="py-8 border-t border-stone-200 dark:border-stone-700">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-600 dark:bg-amber-500 text-white font-medium hover:bg-amber-700 dark:hover:bg-amber-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to All Articles
            </Link>
          </div>
        </article>

        {/* Sidebar - Table of Contents */}
        <aside className="lg:col-span-1 order-first lg:order-last">
          <div className="sticky top-24">
            <TableOfContents content={post.body} />
          </div>
        </aside>
      </div>
    </div>
  )
}

