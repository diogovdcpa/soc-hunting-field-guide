# Preparação de publicação no GitHub

Estado em 13/12/2026: publicação pública aprovada com CC BY 4.0 para documentação e MIT para código.

## Destino definido

- Conta: `diogovdcpa`
- Repositório: `soc-hunting-field-guide`
- URL do repositório: https://github.com/diogovdcpa/soc-hunting-field-guide
- URL do site: https://diogovdcpa.github.io/soc-hunting-field-guide/
- Branch padrão: `main`
- Descrição sugerida: Manual prático em português, independente de fornecedor, para threat hunting em SOC com SIEM, XDR, EDR, identidade, e-mail, WAF, cloud e demais camadas.
- Tópicos sugeridos: `soc`, `threat-hunting`, `mitre-attack`, `siem`, `xdr`, `edr`, `cybersecurity`, `portuguese`, `astro`, `starlight`

## Decisões antes do push

1. Visibilidade: público.
2. Licença: CC BY 4.0 para documentação e MIT para código/scripts.
3. Confirmar que nenhum dado real de cliente, empregador ou ambiente produtivo está no conteúdo.

## Sequência de publicação

1. Criar repositório vazio, sem README/licença automáticos, para não gerar conflito com o conteúdo local.
2. Adicionar remote `origin` e fazer push de `main`.
3. Em Settings → Pages, selecionar GitHub Actions.
4. Aguardar CI e deploy; abrir site, catálogo, matriz e um hunt.
5. Configurar descrição, website e tópicos.
6. Ativar issues, discussões se desejado, Dependabot alerts e private vulnerability reporting.
7. Proteger `main`: exigir PR, CI verde e bloquear force-push, conforme plano/conta permitir.
8. Criar release `v0.1.0` somente após site no ar e licença definida.

## Release v0.1.0 — rascunho

Primeira versão pública do Manual de Hunting para SOC: matriz de 14 camadas, seis guias do núcleo SOC, catálogo filtrável e 13 hunts revisados em rascunho, com metodologia PEAK/ABLE, qualidade de telemetria, lógica genérica, templates e site Astro Starlight para GitHub Pages.

## Verificações locais

- `npm run validate`
- `npm run check`
- `npm run build`
- busca por segredos e dados reais
- conferência de links e URL base do Pages
