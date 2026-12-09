import { Link } from 'react-router'

export default function SiteFooter({ link }) {
  return (
    <footer className="site-footer">
      <div className="content-width">
        <Link to={link.to}>{link.label}</Link>
      </div>
    </footer>
  )
}
