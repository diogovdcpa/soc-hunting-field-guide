---
title: Qualidade de telemetria
description: Cobertura, frescor, integridade, contexto, retenção e prontidão de detecção.
---

Antes de caçar, prove que o SOC enxerga. Um resultado negativo com telemetria ruim é apenas ausência de evidência.

## Seis dimensões

1. **Cobertura:** quais ativos, usuários, contas e recursos realmente enviam dados?
2. **Frescor:** qual é o atraso entre evento, coleta, parse e busca?
3. **Integridade/parse:** campos críticos chegam preenchidos e com significado estável?
4. **Contexto:** há dono, criticidade, identidade, ativo e mudança associada?
5. **Retenção:** a janela guardada permite investigar o início provável do ataque?
6. **Prontidão de detecção:** a evidência sustenta regra, pivô e resposta?

## Teste rápido

- Compare inventário esperado com fontes vistas.
- Liste último evento por fonte e ativo crítico.
- Amostre eventos e confira campos mínimos do guia da camada.
- Verifique relógio, fuso, atraso e perda em coletor/API.
- Confirme se a busca retorna o evento bruto e o normalizado.

Comece pelo [HUNT-000](../../hunts/hunt-000-fonte-silenciosa/).
