import ApiHealthStatus from '../components/ApiHealthStatus.jsx'

export default function HomePage() {
  return (
    <div className="catalog-page">
      <div>
        <h1>Catálogo</h1>
        <p className="page-description">O catálogo de roupas infantis está em preparação.</p>
      </div>
      <ApiHealthStatus />
    </div>
  )
}
