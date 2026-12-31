// Fotos leves (WebP) de public/img, geradas por scripts/gerar-imagens.js.
// Ao mudar os tamanhos aqui, rode npm run generate:images.
const LARGURAS = [480, 800, 1280]
const LARGURA_MINIATURA = 160

// '/galeria/foto.jpg', 480 -> '/img/galeria/foto-480.webp'
const urlFoto = (src, largura) => `/img${src.replace(/\.\w+$/, '')}-${largura}.webp`

// Atributos de <img> para uma foto de public/conceituais ou public/galeria:
//   <img {...propsFoto(src, '100vw')} alt="..." />
// `sizes` é a largura que a foto ocupa na página. Quando a altura é fixa e a
// foto é cortada (object-fit: cover), a largura mínima útil é altura x 1,5.
// Sem `sizes` (fotos pequenas, de cartão) vai só a versão de 800px, o que
// também poupa HTML nas páginas de cidade.
// Carrega só ao se aproximar da tela; use `prioridade` na foto do topo.
// É uma função, e não um componente, para o <style jsx> alcançar a tag <img>.
// `loading` e `sizes` vêm antes de `srcSet` e `src` para já valerem quando o
// navegador começa a baixar.
const propsFoto = (src, sizes, { prioridade = false } = {}) => ({
  loading: prioridade ? 'eager' : 'lazy',
  ...(prioridade && { fetchpriority: 'high' }),
  ...(sizes && { sizes, srcSet: LARGURAS.map((l) => `${urlFoto(src, l)} ${l}w`).join(', ') }),
  src: urlFoto(src, 800),
})

module.exports = { LARGURAS, LARGURA_MINIATURA, urlFoto, propsFoto }
