---
name: "Manual de Hunting para SOC"
description: "Sistema Contour Atlas para um guia de threat hunting em português, orientado por leitura, navegação por rotas e telemetria."
colors:
  atlas-ink: "#102b33"
  atlas-paper: "#f3f5ed"
  atlas-contour: "#b8ca6c"
  atlas-route: "#e65d36"
  route-active-light: "#a63e26"
  route-active-dark: "#ff9a79"
  neutral-bg-dark: "#102022"
  neutral-bg-light: "#f3f5ed"
  text-dark: "#d7e4dc"
  text-light: "#263f40"
typography:
  display:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: "-0.04em"
  body:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "1rem"
    lineHeight: 1.76
  label-mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace"
    fontSize: "0.78rem"
    lineHeight: 1.25
    letterSpacing: "0.035em"
rounded:
  xs: "3.2px"
  sm: "4px"
  md: "5.6px"
  pill: "999px"
  circle: "50%"
spacing:
  xs: "0.4rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
components:
  hero-primary:
    backgroundColor: "{colors.atlas-contour}"
    textColor: "{colors.atlas-ink}"
    rounded: "{rounded.md}"
    padding: "0.75rem 1.25rem"
  hero-secondary:
    backgroundColor: "{colors.atlas-ink}"
    textColor: "{colors.atlas-paper}"
    rounded: "{rounded.md}"
    padding: "0.75rem 1.25rem"
  route-link:
    textColor: "{colors.text-light}"
    rounded: "{rounded.sm}"
  status-chip:
    backgroundColor: "{colors.neutral-bg-dark}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.pill}"
    padding: "0.12rem 0.55rem"
---

# Design System: Manual de Hunting para SOC

## Overview
**Creative North Star: "The Contour Atlas"**

O sistema apresenta a documentação como um atlas operacional em camadas: moldura azul-petróleo, superfícies claras, contornos verde-oliva e uma rota coral indicam posição sem competir com a leitura técnica. A interface deve parecer calma, cartográfica e orientada a decisão; o texto permanece primeiro, enquanto linhas, marcadores e mapas pequenas dão contexto às relações entre hipótese, telemetria e pivôs.

A direção usa a linguagem Starlight como base reconhecível para navegação, busca, índice lateral e tema, mas a camada Contour Atlas a personaliza com uma hierarquia mais explícita. O contraste e a medida dos textos devem ser preservados em todas as extensões; decoração cartográfica não deve se transformar em ruído, e nenhum status visual pode sugerir validação além do que o conteúdo declara.

**Key Characteristics:**
- Estrutura documental com wayfinding cartográfico.
- Moldura azul-petróleo e superfícies claras em ambos os temas.
- Contornos verde-oliva para posição e contorno neutro.
- Rota coral para relações, marcadores e estado ativo.
- Marcações compactas e leitura longa em medida controlada.

**The Atlas Truth Rule.** O atlas organiza relações; não apresenta dados ou graus de confiança que não existam no conteúdo.

## Colors
A paleta é dividida em uma moldura profunda azul-petróleo, superfícies de leitura claras, contorno verde-oliva e uma rota coral de alta visibilidade.

### Primary
- **Atlas Ink** (`#102b33`): Fundo do masthead, hero e texto invertido no tema claro; cria a moldura cartográfica.
- **Atlas Paper** (`#f3f5ed`): Fundo claro e texto sobre a moldura escura.
- **Atlas Contour** (`#b8ca6c`): Ação primária no hero, contornos, estados positivos mapeados e indicadores de posição.

### Secondary
- **Atlas Route** (`#e65d36`): Rota pontilhada, marcadores, bordas de status de rascunho e seleção do texto.
- **Route Active Light** (`#a63e26`): Texto de ação e acento no tema claro.
- **Route Active Dark** (`#ff9a79`): Texto de ação e acento no tema escuro.

### Neutral
- **Dark Night** (`#102022`): Fundo principal do tema escuro.
- **Light Paper** (`#f3f5ed`): Fundo principal do tema claro.
- **Dark Text** (`#d7e4dc`): Texto principal no tema escuro.
- **Light Text** (`#263f40`): Texto principal no tema claro.

