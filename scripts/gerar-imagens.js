// Gera as versões leves (WebP) das fotos do site em public/img/.
// Rode depois de adicionar ou trocar uma foto: npm run generate:images
//
// Os originais em public/conceituais, public/galeria e public/logos-clientes
// continuam sendo a fonte. As páginas usam só os arquivos de public/img, por
// meio de propsFoto, em lib/imagens.js, que também define os tamanhos.
//
// Os arquivos de public/img ficam 30 dias no cache do visitante (vercel.json).
// Ao trocar uma foto, prefira um nome de arquivo novo.
const fs = require('fs')
const path = require('path')
const sharp = require('sharp')
const { LARGURAS, LARGURA_MINIATURA } = require('../lib/imagens')

const PUBLIC = path.join(__dirname, '..', 'public')
const QUALIDADE = 75

const listar = (pasta) =>
  fs.readdirSync(path.join(PUBLIC, pasta)).filter((f) => /\.(png|jpe?g)$/i.test(f))

async function gerar(pasta, arquivo, sufixo, resize) {
  const nome = arquivo.replace(/\.\w+$/, '')
  const saida = path.join(PUBLIC, 'img', pasta, `${nome}${sufixo}.webp`)
  await sharp(path.join(PUBLIC, pasta, arquivo))
    .rotate()
    .resize({ ...resize, withoutEnlargement: true })
    .webp({ quality: QUALIDADE, effort: 6 })
    .toFile(saida)
}

async function main() {
  for (const pasta of ['conceituais', 'galeria', 'logos-clientes']) {
    fs.mkdirSync(path.join(PUBLIC, 'img', pasta), { recursive: true })
  }

  for (const pasta of ['conceituais', 'galeria']) {
    const larguras = pasta === 'galeria' ? [LARGURA_MINIATURA, ...LARGURAS] : LARGURAS
    for (const arquivo of listar(pasta)) {
      for (const width of larguras) await gerar(pasta, arquivo, `-${width}`, { width })
    }
  }

  // Logos aparecem com no máximo ~70px de altura; 2x cobre telas de alta densidade.
  for (const arquivo of listar('logos-clientes')) {
    await gerar('logos-clientes', arquivo, '', { width: 400, height: 150, fit: 'inside' })
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
