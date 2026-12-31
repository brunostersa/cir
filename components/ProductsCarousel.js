import { useRef } from 'react'
import WhatsAppLink from './WhatsAppLink'
import { propsFoto } from '../lib/imagens'

const WA_MESSAGE = 'Olá! Acessei o site e gostaria de solicitar um orçamento'

const PRODUCTS = [
  {
    tag: 'MAIS VENDIDO',
    name: 'Agenda Executiva Premium',
    desc: 'Capa dura, miolo costurado, personalização total da capa e lombada.',
    price: 'a partir de R$ 48,90/un',
    img: '/conceituais/materiais-graficos-impressao5.jpeg',
    alt: 'Agenda executiva premium com capa dura personalizada',
  },
  {
    tag: 'CORPORATIVO',
    name: 'Caderno Corporativo',
    desc: 'Capa personalizada com laminação especial, miolo pautado ou pontilhado.',
    price: 'a partir de R$ 24,50/un',
    img: '/conceituais/materiais-graficos-impressao3.jpeg',
    alt: 'Caderno corporativo com acabamento premium',
  },
  {
    tag: 'PREMIUM',
    name: 'Catálogo de Lançamento',
    desc: 'Papel especial, acabamentos premium e projeto exclusivo para cada cliente.',
    price: 'a partir de R$ 12,80/un',
    img: '/conceituais/materiais-graficos-impressao27.jpeg',
    alt: 'Catálogo de lançamento com acabamento especial',
  },
  {
    tag: 'COMPLETO',
    name: 'Press Kit Corporativo',
    desc: 'Pasta, folhetos, cartões e brindes encartados com identidade unificada.',
    price: 'a partir de R$ 38,70/un',
    img: '/conceituais/materiais-graficos-impressao14.jpeg',
    alt: 'Press kit corporativo completo com identidade visual',
  },
  {
    tag: 'TOP ACABAMENTO',
    name: 'Cartão de Visita Premium',
    desc: 'Papel 500g, acabamentos exclusivos — hot stamping, relevo seco, corte especial.',
    price: 'a partir de R$ 0,95/un',
    img: '/conceituais/materiais-graficos-impressao34.jpeg',
    alt: 'Cartão de visita premium em papel 500g com hot stamping',
  },
  {
    tag: 'INSTITUCIONAL',
    name: 'Folder Institucional',
    desc: 'Couché 170g, dobra personalizada, impressão offset com cores vibrantes.',
    price: 'a partir de R$ 1,80/un',
    img: '/conceituais/materiais-graficos-impressao22.jpeg',
    alt: 'Folder institucional impresso em offset',
  },
  {
    tag: 'EMBALAGEM',
    name: 'Caixas & Sacolas',
    desc: 'Embalagens personalizadas que transformam a entrega em experiência de marca.',
    price: 'consulte-nos',
    img: '/conceituais/materiais-graficos-impressao13.jpeg',
    alt: 'Caixas e sacolas personalizadas com acabamento especial',
  },
  {
    tag: 'BRINDE',
    name: 'Brindes Corporativos',
    desc: 'Peças com relevo, hot stamping e laminação especial para presentes memoráveis.',
    price: 'consulte-nos',
    img: '/conceituais/materiais-graficos-impressao20.jpeg',
    alt: 'Brindes corporativos com acabamento premium',
  },
]

export default function ProductsCarousel() {
  const track = useRef(null)

  const scroll = (dir) => {
    if (!track.current) return
    const card = track.current.querySelector('.pc-card')
    const gap = 16
    const step = card ? (card.offsetWidth + gap) * 2 : 640
    track.current.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <section className="cir-section pc-section">
      <div className="pc-header cir-reveal">
        <div>
          <span className="cir-s-tag">Nossos Produtos</span>
          <h2 className="cp-h2 pc-h2">O produto certo<br />para cada projeto.</h2>
        </div>
        <div className="pc-controls">
          <WhatsAppLink message={WA_MESSAGE} source="products_carousel_orcamento" className="cir-btn cir-btn--outline pc-orcamento">
            Solicitar orçamento
          </WhatsAppLink>
          <div className="pc-nav">
            <button className="pc-arrow" onClick={() => scroll(-1)} aria-label="Anterior">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 19l-7-7 7-7"/></svg>
            </button>
            <button className="pc-arrow" onClick={() => scroll(1)} aria-label="Próximo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </div>

      <div className="pc-track" ref={track}>
        {PRODUCTS.map((p, i) => (
          <WhatsAppLink
            key={i}
            message={`Olá! Acessei o site e gostaria de solicitar um orçamento para ${p.name}`}
            source="products_carousel_card"
            className="pc-card cir-reveal"
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            <div className="pc-img-wrap">
              <img {...propsFoto(p.img)} alt={p.alt} className="pc-img" />
              <span className="pc-badge">{p.tag}</span>
            </div>
            <div className="pc-body">
              <h3 className="pc-name">{p.name}</h3>
              <p className="pc-desc">{p.desc}</p>
              <div className="pc-footer">
                <span className="pc-price">{p.price}</span>
                <span className="pc-cta-link">Solicitar →</span>
              </div>
            </div>
          </WhatsAppLink>
        ))}
      </div>
    </section>
  )
}