### Named Rules
**The Two-Surface Rule.** Tema claro usa Atlas Paper como superfície de leitura; tema escuro usa Dark Night, enquanto Atlas Ink permanece como moldura compartilhada.

**The Status Color Rule.** A cor verde-oliva indica estado pronto ou testado; coral indica rascunho, rota ou ação; cinzas neutros indicam apenas mapeamento ou metadados.

## Typography
**Display / Body / Label-Mono Fonts:** Família de sistema para títulos e texto; família monoespaçada do sistema para identificadores técnicos.

A tipografia usa a família padrão de sistema para manter legibilidade PT-BR, independência de fornecedor e carregamento nativo. Os rótulos técnicos são compactos e monoespaçados, mas não substituem a hierarquia editorial.

### Hierarchy
- **Display** (700, clamp de 2.5rem a 4.25rem, 1.03 de line-height, -0.04em): Título do hero; máximo de aproximadamente 11 caracteres por linha.
- **Page Title** (título H1, 700 com ajuste de -0.035em): Divide o conteúdo principal em páginas documentais.
- **Section Heading** (H2, ajuste de -0.025em): Começa nova unidade de leitura e separa por uma linha fina.
- **Title** (700, 1.15rem, 1.35): Título de cada hunt no catálogo.
- **Body** (400, 1rem, 1.76): Texto longo em até 74ch no conteúdo principal.
- **Label** (700, 0.74rem–0.88rem, tracking positivo): Cabeçalhos de tabela e metadados compactos.
- **Label-Mono** (400, 0.78rem, 1.25, 0.035em): ID de hunt e dados técnicos tabulares.

**The Measure Rule.** O corpo documental usa uma medida máxima de 74ch; cards e linhas de navegação podem ampliar apenas no layout principal sem quebrar a leitura.

## Layout
A homepage usa uma grade editorial de duas colunas no desktop: o hero combina texto em 1.15fr com a arte cartográfica em 0.85fr, com distância responsiva de 1.5rem a 3.5rem. O conteúdo principal mantém largura de 58rem na estrutura Starlight e o markdown limita a 74ch.

No desktop, o breakpoint principal inicia em 50rem. O hero passa a uma única coluna abaixo desse limite; a ilustração é colocada após o texto e reduz para 8rem de altura mínima. Abaixo de 36rem, o padding do hero cai para 1.25rem, ações tornam-se empilhadas e filtros passam para uma única coluna.

O ritmo reutiliza 0.75rem, 1rem, 1.5rem e 2rem. Navegação por atlas usa uma linha vertical pontilhada a 0.4rem da borda e marcadores circulares. Tabelas usam largura mínima de 48rem e um container com overflow horizontal, acompanhado por uma dica de deslize apenas em telas estreitas.

**The Route Before Grid Rule.** Escolher um destino ou bifurcação vem antes de decorar com grades; cards e tabelas são organizados a partir da tarefa do analista.

## Elevation & Depth
O sistema é majoritariamente plano e tonal. Profundidade vem de superfícies contrastantes, linhas finas e bordas, não de elevação excessiva. O único shadow reutilizado é uma sombra estrutural abaixo do cabeçalho da página.

**Shadow Vocabulary**
- **Header Lift** (`0 0.3rem 1rem rgb(7 24 28 / 14%)`): separa o masthead do conteúdo sem flutuar componentes.
- **Tonal Layering** (sem box-shadow): cards de hunt são divisões transparentes sobre a página, com linhas superior e inferior apenas.

**The No-Cards-as-Chrome Rule.** Hunt cards não usam caixas elevadas; cada entrada é separada pela mesma linha horizontal usada no atlas de rotas.

## Shapes
O sistema usa cantos discretos, não superfícies arredondadas de produto. Hero e asides usam 0.35rem ou 0.25rem; botões usam 0.2rem. Chips e IDs circulares usam pílula ou círculo. Bordas são normalmente de 1px, com o marcador de route em 2px.

A ilustração cartográfica usa contornos abertos e linhas pontilhadas, não ícones pictográficos. Círculos marcam pontos de rota; bordas tracejadas aparecem apenas em estados vazios.

**The Small-Radius Rule.** Cantos pequenos preservam a sensação documental; pílulas são reservadas a chips, status e marcadores circulares.

