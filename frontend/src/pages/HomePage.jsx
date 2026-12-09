import ApiHealthStatus from '../components/ApiHealthStatus.jsx'

export default function HomePage() {
  return (
    <main className="home">
      <h1>Catálogo Infantil</h1>
      <p className="home-description">
        Página de verificação do ambiente de desenvolvimento.
      </p>
      <ApiHealthStatus />
    </main>
  )
}
