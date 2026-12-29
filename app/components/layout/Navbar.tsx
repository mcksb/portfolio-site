import Link from 'next/link'

const navItems = {
  // '/': {
  //   name: 'home',
  // },
  'https://github.com/mcksb': {
    name: 'github',
  },
  'https://www.linkedin.com/in/smcmahon-dev/': {
    name: 'linkedin',
  },
}

export function Navbar() {
  return (
    <div className="flex justify-center">
      <nav id="nav" className="flex grow justify-between px-6 py-4 max-w-[1080px]">
          <div className="text-slate-900 dark:text-slate-100 font-medium text-[14px] sm:text-[16px]">
            smcmahon.dev
          </div>
          <div className="flex items-center gap-4 text-[14px] sm:text-[16px]">
            {Object.entries(navItems).map(([path, { name }]) => {
              return (
                <Link
                  key={path}
                  href={path}
                  className="text-slate-900 dark:text-slate-100 hover:text-primary-300 transition-colors duration-[150ms]"
                >
                  {name}
                </Link>
              )
            })}
          </div>
      </nav>
    </div>
  )
}
