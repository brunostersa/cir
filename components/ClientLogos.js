import { useEffect, useRef, useState } from 'react'

const CLIENTS = [
  { slug: 'gav-resorts', name: 'GAV Resorts' },
  { slug: 'sallo-jeans', name: 'Sallo Jeans' },
  { slug: 'flamboyant-urbanismo', name: 'Flamboyant Urbanismo' },
  { slug: 'tulipia', name: 'Tulípia' },
  { slug: 'abelha-rainha', name: 'Abelha Rainha' },
  { slug: 'olfati', name: 'Olfati' },
  { slug: 'colegio-agostiniano', name: 'Colégio Agostiniano Nossa Senhora de Fátima' },
  { slug: 'ipog', name: 'IPOG' },
  { slug: 'sicoob', name: 'Sicoob' },
  { slug: 'rio-quente-resorts', name: 'Rio Quente Resorts' },
]

// Carrossel de fundo branco — 6 colunas visíveis na web, 3 no mobile — que
// avança sozinho e volta pro início ao chegar no fim; pausa no hover/toque.
export default function ClientLogos({ title = 'Marcas que confiam na CIR' }) {
  const track = useRef(null)
  const [paused, setPaused] = useState(false)

  const scrollByCard = (dir) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('.cl-card')
    const gap = 16
    const step = card ? card.offsetWidth + gap : 220

    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    if (dir > 0 && atEnd) {
      el.scrollTo({ left: 0, behavior: 'smooth' })
    } else {
      el.scrollBy({ left: dir * step, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => scrollByCard(1), 2800)
    return () => clearInterval(t)
  }, [paused])

  return (
    <div
      className="cir-section cir-section--light cl-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <span className="cir-s-tag">Clientes</span>
      <h2 className="cp-h2">{title}</h2>

      <div className="cl-carousel">
        <div className="cl-track" ref={track}>
          {CLIENTS.map((c, i) => (
            <div key={c.slug} className="cl-card cir-reveal" style={{ animationDelay: `${i * 0.04}s` }}>
              <img loading="lazy" src={`/img/logos-clientes/${c.slug}.webp`} alt={c.name} />
            </div>
          ))}
        </div>

        <div className="cl-nav">
          <button type="button" className="cl-arrow" onClick={() => scrollByCard(-1)} aria-label="Anterior">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button type="button" className="cl-arrow" onClick={() => scrollByCard(1)} aria-label="Próximo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  )
}
