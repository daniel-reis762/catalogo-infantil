import { Link, NavLink } from 'react-router'

export default function SiteHeader({ navigationLabel, links }) {
  return (
    <header className="site-header">
      <div className="content-width site-header-inner">
        <Link className="site-brand" to="/">
          Catálogo Infantil
        </Link>
        <nav aria-label={navigationLabel}>
          <ul className="site-navigation">
            {links.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
