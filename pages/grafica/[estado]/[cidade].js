import { useRouter } from 'next/router'
import Header from '../../../components/Header'
import Footer from '../../../components/Footer'
import ImageCarousel from '../../../components/ImageCarousel'
import ProductsCarousel from '../../../components/ProductsCarousel'
import AcabamentosSection from '../../../components/AcabamentosSection'
import ServicosGrid from '../../../components/ServicosGrid'
import ClientLogos from '../../../components/ClientLogos'
// import InstagramFeed from '../../../components/InstagramFeed' // oculto: fotos do CDN do Instagram expiraram, ver components/InstagramFeed.js
import Favicon from '../../../components/Favicon'
import StickyMobileCTA from '../../../components/StickyMobileCTA'
import LeadPopup from '../../../components/LeadPopup'
import WhatsAppLink from '../../../components/WhatsAppLink'
import GoogleTestimonials from '../../../components/GoogleTestimonials'
import SecondaryCTAs from '../../../components/SecondaryCTAs'
import cidades from '../../../cidades.json'
import { galleryImages } from '../../../data/gallery'
import cityContent from '../../../data/cityContent.json'
import Head from 'next/head'
import { normalizeText } from '../../../utils/normalize'
import { getCityHeroImage } from '../../../lib/cityHeroImage'
import { SITE_URL, UF_NOMES, emEstado, organization, serviceSchema, breadcrumbSchema, faqSchema, graph } from '../../../lib/schema'
import { propsFoto } from '../../../lib/imagens'

export async function getStaticPaths() {
  const paths = cidades.map(c => ({
    params: { 
      estado: c.estado.toLowerCase(),
      cidade: normalizeText(c.cidade)
    }
  }));
  return { paths, fallback: false };
}

