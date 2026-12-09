import PageLayout from './PageLayout.jsx'

const navigation = [{ to: '/admin', label: 'Administração' }]

export default function AdminLayout() {
  return (
    <PageLayout
      area="admin"
      navigationLabel="Navegação administrativa"
      links={navigation}
      footerLink={{ to: '/', label: 'Voltar ao catálogo' }}
    />
  )
}
