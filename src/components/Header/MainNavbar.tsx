import { useState } from 'react'
import { useTheme } from '../../utils/useTheme'
import { profile } from '../../pages/Home/utils/portfolioData'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const MainNavbar = () => {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <nav className='fixed top-0 left-0 w-full z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-gray-200 dark:border-gray-700'>
      <div className='max-w-6xl mx-auto flex items-center justify-between px-4 h-16'>
        <a
          href='#hero'
          className='text-xl font-bold text-gray-900 dark:text-white'
        >
          {profile.name}
        </a>

        {/* Desktop links */}
        <ul className='hidden md:flex items-center gap-6'>
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className='text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={toggleTheme}
              className='px-3 py-1 border rounded text-gray-900 dark:text-white border-gray-400'
            >
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
          </li>
        </ul>

        {/* Mobile buttons */}
        <div className='flex md:hidden items-center gap-3'>
          <button onClick={toggleTheme} className='text-xl'>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className='text-2xl text-gray-900 dark:text-white'
            aria-label='Menu'
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className='md:hidden px-4 pb-4 flex flex-col gap-3'>
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className='block text-gray-700 dark:text-gray-300'
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default MainNavbar
