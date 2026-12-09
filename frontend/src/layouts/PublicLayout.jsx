import PageLayout from './PageLayout.jsx'

const navigation = [
  { to: '/', label: 'Catálogo' },
  { to: '/login', label: 'Entrar' },
]

export default function PublicLayout() {
  return (
    <PageLayout
      area="public"
      navigationLabel="Navegação pública"
      links={navigation}
      footerLink={{ to: '/admin', label: 'Área administrativa' }}
    />
  )
}
