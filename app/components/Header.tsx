'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Articles' },
    { href: '/audits', label: 'Audits' }
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-stone-900/80 backdrop-blur-md border-b border-stone-200 dark:border-stone-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between py-4">
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-amber-600/20 dark:ring-amber-400/20 transition-all duration-300 group-hover:ring-4 group-hover:ring-amber-600/40 dark:group-hover:ring-amber-400/40 group-hover:scale-110">
              <Image
                src="/profile.jpg"
                alt="Duy Nguyen"
                width={40}
                height={40}
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <span className="text-lg font-bold serif text-stone-900 dark:text-stone-100 transition-colors duration-300 group-hover:text-amber-600 dark:group-hover:text-amber-400">Duy Nguyen</span>
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                }`}
              >
                {item.label}
                {pathname === item.href && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-600 dark:bg-amber-400"></div>
                )}
              </Link>
            ))}
            
            {/* Theme Toggle */}
            <div className="ml-2 border-l border-stone-200 dark:border-stone-700 pl-4">
              <ThemeToggle />
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}

