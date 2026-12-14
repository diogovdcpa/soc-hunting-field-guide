# Como contribuir

Obrigado pelo interesse. Este projeto prioriza utilidade operacional, evidência e manutenção de longo prazo.

## Antes de abrir PR

- Use apenas exemplos sintéticos.
- Não inclua nome, dado, log, IP, domínio ou regra de cliente/empregador.
- Explique a hipótese, fontes, campos, pivôs, explicações benignas e decisão.
- Marque o status real: `rascunho`, `lab` ou `validado-em-campo`.
- Para query de fornecedor, informe versão/contexto testado e limitações.
- Rode `npm run validate`, `npm run check` e `npm run build`.

## Novo hunt

Copie `templates/hunt.md`, adicione o item em `src/data/hunts.json` e crie a página em `src/content/docs/hunts/`.

## Nova camada ou adaptador

Copie `templates/camada.md`. Descreva o que a solução enxerga, o que não enxerga, campos mínimos, pontos cegos, saúde da fonte e pivôs.

## Revisão

Conteúdo pode ser recusado se for apenas lista de query, IOC solto, material de marketing ou afirmação sem forma de testar.

## Licença das contribuições

Ao contribuir, você concorda que documentação/conteúdo seja licenciado sob CC BY 4.0 e código sob MIT, conforme `LICENSE.md`, salvo acordo escrito diferente.
