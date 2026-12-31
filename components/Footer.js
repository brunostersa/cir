import Link from 'next/link'
import WhatsAppLink from './WhatsAppLink'

const WA_MESSAGE = 'Olá! Acessei o site e gostaria de mais informações!'

export default function Footer() {
  return (
    <footer className="cf-root">
      {/* CTA — mesma tonalidade clara usada em cir-section--light no resto do site */}
      <div className="cf-cta">
        <span className="cir-s-tag cf-cta-tag">Vamos conversar?</span>
        <h2 className="cf-cta-title">Pronto para elevar sua próxima impressão?</h2>
        <p className="cf-cta-sub">Atendimento 100% online, com entrega em mais de 478 cidades do Brasil.</p>
        <WhatsAppLink message={WA_MESSAGE} source="footer_cta" className="cir-btn cir-btn--fill">
          Solicitar Orçamento
        </WhatsAppLink>
      </div>

      {/* Corpo escuro */}
      <div className="cf-body">
        <div className="cf-grid">
          <div className="cf-col cf-brand">
            <img src="/logo-cir.svg" alt="CIR Gráfica" className="cf-logo" />
            <p className="cf-tagline">Qualidade para ser sentida.</p>
          </div>

          <div className="cf-col">
            <h3 className="cf-col-title">Explorar</h3>
            <ul className="cf-list">
              <li><Link href="/" className="cf-link">Início</Link></li>
              <li><Link href="/servicos" className="cf-link">Serviços Gráficos</Link></li>
              <li><Link href="/acabamentos" className="cf-link">Acabamentos Gráficos</Link></li>
              <li><Link href="/portfolio" className="cf-link">Portfólio</Link></li>
              <li><Link href="/consultoria" className="cf-link">Consultoria Técnica</Link></li>
            </ul>
          </div>

          <div className="cf-col">
            <h3 className="cf-col-title">Contato</h3>
            <ul className="cf-list">
              <li>
                <WhatsAppLink message={WA_MESSAGE} source="footer_contato" className="cf-link cf-link--accent">
                  Orçamento Rápido →
                </WhatsAppLink>
              </li>
              <li>
                <a href="https://www.cirgrafica.com.br" target="_blank" rel="noopener noreferrer" className="cf-link">
                  Site Institucional ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="cf-bottom">
          <span className="cf-copy">© {new Date().getFullYear()} CIR Gráfica e Editora Ltda. Todos os direitos reservados.</span>
          <span className="cf-copy">
            Desenvolvido por{' '}
            <a href="https://customerhub.com.br/" target="_blank" rel="noopener noreferrer" className="cf-credit-link">
              Customer Hub
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
