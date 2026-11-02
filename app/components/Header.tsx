"use client"

import Link from 'next/link'
import { useTheme } from '@/hooks/useTheme'
import { config } from '@/data/config'
import { FaMoon, FaSun } from 'react-icons/fa'

export default function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <nav className="container mx-auto flex items-center justify-between p-4">
         <div className="flex items-center space-x-4">
           <Link href="/" className="text-xl font-semibold text-teal-600 dark:text-teal-300">
             Nishant
           </Link>
           {config.navLinks.map((link) => (
             <Link key={link.title} href={link.href} className="text-gray-600 dark:text-gray-300 hover:text-teal-600">
               {link.title}
             </Link>
           ))}
         </div>
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          {theme === 'light' ? <FaMoon /> : <FaSun />}
        </button>
      </nav>
    </header>
  )
}