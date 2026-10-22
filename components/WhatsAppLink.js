import { useRouter } from 'next/router'

export default function WhatsAppLink({ message, source, cidade, estado, className, children, onClick, style, ...rest }) {
  const router = useRouter()

  const handleClick = (e) => {
    const params = new URLSearchParams()
    if (message) params.set('message', message)
    if (source) params.set('source', source)
    if (cidade) params.set('cidade', cidade)
    if (estado) params.set('estado', estado)
    // Página onde o botão foi clicado. O lead é gravado no /orcamento, então
    // sem isto o painel não sabe de onde a pessoa veio (ex.: o botão do
    // cabeçalho numa página de cidade, que não passa cidade/estado).
    const origem = router.asPath.split(/[?#]/)[0]
    if (origem && origem !== '/orcamento') params.set('origem', origem)

    router.push(`/orcamento?${params.toString()}`)
    if (onClick) onClick(e)
  }

  return (
    <button
      type="button"
      className={`wa-btn-reset ${className || ''}`}
      onClick={handleClick}
      style={style}
      {...rest}
    >
      {children}
    </button>
  )
}
