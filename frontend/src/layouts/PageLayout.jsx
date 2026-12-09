import { Outlet } from 'react-router'
import SiteFooter from '../components/SiteFooter.jsx'
import SiteHeader from '../components/SiteHeader.jsx'

export default function PageLayout({ area, navigationLabel, links, footerLink }) {
  return (
    <div className="site-layout" data-area={area}>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <SiteHeader navigationLabel={navigationLabel} links={links} />
      <main id="conteudo" className="content-width site-main" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter link={footerLink} />
    </div>
  )
}
