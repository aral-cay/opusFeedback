import { Link, useLocation } from 'react-router-dom'

const primary = {
  to: '/feedback',
  label: 'Give feedback',
  match: (p: string) => p === '/' || p.startsWith('/feedback'),
} as const

const secondary = {
  to: '/sets',
  label: 'All your clips',
  match: (p: string) => p === '/sets',
} as const

export function Sidebar() {
  const { pathname } = useLocation()

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <img
          className="sidebar__logo"
          src="/nav-logo.png"
          alt=""
          width={36}
          height={36}
          decoding="async"
        />
        <div>
          <div className="sidebar__title">
            Clip <span className="text-gradient">Feedback Loop</span>
          </div>
          <div className="sidebar__sub">Tell us which clip worked</div>
        </div>
      </div>
      <nav className="sidebar__nav" aria-label="Primary">
        <Link
          to={primary.to}
          className={`sidebar__link sidebar__link--primary ${
            primary.match(pathname) ? 'sidebar__link--active' : ''
          }`}
        >
          {primary.label}
        </Link>
        <Link
          to={secondary.to}
          className={`sidebar__link sidebar__link--secondary ${
            secondary.match(pathname) ? 'sidebar__link--active' : ''
          }`}
        >
          {secondary.label}
        </Link>
      </nav>
    </aside>
  )
}
