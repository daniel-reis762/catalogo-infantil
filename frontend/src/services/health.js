export async function checkApiHealth(signal) {
  const baseUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '')

  if (!baseUrl) {
    throw new Error('VITE_API_URL não configurada.')
  }

  const response = await fetch(`${baseUrl}/api/health`, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(5000)]),
  })

  if (!response.ok) {
    throw new Error(`A API respondeu com HTTP ${response.status}.`)
  }

  const data = await response.json()

  if (data?.status !== 'ok') {
    throw new Error('A API retornou um estado inesperado.')
  }
}
