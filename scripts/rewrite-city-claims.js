// One-time batch job: reescreve "intro" e "about" de data/cityContent.json para
// remover alegações falsas de presença local (ex.: "nasceu em Uberlândia",
// "sediada em São Paulo", "atende centenas de empresas em Rio Verde").
// A CIR produz em Goiânia e atende as demais cidades online, com envio.
// Usage: node scripts/rewrite-city-claims.js   (CITY_LIMIT=5 para testar)
// Requires ANTHROPIC_API_KEY in .env.local.
require('dotenv').config({ path: '.env.local' })

const fs = require('fs')
const path = require('path')
const Anthropic = require('@anthropic-ai/sdk')
const cidades = require('../cidades.json')
const { normalizeText } = require('../utils/normalize')

const OUTPUT_PATH = path.join(__dirname, '..', 'data', 'cityContent.json')
const MODEL = 'claude-haiku-5-5'

const SYSTEM_PROMPT = `Você revisa textos de páginas de SEO local da CIR Gráfica.

Fatos verdadeiros (use só estes, não invente outros):
- CIRGRAFICA E EDITORA LTDA, fundada em 1999, mais de 25 anos de mercado.
- Produção própria em Goiânia (GO). Não tem loja, filial, unidade ou equipe em outras cidades.
- Atende clientes de todo o Brasil 100% online (WhatsApp, e-mail, formulário) e envia o material pronto para a cidade do cliente.
- Prazo de entrega: varia por região; o cliente consulta a equipe.
- Orçamento respondido em até 2 horas.
- Especialidade: embalagens personalizadas, sacolas, cartões de visita, materiais institucionais e promocionais, brindes.
- Impressão digital (pequenas tiragens) e offset (grandes tiragens).

Você recebe "intro" e "about" de uma página de cidade. Reescreva os dois mantendo tom, tamanho aproximado e a maior parte do vocabulário original, mas corrigindo qualquer frase que:
- diga ou sugira que a CIR nasceu, está sediada, está presente, tem trajetória, é referência ou atende há anos/décadas naquela cidade;
- invente números de clientes na cidade ("centenas", "milhares") ou reconhecimento local;
- diga que a CIR é sediada em outro lugar que não Goiânia.

O correto é: a CIR tem mais de 25 anos de mercado, produz em Goiânia e atende {cidade} online, enviando o material até lá. Mencione {cidade} de forma natural nos dois textos. Pode citar a produção em Goiânia em um dos dois textos. Não use superlativos vazios como "excelência", "impecável" ou "referência". Não cite prazos em dias.

Responda apenas com o JSON pedido.`

const SCHEMA = {
  type: 'object',
  properties: { intro: { type: 'string' }, about: { type: 'string' } },
  required: ['intro', 'about'],
  additionalProperties: false,
}

const cityKey = (c) => `${c.estado.toLowerCase()}_${normalizeText(c.cidade)}`

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('ANTHROPIC_API_KEY não configurada.')
    process.exit(1)
  }
  const client = new Anthropic()
  const content = JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf-8'))
  // CITY_ONLY=go_anhanguera,rr_caracarai reprocessa só essas chaves
  const only = process.env.CITY_ONLY ? process.env.CITY_ONLY.split(',') : null
  const targets = cidades.filter((c) => content[cityKey(c)] && (!only || only.includes(cityKey(c))))
  const limit = process.env.CITY_LIMIT ? parseInt(process.env.CITY_LIMIT, 10) : targets.length

  const requests = targets.slice(0, limit).map((c) => {
    const cur = content[cityKey(c)]
    return {
      custom_id: cityKey(c),
      params: {
        model: MODEL,
        max_tokens: 1200,
        system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
        messages: [{
          role: 'user',
          content: `Cidade: ${c.cidade} (${c.estado})\n\nintro: ${cur.intro}\n\nabout: ${cur.about}`,
        }],
        output_config: { format: { type: 'json_schema', schema: SCHEMA } },
      },
    }
  })

  console.log(`Enviando batch com ${requests.length} requests (modelo: ${MODEL})...`)
  const batch = await client.messages.batches.create({ requests })
  console.log(`Batch criado: ${batch.id}`)

  let current = batch
  while (current.processing_status !== 'ended') {
    await new Promise((r) => setTimeout(r, 30000))
    current = await client.messages.batches.retrieve(batch.id)
    const rc = current.request_counts
    console.log(`  ${current.processing_status} — ok: ${rc.succeeded}, processando: ${rc.processing}, erro: ${rc.errored}`)
  }

  const errors = []
  let ok = 0
  for await (const result of await client.messages.batches.results(batch.id)) {
    if (result.result.type !== 'succeeded') {
      errors.push({ id: result.custom_id, error: result.result.type })
      continue
    }
    try {
      const block = result.result.message.content.find((b) => b.type === 'text')
      const { intro, about } = JSON.parse(block.text)
      content[result.custom_id] = { ...content[result.custom_id], intro, about }
      ok++
    } catch (e) {
      errors.push({ id: result.custom_id, error: e.message })
    }
  }

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(content, null, 2) + '\n')
  console.log(`Reescritas ${ok}/${requests.length} cidades.`)
  if (errors.length) {
    console.error(JSON.stringify(errors, null, 2))
    process.exitCode = 1
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