function distanciaKm(a, b) {
  const rad = (g) => (g * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

export async function getStaticProps({ params }) {
  const cidadeData = cidades.find(c => 
    c.estado.toLowerCase() === params.estado && 
    normalizeText(c.cidade) === params.cidade
  );
  
  if (!cidadeData) {
    return {
      notFound: true
    };
  }

  // 🔗 cidades mais próximas por distância real (lat/lng do IBGE), de qualquer estado
  const cidadesProximas = cidades
    .filter(c => c !== cidadeData)
    .map(c => ({ cidade: c.cidade, estado: c.estado, km: Math.round(distanciaKm(cidadeData, c)) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, 6);

  const contentKey = `${cidadeData.estado.toLowerCase()}_${normalizeText(cidadeData.cidade)}`;
  const content = cityContent[contentKey] || null;

  return {
    props: {
      cidade: cidadeData.cidade,
      estado: cidadeData.estado,
      cidadesProximas,
      content
    }
  };
}

// Textos padrão usados só quando uma cidade não tem variação gerada em data/cityContent.json
function defaultContent(cidade, estado) {
  return {
    metaDescription: `Gráfica em ${cidade}, ${estado}. Embalagens e sacolas personalizadas, brindes personalizados com qualidade e entrega rápida. Solicite seu orçamento agora.`,
    intro: `Com mais de 25 anos de mercado, a CIR Gráfica atende empresas de ${cidade} de forma 100% online. Você solicita, nós refinamos e validamos o arquivo, produzimos em Goiânia e enviamos o material pronto para a sua cidade. Do cartão de visita ao catálogo empresarial, unimos tecnologia, acabamento impecável e agilidade para fazer sua marca ser sentida.`,
    about: `Fundada em 1999, a CIR Gráfica produz em Goiânia (GO) e atende clientes de ${cidade} e de todo o Brasil online. Você faz o pedido, nós cuidamos da produção e do envio. Sem burocracia, sem telefonemas, apenas qualidade garantida com atendimento rápido via WhatsApp, email e chat. Especialistas em embalagens personalizadas, sacolas, cartões e muito mais.`,
    servicesIntro: `Solicite seu orçamento online em minutos. Envie seus materiais, especificações e prazos através do nosso formulário. Nossa equipe avalia e retorna com a melhor proposta em até 2 horas. Sem obrigação, sem surpresas. Confira todos os serviços disponíveis:`,
    note: `Com uma estrutura moderna e equipamentos de última geração, realizamos desde pequenas impressões digitais até grandes produções offset, garantindo a melhor relação custo-benefício. Cada projeto recebe atenção aos detalhes para assegurar um acabamento impecável e uma experiência visual diferenciada. Nossa equipe está preparada para oferecer suporte completo, desde a escolha dos materiais até a finalização, proporcionando resultados que fazem a diferença.`,
    testimonial: `Excelente atendimento, prazo cumprido e impressão impecável. Recomendo a CIR Gráfica!`
  };
}

// Fonte única do FAQ: renderizado na página e no FAQPage do schema.
function cityFaq(cidade, estado) {
  return [
    { q: 'Como faço para solicitar um orçamento online?', a: 'Preencha o formulário no site ou envie sua solicitação por WhatsApp. Nós retornamos em até 2 horas.' },
    { q: `Vocês entregam em ${cidade}?`, a: `Sim. Produzimos em Goiânia e enviamos o material pronto para ${cidade} (${estado}) e para qualquer cidade do Brasil. O prazo de entrega varia por região: consulte nossa equipe para saber o prazo para ${cidade}.` },
    { q: `A CIR Gráfica tem loja em ${cidade}?`, a: `Não. A CIR Gráfica tem sede e produção em Goiânia (GO) e atende ${cidade} 100% online: orçamento, aprovação da arte e acompanhamento pelo WhatsApp ou e-mail, com envio até você.` },
    { q: 'Qual o prazo de produção?', a: 'Varia conforme o material: alguns itens saem em 24h, outros em 3 a 5 dias. Você escolhe o prazo que mais convém.' },
    { q: 'Posso acompanhar meu pedido?', a: 'Sim. Enviamos atualizações por e-mail e WhatsApp durante toda a produção.' },
    { q: 'Vocês oferecem design também?', a: 'Indicamos designers parceiros, ou você envia o arquivo pronto. Nossa equipe revisa tudo antes de produzir.' },
    { q: 'A CIR Gráfica oferece trabalho em casa montando sacolas?', a: 'Não. A CIR Gráfica não contrata montagem de sacolas em casa nem oferece vagas desse tipo. Este canal é para empresas que querem encomendar sacolas e embalagens personalizadas.' }
  ];
}

export default function GraficaCidade({ cidade, estado, cidadesProximas, content }) {
  const copy = content || defaultContent(cidade, estado);
  const pageTitle = `Gráfica em ${cidade}, ${estado}: Embalagens, Sacolas e Impressão | CIR`;
  const pageDescription = copy.metaDescription;
  const canonicalUrl = `https://cidades.cirgrafica.com.br/grafica/${estado.toLowerCase()}/${normalizeText(cidade)}`;
  const heroImage = getCityHeroImage(cidade, estado);

  const nomeEstado = UF_NOMES[estado] || estado;
  const faq = cityFaq(cidade, estado);
  const schemaData = graph(
    organization,
    serviceSchema({
      name: `Gráfica em ${cidade}, ${estado}`,
      description: `Embalagens, sacolas, cartões de visita e materiais impressos produzidos pela CIR Gráfica em Goiânia e enviados para ${cidade}, ${estado}. Atendimento online.`,
      url: canonicalUrl,
      areaServed: {
        "@type": "City",
        "name": cidade,
        "containedInPlace": { "@type": "State", "name": nomeEstado, "addressCountry": "BR" }
      }
    }),
    breadcrumbSchema([
      { name: 'Início', url: `${SITE_URL}/` },
      { name: `Gráfica ${emEstado(estado)}`, url: `${SITE_URL}/grafica/estado/${estado.toLowerCase()}` },
      { name: `Gráfica em ${cidade}`, url: canonicalUrl }
    ]),
    faqSchema(faq)
  );

  return (
    <div className="cir-root">
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={`gráfica ${cidade}, embalagens personalizadas ${cidade}, sacolas personalizadas ${cidade}, brindes ${cidade}, gráfica rápida ${cidade}, comunicação visual ${cidade}`} />
        <meta name="author" content="CIR Gráfica" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content="https://www.cirgrafica.com.br/og-image.jpg" />
        <meta property="og:site_name" content="CIR Gráfica" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={canonicalUrl} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content="https://www.cirgrafica.com.br/og-image.jpg" />
        <meta name="geo.region" content={`BR-${estado}`} />
        <meta name="geo.placename" content={cidade} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      </Head>


      <Favicon />
      <Header />

      {/* Hero / Intro */}
      <div className="cp-hero">
        <h1 className="cp-h1">
          Gráfica em <em>{cidade}</em>, {estado}
        </h1>
        <p className="cp-lead">Atendimento online com qualidade e atenção aos detalhes.</p>
        <p className="cp-answer">
          A <strong>CIR Gráfica</strong> (CIRGRAFICA E EDITORA LTDA, desde 1999) é uma gráfica com sede e produção
          própria em Goiânia (GO) que atende empresas de {cidade} 100% online. Você envia o pedido por WhatsApp,
          e-mail ou formulário, recebe o orçamento em até 2 horas, aprova a arte e recebe o material pronto em {cidade}.
          Produzimos embalagens, sacolas, cartões de visita e materiais institucionais, em impressão digital
          para pequenas tiragens e offset para grandes. O prazo de entrega para {cidade} é informado pela equipe no orçamento.
        </p>
        <p className="cp-intro cir-reveal cir-reveal--d2">{copy.intro}</p>
      </div>

      {/* Prova social / confiança */}
      <div className="cp-trust-bar cir-reveal cir-reveal--d1">
        <div className="cp-trust-item">
          <span className="cp-trust-num">27</span>
          <span className="cp-trust-label">Anos de mercado</span>
        </div>
        <div className="cp-trust-item">
          <span className="cp-trust-num">+5k</span>
          <span className="cp-trust-label">Materiais revisados</span>
        </div>
        <div className="cp-trust-item">
          <span className="cp-trust-num">100%</span>
          <span className="cp-trust-label">Consultorias evitaram reimpressão</span>
        </div>
      </div>

      {/* Imagem */}
      <img
        {...propsFoto(heroImage, 'max(100vw, 720px)', { prioridade: true })}
        alt={`Materiais gráficos personalizados em ${cidade}, ${estado} — CIR Gráfica`}
        className="cp-hero-img"
      />

      <ClientLogos />

      {/* <InstagramFeed /> oculto: fotos do CDN do Instagram expiraram, ver components/InstagramFeed.js */}

      {/* Quem somos */}
      <div className="cir-section cir-section--light">
        <span className="cir-s-tag cir-reveal">Sobre a CIR Gráfica</span>
        <h2 className="cp-h2 cir-reveal cir-reveal--d1">Gráfica Online Confiável em {cidade}</h2>
        <p className="cp-body">{copy.about}</p>
      </div>

      <hr className="cir-divider" />

      {/* Serviços */}
      <div className="cir-section">
        <span className="cir-s-tag cir-reveal">Serviços</span>
        <h2 className="cp-h2 cir-reveal cir-reveal--d1">Orçamento Online para Qualquer Serviço de Gráfica</h2>
        <p className="cp-body">{copy.servicesIntro}</p>

        <ServicosGrid className="cir-reveal cir-reveal--d1" />

        <div className="cp-note">
          <p className="cp-body">{copy.note}</p>
        </div>
      </div>

      <hr className="cir-divider" />

      {/* Embalagens e sacolas: maior demanda de busca por cidade */}
      <div className="cir-section" id="embalagens-e-sacolas">
        <span className="cir-s-tag cir-reveal">Mais pedidos</span>
        <h2 className="cp-h2 cir-reveal cir-reveal--d1">Embalagens e sacolas personalizadas em {cidade}</h2>
        <p className="cp-body">
          Embalagens e sacolas com a sua marca são os pedidos mais procurados por empresas de {cidade}.
          Produzimos em Goiânia e enviamos prontas para a sua cidade.
        </p>
        <div className="cp-services-grid">
          <div className="cp-service">
            <img {...propsFoto('/galeria/embalagem-produto.png')} alt={`Embalagem personalizada para empresas de ${cidade}`} className="cp-service-img" />
            <h3>Embalagens personalizadas em {cidade}</h3>
            <p>Caixas, embalagens de presente e de envio para e-commerce, alimentos, cosméticos e lojas, com a identidade da sua marca.</p>
            <ul>
              <li>Caixas de presente e premium</li>
              <li>Caixas de envio corporativo e e-commerce</li>
              <li>Rótulos e etiquetas personalizadas</li>
              <li>Acabamentos como laminação, verniz UV e hot stamping</li>
            </ul>
            <WhatsAppLink message={`Olá! Acessei o site, sou de ${cidade} e quero um orçamento de embalagens personalizadas.`} source="secao_embalagens_cidade" cidade={cidade} estado={estado} className="cp-service-link">
              Orçamento de embalagens →
            </WhatsAppLink>
          </div>
          <div className="cp-service">
            <img {...propsFoto('/galeria/sacola-com-marca.png')} alt={`Sacola personalizada com marca para lojas de ${cidade}`} className="cp-service-img" />
            <h3>Sacolas personalizadas em {cidade}</h3>
            <p>Sacolas de papel com a sua marca para lojas, eventos e presentes, com alça e acabamento à escolha.</p>
            <ul>
              <li>Sacolas de papel kraft e papel branco</li>
              <li>Sacolas para lojas, boutiques e eventos</li>
              <li>Pequenas tiragens em digital, grandes em offset</li>
              <li>Tiragem mínima e prazo informados no orçamento</li>
            </ul>
            <WhatsAppLink message={`Olá! Acessei o site, sou de ${cidade} e quero um orçamento de sacolas personalizadas.`} source="secao_sacolas_cidade" cidade={cidade} estado={estado} className="cp-service-link">
              Orçamento de sacolas →
            </WhatsAppLink>
          </div>
        </div>
        <p className="cp-body cp-more">
          Veja modelos e acabamentos em <a href="https://www.cirgrafica.com.br/oquefazemos/embalagens-e-sacolas/">embalagens e sacolas da CIR Gráfica</a>.
        </p>
      </div>

      {/* Galeria */}
      <div className="cir-section cir-section--light">
        <ImageCarousel
          images={galleryImages}
          title={`Materiais que podem ser solicitados em ${cidade}`}
          autoPlay={true}
          interval={5000}
        />
      </div>

      <ProductsCarousel />

      <AcabamentosSection />

      <hr className="cir-divider" />

      {/* Como funciona */}
      <div className="cir-section">
        <span className="cir-s-tag cir-reveal">Como funciona</span>
        <h2 className="cp-h2 cir-reveal cir-reveal--d1">Como Funciona o Atendimento Online</h2>
        <div className="cp-steps cir-reveal cir-reveal--d1">
          <div className="cp-step">
            <span className="cp-step-num">01</span>
            <p className="cp-body"><strong>Solicite seu orçamento</strong> diretamente pelo formulário, WhatsApp ou email sem sair de casa.</p>
          </div>
          <div className="cp-step">
            <span className="cp-step-num">02</span>
            <p className="cp-body"><strong>Converse com nossos especialistas</strong> online. Orientamos na escolha de materiais, cores, acabamentos e prazos.</p>
          </div>
          <div className="cp-step">
            <span className="cp-step-num">03</span>
            <p className="cp-body"><strong>Confirme e acompanhe</strong> sua produção em tempo real. Você recebe sua encomenda em {cidade} com segurança.</p>
          </div>
        </div>
      </div>

      <hr className="cir-divider" />

      {/* Depoimentos */}
      <div className="cir-section cir-section--light">
        <GoogleTestimonials />
      </div>

      <hr className="cir-divider" />

      {/* FAQ */}
      <div className="cir-section">
        <span className="cir-s-tag cir-reveal">Dúvidas frequentes</span>
        <h2 className="cp-h2 cir-reveal cir-reveal--d1">Dúvidas Sobre Nosso Atendimento Online</h2>
        <ul className="cp-faq">
          {faq.map(({ q, a }) => (
            <li key={q}><strong>{q}</strong> {a}</li>
          ))}
        </ul>
      </div>

      <hr className="cir-divider" />

      {/* Cidades próximas */}
      <div className="cir-section cir-section--light">
        <span className="cir-s-tag cir-reveal">Atendemos também em</span>
        <h2 className="cp-h2 cir-reveal cir-reveal--d1">Cidades próximas de {cidade}</h2>
        <div className="cp-nearby">
          {cidadesProximas.map((c, i) => (
            <a key={i} href={`/grafica/${c.estado.toLowerCase()}/${normalizeText(c.cidade)}`}>
              Gráfica em {c.cidade}, {c.estado} ({c.km} km) →
            </a>
          ))}
          <a href={`/grafica/estado/${estado.toLowerCase()}`}>
            Todas as cidades atendidas {emEstado(estado)} →
          </a>
        </div>
      </div>

      {/* Caminhos secundários */}
      <div className="cir-section">
        <SecondaryCTAs />
      </div>

      {/* CTA final */}
      <div className="cp-cta">
        <h2>Solicite Seu Orçamento 100% Online</h2>
        <p>Resposta em até 2 horas. Sem compromisso, sem telefonemas. Apenas gráfica de qualidade entregue em {cidade}.</p>
        <div className="cp-cta-btns">
          <WhatsAppLink message={`Olá! Acessei o site, sou de ${cidade} e gostaria de um orçamento para meu projeto de gráfica.`} source="cta_final_cidade" cidade={cidade} estado={estado} className="btn-primary">
            WhatsApp Agora
          </WhatsAppLink>
          <WhatsAppLink message={`Olá! Acessei o site, sou de ${cidade} e gostaria de um orçamento para meu projeto de gráfica.`} source="cta_final_cidade_formulario" cidade={cidade} estado={estado} className="btn-secondary">
            Formulário Online
          </WhatsAppLink>
        </div>
      </div>

      <Footer />

      <WhatsAppLink message={`Olá! Acessei o site, sou de ${cidade} e gostaria de mais informações sobre serviços de gráfica.`} source="fab_cidade" cidade={cidade} estado={estado} className="cir-wa-fab" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </WhatsAppLink>

      <StickyMobileCTA cidade={cidade} estado={estado} />
      <LeadPopup cidade={cidade} estado={estado} />
    </div>
  );
}
