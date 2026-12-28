---
version: 1
slug: "src-content-docs-index-mdx"
primary_target: "src/content/docs/index.mdx"
related_targets: ["src/styles/custom.css","src/components/HuntCatalog.astro","src/components/CoverageMatrix.astro"]
---

# Surface brief: Manual de Hunting para SOC

## Scope

Site-wide visual world, led by the homepage; keep documentation, catalog, coverage matrix, search, sidebar navigation, theme controls, and hunt detail behavior working.

## Mode

Read.

## Audience and job

Analistas SOC usam o guia durante o turno para encontrar rapidamente o hunt certo e seguir a investigação sem perder contexto.

## Proof

O site já contém 13 hunts em rascunho, uma taxonomia de 14 camadas, metodologia e guias operacionais. Não inventar validação em campo, resultados, clientes ou capacidades.

## Constraints

Preservar conteúdo técnico, PT-BR, independência de fornecedor, status honesto, busca e navegação. Prioridade: escolher hunt por cenário, camada ou técnica; depois compreender sequência, pivôs e telemetria.

## Direction contract

### THESIS

O guia funciona como um atlas em camadas: cada pivô é uma rota entre hipótese, fonte e evidência. Recusa a documentação técnica genérica e usa cartografia como estrutura de wayfinding, não decoração.

### OWN-WORLD

Moldura azul-petróleo, janelas de leitura claras, linhas de contorno verde-oliva e rotas coral. Grade e marcadores cartográficos identificam posição e relações; tipografia do sistema mantém o texto longo calmo e acessível.

### STORY

O analista localiza um hunt por cenário, camada ou técnica, entende quais fontes sustentam a investigação e segue os pivôs sem confundir rascunho com validação.

### FIRST VIEWPORT

Manter masthead e navegação documental reconhecíveis. A homepage abre com título e texto atuais numa coluna legível; o acesso ao catálogo e à matriz vira a primeira bifurcação de rota, desenhada na moldura cartográfica.

### FORM

Contour Atlas, candidato fundamentado #1 de 7; escolha do usuário entre a direção designada Cutting Bench, esta alternativa e Teletext Index. seed:ec475ba2349d6dc5.

### FINISH

unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

Implementação técnica das linhas cartográficas e ajustes de tipografia devem preservar contraste, medida de leitura e affordances padrão da documentação.