## Components
**The component family is quiet and task-led: controls retain native affordances, data remains scannable, and atlas markers serve as wayfinding rather than decoration.**

### Header and Search
O masthead usa fundo Atlas Ink, texto Atlas Paper e busca com borda neutra. Em largura mínima de 50rem, a busca recebe fundo escuro e atalho “Ctrl K”; hover usa Atlas Contour e foco usa contorno de 2px com 3px de deslocamento.

### Hero
O hero é uma moldura azul-petróleo com borda de 1px e raio 0.35rem. A ação primária usa Atlas Contour sobre Atlas Ink; a secundária usa fundo transparente com borda clara. Ambas têm altura mínima de 3rem, raio 0.2rem, peso 650 e foco visível. O SVG Atlas ocupa a segunda coluna e é oculto apenas por reorganização, não por remoção funcional.

### Route Atlas
Cada rota é uma linha horizontal separada por borda fina. O título usa texto claro, descrição usa cinza, destino usa acento coral e o marcador circular fica na linha pontilhada à esquerda. Hover e foco tornam o título e o marcador de destino mais visíveis.

### Hunt Cards
Um card divide conteúdo em 0.9fr para título e 1.1fr para fatos no desktop, colapsando para uma coluna abaixo de 50rem. O ID usa fonte monoespaçada com ponto coral; tags são pílulas compactas. O card inteiro recebe contorno de foco quando contém um elemento focado.

### Filter Bar
A barra usa fundo cinza escuro no tema escuro, borda de 1px e raio 0.25rem. Controles têm altura mínima de 2.75rem, borda neutra e raio 0.2rem. Todos os controles recebem contorno coral de foco com 2px. O botão Limpar usa borda coral, fundo transparente e aplica fundo de acento ao hover.

### Coverage Table
A tabela usa cabeçalho cinza escuro, bordas inferiores finas e cabeçalhos de coluna em caixa alta com 0.78rem e tracking 0.045em. O wrapper suporta foco por teclado e permite rolagem horizontal; em mobile, mostra uma dica de deslize antes da tabela.

### Status Chips
Chips compartilham altura mínima de 1.6rem, raio pílula, borda 1px e padding horizontal de 0.55rem. Rascunho usa coral claro, lab usa contorno verde-oliva, validado em campo usa coral de texto e borda, e mapeado usa cinza neutro.

### Empty State
O estado vazio usa borda superior e inferior pontilhada, padding vertical de 2rem e texto cinza centralizado.

### States
- **Default:** Borda neutra, fundo do tema e texto com contraste.
- **Hover:** Links de rota escurecem ou clareiam o texto de acordo com o tema; o hero aumenta levemente o brilho via filter.
- **Focus-visible:** Contorno de 2px em coral ou verde-oliva conforme o contexto, com deslocamento de 2px–3px.
- **Active filters:** O resultado é ocultado imediatamente e a contagem usa `aria-live="polite"`.
- **Hidden:** Cards filtrados recebem `hidden`; o estado vazio aparece apenas quando não há resultados.
- **Reduced motion:** Transições e scroll suave são reduzidos a 0.01ms.

## Do's and Don'ts
### Do:
- **Do** use Atlas Ink para mastheads e moldura principal.
- **Do** use Atlas Contour para ação primária e indicação positiva já sustentada pelo status.
- **Do** use Atlas Route para marcadores, rota e ênfase ativa.
- **Do** preserve system text at 1rem or larger for body copy and a readable 74ch measure.
- **Do** keep hunt validation states explicit: Rascunho, Testado em lab e Validado em campo.
- **Do** make coverage tables horizontally scrollable instead of shrinking cells below legibility.
- **Do** use `outline: 2px` for keyboard focus and keep 2px–3px of offset.

### Don't:
- **Don't** turn contour lines or route dots into unexplained decorative icons.
- **Don't** add shadows or raised cards to hunt entries.
- **Don't** use system display faces or bespoke icon glyphs as invented product marks.
- **Don't** invent lab or field validation for a hunt whose status is rascunho.
- **Don't** replace `ui-monospace` with a display face for IDs or technical metadata.
- **Don't** let coral or olive be used as unlabelled decoration without a state or route meaning.
