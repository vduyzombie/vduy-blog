'use client'

import { Suspense } from 'react'
import CategoryFilter from './CategoryFilter'
import FilterControls from './FilterControls'

interface ClientFiltersProps {
  categories: Array<{
    _id: string
    title: string
    slug: { current: string }
    description?: string
  }>
}

export default function ClientFilters({ categories }: ClientFiltersProps) {
  return (
    <div>
      <Suspense fallback={<div className="h-12 bg-stone-100 dark:bg-stone-700 animate-pulse rounded"></div>}>
        {categories.length > 0 && (
          <CategoryFilter categories={categories} />
        )}
      </Suspense>
    </div>
  )
}
