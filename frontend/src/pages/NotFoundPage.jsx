import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <>
      <h1>Página não encontrada</h1>
      <p className="page-description">Erro 404. O endereço informado não existe neste site.</p>
      <Link to="/">Voltar ao catálogo</Link>
    </>
  )
}
