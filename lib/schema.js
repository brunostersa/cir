// Dados estruturados (schema.org) compartilhados.
// A empresa física existe só em Goiânia: as páginas de cidade/estado descrevem
// um Service com areaServed, nunca um LocalBusiness por cidade (evita schema enganoso).

export const BUSINESS_ID = 'https://www.cirgrafica.com.br/#business';

export const cirBusiness = {
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  "name": "CIR Gráfica",
  "url": "https://www.cirgrafica.com.br",
  "telephone": "+556232021150",
  "email": "atendimento@cirgrafica.com.br",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Av. Vereador José Monteiro, N1814",
    "addressLocality": "Goiânia",
    "addressRegion": "GO",
    "postalCode": "74630-010",
    "addressCountry": "BR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -16.6864,
    "longitude": -49.2653
  },
  "openingHours": "Mo-Fr 08:00-18:00",
  "priceRange": "$$"
};

const serviceCatalog = {
  "@type": "OfferCatalog",
  "name": "Serviços de Gráfica",
  "itemListElement": [
    "Embalagens e Sacolas Personalizadas",
    "Brindes Personalizados",
    "Materiais Institucionais e Promocionais",
    "Impressão Digital e Offset"
  ].map(name => ({ "@type": "Offer", "itemOffered": { "@type": "Service", "name": name } }))
};

export function graficaServiceSchema({ name, description, url, areaServed }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Gráfica",
    "name": name,
    "description": description,
    "url": url,
    "areaServed": areaServed,
    "provider": cirBusiness,
    "hasOfferCatalog": serviceCatalog
  };
}
