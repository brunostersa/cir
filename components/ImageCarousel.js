import { useState, useEffect, useRef } from 'react'
import { propsFoto, urlFoto, LARGURA_MINIATURA } from '../lib/imagens'

const ImageCarousel = ({ images, title, autoPlay = true, interval = 5000 }) => {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(autoPlay)

  const [visible, setVisible] = useState(false)
  const stage = useRef(null)

  // Fora da tela o carrossel para, senão baixaria a galeria inteira sem ninguém ver
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(stage.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !visible) return
    const t = setInterval(() => setCurrent(i => (i + 1) % images.length), interval)
    return () => clearInterval(t)
  }, [playing, visible, interval, images.length])

  const go = (i) => { setCurrent((i + images.length) % images.length); setPlaying(false) }

  return (
    <div className="ic-wrap">
      {title && <h2 className="ic-title">{title}</h2>}

      <div className="ic-stage" ref={stage}>
        <img
          key={current}
          {...propsFoto(images[current].src, '(max-width: 768px) max(90vw, 450px), min(max(90vw, 720px), 1200px)')}
          alt={images[current].alt}
          className="ic-img"
        />
        <div className="ic-overlay">
          <h3 className="ic-slide-title">{images[current].title}</h3>
          <p className="ic-slide-desc">{images[current].description}</p>
        </div>

        <button className="ic-nav ic-nav--prev" onClick={() => go(current - 1)} aria-label="Anterior">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 19l-7-7 7-7"/></svg>
        </button>
        <button className="ic-nav ic-nav--next" onClick={() => go(current + 1)} aria-label="Próxima">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 5l7 7-7 7"/></svg>
        </button>

        <div className="ic-dots">
          {images.map((_, i) => (
            <button key={i} className={`ic-dot ${i === current ? 'active' : ''}`} onClick={() => go(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>

        <span className="ic-counter">{current + 1} / {images.length}</span>
      </div>

      <div className="ic-thumbs">
        {images.map((img, i) => (
          <button key={i} className={`ic-thumb ${i === current ? 'active' : ''}`} onClick={() => go(i)}>
            <img loading="lazy" src={urlFoto(img.src, LARGURA_MINIATURA)} alt={img.alt} />
          </button>
        ))}
      </div>
    </div>
  )
}

export default ImageCarousel
