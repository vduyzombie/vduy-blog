'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'

interface Category {
  _id: string
  title: string
  slug: { current: string }
  description?: string
}

interface CategoryFilterProps {
  categories: Category[]
}

export default function CategoryFilter({ categories }: CategoryFilterProps) {
  const [showAll, setShowAll] = useState(false)
  const [mounted, setMounted] = useState(false)
  const searchParams = useSearchParams()
  const selectedCategory = searchParams.get('category') || ''
  
  const displayCategories = showAll ? categories : categories.slice(0, 6)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Create URL with single category selection
  const createCategoryUrl = (categorySlug?: string) => {
    const params = new URLSearchParams()
    // Reset to page 1 when changing filters
    params.delete('page')
    
    if (categorySlug) {
      // Toggle category selection (select/deselect)
      if (selectedCategory === categorySlug) {
        // Deselect if already selected
        params.delete('category')
      } else {
        // Select new category
        params.set('category', categorySlug)
      }
    } else {
      // Clear category selection
      params.delete('category')
    }
    
    const queryString = params.toString()
    const url = `/blog${queryString ? `?${queryString}` : ''}`
    return url
  }

  if (!mounted) {
    return (
      <div className="flex flex-wrap gap-2">
        <div className="px-4 py-2 bg-stone-100 dark:bg-stone-700 border border-stone-300 dark:border-stone-600 text-stone-900 dark:text-stone-100 text-sm rounded-full">
          All Categories
        </div>
        {displayCategories.map((category) => (
          <div
            key={category._id}
            className="px-4 py-2 bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 text-sm rounded-full"
          >
            {category.title}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <Link
          href={createCategoryUrl()}
          className={`px-4 py-2 border transition text-sm rounded-full ${
            selectedCategory === ''
              ? 'bg-amber-600 dark:bg-amber-500 border-amber-600 dark:border-amber-500 text-white font-medium'
              : 'bg-stone-50 dark:bg-stone-800/50 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
          }`}
        >
          All Categories
        </Link>
        {displayCategories.map((category) => (
          <Link
            key={category._id}
            href={createCategoryUrl(category.slug.current)}
            className={`px-4 py-2 border transition text-sm rounded-full ${
              selectedCategory === category.slug.current
                ? 'bg-amber-600 dark:bg-amber-500 border-amber-600 dark:border-amber-500 text-white font-medium'
                : 'bg-stone-50 dark:bg-stone-800/50 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
            }`}
          >
            {category.title}
          </Link>
        ))}
        
        {categories.length > 6 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-4 py-2 text-xs text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition font-medium border border-amber-600/20 dark:border-amber-400/20 rounded-full hover:bg-amber-50 dark:hover:bg-amber-900/10"
          >
            {showAll ? '− Show Less' : '+ Show More'}
          </button>
        )}
      </div>
    </div>
  )
}

