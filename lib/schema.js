// Schema.org compartilhado. A CIR é uma empresa só, com endereço em Goiânia:
// as páginas de cidade/estado descrevem o *serviço* prestado na região
// (Service + areaServed) e apontam para esta entidade pelo @id, em vez de
// declarar um LocalBusiness por cidade.

const SITE_URL = 'https://cidades.cirgrafica.com.br'
export const ORG_ID = 'https://www.cirgrafica.com.br/#organization'

export const UF_NOMES = {
  AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia', CE: 'Ceará',
  DF: 'Distrito Federal', ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão',
  MT: 'Mato Grosso', MS: 'Mato Grosso do Sul', MG: 'Minas Gerais', PA: 'Pará',
  PB: 'Paraíba', PR: 'Paraná', PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro',
  RN: 'Rio Grande do Norte', RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima',
  SC: 'Santa Catarina', SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins',
}

// Preposição certa para cada estado: "no Ceará", "na Bahia", "em Goiás".
const UF_ARTIGO = {
  AC: 'o', AP: 'o', AM: 'o', CE: 'o', DF: 'o', ES: 'o', MA: 'o', PA: 'o', PR: 'o',
  PI: 'o', RJ: 'o', RN: 'o', RS: 'o', TO: 'o', BA: 'a', PB: 'a',
}
export const emEstado = (uf) => ({ o: 'no', a: 'na' }[UF_ARTIGO[uf]] || 'em') + ' ' + (UF_NOMES[uf] || uf)
export const deEstado = (uf) => ({ o: 'do', a: 'da' }[UF_ARTIGO[uf]] || 'de') + ' ' + (UF_NOMES[uf] || uf)

export const organization = {
  '@type': 'LocalBusiness',
  '@id': ORG_ID,
  name: 'CIR Gráfica',
  legalName: 'CIRGRAFICA E EDITORA LTDA',
  taxID: '03.396.403/0001-90',
  foundingDate: '1999',
  url: 'https://www.cirgrafica.com.br/',
  logo: 'https://www.cirgrafica.com.br/og-image.jpg',
  image: 'https://www.cirgrafica.com.br/og-image.jpg',
  telephone: '+556232021150',
  email: 'atendimento@cirgrafica.com.br',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. Vereador José Monteiro, N1814',
    addressLocality: 'Goiânia',
    addressRegion: 'GO',
    postalCode: '74630-010',
    addressCountry: 'BR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: -16.6864, longitude: -49.2653 },
  openingHours: 'Mo-Fr 08:00-18:00',
  priceRange: '$$',
  areaServed: { '@type': 'Country', name: 'Brasil' },
  sameAs: ['https://www.instagram.com/cirgrafica/', 'https://www.cirgrafica.com.br/'],
}

const serviceCatalog = {
  '@type': 'OfferCatalog',
  name: 'Serviços de Gráfica',
  itemListElement: [
    'Embalagens e Sacolas Personalizadas',
    'Brindes Personalizados',
    'Materiais Institucionais e Promocionais',
    'Impressão Digital e Offset',
  ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
}

export function serviceSchema({ name, description, url, areaServed }) {
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    description,
    url,
    serviceType: 'Gráfica: embalagens, sacolas, impressão digital e offset',
    provider: { '@id': ORG_ID },
    areaServed,
    hasOfferCatalog: serviceCatalog,
  }
}

export function breadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

// Mesmo array alimenta o FAQ visível e o FAQPage, para não divergirem.
export function faqSchema(faq) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

export function graph(...nodes) {
  return { '@context': 'https://schema.org', '@graph': nodes }
}

export { SITE_URL }
