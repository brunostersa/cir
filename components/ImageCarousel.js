import { useState, useEffect } from 'react'

const ImageCarousel = ({ images, title, autoPlay = true, interval = 5000 }) => {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(autoPlay)

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setCurrent(i => (i + 1) % images.length), interval)
    return () => clearInterval(t)
  }, [playing, interval, images.length])

  const go = (i) => { setCurrent((i + images.length) % images.length); setPlaying(false) }

  return (
    <div className="ic-wrap">
      {title && <h2 className="ic-title">{title}</h2>}

      <div className="ic-stage">
        <img
          key={current}
          src={images[current].src}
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
            <img src={img.src} alt={img.alt} />
          </button>
        ))}
      </div>
    </div>
  )
}

export default ImageCarousel
