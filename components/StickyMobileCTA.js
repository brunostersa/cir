import { useEffect, useState } from 'react'
import WhatsAppLink from './WhatsAppLink'

export default function StickyMobileCTA({ cidade, estado }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className={`smc-bar ${visible ? 'smc-bar--visible' : ''}`}>
        <span className="smc-text">Orçamento grátis em {cidade}</span>
        <WhatsAppLink
          message={`Olá! Acessei o site, sou de ${cidade} e gostaria de um orçamento para meu projeto.`}
          source="sticky_mobile"
          cidade={cidade}
          estado={estado}
          className="smc-btn"
        >
          Falar no WhatsApp
        </WhatsAppLink>
      </div>
    </>
  )
}
