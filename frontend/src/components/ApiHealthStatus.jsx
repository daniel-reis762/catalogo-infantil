import { useEffect, useState } from 'react'
import { checkApiHealth } from '../services/health.js'

const statusLabels = {
  pending: 'Verificando conexão…',
  online: 'API disponível',
  offline: 'API indisponível',
}

export default function ApiHealthStatus() {
  const [status, setStatus] = useState('pending')
  const [checkId, setCheckId] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    checkApiHealth(controller.signal)
      .then(() => {
        if (!controller.signal.aborted) {
          setStatus('online')
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setStatus('offline')
        }
      })

    return () => controller.abort()
  }, [checkId])

  function checkAgain() {
    setStatus('pending')
    setCheckId((previous) => previous + 1)
  }

  return (
    <section className="health-panel" aria-labelledby="health-heading">
      <h2 id="health-heading">Conexão com a API</h2>
      <p className="health-status" data-state={status} role="status">
        {statusLabels[status]}
      </p>
      <button type="button" onClick={checkAgain} disabled={status === 'pending'}>
        Verificar novamente
      </button>
    </section>
  )
}
