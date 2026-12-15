import { profile } from '../../pages/Home/utils/portfolioData'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Email', href: `mailto:${profile.email}` },
]

const Footer = () => {
  return (
    <footer className='px-6 py-10 bg-gray-100 text-gray-700 dark:bg-gray-950 dark:text-gray-300 border-t border-gray-200 dark:border-gray-800'>
      <div className='max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left'>
        <div>
          <p className='text-lg font-bold text-gray-900 dark:text-white'>
            {profile.name}
          </p>
          <p className='text-sm'>{profile.role}</p>
        </div>

        <ul className='flex flex-wrap justify-center gap-5'>
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className='hover:text-blue-600 dark:hover:text-blue-400'
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <ul className='flex flex-wrap justify-center gap-5'>
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target='_blank'
                rel='noreferrer'
                className='hover:text-blue-600 dark:hover:text-blue-400'
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className='mt-8 text-center text-sm text-gray-500'>
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
