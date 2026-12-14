import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const camadas = JSON.parse(readFileSync(join(root, 'src/data/camadas.json'), 'utf8'));
const hunts = JSON.parse(readFileSync(join(root, 'src/data/hunts.json'), 'utf8'));
const errors = [];
const camadaIds = new Set();
const huntIds = new Set();
const statusCamada = new Set(['mapeado', 'guia-pronto', 'hunts-prontos', 'adaptador-testado']);
const statusHunt = new Set(['rascunho', 'lab', 'validado-em-campo']);

for (const camada of camadas) {
  if (!camada.id || camadaIds.has(camada.id)) errors.push(`Camada duplicada ou sem id: ${camada.id}`);
  camadaIds.add(camada.id);
  if (!statusCamada.has(camada.status)) errors.push(`Status inválido na camada ${camada.id}: ${camada.status}`);
  if (camada.guia) {
    const page = join(root, 'src/content/docs', `${camada.guia}.md`);
    const pageMdx = join(root, 'src/content/docs', `${camada.guia}.mdx`);
    if (!existsSync(page) && !existsSync(pageMdx)) errors.push(`Guia não encontrado: ${camada.guia}`);
  }
}

for (const hunt of hunts) {
  if (!hunt.id || huntIds.has(hunt.id)) errors.push(`Hunt duplicado ou sem id: ${hunt.id}`);
  huntIds.add(hunt.id);
  if (!statusHunt.has(hunt.status)) errors.push(`Status inválido no hunt ${hunt.id}: ${hunt.status}`);
  for (const camada of hunt.camadas) {
    if (!camadaIds.has(camada)) errors.push(`Hunt ${hunt.id} referencia camada inexistente: ${camada}`);
  }
  const page = join(root, 'src/content/docs/hunts', `${hunt.slug}.md`);
  if (!existsSync(page)) {
    errors.push(`Página não encontrada para ${hunt.id}: ${hunt.slug}`);
  } else {
    const content = readFileSync(page, 'utf8');
    for (const section of ['## Hipótese ABLE', '## Pré-requisitos de telemetria', '## Lógica genérica', '## Investigação', '## Critérios de decisão', '## Como virar detecção', '## Limitações']) {
      if (!content.includes(section)) errors.push(`Hunt ${hunt.id} sem seção obrigatória: ${section}`);
    }
  }
  const genericQuery = join(root, 'queries/generico', `${hunt.slug}.md`);
  if (!existsSync(genericQuery)) errors.push(`Lógica genérica não encontrada para ${hunt.id}: ${hunt.slug}`);
  for (const field of ['titulo', 'pergunta', 'fontes', 'mitre', 'passos', 'benignos', 'pivos', 'janela', 'tempo_estimado', 'revisado_em']) {
    if (!hunt[field] || (Array.isArray(hunt[field]) && hunt[field].length === 0)) {
      errors.push(`Hunt ${hunt.id} sem campo obrigatório: ${field}`);
    }
  }
}

if (errors.length) {
  console.error('Validação do catálogo falhou:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Catálogo válido: ${camadas.length} camadas e ${hunts.length} hunts.`);
